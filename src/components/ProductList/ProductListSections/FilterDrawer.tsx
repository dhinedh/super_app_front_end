import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons';
import {HomeStackParamList} from '../../../types/navigation';
import {useNavigation} from '@react-navigation/native';
import ProductListStyles from '../ProductListStyles';

export const FilterDrawer = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <View style={ProductListStyles.filterDrawerContainer}>
      <View style={ProductListStyles.innerContainer}>
        <View style={ProductListStyles.section}>
          <TouchableOpacity style={ProductListStyles.option}>
            <Icon name="filter" size={20} />
            <Text style={ProductListStyles.label}>Sort</Text>
          </TouchableOpacity>
        </View>
        <View style={ProductListStyles.section}>
          <View style={ProductListStyles.divider}></View>
        </View>
        <View style={ProductListStyles.section}>
          <TouchableOpacity
            style={ProductListStyles.option}
            onPress={() => navigation.navigate('CategoryFilter')}>
            <Icon name="options-outline" size={20} />
            <Text style={ProductListStyles.label}>Filter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
