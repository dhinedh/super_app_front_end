/* src/services/authService.ts */
import AsyncStorage from '@react-native-async-storage/async-storage';

// Store the JWT token
export const storeToken = async (token: string) => {
  try {
    await AsyncStorage.setItem('jwtToken', token);
  } catch (error) {
    console.error('Error storing token:', error);
  }
};

// Retrieve the JWT token
export const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem('jwtToken');
  } catch (error) {
    console.error('Error retrieving token:', error);
    return null;
  }
};

// Remove the JWT token (on logout)
export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem('jwtToken');
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// Basic token validation (check if token exists and isn't expired)
export const isTokenValid = async (): Promise<boolean> => {
  const token = await getToken();
  if (!token) return false;

  try {
    // Decode the token to check expiry (you can use a library like 'jwt-decode')
    const decoded = JSON.parse(atob(token.split('.')[1])); // Simplified decoding
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp > currentTime; // Check if token is not expired
  } catch (error) {
    console.error('Error decoding token:', error);
    return false;
  }
};