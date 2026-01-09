import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface HotSaleBannerProps {
  price: number;
  listPrice: number;
  discount: number;
  discountPercent: number;
  itemsLeft: number;
}

const HotSaleBanner = ({
  price,
  listPrice,
  discount,
  discountPercent,
  itemsLeft,
}: HotSaleBannerProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.hotSaleTag}>
          <Text style={styles.hotSaleText}>Hot Sale 🔥</Text>
        </View>
        <View style={styles.priceSection}>
          <Text style={styles.withOfferText}>With Offer</Text>
          <Text style={styles.offerPrice}>C$ {price}</Text>
          <View style={styles.saveBadge}>
            <Text style={styles.saveText}>
              You save: C${discount} ({discountPercent}%)
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.itemsLeftText}>{itemsLeft.toString().padStart(2, '0')} Items Left</Text>
        <View style={styles.listPriceContainer}>
          <Text style={styles.listPriceLabel}>List price</Text>
          <Text style={styles.listPrice}>C$ {listPrice}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#95D5B2',
    padding: 16,
  },
  leftSection: {
    flex: 1,
  },
  hotSaleTag: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  hotSaleText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  priceSection: {
    marginTop: 8,
  },
  withOfferText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  offerPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  saveBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  saveText: {
    fontSize: 10,
    color: '#1B4332',
    fontWeight: '600',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  itemsLeftText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  listPriceContainer: {
    marginTop: 8,
  },
  listPriceLabel: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  listPrice: {
    fontSize: 16,
    color: '#FFFFFF',
    textDecorationLine: 'line-through',
  },
});

export default HotSaleBanner;