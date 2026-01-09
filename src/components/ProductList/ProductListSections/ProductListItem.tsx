import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Product} from '../../../types/product';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {HomeStackParamList} from '../../../types/navigation';
import ProductListStyles from '../ProductListStyles';
import Icon from 'react-native-vector-icons/Ionicons';

type Props = {
  product: Product;
};

export const ProductListItem = ({product}: Props) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <TouchableOpacity
      style={ProductListStyles.listItemContainer}
      onPress={() => navigation.navigate('ProductDetails', {product})}>
      <View style={ProductListStyles.icon}>
        <Icon name="image-outline" size={32} />
      </View>
      <View style={ProductListStyles.textColumn}>
        <Text style={ProductListStyles.productTitleText} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={ProductListStyles.categoryText}>
          {product.categories[0].name}
        </Text>
        <View style={ProductListStyles.priceRow}>
          <Text style={ProductListStyles.priceText}>${product.offerPrice}</Text>
          {product.onSale && product.originalPrice && (
            <Text style={ProductListStyles.saleText} numberOfLines={1}>
              ${product.originalPrice}
            </Text>
          )}
        </View>
      </View>
      <View style={ProductListStyles.saleBubbleContainer}>
        {product.onSale ? (
          <View style={ProductListStyles.saleBubble}>
            <Text style={ProductListStyles.saleBubbleText}>
              {product.discountPercentage}%{'\n'}off
            </Text>
          </View>
        ) : (
          <View
            style={[
              ProductListStyles.saleBubble,
              ProductListStyles.invisibleBubble,
            ]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
