import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './SortOptionsStyles';

interface SortOptionsProps {
  onSortPress?: () => void;
}

const SortOptions: React.FC<SortOptionsProps> = ({ onSortPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.sortButton} onPress={onSortPress}>
        <Icon name="swap-vertical" size={20} color="#666" />
        <Text style={styles.sortText}>Sort</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SortOptions;