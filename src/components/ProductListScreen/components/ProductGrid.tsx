import React from 'react';
import {View} from 'react-native';
import {styles} from './ProductGridStyles';
import ProductListCard from './ProductListCard';

interface ProductGridProps {
  category?: string;
  subCategory?: string;
}

const ProductGrid = ({category, subCategory}: ProductGridProps) => {
  const products = [
    {
      name: 'ASHWALIFE+',
      price: '29.98',
      originalPrice: '39.98',
      discount: '$10 OFF',
      rating: 5.0,
      reviews: 520,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200',
    },
    {
      name: 'ASHWALIFE+',
      price: '29.98',
      originalPrice: '39.98',
      discount: '$10 OFF',
      rating: 5.0,
      reviews: 1520,
      image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=200',
    },
    {
      name: 'ASHWALIFE+',
      price: '29.98',
      originalPrice: '39.98',
      discount: '$10 OFF',
      rating: 5.0,
      reviews: 1520,
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=200',
    },
    {
      name: 'ASHWALIFE+',
      price: '29.98',
      originalPrice: '39.98',
      discount: '$10 OFF',
      rating: 5.0,
      reviews: 1520,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200',
    },
  ];

  return (
    <View style={styles.container}>
      {products.map((product, index) => (
        <ProductListCard key={index} {...product} />
      ))}
    </View>
  );
};

export default ProductGrid;