import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  StackNavigationOptions,
  StackNavigationProp,
} from '@react-navigation/stack';
import {NativeStackNavbarStyle} from './NativeStackNavbarStyle';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../types/navigation';
import Icon from 'react-native-vector-icons/Ionicons';

type HeaderOptionsProps = {
  title?: string;
  centerTitle?: 'center' | 'left';
  tintColor?: string;
  backgroundColor?: string;
  headerBackButtonDisplayMode?: 'default' | 'minimal';
  showSearchIcon?: boolean;
  showCartIcon?: boolean;
  showNotificationIcon?: boolean;
  showFilterIcon?: boolean;
};

export function NativeStackNavbar({
  title = NativeStackNavbarStyle.title,
  tintColor = NativeStackNavbarStyle.tintColor,
  centerTitle = NativeStackNavbarStyle.centerTitle,
  backgroundColor = NativeStackNavbarStyle.backgroundColor,
  headerBackButtonDisplayMode = NativeStackNavbarStyle.headerBackButtonDisplayMode,
  showSearchIcon = NativeStackNavbarStyle.showSearchIcon,
  showCartIcon = NativeStackNavbarStyle.showCartIcon,
  showNotificationIcon = NativeStackNavbarStyle.showNotificationIcon,
  showFilterIcon = NativeStackNavbarStyle.showFilterIcon,
}: HeaderOptionsProps): StackNavigationOptions {
  return {
    headerTintColor: tintColor,
    headerTitle: title,
    headerTitleAlign: centerTitle ? 'center' : 'left',
    headerStyle: {
      backgroundColor,
    },
    headerBackButtonDisplayMode: headerBackButtonDisplayMode,
    headerRight: () => {
      const navigation =
        useNavigation<StackNavigationProp<RootStackParamList>>();

      return (
        <View style={styles.headerRightContainer}>
          {showSearchIcon && (
            <TouchableOpacity>
              <Icon name="search-outline" size={22} color={'#555'} />
            </TouchableOpacity>
          )}
          {showCartIcon && (
            <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
              <Icon name="cart-outline" size={22} color={'#555'} />
            </TouchableOpacity>
          )}
          {showNotificationIcon && (
            <TouchableOpacity>
              <Icon name="notifications-outline" size={22} color={'#555'} />
            </TouchableOpacity>
          )}
          {showFilterIcon && (
            <TouchableOpacity>
              <Icon
                name="filter"
                size={NativeStackNavbarStyle.filterIconSize}
                color={NativeStackNavbarStyle.filterIconColor}
              />
            </TouchableOpacity>
          )}
        </View>
      );
    },
  };
}

export default NativeStackNavbar;

const styles = StyleSheet.create({
  title: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 19,
    fontWeight: '300',
    marginBottom: 8,
    marginLeft: 8,
  },

  headerRightContainer: {flexDirection: 'row', gap: 12, paddingRight: 24},
});
