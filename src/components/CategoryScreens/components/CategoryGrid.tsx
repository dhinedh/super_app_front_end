import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {HomeStackParamList} from '../../../types/navigation';
import {styles} from './CategoryGridStyles';
import CategoryItem from './CategoryItem';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;

const CategoryGrid = () => {
  const navigation = useNavigation<NavigationProp>();

  const mainCategories = [
    {name: 'Food', icon: '🍎', color: '#E8F5E9'},
    {name: 'Natural\nHealth', icon: '🌿', color: '#FFF9E6'},
    {name: 'Nutritional\nDrink', icon: '🥤', color: '#E3F2FD'},
    {name: 'Health\nHome', icon: '🏥', color: '#FCE4EC'},
    {name: 'Medicine', icon: '💊', color: '#F3E5F5'},
    {name: 'My Order', icon: '📦', color: '#E1F5FE'},
    {name: 'Spin & Win', icon: '🎰', color: '#FFF3E0'},
  ];

  const subCategories = [
    {name: 'Organic Grains\n& Rice', icon: '🌾'},
    {name: 'Organic Noodles\n& Pasta', icon: '🍝'},
    {name: 'Organic Sauces\n& Spices', icon: '🧂'},
    {name: 'Organic Dried\nFruits & Nuts', icon: '🥜'},
  ];

  const handleCategoryPress = (categoryName: string) => {
    navigation.navigate('ProductList', {
      categoryId: categoryName.toLowerCase().replace(/\n/g, '-'),
      categoryName: categoryName.replace(/\n/g, ' '),
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {mainCategories.map((cat, index) => (
          <TouchableOpacity 
            key={index}
            onPress={() => handleCategoryPress(cat.name)}
            activeOpacity={0.7}>
            <CategoryItem {...cat} isLarge />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.subGrid}>
        {subCategories.map((cat, index) => (
          <TouchableOpacity 
            key={index}
            onPress={() => handleCategoryPress(cat.name)}
            activeOpacity={0.7}>
            <CategoryItem {...cat} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default CategoryGrid;