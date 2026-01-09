import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import {StackNavigationOptions} from '@react-navigation/stack';

export const StackNavbar = (
  title: string,
  showSearch: boolean = true,
  showCart: boolean = true,
  showBack: boolean = true,
): StackNavigationOptions => {
  return {
    headerTitle: title,
    headerTitleAlign: 'center',
    headerTitleStyle: styles.title,
    headerLeft: showBack
      ? ({onPress}) => (
          <TouchableOpacity style={styles.backButton} onPress={onPress}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )
      : undefined,
    headerRight: () => (
      <View style={styles.rightContainer}>
        {showSearch && (
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>🔍</Text>
          </TouchableOpacity>
        )}
        {showCart && (
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>🛒</Text>
          </TouchableOpacity>
        )}
      </View>
    ),
    headerStyle: {
      backgroundColor: '#FFFFFF',
      elevation: 0,
      shadowOpacity: 0,
      borderBottomWidth: 1,
      borderBottomColor: '#F0F0F0',
    },
  };
};

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#333333',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  iconButton: {
    padding: 8,
    marginHorizontal: 4,
  },
  icon: {
    fontSize: 20,
  },
});

export default StackNavbar;