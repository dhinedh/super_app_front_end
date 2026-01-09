import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StyleSheet, View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ConsultingHomeScreen from '../components/Consulting/Home/ConsultingHomeScreen';

// Chat imports
import ChatScreen from '../components/Consulting/chat/ChatScreen';
import ChatConversationScreen from '../components/Consulting/chat/ChatConversationScreen';
import VideoCallScreen from '../components/Consulting/chat/VideoCallScreen';

// Profile imports
import ProfileScreen from '../components/Consulting/Profile/ProfileScreen';
import PersonalDetailsScreen from '../components/Consulting/Profile/PersonalDetailsScreen';
import ManagePaymentScreen from '../components/Consulting/Profile/ManagePaymentScreen';
import AddPaymentMethodScreen from '../components/Consulting/Profile/AddPaymentMethodScreen';
import LabTestsScreen from '../components/Consulting/Profile/LabTestsScreen';

// Doctor Search imports
import DoctorSearchScreen from '../components/Consulting/DoctorSearch/DoctorSearchScreen';
import FilterScreen from '../components/Consulting/DoctorSearch/FilterScreen';
import HealerProfileScreen from '../components/Consulting/DoctorProfile/HealerProfileScreen';

// Appointment imports
import AppointmentsListScreen from '../components/Consulting/AppointmentsList/AppointmentsListScreen';
import ChooseAppointmentTimeScreen from '../components/Consulting/AppointmentBooking/ChooseAppointmentTimeScreen';
import PersonalHealthProfileScreen from '../components/Consulting/AppointmentBooking/PersonalHealthProfileScreen';
import NewProfileScreen from '../components/Consulting/AppointmentBooking/NewProfileScreen';
import TellUsMoreScreen from '../components/Consulting/AppointmentBooking/TellUsMoreScreen';
import ConsultationSummaryScreen from '../components/Consulting/AppointmentBooking/ConsultationSummaryScreen';
import PaymentScreen from '../components/Consulting/AppointmentBooking/PaymentScreen';
import OrderSummaryScreen from '../components/Consulting/AppointmentBooking/OrderSummaryScreen';
import SuccessModalScreen from '../components/Consulting/AppointmentBooking/SuccessModalScreen';
import {ConsultingTabParamList} from '../types/navigation';

const Tab = createBottomTabNavigator<ConsultingTabParamList>();
const DoctorStack = createNativeStackNavigator();
const AppointmentStack = createNativeStackNavigator();
const ChatStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

// Doctor Search Stack - Shows list first, then individual profile
function DoctorSearchStack() {
  return (
    <DoctorStack.Navigator 
      screenOptions={{headerShown: false}}
      initialRouteName="DoctorSearchMain">
      <DoctorStack.Screen 
        name="DoctorSearchMain" 
        component={DoctorSearchScreen} 
      />
      <DoctorStack.Screen 
        name="Filter" 
        component={FilterScreen} 
      />
      <DoctorStack.Screen 
        name="HealerProfile" 
        component={HealerProfileScreen} 
      />
      <DoctorStack.Screen 
        name="ChooseAppointmentTime" 
        component={ChooseAppointmentTimeScreen} 
      />
      <DoctorStack.Screen 
        name="PersonalHealthProfile" 
        component={PersonalHealthProfileScreen} 
      />
      <DoctorStack.Screen 
        name="NewProfile" 
        component={NewProfileScreen} 
      />
      <DoctorStack.Screen 
        name="TellUsMore" 
        component={TellUsMoreScreen} 
      />
      <DoctorStack.Screen 
        name="ConsultationSummary" 
        component={ConsultationSummaryScreen} 
      />
      <DoctorStack.Screen 
        name="Payment" 
        component={PaymentScreen} 
      />
      <DoctorStack.Screen 
        name="OrderSummary" 
        component={OrderSummaryScreen} 
      />
      <DoctorStack.Screen 
        name="SuccessModal" 
        component={SuccessModalScreen} 
      />
    </DoctorStack.Navigator>
  );
}

