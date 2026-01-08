import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function OnboardingWelcome({ navigation }) {
  return (
    <LinearGradient
      colors={['#4C6EF5', '#5B7EFF']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.topSection}>
            <Text style={styles.smallText}>LEARNING ABOUT YOUR SURFING</Text>
          </View>

          <View style={styles.centerSection}>
            <Text style={styles.title}>Tell us a little bit{'\n'}about yourself</Text>
            <Text style={styles.subtitle}>
              This way we can understand the best{'\n'}conditions for you to go surfing
            </Text>

            {/* Surfboard illustration - using emoji for simplicity */}
            <View style={styles.surfboardContainer}>
              <Text style={styles.surfboardEmoji}>🏄‍♂️</Text>
            </View>
          </View>

          <View style={styles.bottomSection}>
            <TouchableOpacity
              style={styles.startButton}
              onPress={() => navigation.navigate('OnboardingExperience')}
            >
              <Text style={styles.startButtonText}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  topSection: {
    paddingTop: 40,
    alignItems: 'center',
  },
  smallText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 24,
    marginBottom: 40,
  },
  surfboardContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  surfboardEmoji: {
    fontSize: 120,
  },
  bottomSection: {
    paddingBottom: 40,
  },
  startButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#4C6EF5',
    fontSize: 18,
    fontWeight: '600',
  },
});
