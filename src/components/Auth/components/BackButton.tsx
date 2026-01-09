import React from 'react';
import {TouchableOpacity, Image, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {styles} from './BackButtonStyles';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function BackButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.goBack()}>
      // Replace the Image with:
<Icon name="arrow-back" size={20} color="#2D5F3F" />
    </TouchableOpacity>
  );
}