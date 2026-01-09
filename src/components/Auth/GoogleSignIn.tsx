import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Alert } from 'react-native';
const handleGoogleSignIn = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    console.log(userInfo);
    // Dispatch an action to update Redux state with userInfo
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'Google Sign-In failed');
  }
};