import {Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {FlatList} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons';
import ordersData from '../../static/json/orders.json';
import productData from '../../static/json/productData.json';
import {Order, OrderStatus} from '../../types/order';
import {Product} from '../../types/product';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {OrderStackParamList} from '../../types/navigation';
import {OrderStyles} from './OrderStyles';

const orders: Order[] = ordersData.orders.map(order => ({
  ...order,
  status: order.status as OrderStatus,
}));

const OrderList = () => {
  return (
    <View style={OrderStyles.listContainer}>
      <FlatList
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => <OrderListItem order={item} />}
        contentContainerStyle={{paddingBottom: 112}}
        ListEmptyComponent={
          <Text style={OrderStyles.emptyText}>
            You don’t have any orders yet.
          </Text>
        }
      />
    </View>
  );
};

const OrderListItem = ({order}: {order: Order}) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<OrderStackParamList>>();

  const products: Product[] = productData.products;
  const product = products.find(p => p.id === order.productId);

  // If product id doesn't exist
  if (!product) {
    return null;
  }

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('OrderDetails', {order})}>
      <View style={OrderStyles.orderContainer}>
        <View style={OrderStyles.leftColumn}>
          <Icon name="image-outline" size={50} color="#666" />
          <Text># {order.id}</Text>
        </View>
        <View style={OrderStyles.middleColumn}>
          <Text>{product.name}</Text>
          {order.status === OrderStatus.Delivered && (
            <>
              <Text style={OrderStyles.statusDeliveredText}>Delivered on</Text>
            </>
          )}
          {order.status === OrderStatus.InProgress && (
            <>
              <Text style={OrderStyles.statusInProgressText}>In-Progress</Text>
            </>
          )}
          {order.status === OrderStatus.Cancelled && (
            <>
              <Text style={OrderStyles.statusCancelledText}>Cancelled</Text>
            </>
          )}
          <Text style={OrderStyles.productRating}>
            {'★'.repeat(Math.floor(product.ratingAverage)) +
              '☆'.repeat(5 - Math.floor(product.ratingAverage))}
          </Text>
          <Text style={OrderStyles.priceText}>C$ {product.offerPrice}</Text>
        </View>
        <View style={OrderStyles.rightColumn}>
          <Text>View Details</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default OrderList;
