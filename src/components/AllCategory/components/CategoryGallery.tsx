import React from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AllCategoryStyle from '../AllCategoryStyle';

const NUM_COLUMNS = 5;

type CategoryItem = {
  id: string;
};

type CategorySectionProps = {
  title: string;
  images: CategoryItem[];
};

export function CategoryGallery({title, images}: CategorySectionProps) {
  const renderItem = ({item}: {item: CategoryItem}) => (
    <TouchableOpacity
      onPress={() => console.log('Pressed item:', item.id)}
      style={AllCategoryStyle.gridItem}>
      <View style={AllCategoryStyle.image}>
        <Icon name="image-outline" size={36} />
      </View>
      <Text style={AllCategoryStyle.imageText}>{item.id}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={AllCategoryStyle.categoryContainer}>
      <TouchableOpacity style={AllCategoryStyle.row}>
        <Text style={AllCategoryStyle.categoryTitle}>{title}</Text>
        <Icon name="chevron-forward-outline" size={20} />
      </TouchableOpacity>
      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={NUM_COLUMNS}
        scrollEnabled={false} // prevents scrolling inside FlatList
        contentContainerStyle={AllCategoryStyle.gridContainer}
      />
    </View>
  );
}
