import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {genderSelectorStyles as styles} from './GenderSelectorStyles';

interface GenderSelectorProps {
  selected: string;
  onSelect: (gender: string) => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({selected, onSelect}) => {
  const options = ['Male', 'Female', 'Other', "I don't want to disclose"];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Gender</Text>
      <View style={styles.optionsGrid}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.option,
              selected === option && styles.selectedOption,
            ]}
            onPress={() => onSelect(option)}>
            <Text
              style={[
                styles.optionText,
                selected === option && styles.selectedText,
              ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default GenderSelector;