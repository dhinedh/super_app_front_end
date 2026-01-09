import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
// @ts-ignore
import specialties from '../../../../static/json/specialties.json';
import { styles } from './SpecialtyCarouselStyles';

const SpecialtyCarousel = () => {
  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.item}>
      <Image source={{ uri: item.icon }} style={styles.icon} />
      <Text style={styles.label}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suggest Healers</Text>
      <FlatList
        data={specialties}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default SpecialtyCarousel;