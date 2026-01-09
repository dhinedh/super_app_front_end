import React from 'react';
import {View, TouchableOpacity, Text, Image} from 'react-native';
import {styles} from './TermsCheckboxStyles';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface TermsCheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

export default function TermsCheckbox({checked, onToggle}: TermsCheckboxProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.checkbox} onPress={onToggle}>
        {checked && (
          <Icon name="check" size={12} color="#52B788" />

        )}
      </TouchableOpacity>
      <Text style={styles.text}>
        I agree to the{' '}
        <Text style={styles.link}>terms & policy</Text>
      </Text>
    </View>
  );
}