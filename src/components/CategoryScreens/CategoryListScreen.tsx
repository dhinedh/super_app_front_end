import React, {useState} from 'react';
import {View, ScrollView, StatusBar} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {HomeStackParamList} from '../../types/navigation';
import {styles} from './CategoryListStyles';
import CategoryHeader from './components/CategoryHeader';
import BottomTabBar from '../HomeScreenNew/components/BottomTabBar';
import MainCategoryList from './components/MainCategoryList';
import SubCategoryGrid from './components/SubCategoryGrid';
import {categoryData} from './data/categoryData';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'CategoryList'>;

const CategoryListScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const navigation = useNavigation<NavigationProp>();

  const handleSubCategoryPress = (categoryName: string) => {
    navigation.navigate('ProductList', {
      categoryId: selectedCategory.toLowerCase(),
      categoryName: categoryName,
    });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <CategoryHeader 
        title="Category" 
        showFilter={false}
        onBack={handleBack}
      />

      <View style={styles.contentContainer}>
        <MainCategoryList
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <ScrollView
          style={styles.subCategoryContainer}
          showsVerticalScrollIndicator={false}>
          <SubCategoryGrid
            categories={categoryData[selectedCategory as keyof typeof categoryData] || []}
            onCategoryPress={handleSubCategoryPress}
          />
        </ScrollView>
      </View>

      <BottomTabBar />
    </View>
  );
};

export default CategoryListScreen;