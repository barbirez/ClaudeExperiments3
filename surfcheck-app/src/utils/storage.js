import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_PROFILE_KEY = '@surfcheck_user_profile';
const FAVORITE_BEACHES_KEY = '@surfcheck_favorites';

/**
 * Save user profile (surfing level, experience years)
 */
export const saveUserProfile = async (profile) => {
  try {
    await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch (error) {
    console.error('Error saving user profile:', error);
    return false;
  }
};

/**
 * Get user profile
 */
export const getUserProfile = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

/**
 * Save favorite beaches
 */
export const saveFavoriteBeaches = async (beaches) => {
  try {
    await AsyncStorage.setItem(FAVORITE_BEACHES_KEY, JSON.stringify(beaches));
    return true;
  } catch (error) {
    console.error('Error saving favorites:', error);
    return false;
  }
};

/**
 * Get favorite beaches
 */
export const getFavoriteBeaches = async () => {
  try {
    const data = await AsyncStorage.getItem(FAVORITE_BEACHES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

/**
 * Clear all data (for testing)
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([USER_PROFILE_KEY, FAVORITE_BEACHES_KEY]);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};
