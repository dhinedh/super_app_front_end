import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './PriceBookSectionStyles';

interface PriceBookSectionProps {
  price: string;
}

const PriceBookSection = ({ price }: PriceBookSectionProps) => {
  return (
    <View style={styles.priceBookContainer}>
      <View style={styles.priceSection}>
        <Text style={styles.priceLabel}>Price</Text>
        <Text style={styles.priceValue}>{price}</Text>
      </View>
      <TouchableOpacity style={styles.bookButton}>
        <Text style={styles.bookButtonText}>Book Online Session</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PriceBookSection;