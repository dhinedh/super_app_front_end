import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const PriceDetails = () => {
  const [showCoupon, setShowCoupon] = useState(false);

  return (
    <View style={styles.container}>
      {!showCoupon && (
        <TouchableOpacity
          style={styles.couponButton}
          onPress={() => setShowCoupon(true)}>
          <Text style={styles.couponIcon}>🏷️</Text>
          <Text style={styles.couponText}>Apply Coupon</Text>
          <Text style={styles.couponArrow}>→</Text>
        </TouchableOpacity>
      )}

      <View style={styles.priceSection}>
        <Text style={styles.priceTitle}>Price Details</Text>

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Total</Text>
          <Text style={styles.priceValue}>C$ 200</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Offer</Text>
          <Text style={styles.discountValue}>-C$ 40</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Shipping Fee</Text>
          <Text style={styles.priceValue}>C$ 4</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>C$ 166</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
  couponButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  couponIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  couponText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  couponArrow: {
    fontSize: 18,
    color: '#666666',
  },
  priceSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  priceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  priceLabel: {
    fontSize: 16,
    color: '#333333',
  },
  priceValue: {
    fontSize: 16,
    color: '#333333',
  },
  discountValue: {
    fontSize: 16,
    color: '#FF6B6B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
});

export default PriceDetails;