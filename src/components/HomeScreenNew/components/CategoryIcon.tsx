import React from 'react';
import {TouchableOpacity, Text, View} from 'react-native';
import {styles} from './CategoryIconStyles';

interface CategoryIconProps {
  name: string;
  icon: string;
}

const CategoryIcon = ({name, icon}: CategoryIconProps) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
};

export default CategoryIcon;