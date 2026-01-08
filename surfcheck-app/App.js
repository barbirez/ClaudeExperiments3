import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

// Import screens
import OnboardingWelcome from './src/screens/OnboardingWelcome';
import OnboardingExperience from './src/screens/OnboardingExperience';
import OnboardingLevel from './src/screens/OnboardingLevel';
import SearchScreen from './src/screens/SearchScreen';
import HomeScreen from './src/screens/HomeScreen';
import BeachDetailScreen from './src/screens/BeachDetailScreen';

// Import utilities
import { getUserProfile } from './src/utils/storage';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('OnboardingWelcome');

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const profile = await getUserProfile();

      if (profile && profile.completedOnboarding) {
        setInitialRoute('Home');
      } else {
        setInitialRoute('OnboardingWelcome');
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E1E2E' }}>
        <ActivityIndicator size="large" color="#4C6EF5" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#1E1E2E' },
          }}
        >
          {/* Onboarding Screens */}
          <Stack.Screen
            name="OnboardingWelcome"
            component={OnboardingWelcome}
          />
          <Stack.Screen
            name="OnboardingExperience"
            component={OnboardingExperience}
          />
          <Stack.Screen
            name="OnboardingLevel"
            component={OnboardingLevel}
          />

          {/* Main App Screens */}
          <Stack.Screen
            name="Search"
            component={SearchScreen}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
          />
          <Stack.Screen
            name="BeachDetail"
            component={BeachDetailScreen}
            options={{
              presentation: 'modal',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
