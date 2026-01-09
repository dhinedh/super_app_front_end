/* src/screens/HomeScreen.tsx */
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
// import api from '../services/api';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../types/navigation';
import {StackNavigationProp} from '@react-navigation/stack';
import {CategoryRow} from './Sections/CategoryRow';
import {IconButtonsRow} from './Sections/IconButtonsRow';
import HomeScreenStyles from './HomeScreenStyles';
import {CompositeNavigationProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {EcommerceTabParamList} from '../../types/navigation';

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  discount?: number;
  image: string;
}

type HomeScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<EcommerceTabParamList, 'HomeTab'>,
  StackNavigationProp<RootStackParamList>
>;

export default function HomeScreen() {
  const [categories, setCategories] = useState<string[]>([
    'Category 1',
    'Category 2',
    'Category 3',
    'Category 4',
    'Category 5',
    'Category 6',
  ]);
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [popular, setPopular] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const renderProductItem = ({item}: {item: Product}) => (
    <TouchableOpacity style={HomeScreenStyles.productCard}>
      {item.discount && (
        <View style={HomeScreenStyles.discountBadge}>
          <Text style={HomeScreenStyles.discountText}>
            {item.discount}% off
          </Text>
        </View>
      )}
      <Image source={{uri: item.image}} style={HomeScreenStyles.productImage} />
      <Text style={HomeScreenStyles.productName}>{item.name}</Text>
      <Text style={HomeScreenStyles.productPrice}>C${item.price}</Text>
      <Text style={HomeScreenStyles.productRating}>
        {'★'.repeat(Math.floor(item.rating)) +
          '☆'.repeat(5 - Math.floor(item.rating))}
      </Text>
    </TouchableOpacity>
  );

  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={HomeScreenStyles.navContainer}>
      <ScrollView>
        <View style={HomeScreenStyles.scrollContainer}>
          {/* Pass navigation to IconButtonsRow */}
          <IconButtonsRow navigation={navigation} />
          <TextInput
            style={HomeScreenStyles.searchInput}
            placeholder="Search for products"
          />
          <CategoryRow />
          <View style={HomeScreenStyles.carouselPlaceholder}>
            {/* Replaced carousel image with a vector icon placeholder */}
            <View style={HomeScreenStyles.carouselIconContainer}>
              <Icon name="image-outline" size={80} color="#666" />
              <Text style={HomeScreenStyles.carouselPlaceholderText}>
                Banner Placeholder
              </Text>
            </View>
            <View style={HomeScreenStyles.carouselDots}>
              <View
                style={[HomeScreenStyles.dot, HomeScreenStyles.activeDot]}
              />
              <View style={HomeScreenStyles.dot} />
              <View style={HomeScreenStyles.dot} />
            </View>
          </View>
        </View>

        {/* Recommendations */}
        <View style={HomeScreenStyles.section}>
          <Text style={HomeScreenStyles.sectionTitle}>
            Recommendations for You
          </Text>
          <FlatList
            data={recommended}
            renderItem={renderProductItem}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Popular Products */}
        <View style={HomeScreenStyles.section}>
          <View style={HomeScreenStyles.sectionHeader}>
            <Text style={HomeScreenStyles.sectionTitle}>
              Popular Products (4.0+ Rating)
            </Text>
            {/* Removed navigation from VIEW ALL button */}
            <TouchableOpacity>
              <Text style={HomeScreenStyles.viewAll}>VIEW ALL</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={popular}
            renderItem={renderProductItem}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Recently Viewed Products */}
        <View style={HomeScreenStyles.section}>
          <Text style={HomeScreenStyles.sectionTitle}>
            Recently Viewed Products
          </Text>
          <FlatList
            data={recentlyViewed}
            renderItem={renderProductItem}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </ScrollView>
    </View>
  );
}