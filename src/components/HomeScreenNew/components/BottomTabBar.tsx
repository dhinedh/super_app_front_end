import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {useNavigation, useRoute, CommonActions} from '@react-navigation/native';
import {styles} from './BottomTabBarStyles';

const BottomTabBar = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Determine active tab from route
  const getActiveTab = () => {
    const routeName = route.name;
    
    if (routeName === 'HomeTab' || routeName === 'Home') return 'home';
    if (routeName === 'AllCategory') return 'category';
    if (routeName === 'Wallet') return 'wallet';
    if (routeName === 'ProfileTab') return 'profile';
    
    return 'home';
  };

  const activeTab = getActiveTab();

  const handleHomePress = () => {
    navigation.navigate('HomeTab' as never);
  };

  const handleCategoryPress = () => {
    // Fixed typo: AllCategory (not AlICategory)
    navigation.navigate('AllCategory' as never);
  };

  const handleCartPress = () => {
    // Navigate to Cart at root level
    navigation.dispatch(
      CommonActions.navigate({
        name: 'Cart',
      })
    );
  };

  const handleProfilePress = () => {
    navigation.navigate('ProfileTab' as never);
  };

  return (
    <View style={styles.container}>
      {/* Home Tab */}
      <TouchableOpacity 
        style={styles.tab}
        onPress={handleHomePress}
        activeOpacity={0.7}>
        <View style={activeTab === 'home' ? styles.activeTab : styles.inactiveTab}>
          <Text style={[styles.icon, activeTab === 'home' && styles.activeIcon]}>
            🏠
          </Text>
          {activeTab === 'home' && <Text style={styles.label}>Home</Text>}
        </View>
      </TouchableOpacity>

      {/* Category Tab */}
      <TouchableOpacity 
        style={styles.tab}
        onPress={handleCategoryPress}
        activeOpacity={0.7}>
        <View style={activeTab === 'category' ? styles.activeTab : styles.inactiveTab}>
          <Text style={[styles.icon, activeTab === 'category' && styles.activeIcon]}>
            📋
          </Text>
          {activeTab === 'category' && <Text style={styles.label}>Category</Text>}
        </View>
      </TouchableOpacity>

      {/* Cart Tab */}
      <TouchableOpacity 
        style={styles.tab}
        onPress={handleCartPress}
        activeOpacity={0.7}>
        <View style={styles.inactiveTab}>
          <Text style={styles.icon}>🛒</Text>
        </View>
      </TouchableOpacity>

      {/* Profile Tab */}
      <TouchableOpacity 
        style={styles.tab}
        onPress={handleProfilePress}
        activeOpacity={0.7}>
        <View style={activeTab === 'profile' ? styles.activeTab : styles.inactiveTab}>
          <Text style={[styles.icon, activeTab === 'profile' && styles.activeIcon]}>
            👤
          </Text>
          {activeTab === 'profile' && <Text style={styles.label}>Profile</Text>}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default BottomTabBar;