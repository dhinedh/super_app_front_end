import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './AddButtonStyles';

interface AddButtonProps {
  label: string;
  large?: boolean;
  onPress?: () => void;
}

const AddButton = ({ label, large, onPress }: AddButtonProps) => {
  if (large) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
        <TouchableOpacity style={styles.largeButton} onPress={onPress}>
          <Icon name="add-circle" size={36} color="#2d5f4d" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.smallButton} onPress={onPress}>
      <Icon name="add-circle" size={28} color="#2d5f4d" />
      <Text style={styles.smallButtonText}>{label}</Text>
    </TouchableOpacity>
  );
};

export default AddButton;