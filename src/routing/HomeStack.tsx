import {createStackNavigator} from '@react-navigation/stack';
import HomeScreen from '../components/HomeScreenNew/HomeScreen';
import ManageAddressScreen from '../components/Profile/ProfileScreens/ManageAddressScreen';
import {HomeStackParamList} from '../types/navigation';
import ProductDetailsScreen from '../components/ProductDetails/ProductDetailsScreen';
import CategoryFilterScreen from '../components/CategoryFilter/CategoryFilterScreen';
import TabNavbar from '../components/TopNavigationBar/TabNavbar';
import NativeStackNavbar from '../components/TopNavigationBar/NativeStackNavbar';
import ProductListScreen from '../components/ProductListScreen/ProductListScreen';
import CategoryListScreen from '../components/CategoryScreens/CategoryListScreen';

const Stack = createStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CategoryList"
        component={CategoryListScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CategoryFilter"
        component={CategoryFilterScreen}
        options={NativeStackNavbar({title: 'Category Filter'})}
      />
      <Stack.Screen
        name="ManageAddressScreen"
        component={ManageAddressScreen}
        options={NativeStackNavbar({title: 'Manage Address'})}
      />
    </Stack.Navigator>
  );
}