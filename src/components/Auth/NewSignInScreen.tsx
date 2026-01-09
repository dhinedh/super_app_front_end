import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import {useDispatch} from 'react-redux';
import {signIn} from '../../redux/slices/authSlice';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../types/navigation';
import {styles} from './NewSignInStyles';
import InputField from './components/InputField';
import PrimaryButton from './components/PrimaryButton';
import SocialButtons from './components/SocialButtons';
import BackButton from './components/BackButton';

type SignInNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;

const NewSignInScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation<SignInNavigationProp>();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      // Your sign-in API call here
      // const response = await yourAuthService.signIn(email, password);
      
      // Just dispatch sign-in - AppNavigator will handle navigation automatically
      dispatch(signIn({
        email: email,
        password: password,
        token: 'your-token-here' // Replace with actual token from API
      }));

      // That's it! No navigation.reset needed
      // AppNavigator will automatically show Ecommerce screen when user exists

    } catch (error) {
      console.error('Sign in error:', error);
      Alert.alert('Error', 'Failed to sign in. Please try again.');
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton onPress={() => navigation.goBack()} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>Welcome back!</Text>

        <InputField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <InputField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        <PrimaryButton
          title="Sign In"
          onPress={handleSignIn}
          loading={loading}
        />

        <SocialButtons />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default NewSignInScreen;