import React, {useState} from 'react';
import {
  Pressable,
  Text,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface CustomCheckboxProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  style?: StyleProp<ViewStyle>;
}

export const CustomCheckbox = ({
  label,
  checked,
  onToggle,
  style,
}: CustomCheckboxProps) => {
  return (
    <Pressable onPress={onToggle} style={[styles.container, style]}>
      <Icon
        name={checked ? 'checkbox-outline' : 'square-outline'}
        size={24}
        color={checked ? '#000' : '#999'}
      />
      <Text style={[styles.label, style]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    marginLeft: 8,
  },
});
