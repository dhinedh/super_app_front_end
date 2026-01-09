import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

const RelatedPhotos = () => {
  const photos = [
    'https://via.placeholder.com/80x80/E8F5E9/1B4332?text=1',
    'https://via.placeholder.com/80x80/E8F5E9/1B4332?text=2',
    'https://via.placeholder.com/80x80/E8F5E9/1B4332?text=3',
    'https://via.placeholder.com/80x80/E8F5E9/1B4332?text=4',
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Related Photos</Text>
      <View style={styles.photosContainer}>
        {photos.map((photo, index) => (
          <View key={index} style={styles.photoCard}>
            <Image source={{uri: photo}} style={styles.photo} />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  photosContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  photoCard: {
    width: 70,
    height: 70,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: {
    width: 50,
    height: 50,
  },
});

export default RelatedPhotos;