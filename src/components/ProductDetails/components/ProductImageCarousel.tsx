import React from 'react';
import { View, Image, FlatList, StyleSheet, Dimensions } from 'react-native';
import { useProduct } from '../../../context/ProductContext';

const screenWidth = Dimensions.get('window').width;

const ProductImageCarousel = () => {
  const product = useProduct();

  const imageUrls: string[] = product?.images?.map(img => img.url) || [];

  const renderItem = ({ item }: { item: string }) => (
    <Image
      source={{ uri: item }}
      style={styles.image}
      defaultSource={require('../../../../assets/images/no-image.jpg')}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={imageUrls.length ? imageUrls : ['https://example.com/no-image.jpg']} 
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item}-${index}`}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: 280,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  image: {
    width: screenWidth,
    height: 280,
    resizeMode: 'contain',
  },
});

export default ProductImageCarousel;
