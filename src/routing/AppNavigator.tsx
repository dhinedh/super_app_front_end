import React, {useEffect, useState} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {useSelector, useDispatch} from 'react-redux';
import {signIn, signOut} from '../redux/slices/authSlice';
import {getToken, isTokenValid} from '../services/authService';
import {RootStackParamList} from '../types/navigation';
import SplashScreen from '../components/Auth/SplashScreen';
import WelcomeScreen from '../components/Auth/WelcomeScreen';
import NewSignInScreen from '../components/Auth/NewSignInScreen';
import NewSignUpScreen from '../components/Auth/NewSignUpScreen';
import TabNavigator from './TabNavigator';
import ConsultingTabNavigator from './ConsultingTabNavigator';
import CartScreen from '../screens/CartScreen';
import PaymentScreen from '../screens/PaymentScreen';
import AddCardScreen from '../components/Payments/AddCardScreen';
import ProfileStack from './ProfileStack';
import HomeStack from './HomeStack';

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const user = useSelector(
    (state: {auth: {user: {email: string} | null}}) => state.auth.user,
  );
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      const token = await getToken();
      const tokenValid = await isTokenValid();

      if (token && tokenValid) {
        try {
          const response = {data: {email: 'user@example.com'}};
          dispatch(signIn({email: response.data.email, password: null, token}));
        } catch (error) {
          console.error('Session verification failed:', error);
          dispatch(signOut());
        }
      } else {
        dispatch(signOut());
      }
      setIsLoading(false);
    };

    if (!showSplash) {
      checkSession();
    }
  }, [dispatch, showSplash]);

  if (showSplash || isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {user ? (
        // Authenticated screens
        <>
          {/* Main Tab Navigator (includes HomeStack) */}
          <Stack.Screen name="HomeStack" component={HomeStack} />
          
          {/* Consulting Tab Navigator */}
          <Stack.Screen name="Consulting" component={ConsultingTabNavigator} />
          
          {/* Cart Screen - Modal style */}
          <Stack.Screen 
            name="Cart" 
            component={CartScreen}
            options={{
              presentation: 'card',
              headerShown: false,
            }}
          />
          
          {/* Payment Screen - Modal style */}
          <Stack.Screen 
            name="Payment" 
            component={PaymentScreen}
            options={{
              presentation: 'card',
              headerShown: false,
            }}
          />
          
          {/* Add Card Screen - Modal style */}
          <Stack.Screen 
            name="AddCard" 
            component={AddCardScreen}
            options={{
              presentation: 'modal',
              headerShown: false,
            }}
          />
          
          {/* Profile Stack */}
          <Stack.Screen name="ProfileStack" component={ProfileStack} />
        </>
      ) : (
        // Unauthenticated screens
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="SignIn" component={NewSignInScreen} />
          <Stack.Screen name="SignUp" component={NewSignUpScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}