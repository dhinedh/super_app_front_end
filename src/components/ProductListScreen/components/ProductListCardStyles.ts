
import {StyleSheet, Dimensions} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 36) / 2;

export const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    position: 'relative',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    zIndex: 1,
  },
  heartIcon: {
    fontSize: 16,
  },
  productImage: {
    width: '100%',
    height: 120,
    marginBottom: 8,
    borderRadius: 8,
  },
  addToCartButton: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  addToCartText: {
    color: '#1B4332',
    fontSize: 12,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  originalPrice: {
    fontSize: 14,
    color: '#999999',
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: 11,
    color: '#52B788',
    fontWeight: '600',
    marginBottom: 4,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '500',
  },
  reviews: {
    fontSize: 11,
    color: '#999999',
  },
});