import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface RatingsSectionProps {
  rating: number;
  totalReviews: number;
}

const RatingsSection = ({rating, totalReviews}: RatingsSectionProps) => {
  const ratingBars = [
    {stars: 5, percentage: 100},
    {stars: 4, percentage: 75},
    {stars: 3, percentage: 50},
    {stars: 2, percentage: 25},
    {stars: 1, percentage: 10},
  ];

  return (
    <View style={styles.container}>
      {/* Accordion Header */}
      <TouchableOpacity style={styles.accordion}>
        <View style={styles.accordionHeader}>
          <Text style={styles.accordionIcon}>📝</Text>
          <Text style={styles.accordionTitle}>Rating & Reviews</Text>
        </View>
        <Text style={styles.accordionArrow}>▲</Text>
      </TouchableOpacity>

      {/* Ratings Summary */}
      <View style={styles.ratingsContent}>
        <View style={styles.ratingsSummary}>
          <Text style={styles.ratingStarIcon}>⭐</Text>
          <Text style={styles.ratingScore}>{rating}</Text>
        </View>
        <Text style={styles.totalReviews}>{totalReviews} Reviews</Text>

        {/* Rating Bars */}
        <View style={styles.ratingBars}>
          {ratingBars.map((item, index) => (
            <View key={index} style={styles.ratingBarRow}>
              <Text style={styles.ratingBarLabel}>{item.stars}</Text>
              <View style={styles.ratingBarContainer}>
                <View
                  style={[
                    styles.ratingBarFill,
                    {width: `${item.percentage}%`},
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  accordion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accordionIcon: {
    fontSize: 20,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  accordionArrow: {
    fontSize: 12,
    color: '#666666',
  },
  ratingsContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    alignItems: 'center',
  },
  ratingsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingStarIcon: {
    fontSize: 32,
  },
  ratingScore: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
  },
  totalReviews: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
    marginBottom: 16,
  },
  ratingBars: {
    width: '100%',
    gap: 8,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingBarLabel: {
    fontSize: 14,
    color: '#666666',
    width: 10,
  },
  ratingBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E5E5',
    borderRadius: 4,
  },
  ratingBarFill: {
    height: '100%',
    backgroundColor: '#FFA500',
    borderRadius: 4,
  },
});

export default RatingsSection;