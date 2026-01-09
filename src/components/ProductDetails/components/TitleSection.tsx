import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useProduct } from '../../../context/ProductContext';

const TitleSection = () => {
  const product = useProduct();

  return (
    <View style={styles.container}>
      {/* Product Name */}
      <Text style={styles.title}>{product.name}</Text>

      {/* Ratings Row */}
      <View style={styles.ratingRow}>
        <Icon name="star" size={16} color="#FFD700" />
        <Text style={styles.ratingText}>{product.ratingAverage.toFixed(1)}</Text>
        <Text style={styles.reviewCountText}>({product.ratingCount} reviews)</Text>
      </View>
    </View>
  );
};

export default TitleSection;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '500',
  },
  reviewCountText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
});
