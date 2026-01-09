import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './ProfilePhotoEditorStyles';

const ProfilePhotoEditor = () => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <TouchableOpacity style={styles.cameraButton}>
          <Icon name="camera" size={20} color="#2d5f4d" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfilePhotoEditor;