/* src/screens/SignUpScreen.tsx */
import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../types/navigation'; // Import the param list
import AuthInput from './components/AuthInput';
import AuthButton from './components/AuthButton';
import SocialSignInButtons from './components/SocialSignInButtons';
import {useDispatch} from 'react-redux';
import {signUp} from '../../redux/slices/authSlice';

// Define the navigation prop type
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignUp'>;

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<NavigationProp>(); // Use typed navigation
  const dispatch = useDispatch();

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    dispatch(
      signUp({
        email,
        password,
        token: '',
      }),
    );
    Alert.alert('Success', 'Signed up successfully!');
    navigation.navigate('SignIn');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <AuthInput
        placeholder="Enter your email/phone"
        value={email}
        onChangeText={setEmail}
      />
      <AuthInput
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <AuthButton title="Sign Up" onPress={handleSignUp} />
      <Text style={styles.orText}>Or Sign Up with</Text>
      <SocialSignInButtons />
      <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
        <Text style={styles.linkText}>Already have an account? Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  orText: {
    textAlign: 'center',
    marginVertical: 10,
    color: '#666',
  },
  linkText: {
    textAlign: 'center',
    color: '#007AFF',
    marginTop: 10,
  },
});
