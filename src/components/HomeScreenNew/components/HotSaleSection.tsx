import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {styles} from './HotSaleSectionStyles';
import ProductCard from './ProductCard';

const HotSaleSection = () => {
  const products = [
    {
      name: 'Ashwagandha',
      price: '200',
      originalPrice: '250',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200',
    },
    {
      name: 'Organic Rice',
      price: '200',
      originalPrice: '250',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200',
    },
    {
      name: 'Mixed Nuts',
      price: '200',
      originalPrice: '250',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1508736793122-f516e3ba5569?w=200',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Hot Sale </Text>
          <Text style={styles.fireEmoji}>🔥</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.showMore}>Show More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.productsContainer}>
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </ScrollView>
    </View>
  );
};

export default HotSaleSection;