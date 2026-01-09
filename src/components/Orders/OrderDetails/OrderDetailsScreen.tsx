import {StyleSheet, View} from 'react-native';
import React from 'react';
import OrderActions from './OrderActions';
import OrderTimeline from './OrderTimeline';
import ProductSummaryCard from './ProductSummaryCard';
import OrderHeader from './OrderHeader';
import {OrderProvider} from '../../../context/OrderContext';

import {RouteProp, useRoute} from '@react-navigation/native';
import {OrderStackParamList} from '../../../types/navigation';

type ProductDetailsRouteProp = RouteProp<OrderStackParamList, 'OrderDetails'>;

const OrderDetailsScreen = () => {
  const route = useRoute<ProductDetailsRouteProp>();
  const {order} = route.params;
  return (
    <OrderProvider order={order}>
      <View style={styles.container}>
        <View>
          {/* Order #*/}
          <OrderHeader />
          <ProductSummaryCard />
          <OrderTimeline />
        </View>
        <View>
          <OrderActions order={order} />
        </View>
      </View>
    </OrderProvider>
  );
};

export default OrderDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
});
