import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {styles} from './TopCategoriesStyles';
import CategoryIcon from './CategoryIcon';

const TopCategories = () => {
  const navigation = useNavigation();
  
  const categories = [
    {name: 'Food', icon: '🍎'},
    {name: 'Natural\nHealth', icon: '🌿'},
    {name: 'Nutritional\nDrink', icon: '🥤'},
    {name: 'Health\nHome', icon: '🏥'},
    {name: 'Medicine', icon: '💊'},
  ];

  const handleShowMore = () => {
    navigation.navigate('AllCategory' as never);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Top Categories</Text>
        <TouchableOpacity onPress={handleShowMore}>
          <Text style={styles.showMore}>Show More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}>
        {categories.map((cat, index) => (
          <CategoryIcon key={index} {...cat} />
        ))}
      </ScrollView>
    </View>
  );
};

export default TopCategories;