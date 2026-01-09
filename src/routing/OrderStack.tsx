import {createStackNavigator} from '@react-navigation/stack';
import {OrderStackParamList} from '../types/navigation';
import {StackNavbar} from '../components/TopNavigationBar/StackNavbar';
import OrderDetailsScreen from '../components/Orders/OrderDetails/OrderDetailsScreen';
import OrderRateScreen from '../components/Orders/OrderDetails/OrderActions/OrderRateScreen';
import OrderCancelScreen from '../components/Orders/OrderDetails/OrderActions/OrderCancelScreen';
import OrderReturnScreen from '../components/Orders/OrderDetails/OrderActions/OrderReturn/OrderReturnScreen';
import OrderScreen from '../components/Orders/OrderScreen';
import OrderReturnOptionScreen from '../components/Orders/OrderDetails/OrderActions/OrderReturn/OrderReturnOptionScreen';
import NativeStackNavbar from '../components/TopNavigationBar/NativeStackNavbar';

const Stack = createStackNavigator<OrderStackParamList>();

export default function OrderStack() {
  return (
    <Stack.Navigator initialRouteName="Order">
      <Stack.Screen
        name="Order"
        component={OrderScreen}
        options={NativeStackNavbar({
          title: 'My Orders',
          headerBackButtonDisplayMode: 'minimal',
          showFilterIcon: true,
        })}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetailsScreen}
        options={NativeStackNavbar({
          title: 'Order Details',
          headerBackButtonDisplayMode: 'minimal',
        })}
      />
      <Stack.Screen
        name="OrderRate"
        component={OrderRateScreen}
        options={NativeStackNavbar({
          headerBackButtonDisplayMode: 'minimal',
        })}
      />
      <Stack.Screen
        name="OrderCancel"
        component={OrderCancelScreen}
        options={NativeStackNavbar({
          headerBackButtonDisplayMode: 'minimal',
        })}
      />
      <Stack.Screen
        name="OrderReturn"
        component={OrderReturnScreen}
        options={NativeStackNavbar({
          title: 'Return Order',
          headerBackButtonDisplayMode: 'minimal',
        })}
      />
      <Stack.Screen
        name="OrderReturnOption"
        component={OrderReturnOptionScreen}
        options={NativeStackNavbar({
          title: 'Return Order',
          headerBackButtonDisplayMode: 'minimal',
        })}
      />
    </Stack.Navigator>
  );
}
