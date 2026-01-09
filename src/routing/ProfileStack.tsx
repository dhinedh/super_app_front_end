import {createStackNavigator} from '@react-navigation/stack';
import {ProfileStackParamList} from '../types/navigation';
import {StackNavbar} from '../components/TopNavigationBar/StackNavbar';
import ProfileScreen from '../components/Profile/ProfileMainScreen';
import LocationScreen from '../components/Location/LocationScreen';
// import OrdersScreen from '../components/Orders/OrderScreen';
import OrderStack from './OrderStack';
// import TabNavbar from '../components/TopNavigationBar/TabNavbar';
import PersonalDetailsScreen from '../components/Profile/ProfileScreens/PersonalDetailsScreen';
import EditProfileScreen from '../components/Profile/ProfileScreens/EditProfileScreen';
import ManagePaymentScreen from '../components/Profile/ProfileScreens/ManagePaymentScreen';
import ManageAddScreen from '../components/Profile/ProfileScreens/ManageAddScreen';
import AddAddressScreen from '../components/Profile/ProfileScreens/AddAddressScreen';
import NativeStackNavbar from '../components/TopNavigationBar/NativeStackNavbar';

const Stack = createStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator initialRouteName="Profile">
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Location"
        component={LocationScreen}
        options={NativeStackNavbar({title: 'My Location'})}
      />
      <Stack.Screen
        name="OrderStack"
        component={OrderStack}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="PersonalDetails"
        component={PersonalDetailsScreen}
        options={NativeStackNavbar({
          title: 'Personal Details',
        })}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={NativeStackNavbar({
          title: 'Edit Profile',
        })}
      />

      <Stack.Screen
        name="ManagePayment"
        component={ManagePaymentScreen}
        options={NativeStackNavbar({
          title: 'Manage Payment',
        })}
      />

      <Stack.Screen
        name="ManageAddress"
        component={ManageAddScreen}
        options={NativeStackNavbar({
          title: 'Manage Address',
        })}
      />

      <Stack.Screen
        name="AddAddress"
        component={AddAddressScreen}
        options={NativeStackNavbar({
          title: 'Add Address',
        })}
      />
    </Stack.Navigator>
  );
}
