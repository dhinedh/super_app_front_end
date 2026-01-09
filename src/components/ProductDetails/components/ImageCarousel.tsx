import React from 'react';
import {View, Image, StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

interface ImageCarouselProps {
  images: string[];
  selectedImage: number;
  onImageChange: (index: number) => void;
}

const ImageCarousel = ({
  images,
  selectedImage,
  onImageChange,
}: ImageCarouselProps) => {
  return (
    <View style={styles.container}>
      <Image source={{uri: images[selectedImage]}} style={styles.image} />
      <View style={styles.dotsContainer}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, selectedImage === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: width * 0.7,
    height: 200,
    resizeMode: 'contain',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9D9D9',
  },
  activeDot: {
    backgroundColor: '#1B4332',
    width: 24,
  },
});

export default ImageCarousel;