import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Product} from '../../../types/product';
import {useProduct} from '../../../context/ProductContext';

type ReviewRowProps = {
  name: string;
  text: string;
  date: string;
  profilePicture: string;
};

const ReviewRow = ({name, date, text, profilePicture}: ReviewRowProps) => {
  return (
    <View style={styles.reviewContainerRow}>
      <View style={styles.profilePicture} />
      <View style={styles.textColumn}>
        <View style={styles.reviewTitleContainer}>
          <Text style={styles.headerText}>{name}</Text>
          <Text style={styles.dateText}>{date}</Text>
        </View>
        <Text style={styles.bodyText}>{text}</Text>
      </View>
    </View>
  );
};

const ReviewsSection = () => {
  const product = useProduct();
  if (!product) return null;

  // Will be replaced by server side probably
  const topReviews = [...product.reviews]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Reviews</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.linkText}>view all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.reviewList}>
        {topReviews.map(review => (
          <ReviewRow
            key={review.id}
            name={review.name}
            text={review.text}
            date={review.date}
            profilePicture={review.profilePicture}
          />
        ))}
      </View>
    </View>
  );
};

export default ReviewsSection;

const styles = StyleSheet.create({
  // HEADER SECTION
  container: {
    marginVertical: 24,
  },
  headerRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  headerText: {
    fontSize: 18,
  },
  linkText: {
    color: 'blue',
    borderBottomColor: 'blue',
    borderBottomWidth: 0.75,
  },

  // REVIEW ROWS SECTION
  reviewList: {
    flex: 1,
  },
  reviewContainerRow: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderBottomColor: '#aaa',
    paddingVertical: 16,
    marginHorizontal: 12,
    borderBottomWidth: 1,
    flex: 1,
    flexDirection: 'row',
  },
  profilePicture: {
    width: 64,
    height: 64,
    borderRadius: 100,
    backgroundColor: '#eee',
  },

  textColumn: {
    paddingHorizontal: 24,
    marginRight: 4,
    flex: 1,
  },
  reviewTitleContainer: {
    paddingBottom: 4,
  },

  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 14,
    color: '#222',
    fontWeight: '200',
  },
  bodyText: {
    fontSize: 14,
    // lineHeight: 20,
  },
});
