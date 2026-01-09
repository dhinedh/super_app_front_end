import React from 'react';
import {View, StyleSheet} from 'react-native';
import {FlatList, ScrollView} from 'react-native-gesture-handler';
import {CategoryGallery} from './components/CategoryGallery';
import AllCategoryStyle from './AllCategoryStyle';

// Hard coded categories
const categories = [
  {
    id: '1',
    title: 'Food',
    images: new Array(15).fill(null).map((_, i) => ({
      id: `food-${i}`,
    })),
  },
  {
    id: '2',
    title: 'Natural Health Products',
    images: new Array(15).fill(null).map((_, i) => ({
      id: `health-${i}`,
    })),
  },
  {
    id: '3',
    title: 'Non-Alcoholic Drinks',
    images: new Array(15).fill(null).map((_, i) => ({
      id: `na-drink-${i}`,
    })),
  },
];

export default function AllCategoryScreen() {
  return (
    <View style={AllCategoryStyle.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id.toString()} // Ensure the ID is a string
        renderItem={({item}) => (
          <CategoryGallery title={item.title} images={item.images} />
        )}
        contentContainerStyle={{paddingBottom: 100}}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
