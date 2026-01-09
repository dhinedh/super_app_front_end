import React, {useState} from 'react';
import {View, ScrollView, StatusBar} from 'react-native';
import {styles} from './ProductListStyles';
import CategoryHeader from '../CategoryScreens/components/CategoryHeader';
import LocationBar from './components/LocationBar';
import ProductGrid from './components/ProductGrid';
import FilterModal from './components/FilterModal';
import SortModal from './components/SortModal';
import BottomTabBar from '../HomeScreenNew/components/BottomTabBar';

const ProductListScreen = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <CategoryHeader
        title="Natural Health"
        showFilter
        onBack={() => {}}
        onFilterPress={() => setShowFilter(true)}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <LocationBar />
        <ProductGrid />
      </ScrollView>
      <BottomTabBar />

      <FilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApplyFilters={filters => {
          console.log('Applied filters:', filters);
        }}
      />
      <SortModal
        visible={showSort}
        onClose={() => setShowSort(false)}
        onApplySort={sortOption => {
          console.log('Applied sort:', sortOption);
        }}
      />
    </View>
  );
};

export default ProductListScreen;