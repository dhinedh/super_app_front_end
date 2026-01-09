import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './FilterHeaderStyles';

interface FilterHeaderProps {
  navigation: any;
}

const FilterHeader = ({ navigation }: FilterHeaderProps) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Filter</Text>
      <View style={styles.placeholder} />
    </View>
  );
};

export default FilterHeader;