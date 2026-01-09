import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import {styles} from './PrimaryButtonStyles';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
}

export default function PrimaryButton({title, onPress}: PrimaryButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}