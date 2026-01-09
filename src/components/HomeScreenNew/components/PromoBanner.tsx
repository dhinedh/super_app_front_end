
import React, {useState, useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {styles} from './PromoBannerStyles';

const banners = [
  {
    id: 1,
    title: 'ASHWALIFE+',
    sale: 'SALE UP TO 20%',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
  },
  {
    id: 2,
    title: 'ORGANIC HERBS',
    sale: 'SALE UP TO 30%',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=300',
  },
  {
    id: 3,
    title: 'WELLNESS PACK',
    sale: 'SALE UP TO 25%',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=300',
  },
];

const PromoBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.bannerCard}>
        <View style={styles.contentContainer}>
          <Text style={styles.saleText}>{banners[activeIndex].sale}</Text>
          <Text style={styles.productName}>{banners[activeIndex].title}</Text>
          <TouchableOpacity style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={{uri: banners[activeIndex].image}}
          style={styles.productImage}
          resizeMode="cover"
        />
        <View style={styles.dotsContainer}>
          {banners.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default PromoBanner;
