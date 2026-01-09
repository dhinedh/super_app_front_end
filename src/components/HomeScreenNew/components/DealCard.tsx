import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {styles} from './DealCardStyles';

interface DealCardProps {
  name: string;
  price: string;
  image: string;
  badge?: 'new' | 'verified' | 'hot';
}

const DealCard = ({name, price, image, badge}: DealCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const getBadgeColor = () => {
    switch (badge) {
      case 'new': return '#FF6B35';
      case 'verified': return '#52B788';
      case 'hot': return '#FF6B35';
      default: return '#52B788';
    }
  };

  return (
    <View style={styles.card}>
      {badge && (
        <View style={[styles.badge, {backgroundColor: getBadgeColor()}]}>
          <Text style={styles.badgeIcon}>
            {badge === 'verified' ? '✓' : '◉'}
          </Text>
        </View>
      )}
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
        <Text style={styles.cartIcon}>🛒</Text>
      </TouchableOpacity>
      <Text style={styles.productName}>{name}</Text>
      <Text style={styles.price}>C$ {price}</Text>
    </View>
  );
};

export default DealCard;
