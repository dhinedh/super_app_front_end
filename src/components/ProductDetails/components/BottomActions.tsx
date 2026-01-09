import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';

interface BottomActionsProps {
  product: any;
}

const BottomActions = ({product}: BottomActionsProps) => {
  const navigation = useNavigation();

  const handleAddToCart = () => {
    // Add to cart logic
    console.log('Added to cart:', product);
  };

  const handleBuyNow = () => {
    // Navigate to cart or checkout
    navigation.navigate('Cart' as never);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Text style={styles.icon}>🤍</Text>
        <Text style={styles.iconLabel}>Wish List</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconButton}>
        <Text style={styles.icon}>⭐</Text>
        <Text style={styles.iconLabel}>200+</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
        <Text style={styles.addToCartText}>Add To Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buyNowButton} onPress={handleBuyNow}>
        <Text style={styles.buyNowText}>Buy Now</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  icon: {
    fontSize: 20,
  },
  iconLabel: {
    fontSize: 10,
    color: '#666666',
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  addToCartText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B4332',
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#1B4332',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  buyNowText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default BottomActions;