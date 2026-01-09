import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';
import {styles} from '../components/Cart/CartStyles';
import AddressBar from '../components/Cart/components/AddressBar';
import CartItem from '../components/Cart/components/CartItem';
import CartBottomBar from '../components/Cart/components/CartBottomBar';

type CartNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

interface CartItemType {
  id: number;
  name: string;
  price: number;
  quantity: number;
  variant: string;
  image: string;
}

const CartScreen = () => {
  const navigation = useNavigation<CartNavigationProp>();
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemType[]>([
    {
      id: 1,
      name: 'Product Name',
      price: 200,
      quantity: 1,
      variant: 'XYZ',
      image: 'https://via.placeholder.com/80x80/F5F5F5/666666?text=Product',
    },
    {
      id: 2,
      name: 'Product Name',
      price: 200,
      quantity: 1,
      variant: 'XYZ',
      image: 'https://via.placeholder.com/80x80/F5F5F5/666666?text=Product',
    },
  ]);

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map(item => item.id));
    }
    setSelectAll(!selectAll);
  };

  const toggleSelectItem = (id: number) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const deleteItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    setSelectedItems(selectedItems.filter(itemId => itemId !== id));
  };

  const updateQuantity = (id: number, newQuantity: number) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id ? {...item, quantity: newQuantity} : item,
      ),
    );
  };

  const getTotalPrice = () => {
    return selectedItems.reduce((total, id) => {
      const item = cartItems.find(item => item.id === id);
      return total + (item ? item.price * item.quantity : 0);
    }, 0);
  };

  const handleCheckout = () => {
    navigation.navigate('Payment');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <View style={{width: 40}} />
      </View>

      {/* Address Bar */}
      <AddressBar />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        {cartItems.map(item => (
          <CartItem
            key={item.id}
            item={item}
            isSelected={selectedItems.includes(item.id)}
            onToggleSelect={() => toggleSelectItem(item.id)}
            onDelete={() => deleteItem(item.id)}
            onUpdateQuantity={newQuantity =>
              updateQuantity(item.id, newQuantity)
            }
          />
        ))}
      </ScrollView>

      {/* Bottom Bar */}
      <CartBottomBar
        selectAll={selectAll}
        onToggleSelectAll={toggleSelectAll}
        totalPrice={getTotalPrice()}
        onCheckout={handleCheckout}
      />
    </View>
  );
};

export default CartScreen;