import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './PhotosSectionStyles';

const PhotosSection = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Photos</Text>
      <View style={styles.photosGrid}>
        {[1, 2, 3].map((_, index) => (
          <View key={index} style={styles.photoPlaceholder}>
            <Icon name="image-outline" size={40} color="#999" />
          </View>
        ))}
      </View>
    </View>
  );
};

export default PhotosSection;