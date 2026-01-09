import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {styles} from '../CategoryListStyles';
import {mainCategories} from '../data/categoryData';

interface MainCategoryListProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const MainCategoryList = ({selectedCategory, onSelectCategory}: MainCategoryListProps) => {
  return (
    <ScrollView style={styles.mainCategoryContainer} showsVerticalScrollIndicator={false}>
      {mainCategories.map((category: { name: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; color: any; icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; }, index: React.Key | null | undefined) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.categoryItem,
            selectedCategory === category.name && styles.selectedCategory,
            {backgroundColor: category.color},
          ]}
          onPress={() => onSelectCategory(category.name)}>
          <View style={styles.iconContainer}>
            <Text style={styles.mainIcon}>{category.icon}</Text>
          </View>
          <Text
            style={[
              styles.categoryName,
              selectedCategory === category.name && styles.selectedCategoryName,
            ]}>
            {category.name}
          </Text>
          {selectedCategory === category.name && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default MainCategoryList;