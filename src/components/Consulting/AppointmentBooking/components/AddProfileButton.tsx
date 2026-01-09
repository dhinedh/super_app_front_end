import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface AddProfileButtonProps {
  title: string;
  onPress: () => void;
}

const AddProfileButton: React.FC<AddProfileButtonProps> = ({title, onPress}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Icon name="add-circle" size={24} color="#2d5f4d" />
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  text: {
    fontSize: 15,
    color: '#000',
    marginLeft: 12,
  },
});

export default AddProfileButton;    