import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './FilterDropdownStyles';

interface FilterDropdownProps {
  label: string;
  showIcon?: boolean;
}

const FilterDropdown = ({ label, showIcon }: FilterDropdownProps) => {
  return (
    <View style={styles.section}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.dropdown}>
        <Text style={styles.dropdownPlaceholder}>Select multiple Options</Text>
        {showIcon && <Icon name="chevron-down" size={20} color="#999" />}
      </TouchableOpacity>
    </View>
  );
};

export default FilterDropdown;