import { Order } from './order';
import { Product } from './product';

export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Ecommerce: undefined;
  Consulting: undefined;
  Dictionary: undefined;
  Cart: undefined;
  Payment: undefined;
  AddCard: undefined;
  ProfileStack: undefined;
};

export type EcommerceTabParamList = {
  HomeTab: undefined;
  AllCategory: undefined;
  ChatbotAHI: undefined;
    
  Wallet: undefined;
  ProfileTab: undefined;
};

export type ConsultingTabParamList = {
  ConsultingHome: undefined;
  Booking: undefined;
  Chat: undefined;
  Profile: undefined;
  DoctorSearch: undefined;
  DoctorProfile: { id: string };
};

export type DictionaryTabParamList = {
  DictionaryHome: undefined;
  Search: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  Tabs: undefined;
  VideoCall: undefined;
  Dictionary: undefined;
  ChattingApp: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  CategoryList: undefined;
  ProductList: {
    categoryId?: string;
    categoryName?: string;
  };
  ProductDetails: {
    productId?: string;
    product?: Product;
    selectedAddress?: string;
    openDeliveryModal?: boolean;
  };
  CategoryFilter: undefined;
  AddCard: undefined;
  AddAddress: undefined;
  ManageAddressScreen: {
    cameFrom: 'DeliveryAddressModal' | 'CartScreen';
  };
  Payment: undefined;
  ConsultingTabs: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  PersonalDetails: undefined;
  EditProfile: undefined;
  ManageAddress: undefined;
  AddAddress: undefined;
  ManagePayment: undefined;
  AddCard: undefined;
  HealthProfile: undefined;
  InsuranceDetails: undefined;
  ReferEarn: undefined;
  Location: undefined;
  OrderStack: undefined;
};

export type OrderStackParamList = {
  Order: undefined;
  OrderDetails: {
    order: Order;
  };
  OrderRate: {
    order: Order;
  };
  OrderCancel: {
    order: Order;
  };
  OrderReturn: {
    order: Order;
  };
  OrderReturnOption: {
    order: Order;
  };
};

// Type helpers for navigation
export type ConsultingTabNavigationProp = import('@react-navigation/bottom-tabs').BottomTabNavigationProp<ConsultingTabParamList>;

export type HomeStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<HomeStackParamList>;

export type RootStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<RootStackParamList>;

export type ProfileStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<ProfileStackParamList>;

export type OrderStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<OrderStackParamList>;

export type EcommerceTabNavigationProp = import('@react-navigation/bottom-tabs').BottomTabNavigationProp<EcommerceTabParamList>;