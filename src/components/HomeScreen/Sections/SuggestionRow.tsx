import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {HomeStackParamList} from '../../../types/navigation';
import {FlatList} from 'react-native-gesture-handler';

import suggestionData from '../../../static/json/suggestions.json';
import {Suggestion} from '../../../types/suggestion';

import productData from '../../../static/json/productData.json';
import {Product} from '../../../types/product';
import {useNavigation} from '@react-navigation/native';

type Props = {
  product: Product;
};

export const SuggestionCard = ({product}: Props) => {
  return (
    <View style={styles.container}>
      <Text>{product.name}</Text>
    </View>
  );
};

export const SuggestionRow = () => {
  const sampleProduct: Product = productData.products[0];
  const suggestionList: Suggestion[] = suggestionData.suggestions;

  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <FlatList
      data={suggestionList}
      horizontal
      keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      renderItem={({item}) => <SuggestionCard product={sampleProduct} />}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
