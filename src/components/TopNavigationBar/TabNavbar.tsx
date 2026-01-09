import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  EcommerceTabParamList,
  RootStackParamList,
} from '../../types/navigation';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import ProfileIcon from './components/ProfileIcon';

// Custom Component-Based Header Style -> Implemented for more customization and control
export const TabNavbar = () => {
  const rootStackNavigation =
    useNavigation<StackNavigationProp<RootStackParamList>>();
  const tabNavigation =
    useNavigation<BottomTabNavigationProp<EcommerceTabParamList>>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.leftContainer}>
        {/* Replaced logo with a vector icon (you can customize this) */}
        <TouchableOpacity
          onPress={() => rootStackNavigation.navigate('ProfileStack')}>
          <ProfileIcon />
        </TouchableOpacity>
        <Text style={styles.title}>App_Name</Text>
      </View>
      <View style={styles.rightContainer}>
        <TouchableOpacity>
          <Icon name="location-outline" size={22} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Icon name="notifications-outline" size={22} color={'#555'} />
          <View style={styles.badge}>
            <Text style={styles.tabBadgeText}>1</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => rootStackNavigation.navigate('Cart')}>
          <Icon name="cart-outline" size={22} color={'#555'} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TabNavbar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 4,
    gap: 8,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 19,
    fontWeight: '300',
  },
  badge: {
    position: 'absolute',
    right: 10,
    top: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabBadgeText: {color: '#fff', fontSize: 12},
});
