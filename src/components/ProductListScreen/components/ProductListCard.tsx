import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {styles} from './ProductListCardStyles';

interface ProductListCardProps {
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  rating: number;
  reviews: number;
  image: string;
}

const ProductListCard = ({
  name, price, originalPrice, discount, rating, reviews, image
}: ProductListCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View style={styles.card}>
      <TouchableOpacity 
        style={styles.favoriteButton}
        onPress={() => setIsFavorite(!isFavorite)}>
        <Text style={styles.heartIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
      
      <Image
        source={{uri: image}}
        style={styles.productImage}
        resizeMode="cover"
      />
      
      <TouchableOpacity style={styles.addToCartButton}>
        <Text style={styles.addToCartText}>Add To Cart</Text>
      </TouchableOpacity>
      
      <View style={styles.priceRow}>
        <Text style={styles.price}>${price}</Text>
        <Text style={styles.originalPrice}>${originalPrice}</Text>
      </View>
      
      <Text style={styles.discount}>{discount}</Text>
      <Text style={styles.productName}>{name}</Text>
      
      <View style={styles.ratingRow}>
        <Text style={styles.rating}>⭐ {rating}</Text>
        <Text style={styles.reviews}>({reviews})</Text>
      </View>
    </View>
  );
};

export default ProductListCard;