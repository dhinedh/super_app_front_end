import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { Alert } from 'react-native';
const handleFacebookSignIn = async () => {
  try {
    const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);
    if (!result.isCancelled) {
      const data = await AccessToken.getCurrentAccessToken();
      console.log(data);
      // Dispatch an action to update Redux state
    }
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'Facebook Sign-In failed');
  }
};