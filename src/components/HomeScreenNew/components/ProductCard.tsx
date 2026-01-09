import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ProductCardProps {
  id?: string;
  name: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  rating?: number;
  reviews?: number;
  image: string;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  discount,
  rating,
  reviews,
  image,
}: ProductCardProps) => {
  const navigation = useNavigation<NavigationProp>();
  const [isFavorite, setIsFavorite] = useState(false);

  const handlePress = () => {
    navigation.navigate('ProductDetails', {
      productId: id || '1',
    });
  };

  const handleAddToCart = () => {
    // Add to cart logic
    console.log('Added to cart:', name);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => setIsFavorite(!isFavorite)}>
        <Text style={styles.heartIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      <Image source={{uri: image}} style={styles.productImage} resizeMode="cover" />

      <View style={styles.infoContainer}>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${price}</Text>
          {originalPrice && (
            <Text style={styles.originalPrice}>${originalPrice}</Text>
          )}
        </View>

        {discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discount}</Text>
          </View>
        )}

        <Text style={styles.productName} numberOfLines={2}>
          {name}
        </Text>

        {(rating !== undefined || reviews !== undefined) && (
          <View style={styles.ratingRow}>
            {rating !== undefined && (
              <Text style={styles.rating}>⭐ {rating.toFixed(1)}</Text>
            )}
            {reviews !== undefined && (
              <Text style={styles.reviews}>({reviews})</Text>
            )}
          </View>
        )}

        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Text style={styles.addButtonText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  heartIcon: {
    fontSize: 18,
  },
  productImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#F5F5F5',
  },
  infoContainer: {
    padding: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B4332',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999999',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#FFE5E5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF4444',
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    minHeight: 38,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
    marginRight: 4,
  },
  reviews: {
    fontSize: 12,
    color: '#666666',
  },
  addButton: {
    backgroundColor: '#1B4332',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ProductCard;