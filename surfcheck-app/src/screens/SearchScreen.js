import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
} from 'react-native';

export default function SearchScreen({ navigation }) {
  const [pulseAnim] = useState(new Animated.Value(1));
  const [isSearching, setIsSearching] = useState(false);

  const startSearch = () => {
    setIsSearching(true);

    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Simulate search - in real app this would use geolocation
    setTimeout(() => {
      navigation.navigate('Home');
    }, 2500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Surfcheck</Text>
          <Text style={styles.subtitle}>Tap to find the ideal spot for you</Text>
        </View>

        {/* Center Circle */}
        <View style={styles.centerContainer}>
          {/* Outer circles for effect */}
          <View style={[styles.outerCircle, styles.outerCircle1]} />
          <View style={[styles.outerCircle, styles.outerCircle2]} />
          <View style={[styles.outerCircle, styles.outerCircle3]} />

          {/* Main search button */}
          <TouchableOpacity
            style={styles.searchButton}
            onPress={startSearch}
            disabled={isSearching}
          >
            <Animated.View
              style={[
                styles.searchIconContainer,
                {
                  transform: [{ scale: pulseAnim }],
                },
              ]}
            >
              <Text style={styles.searchIcon}>🔍</Text>
            </Animated.View>
          </TouchableOpacity>

          {isSearching && (
            <Text style={styles.searchingText}>Finding best spots...</Text>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by Open-Meteo</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B3544',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  outerCircle: {
    position: 'absolute',
    borderRadius: 1000,
    borderWidth: 1,
    borderColor: 'rgba(76, 110, 245, 0.2)',
  },
  outerCircle1: {
    width: 200,
    height: 200,
  },
  outerCircle2: {
    width: 300,
    height: 300,
  },
  outerCircle3: {
    width: 400,
    height: 400,
  },
  searchButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#4C6EF5',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#4C6EF5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  searchIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 48,
  },
  searchingText: {
    position: 'absolute',
    bottom: -60,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
  },
});
