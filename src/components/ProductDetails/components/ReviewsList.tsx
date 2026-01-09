import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const ReviewsList = () => {
  const reviews = [
    {
      id: 1,
      name: 'John Doe',
      date: 'Oct 01',
      comment:
        'Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes',
    },
    {
      id: 2,
      name: 'John Doe',
      date: 'Oct 01',
      comment:
        'Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes Lorem Ipsum Dummy Notes',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reviews</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>view all</Text>
        </TouchableOpacity>
      </View>

      {reviews.map(review => (
        <View key={review.id} style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewerInfo}>
              <View style={styles.reviewerAvatar}>
                <Text style={styles.avatarText}>😊</Text>
              </View>
              <Text style={styles.reviewerName}>{review.name}</Text>
            </View>
            <Text style={styles.reviewDate}>{review.date}</Text>
          </View>
          <Text style={styles.reviewText}>{review.comment}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  viewAllText: {
    fontSize: 14,
    color: '#1B4332',
    textDecorationLine: 'underline',
  },
  reviewCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reviewerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  reviewDate: {
    fontSize: 12,
    color: '#666666',
  },
  reviewText: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
  },
});

export default ReviewsList;