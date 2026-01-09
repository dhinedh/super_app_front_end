/* AppContent.tsx */
import React, { useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useDispatch } from 'react-redux';
import { getToken, isTokenValid } from './src/services/authService';
import { signOut } from './src/redux/slices/authSlice';

export default function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleAppStateChange = async (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        const tokenValid = await isTokenValid();
        if (!tokenValid) {
          dispatch(signOut());
        }
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [dispatch]);

  return null; // This component doesn't render anything
}