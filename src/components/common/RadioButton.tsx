import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RadioButtonStyles from '../../styles/RadioButtonStyles';

type RadioButtonProps = {
  label: string;
  selected: boolean;
  onPress?: () => void;
};

const RadioButton = ({label, selected, onPress}: RadioButtonProps) => {
  return (
    <Pressable style={RadioButtonStyles.container} onPress={onPress}>
      <View style={RadioButtonStyles.radioOuter}>
        {selected && <View style={RadioButtonStyles.radioInner} />}
      </View>
      <Text style={RadioButtonStyles.label}>{label}</Text>
    </Pressable>
  );
};

export default RadioButton;
