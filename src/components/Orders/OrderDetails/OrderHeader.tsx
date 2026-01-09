import {Text, View} from 'react-native';
import React from 'react';
import {useOrder} from '../../../context/OrderContext';
import {OrderDetailsStyles} from './OrderDetails';

const OrderHeader = () => {
  const order = useOrder();
  return (
    <View style={OrderDetailsStyles.container}>
      <Text style={OrderDetailsStyles.title}>Order #{order.id ?? ''}</Text>
      <View style={OrderDetailsStyles.separator} />
    </View>
  );
};

export default OrderHeader;
