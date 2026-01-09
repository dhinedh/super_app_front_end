import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface CartBottomBarProps {
  selectAll: boolean;
  onToggleSelectAll: () => void;
  totalPrice: number;
  onCheckout: () => void;
}

const CartBottomBar = ({
  selectAll,
  onToggleSelectAll,
  totalPrice,
  onCheckout,
}: CartBottomBarProps) => {
  return (
    <View style={styles.bottomBar}>
      <TouchableOpacity 
        style={styles.selectAllContainer} 
        onPress={onToggleSelectAll}
        activeOpacity={0.7}>
        <View style={[styles.checkboxOuter, selectAll && styles.checkboxSelected]}>
          {selectAll && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.selectAllText}>Select All</Text>
      </TouchableOpacity>

      <Text style={styles.totalText}>
        Total <Text style={styles.totalAmount}>C${totalPrice}</Text>
      </Text>

      <TouchableOpacity 
        style={styles.checkoutButton} 
        onPress={onCheckout}
        activeOpacity={0.8}>
        <Text style={styles.checkoutText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 16,
  },
  selectAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkboxOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    borderColor: '#1B4332',
    backgroundColor: '#1B4332',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  selectAllText: {
    fontSize: 14,
    color: '#333333',
  },
  totalText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
  },
  checkoutButton: {
    backgroundColor: '#95D5B2',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 25,
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B4332',
  },
});

export default CartBottomBar;