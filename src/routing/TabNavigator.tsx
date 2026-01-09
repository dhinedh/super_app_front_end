import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {EcommerceTabParamList} from '../types/navigation';
import HomeStack from './HomeStack';
import AllCategoryScreen from '../components/AllCategory/AllCategoryScreen';
import ChatbotAHIScreen from '../components/Chatbot/ChatbotAHIScreen';
import WalletScreen from '../components/Payments/WalletScreen';
import ProfileMainScreen from '../components/Profile/ProfileMainScreen';
import BottomTabBar from '../components/HomeScreenNew/components/BottomTabBar';

const Tab = createBottomTabNavigator<EcommerceTabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStack}
        options={{
          unmountOnBlur: false,
        }}
      />
      {/* IMPORTANT: Make sure it's 'AllCategory' not 'AlICategory' */}
      <Tab.Screen name="AllCategory" component={AllCategoryScreen} />
      <Tab.Screen name="ChatbotAHI" component={ChatbotAHIScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileMainScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;