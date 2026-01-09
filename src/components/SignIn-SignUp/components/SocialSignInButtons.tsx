/* src/components/SocialSignInButtons.tsx */
import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';

export default function SocialSignInButtons() {
  const handleGoogleSignIn = () => {
    // Placeholder for Google Sign-In
    // Use @react-native-google-signin/google-signin
    console.log('Google Sign-In');
  };

  const handleFacebookSignIn = () => {
    // Placeholder for Facebook Sign-In
    // Use react-native-fbsdk-next
    console.log('Facebook Sign-In');
  };

  const handleAppleSignIn = () => {
    // Placeholder for Apple Sign-In
    // Use @invertase/react-native-apple-authentication
    console.log('Apple Sign-In');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.socialButton}
        onPress={handleFacebookSignIn}>
        <Text style={styles.socialText}>F</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.socialButton}
        onPress={handleGoogleSignIn}>
        <Text style={styles.socialText}>G</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialButton} onPress={handleAppleSignIn}>
        <Text style={styles.socialText}></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
