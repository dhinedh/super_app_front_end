import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import ReviewBars from './ReviewBars';
import {useProduct} from '../../../../context/ProductContext';

const RatingsSection = () => {
  const product = useProduct();
  if (!product) return null;

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerText}>Ratings & Reviews</Text>
      </View>
      <ReviewBars product={product} />
    </View>
  );
};

export default RatingsSection;

const styles = StyleSheet.create({
  header: {
    borderBottomColor: '#000',
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerText: {
    fontSize: 18,
  },
});
