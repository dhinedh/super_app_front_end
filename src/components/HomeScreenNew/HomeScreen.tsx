import React from 'react';
import {View, ScrollView, StatusBar} from 'react-native';
import {styles} from './HomeScreenStyles';
import SearchHeader from './components/SearchHeader';
import PromoBanner from './components/PromoBanner';
import QuickActions from './components/QuickActions';
import TopCategories from './components/TopCategories';
import HotSaleSection from './components/HotSaleSection';
import DealsSection from './components/DealsSection';
import BottomTabBar from './components/BottomTabBar';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SearchHeader />
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        <PromoBanner />
        <QuickActions />
        <TopCategories />
        <HotSaleSection />
        <DealsSection />
      </ScrollView>
      <BottomTabBar />
    </View>
  );
};

export default HomeScreen;