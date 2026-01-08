import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { FLORIPA_BEACHES } from '../data/beaches';
import { fetchSurfConditions, fetchWeatherData, calculateSurfScore } from '../services/marineApi';
import { getUserProfile } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [beachConditions, setBeachConditions] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    loadData();
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const loadData = async () => {
    try {
      const profile = await getUserProfile();
      setUserProfile(profile);
      await fetchAllBeachConditions(profile);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllBeachConditions = async (profile) => {
    try {
      const promises = FLORIPA_BEACHES.map(async (beach) => {
        try {
          const [surfData, weatherData] = await Promise.all([
            fetchSurfConditions(beach.latitude, beach.longitude),
            fetchWeatherData(beach.latitude, beach.longitude),
          ]);

          const conditions = {
            waveHeight: surfData.current.waveHeight,
            wavePeriod: surfData.current.wavePeriod,
            windSpeed: weatherData.windSpeed,
          };

          const score = calculateSurfScore(
            conditions,
            profile?.level || 'intermediate'
          );

          return {
            ...beach,
            conditions: {
              ...surfData.current,
              temperature: weatherData.temperature,
              windSpeed: weatherData.windSpeed,
              windDirection: weatherData.windDirection,
            },
            score,
          };
        } catch (error) {
          console.error(`Error fetching data for ${beach.name}:`, error);
          return {
            ...beach,
            conditions: null,
            score: 0,
          };
        }
      });

      const results = await Promise.all(promises);
      // Sort by score (highest first)
      const sorted = results.sort((a, b) => b.score - a.score);
      setBeachConditions(sorted);
    } catch (error) {
      console.error('Error fetching beach conditions:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAllBeachConditions(userProfile);
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4C6EF5" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}, Surfer!</Text>
          <Text style={styles.subtitle}>
            We recommend these surfspots for you...
          </Text>
        </View>

        {/* Top Pick */}
        {beachConditions.length > 0 && beachConditions[0].conditions && (
          <TouchableOpacity
            style={styles.topPickCard}
            onPress={() => navigation.navigate('BeachDetail', { beach: beachConditions[0] })}
          >
            <View style={styles.topPickHeader}>
              <Text style={styles.topPickTitle}>{beachConditions[0].name}</Text>
              <View style={styles.topPickBadge}>
                <Text style={styles.topPickBadgeText}>⭐ Top Pick</Text>
              </View>
            </View>
            <View style={styles.conditionsRow}>
              <View style={styles.conditionItem}>
                <Text style={styles.conditionLabel}>🌊 WAVE</Text>
                <Text style={styles.conditionValue}>
                  {beachConditions[0].conditions.waveHeight?.toFixed(1) || '—'}m
                </Text>
              </View>
              <View style={styles.conditionItem}>
                <Text style={styles.conditionLabel}>💨 WIND</Text>
                <Text style={styles.conditionValue}>
                  {beachConditions[0].conditions.windSpeed?.toFixed(0) || '—'}km/h
                </Text>
              </View>
              <View style={styles.conditionItem}>
                <Text style={styles.conditionLabel}>🕐 PERIOD</Text>
                <Text style={styles.conditionValue}>
                  {beachConditions[0].conditions.wavePeriod?.toFixed(0) || '—'}s
                </Text>
              </View>
              <View style={styles.conditionItem}>
                <Text style={styles.conditionLabel}>🌡️ TEMP</Text>
                <Text style={styles.conditionValue}>
                  {beachConditions[0].conditions.temperature?.toFixed(0) || '—'}°C
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}

        {/* Other Beaches */}
        <Text style={styles.sectionTitle}>SURF SPOTS</Text>
        <View style={styles.beachList}>
          {beachConditions.slice(1).map((beach) => (
            <TouchableOpacity
              key={beach.id}
              style={styles.beachCard}
              onPress={() => navigation.navigate('BeachDetail', { beach })}
            >
              <Text style={styles.beachName}>{beach.name}</Text>
              {beach.conditions ? (
                <View style={styles.quickConditions}>
                  <Text style={styles.quickConditionText}>
                    🌊 {beach.conditions.waveHeight?.toFixed(1) || '—'}m
                  </Text>
                  <Text style={styles.quickConditionText}>
                    💨 {beach.conditions.windSpeed?.toFixed(0) || '—'}km/h
                  </Text>
                  <Text style={styles.quickConditionText}>
                    {beach.conditions.wavePeriod?.toFixed(0) || '—'}s
                  </Text>
                </View>
              ) : (
                <Text style={styles.noData}>No data available</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Button */}
        <TouchableOpacity
          style={styles.searchCard}
          onPress={() => navigation.navigate('Search')}
        >
          <View style={styles.searchContent}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchText}>Search</Text>
          </View>
          <Text style={styles.searchSubtext}>Find other surf spots</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E2E',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E2E',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 16,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  topPickCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 20,
    backgroundColor: '#4C6EF5',
    borderRadius: 16,
  },
  topPickHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  topPickTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  topPickBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  topPickBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  conditionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  conditionItem: {
    flex: 1,
  },
  conditionLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
    fontWeight: '600',
  },
  conditionValue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 24,
    marginBottom: 12,
    letterSpacing: 1.5,
  },
  beachList: {
    paddingHorizontal: 24,
    gap: 12,
  },
  beachCard: {
    backgroundColor: '#2D2D44',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  beachName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  quickConditions: {
    flexDirection: 'row',
    gap: 16,
  },
  quickConditionText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  noData: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
    fontStyle: 'italic',
  },
  searchCard: {
    marginHorizontal: 24,
    marginVertical: 24,
    padding: 20,
    backgroundColor: '#4C6EF5',
    borderRadius: 16,
    alignItems: 'center',
  },
  searchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  searchIcon: {
    fontSize: 24,
  },
  searchText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  searchSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});
