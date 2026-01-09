import React from 'react';
import {View, StyleSheet, Image, Text, TouchableOpacity} from 'react-native';

interface SlideshowProps {
  height?: number;
}

export const Slideshow = ({height = 300}: SlideshowProps) => {
  return (
    <View style={[styles.container, {height: height}]}>
      <Image
        style={styles.image}
        source={require('../../../assets/images/no-image.jpg')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'gray',
  },
  image: {
    width: 128,
    height: 128,
  },
});
