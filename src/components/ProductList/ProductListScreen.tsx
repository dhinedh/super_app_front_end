import React from 'react';
import {FlatList, SafeAreaView} from 'react-native';
import {ProductListItem} from './ProductListSections/ProductListItem';
import {Product} from '../../types/product';
import productData from '../../static/json/productData.json';
import {FilterDrawer} from './ProductListSections/FilterDrawer';

const products: Product[] = productData.products;

export function ProductListScreen() {
  return (
    <SafeAreaView>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => <ProductListItem product={item} />}
        contentContainerStyle={{paddingBottom: 112}}
      />
      <FilterDrawer />
    </SafeAreaView>
  );
}
