import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProduct } from '../../../context/ProductContext';
import Icon from 'react-native-vector-icons/Ionicons';

const DeliverySection = () => {
  const product = useProduct();

  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5); 
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <Icon name="truck-outline" size={20} color="#333" />
      <Text style={styles.text}>
        Delivery by <Text style={styles.date}>{getDeliveryDate()}</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 16,
    alignItems: 'center',
    gap: 6,
  },
  text: {
    fontSize: 14,
    color: '#333',
  },
  date: {
    fontWeight: 'bold',
  },
});

export default DeliverySection;
