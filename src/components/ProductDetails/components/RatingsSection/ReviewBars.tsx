import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Product} from '../../../../types/product';
import Icon from 'react-native-vector-icons/Ionicons';

type ReviewBarsProps = {
  product: Product;
};

const ReviewBars = ({product}: ReviewBarsProps) => {
  const totalReviews = Object.values(product.ratingsBreakdown).reduce(
    (sum, count) => sum + count,
    0,
  );

  const ratings: (1 | 2 | 3 | 4 | 5)[] = [5, 4, 3, 2, 1]; // Adds type safety, makes sure that ratings stay within range

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.titleText}>{product.ratingAverage}</Text>
        <Icon name="star-outline" color={'#FFB400'} size={20} />
      </View>
      <Text style={styles.subtitleText}>{product.reviews.length} Reviews</Text>

      {ratings.map(rating => {
        const count = product.ratingsBreakdown[rating] || 0;
        const percentage = totalReviews ? (count / totalReviews) * 100 : 0;

        return (
          <View key={rating} style={styles.barRow}>
            <Text style={styles.label}>{rating}</Text>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, {width: `${percentage}%`}]} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default ReviewBars;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  titleText: {
    fontSize: 20,
  },
  subtitleText: {
    fontSize: 14,
    color: '#777',
    padding: 4,
  },

  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    color: '#999',
  },
  barBackground: {
    flex: 1,
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 2,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  barFill: {
    height: '100%',
    backgroundColor: '#FFB400',
  },
  count: {
    width: 30,
    fontSize: 14,
    textAlign: 'right',
  },
});
