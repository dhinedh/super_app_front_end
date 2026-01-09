import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const SimilarProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Medicine',
      price: 200,
      discount: '20% OFF',
      image: 'https://via.placeholder.com/100x100/FFFFFF/1B4332?text=Product',
    },
    {
      id: 2,
      name: 'Organic rice',
      price: 200,
      discount: '20% OFF',
      image: 'https://via.placeholder.com/100x100/FFFFFF/1B4332?text=Product',
    },
    {
      id: 3,
      name: 'Organic rice',
      price: 200,
      discount: '20% OFF',
      image: 'https://via.placeholder.com/100x100/FFFFFF/1B4332?text=Product',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Similar Products</Text>
        <TouchableOpacity>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {products.map(product => (
          <View key={product.id} style={styles.productCard}>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discount}</Text>
            </View>
            <Image source={{uri: product.image}} style={styles.productImage} />
            <TouchableOpacity style={styles.wishlistIcon}>
              <Text>🤍</Text>
            </TouchableOpacity>
            <Text style={styles.productName}>{product.name}</Text>
            <View style={styles.footer}>
              <Text style={styles.price}>C$ {product.price}</Text>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  arrow: {
    fontSize: 20,
    color: '#333333',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  productCard: {
    width: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    position: 'relative',
  },
  discountBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 8,
    zIndex: 1,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  productImage: {
    width: 96,
    height: 96,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  wishlistIcon: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  productName: {
    fontSize: 12,
    color: '#333333',
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B4332',
  },
  addButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1B4332',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SimilarProducts;