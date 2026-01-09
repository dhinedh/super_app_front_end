import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProduct } from '../../../context/ProductContext';

const OriginSection = () => {
  const product = useProduct();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Country of Origin</Text>
      <Text style={styles.content}>{product.countryOfOrigin}</Text>

      <Text style={[styles.header, { marginTop: 12 }]}>Manufacturer / Marketer</Text>
      <Text style={styles.content}>{product.manufacturerAddress}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
    padding: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  header: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
});

export default OriginSection;
