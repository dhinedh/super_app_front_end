import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {styles} from './DealsSectionStyles';
import DealCard from './DealCard';

const DealsSection = () => {
  const deals = [
    {
      name: 'Hemp Seeds',
      price: '200',
      image: 'https://images.unsplash.com/photo-1605300991623-4a5c2f0e1d75?w=200',
      badge: 'new',
    },
    {
      name: 'Organic Grain',
      price: '200',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200',
      badge: 'verified',
    },
    {
      name: 'Cashew Nuts',
      price: '200',
      image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=200',
      badge: 'hot',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Deals you might like </Text>
          <Text style={styles.tagEmoji}>🏷️</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.showMore}>Show More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dealsContainer}>
        {deals.map((deal, index) => (
          <DealCard key={index} {...deal} />
        ))}
      </ScrollView>
    </View>
  );
};

export default DealsSection;