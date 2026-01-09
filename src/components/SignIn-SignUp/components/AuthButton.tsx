/* src/components/AuthButton.tsx */
import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';

interface AuthButtonProps {
  title: string;
  onPress: () => void;
}

export default function AuthButton({title, onPress}: AuthButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
