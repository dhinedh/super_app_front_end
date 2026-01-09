import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../CategoryListStyles';

interface SubCategory {
  name: string;
  icon: string;
}

interface SubCategoryGridProps {
  categories: SubCategory[];
  onCategoryPress: (categoryName: string) => void;
}

const SubCategoryGrid = ({categories, onCategoryPress}: SubCategoryGridProps) => {
  return (
    <View style={styles.subCategoryGrid}>
      {categories.map((category, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.subCategoryCard}
          onPress={() => onCategoryPress(category.name)}>
          <View style={styles.subIconContainer}>
            <Text style={styles.subIcon}>{category.icon}</Text>
          </View>
          <Text style={styles.subCategoryName}>{category.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SubCategoryGrid;