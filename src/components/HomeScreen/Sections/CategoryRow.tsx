import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import categories from '../../../static/json/categories.json';
import {FlatList} from 'react-native-gesture-handler';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {HomeStackParamList} from '../../../types/navigation';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const categoryData = Object.values(categories.categories);

type NavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'ProductList'
>;

export const CategoryRow = () => {
  const navigation = useNavigation<NavigationProp>();
  return (
    <FlatList
      horizontal
      scrollEnabled={false}
      data={categoryData}
      keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      renderItem={({item}) => (
        <TouchableOpacity
          style={styles.container}
          onPress={() => navigation.navigate('ProductList')}>
          <View style={styles.thumbnailIcon}>
            <Icon name="image-outline" size={36} color="#666" />
            <Text style={styles.thumbnailText}>{item.name}</Text>
          </View>
        </TouchableOpacity>
      )}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    // backgroundColor: 'red',
  },
  thumbnailIcon: {
    width: '100%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  thumbnailText: {
    fontSize: 8,
    textAlign: 'center',
  },
});
