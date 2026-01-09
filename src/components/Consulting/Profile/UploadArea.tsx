import React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './UploadAreaStyles';

const UploadArea = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <Icon name="add-circle" size={50} color="#2d5f4d" />
    </TouchableOpacity>
  );
};

export default UploadArea;