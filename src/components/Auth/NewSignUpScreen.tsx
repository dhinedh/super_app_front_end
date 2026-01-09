import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {signUp} from '../../redux/slices/authSlice';
import {styles} from './NewSignUpStyles';
import BackButton from './components/BackButton';
import InputField from './components/InputField';
import PrimaryButton from './components/PrimaryButton';
import TermsCheckbox from './components/TermsCheckbox';

export default function NewSignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleSignUp = () => {
    if (!username || !email || !password) return Alert.alert('Error', 'Please fill all fields');
    if (!agreedToTerms) return Alert.alert('Error', 'Please agree to terms & policy');
    dispatch(signUp({email, password, token: ''}));
    Alert.alert('Success', 'Signed up successfully!');
    navigation.navigate('SignIn' as never);
  };

  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Creat An Account</Text>
      <View style={styles.formContainer}>
        <InputField label="Username" placeholder="Please enter your name" value={username} onChangeText={setUsername} />
        <InputField label="Email Address" placeholder="Please enter your Email" value={email} onChangeText={setEmail} />
        <InputField label="Password" placeholder="**********" value={password} onChangeText={setPassword} secureTextEntry />
        <TermsCheckbox checked={agreedToTerms} onToggle={() => setAgreedToTerms(!agreedToTerms)} />
        <PrimaryButton title="Signup" onPress={handleSignUp} />
        <TouchableOpacity onPress={() => navigation.navigate('SignIn' as never)}>
          <Text style={styles.loginLink}>
            Have an account? <Text style={styles.loginLinkBold}>log in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}