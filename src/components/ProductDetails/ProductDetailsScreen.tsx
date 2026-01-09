import React, {useState} from 'react';
import {View, ScrollView, StatusBar} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {styles} from './ProductDetailsStyles';
import ImageCarousel from './components/ImageCarousel';
import HotSaleBanner from './components/HotSaleBanner';
import ProductInfo from './components/ProductInfo';
import DeliveryInfo from './components/DeliveryInfo';
import UsesDirections from './components/UsesDirections';
import RatingsSection from './components/RatingsSection';
import ReviewsList from './components/ReviewsList';
import RelatedPhotos from './components/RelatedPhotos';
import SimilarProducts from './components/SimilarProducts';
import BottomActions from './components/BottomActions';
import CategoryHeader from '../CategoryScreens/components/CategoryHeader';

const ProductDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages = [
    'https://via.placeholder.com/400x300/FFFFFF/1B4332?text=Product+Image+1',
    'https://via.placeholder.com/400x300/FFFFFF/1B4332?text=Product+Image+2',
    'https://via.placeholder.com/400x300/FFFFFF/1B4332?text=Product+Image+3',
  ];

  const product = {
    name: 'Lorem Ipsum Product Name',
    seller: 'Seller Name',
    rating: 4.5,
    reviews: 398,
    price: 399,
    listPrice: 499,
    discount: 100,
    discountPercent: 20,
    itemsLeft: 2,
    delivery: 'MH1_IT1',
    returnPolicy: '7 Days return policy',
    origin: 'CANADA',
    manufacturer: 'Lorem Ipsum Address, Toronto - M4C 1T1',
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <CategoryHeader
        title="Product Details"
        showFilter={false}
        onBack={() => navigation.goBack()}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <ImageCarousel
          images={productImages}
          selectedImage={selectedImage}
          onImageChange={setSelectedImage}
        />

        {/* Hot Sale Banner */}
        <HotSaleBanner
          price={product.price}
          listPrice={product.listPrice}
          discount={product.discount}
          discountPercent={product.discountPercent}
          itemsLeft={product.itemsLeft}
        />

        {/* Product Info */}
        <ProductInfo
          name={product.name}
          seller={product.seller}
          rating={product.rating}
          reviews={product.reviews}
        />

        {/* Delivery Info */}
        <DeliveryInfo
          delivery={product.delivery}
          returnPolicy={product.returnPolicy}
        />

        {/* Uses & Directions */}
        <UsesDirections
          origin={product.origin}
          manufacturer={product.manufacturer}
        />

        {/* Ratings Section */}
        <RatingsSection rating={product.rating} totalReviews={product.reviews} />

        {/* Reviews List */}
        <ReviewsList />

        {/* Related Photos */}
        <RelatedPhotos />

        {/* Similar Products */}
        <SimilarProducts />

        {/* Bottom spacing */}
        <View style={{height: 100}} />
      </ScrollView>

      {/* Bottom Actions */}
      <BottomActions product={product} />
    </View>
  );
};

export default ProductDetailsScreen;