import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { getDirectionLabel } from '../services/marineApi';

export default function BeachDetailScreen({ route, navigation }) {
  const { beach } = route.params;
  const conditions = beach.conditions;

  if (!conditions) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No conditions available</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backIconButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.beachName}>{beach.name}</Text>
          <Text style={styles.breakType}>{beach.breakType}</Text>
        </View>

        {/* Conditions Today */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONDITIONS TODAY</Text>

          <View style={styles.currentTimeCard}>
            <Text style={styles.currentTime}>NOW</Text>
          </View>

          {/* Main Conditions Grid */}
          <View style={styles.conditionsGrid}>
            <View style={styles.conditionCard}>
              <Text style={styles.conditionIcon}>🌊</Text>
              <Text style={styles.conditionTitle}>WAVE</Text>
              <Text style={styles.conditionMainValue}>
                {conditions.waveHeight?.toFixed(1) || '—'}m
              </Text>
              <Text style={styles.conditionSubValue}>
                {getDirectionLabel(conditions.waveDirection)} ▼
              </Text>
            </View>

            <View style={styles.conditionCard}>
              <Text style={styles.conditionIcon}>🕐</Text>
              <Text style={styles.conditionTitle}>PERIOD</Text>
              <Text style={styles.conditionMainValue}>
                {conditions.wavePeriod?.toFixed(0) || '—'}s
              </Text>
            </View>

            <View style={styles.conditionCard}>
              <Text style={styles.conditionIcon}>💨</Text>
              <Text style={styles.conditionTitle}>WIND</Text>
              <Text style={styles.conditionMainValue}>
                {conditions.windSpeed?.toFixed(0) || '—'}km/h
              </Text>
              <Text style={styles.conditionSubValue}>
                {getDirectionLabel(conditions.windDirection)} ▼
              </Text>
            </View>

            <View style={styles.conditionCard}>
              <Text style={styles.conditionIcon}>🌡️</Text>
              <Text style={styles.conditionTitle}>WEATHER</Text>
              <Text style={styles.conditionMainValue}>
                {conditions.temperature?.toFixed(0) || '—'}°C
              </Text>
            </View>
          </View>
        </View>

        {/* Swell Information */}
        {conditions.swellHeight > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SWELL INFO</Text>
            <View style={styles.swellCard}>
              <View style={styles.swellRow}>
                <Text style={styles.swellLabel}>Swell Height:</Text>
                <Text style={styles.swellValue}>
                  {conditions.swellHeight?.toFixed(1) || '—'}m
                </Text>
              </View>
              <View style={styles.swellRow}>
                <Text style={styles.swellLabel}>Swell Period:</Text>
                <Text style={styles.swellValue}>
                  {conditions.swellPeriod?.toFixed(0) || '—'}s
                </Text>
              </View>
              <View style={styles.swellRow}>
                <Text style={styles.swellLabel}>Swell Direction:</Text>
                <Text style={styles.swellValue}>
                  {getDirectionLabel(conditions.swellDirection)}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Beach Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <View style={styles.infoCard}>
            <Text style={styles.description}>{beach.description}</Text>
            <View style={styles.difficultyTags}>
              {beach.difficulty.map((level) => (
                <View key={level} style={styles.tag}>
                  <Text style={styles.tagText}>{level}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E2E',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 16,
  },
  backIconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 12,
  },
  backIcon: {
    fontSize: 28,
    color: '#FFFFFF',
  },
  beachName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  breakType: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 16,
    letterSpacing: 1.5,
  },
  currentTimeCard: {
    backgroundColor: '#2D2D44',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  currentTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  conditionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  conditionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#2D2D44',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  conditionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  conditionTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
    letterSpacing: 1,
  },
  conditionMainValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  conditionSubValue: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  swellCard: {
    backgroundColor: '#2D2D44',
    padding: 16,
    borderRadius: 12,
  },
  swellRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  swellLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  swellValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  infoCard: {
    backgroundColor: '#2D2D44',
    padding: 16,
    borderRadius: 12,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 24,
    marginBottom: 16,
  },
  difficultyTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#4C6EF5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#4C6EF5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
