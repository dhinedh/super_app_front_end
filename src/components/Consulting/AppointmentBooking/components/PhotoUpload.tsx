import React from 'react';
import {TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {photoUploadStyles as styles} from './PhotoUploadStyles';

interface PhotoUploadProps {
  onPress: () => void;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({onPress}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Icon name="add" size={32} color="#fff" />
    </TouchableOpacity>
  );
};

export default PhotoUpload;