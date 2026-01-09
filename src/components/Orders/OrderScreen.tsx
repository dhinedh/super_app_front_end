import {View} from 'react-native';
import React from 'react';
import {TextInput} from 'react-native-gesture-handler';
import OrderList from './OrderList';
import {OrderStyles} from './OrderStyles';

const OrderScreen = () => {
  return (
    <View style={OrderStyles.container}>
      <TextInput
        style={OrderStyles.searchInput}
        placeholder="Search for products"
      />
      <OrderList />
    </View>
  );
};

export default OrderScreen;
