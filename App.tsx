import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {store} from './src/redux/store';
import AppNavigator from './src/routing/AppNavigator';
import {AddressProvider} from './src/context/AddressContext';
import {StripeProvider} from '@stripe/stripe-react-native';

export default function App() {
  return (
    <Provider store={store}>
      <AddressProvider>
        <StripeProvider publishableKey="pk_test_51Ow2VjBOWA5Dwu3sAgcxikxiaZ0HgQWEKWz1nUKpxjpX0396TLw9ZklLKOwkWzbKHHYhyCubVHC6K6DBaacF1hWM00wcIotcmV">
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </StripeProvider>
      </AddressProvider>
    </Provider>
  );
}