import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';

interface CartItemProps {
  item: {
    id: number;
    name: string;
    price: number;
    quantity: number;
    variant: string;
    image: string;
  };
  isSelected: boolean;
  onToggleSelect: () => void;
  onDelete: () => void;
  onUpdateQuantity: (quantity: number) => void;
}

const CartItem = ({
  item,
  isSelected,
  onToggleSelect,
  onDelete,
  onUpdateQuantity,
}: CartItemProps) => {
  return (
    <View style={styles.cartItem}>
      <TouchableOpacity style={styles.checkbox} onPress={onToggleSelect}>
        <View style={[styles.checkboxOuter, isSelected && styles.checkboxSelected]}>
          {isSelected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>

      <Image source={{uri: item.image}} style={styles.productImage} />

      <View style={styles.productInfo}>
        <View style={styles.productHeader}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>C$ {item.price}</Text>
        </View>
        <Text style={styles.productVariant}>
          Weight/ Flavor: <Text style={styles.variantValue}>{item.variant}</Text>
        </Text>
        <TouchableOpacity style={styles.quantitySelector}>
          <Text style={styles.quantityLabel}>Qty:</Text>
          <Text style={styles.quantityValue}>
            {item.quantity.toString().padStart(2, '0')}
          </Text>
          <Text style={styles.quantityArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 1,
    alignItems: 'flex-start',
    gap: 12,
  },
  checkbox: {
    paddingTop: 4,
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
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  productInfo: {
    flex: 1,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  productVariant: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 12,
  },
  variantValue: {
    fontWeight: '600',
    color: '#333333',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    gap: 8,
  },
  quantityLabel: {
    fontSize: 14,
    color: '#333333',
  },
  quantityValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  quantityArrow: {
    fontSize: 10,
    color: '#333333',
  },
  deleteButton: {
    paddingTop: 4,
  },
  deleteText: {
    fontSize: 14,
    color: '#FF6B6B',
    textDecorationLine: 'underline',
  },
});

export default CartItem;