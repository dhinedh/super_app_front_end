/* src/screens/SignInScreen.tsx */
import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../types/navigation';
import AuthInput from './components/AuthInput';
import AuthButton from './components/AuthButton';
import SocialSignInButtons from './components/SocialSignInButtons';
import {useDispatch} from 'react-redux';
import {signIn} from '../../redux/slices/authSlice';
// import {

// Define the navigation prop type
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;
// type NavigationProp2 = NativeStackNavigationProp<RootStackParamList, 'HomeScreen'>;

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<NavigationProp>(); // Use typed navigation
  const dispatch = useDispatch();

  const handleSignIn = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    dispatch(
      signIn({
        email,
        password,
        token: '',
      }),
    );
    Alert.alert('Success', 'Signed in successfully!');
    // navigation.replace('ShopHomeScreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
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
      <AuthButton title="Log In" onPress={handleSignIn} />
      <Text style={styles.orText}>Or Sign In with</Text>
      <SocialSignInButtons />
      <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
        <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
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
