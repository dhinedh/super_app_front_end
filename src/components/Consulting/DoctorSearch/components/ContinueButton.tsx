import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './ContinueButtonStyles';

interface ContinueButtonProps {
  onPress: () => void;
}

const ContinueButton = ({ onPress }: ContinueButtonProps) => {
  return (
    <TouchableOpacity style={styles.continueButton} onPress={onPress}>
      <Text style={styles.continueButtonText}>Continue</Text>
    </TouchableOpacity>
  );
};

export default ContinueButton;