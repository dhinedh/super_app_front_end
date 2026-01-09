import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface ProductInfoProps {
  name: string;
  seller: string;
  rating: number;
  reviews: number;
}

const ProductInfo = ({name, seller, rating, reviews}: ProductInfoProps) => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
      stars += '⭐';
    }
    if (hasHalfStar) {
      stars += '⭐';
    }
    while (stars.length < 5) {
      stars += '☆';
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.productName}>{name}</Text>
      <View style={styles.ratingRow}>
        <Text style={styles.stars}>{renderStars(rating)}</Text>
        <Text style={styles.reviewCount}>{reviews}</Text>
      </View>
      <Text style={styles.sellerName}>{seller}</Text>

      {/* Dropdown Selector */}
      <TouchableOpacity style={styles.dropdown}>
        <Text style={styles.dropdownText}>Choose Weight/ Flavor/ Any Other</Text>
        <Text style={styles.dropdownIcon}>▼</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stars: {
    fontSize: 16,
    marginRight: 8,
  },
  reviewCount: {
    fontSize: 14,
    color: '#666666',
  },
  sellerName: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#666666',
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#666666',
  },
});

export default ProductInfo;