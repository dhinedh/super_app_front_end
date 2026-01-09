import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './VideoPlaceholderStyles';

interface VideoPlaceholderProps {
  large?: boolean;
}

const VideoPlaceholder = ({ large }: VideoPlaceholderProps) => {
  return (
    <View style={[styles.container, large ? styles.large : styles.small]}>
      <Icon name="image-outline" size={large ? 80 : 40} color="#999" />
    </View>
  );
};

export default VideoPlaceholder;