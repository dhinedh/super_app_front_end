import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useOrder} from '../../../context/OrderContext';
import {Product} from '../../../types/product';
import productData from '../../../static/json/productData.json';
import Icon from 'react-native-vector-icons/Ionicons';
import {OrderDetailsStyles} from './OrderDetails';

const ProductSummaryCard = () => {
  const order = useOrder();
  const products: Product[] = productData.products;

  const product = products.find(p => p.id === order.productId);

  if (!product) return null;
  return (
    <View style={OrderDetailsStyles.summaryCard}>
      <View style={OrderDetailsStyles.leftColumn}>
        <Text style={OrderDetailsStyles.productName}>{product.name}</Text>
        <Text style={OrderDetailsStyles.productPrice}>
          C$ {product.offerPrice}
        </Text>
        <Text style={OrderDetailsStyles.weight}>
          Weight/ Flavor: <Text style={OrderDetailsStyles.weightValue}></Text>
        </Text>
        <View style={OrderDetailsStyles.quantityWrapper}>
          <Text style={OrderDetailsStyles.quantityText}>
            Qty:{' '}
            <Text style={OrderDetailsStyles.quantityValue}>
              {String(order.quantity).padStart(2, '0')}
            </Text>
          </Text>
        </View>
      </View>

      <View style={OrderDetailsStyles.rightColumn}>
        <Icon name="image-outline" size={40} color="#666" />
      </View>
    </View>
  );
};

export default ProductSummaryCard;
