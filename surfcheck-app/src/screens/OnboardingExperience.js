import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const experienceOptions = [
  { id: 'less-than-1', label: 'Less than a year' },
  { id: '1-2', label: '1-2 years' },
  { id: '3-5', label: '3-5 years' },
  { id: '5+', label: '5+ years' },
];

export default function OnboardingExperience({ navigation }) {
  const [selected, setSelected] = useState(null);

  const handleNext = () => {
    if (selected) {
      navigation.navigate('OnboardingLevel', { experience: selected });
    }
  };

  return (
    <LinearGradient
      colors={['#4C6EF5', '#5B7EFF']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.topSection}>
            <Text style={styles.smallText}>LEARNING ABOUT YOUR SURFING</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressDot, styles.progressDotActive]} />
              <View style={[styles.progressDot, styles.progressDotInactive]} />
            </View>
          </View>

          <View style={styles.centerSection}>
            <Text style={styles.title}>How long have you{'\n'}been surfing?</Text>

            <View style={styles.optionsContainer}>
              {experienceOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    selected === option.id && styles.optionButtonSelected,
                  ]}
                  onPress={() => setSelected(option.id)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selected === option.id && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.bottomSection}>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.skipButton}
                onPress={() => navigation.navigate('OnboardingLevel', { experience: null })}
              >
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.nextButton,
                  !selected && styles.nextButtonDisabled,
                ]}
                onPress={handleNext}
                disabled={!selected}
              >
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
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
    marginBottom: 16,
  },
  progressBar: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  progressDotActive: {
    backgroundColor: '#FFFFFF',
  },
  progressDotInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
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
    marginBottom: 40,
    lineHeight: 40,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonSelected: {
    backgroundColor: '#FFD43B',
    borderColor: '#FFD43B',
  },
  optionText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#4C6EF5',
    fontWeight: '600',
  },
  bottomSection: {
    paddingBottom: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  skipButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    flex: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonText: {
    color: '#4C6EF5',
    fontSize: 18,
    fontWeight: '600',
  },
});
