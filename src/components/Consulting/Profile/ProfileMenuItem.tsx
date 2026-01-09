import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './ProfileMenuItemStyles';

interface MenuItemProps {
  item: {
    icon: string;
    label: string;
    screen: string;
    iconType?: string;
  };
  navigation: any;
}

const ProfileMenuItem = ({ item, navigation }: MenuItemProps) => {
  const IconComponent = item.iconType === 'MaterialCommunityIcons' ? MaterialCommunityIcons : Icon;

  return (
    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(item.screen)}>
      <IconComponent name={item.icon} size={24} color="#333" />
      <Text style={styles.menuText}>{item.label}</Text>
      <Icon name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );
};

export default ProfileMenuItem;