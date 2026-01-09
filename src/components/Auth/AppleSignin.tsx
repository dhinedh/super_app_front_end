import appleAuth from '@invertase/react-native-apple-authentication';
import { Alert } from 'react-native';
const handleAppleSignIn = async () => {
  try {
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    });
    console.log(appleAuthRequestResponse);
    // Dispatch an action to update Redux state
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'Apple Sign-In failed');
  }
};