import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useProduct} from '../../../context/ProductContext';

const PriceInfoSection = () => {
  const product = useProduct();

  const {offerPrice, originalPrice, discountPercentage, onSale, currency} =
    product;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Price Details</Text>

      <View style={styles.row}>
        {onSale ? (
          <>
            <Text style={styles.offerPrice}>
              {currency} {offerPrice?.toFixed(2)}
            </Text>
            <Text style={styles.originalPrice}>
              {currency} {originalPrice.toFixed(2)}
            </Text>
            {discountPercentage && (
              <Text style={styles.discount}>{discountPercentage}% off</Text>
            )}
          </>
        ) : (
          <Text style={styles.normalPrice}>
            {currency} {originalPrice.toFixed(2)}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 10,
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
    marginBottom: 6,
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offerPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E53935',
    marginRight: 10,
  },
  originalPrice: {
    fontSize: 15,
    textDecorationLine: 'line-through',
    color: '#888',
    marginRight: 10,
  },
  discount: {
    fontSize: 14,
    color: '#388E3C',
    fontWeight: '600',
  },
  normalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default PriceInfoSection;