// Appointment Stack - Shows list first
function AppointmentStackNavigator() {
  return (
    <AppointmentStack.Navigator 
      screenOptions={{headerShown: false}}
      initialRouteName="ChooseAppointmentTime">
          <AppointmentStack.Screen 
        name="ChooseAppointmentTime" 
        component={ChooseAppointmentTimeScreen} 
      />
      <AppointmentStack.Screen 
        name="AppointmentsList" 
        component={AppointmentsListScreen} 
      />
    
      <AppointmentStack.Screen 
        name="PersonalHealthProfile" 
        component={PersonalHealthProfileScreen} 
      />
      <AppointmentStack.Screen 
        name="NewProfile" 
        component={NewProfileScreen} 
      />
      <AppointmentStack.Screen 
        name="TellUsMore" 
        component={TellUsMoreScreen} 
      />
      <AppointmentStack.Screen 
        name="ConsultationSummary" 
        component={ConsultationSummaryScreen} 
      />
      <AppointmentStack.Screen 
        name="Payment" 
        component={PaymentScreen} 
      />
      <AppointmentStack.Screen 
        name="OrderSummary" 
        component={OrderSummaryScreen} 
      />
      <AppointmentStack.Screen 
        name="SuccessModal" 
        component={SuccessModalScreen} 
      />
    </AppointmentStack.Navigator>
  );
}

// Chat Stack
function ChatStackNavigator() {
  return (
    <ChatStack.Navigator 
      screenOptions={{headerShown: false}}
      initialRouteName="ChatList">
      <ChatStack.Screen 
        name="ChatList" 
        component={ChatScreen} 
      />
      <ChatStack.Screen 
        name="ChatConversation" 
        component={ChatConversationScreen} 
      />
      <ChatStack.Screen 
        name="VideoCall" 
        component={VideoCallScreen} 
      />
    </ChatStack.Navigator>
  );
}

// Profile Stack
function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator 
      screenOptions={{headerShown: false}}
      initialRouteName="ProfileMain">
      <ProfileStack.Screen 
        name="ProfileMain" 
        component={ProfileScreen} 
      />
      <ProfileStack.Screen 
        name="PersonalDetails" 
        component={PersonalDetailsScreen} 
      />
      <ProfileStack.Screen 
        name="ManagePayment" 
        component={ManagePaymentScreen} 
      />
      <ProfileStack.Screen 
        name="AddPaymentMethod" 
        component={AddPaymentMethodScreen} 
      />
      <ProfileStack.Screen 
        name="LabTests" 
        component={LabTestsScreen} />
    </ProfileStack.Navigator>
  );
}

export default function ConsultingTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;
          let IconComponent: any = Icon;

          if (route.name === 'ConsultingHome') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'DoctorSearch') {
            IconComponent = MaterialCommunityIcons;
            iconName = 'stethoscope';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Booking') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'ellipse-outline';
          }

          if (route.name === 'Chat') {
            return (
              <View style={styles.centerIconContainer}>
                <Icon name={iconName} size={28} color="#fff" />
              </View>
            );
          }

          return <IconComponent name={iconName} size={size} color={color} />;
        },
        tabBarLabel: ({focused}) => {
          let label = '';
          if (route.name === 'ConsultingHome') label = 'Home';
          else if (route.name === 'DoctorSearch') label = 'Healer';
          else if (route.name === 'Chat') label = '';
          else if (route.name === 'Booking') label = 'Appoint';
          else if (route.name === 'Profile') label = 'Profile';

          return (
            <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
              {label}
            </Text>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#5a8f7b',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarItemStyle: route.name === 'Chat' ? styles.centerTabItem : undefined,
      })}>
      <Tab.Screen name="ConsultingHome" component={ConsultingHomeScreen} />
      <Tab.Screen name="DoctorSearch" component={DoctorSearchStack} />
      <Tab.Screen name="Chat" component={ChatStackNavigator} />
      <Tab.Screen name="Booking" component={AppointmentStackNavigator} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    height: 70,
    paddingBottom: 10,
    paddingTop: 5,
  },
  centerTabItem: {
    marginTop: -25,
  },
  centerIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2d5f4d',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  tabLabelFocused: {
    fontWeight: '600',
  },
});