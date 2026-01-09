import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import {styles} from './SocialButtonStyles';
import Icon from 'react-native-vector-icons/FontAwesome';

export default function SocialButtons() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.socialButton}>
        <Icon name="apple" size={24} color="#000000" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Icon name="google" size={24} color="#DB4437" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Icon name="facebook" size={24} color="#1877F2" />
      </TouchableOpacity>
    </View>
  );
}