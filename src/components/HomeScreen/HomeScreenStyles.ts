import {StyleSheet} from 'react-native';

const HomeScreenStyles = StyleSheet.create({
  navContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
  },

  searchInput: {
    marginVertical: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    backgroundColor: '#f5f5f5',
    width: '100%',
  },

  carouselIconContainer: {
    width: '90%',
    height: 150,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselPlaceholderText: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  carouselPlaceholder: {
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
  },
  carouselImage: {
    width: '9%',
    height: 150,
    backgroundColor: '#ddd',
  },
  carouselDots: {
    flexDirection: 'row',
    marginTop: 5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: '#666',
  },

  section: {
    marginVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  viewAll: {
    fontSize: 14,
    color: '#007AFF',
  },
  productCard: {
    marginHorizontal: 10,
    width: 120,
    alignItems: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: 5,
    left: 5,
    backgroundColor: '#000',
    borderRadius: 10,
    padding: 5,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
  },
  productImage: {
    width: 100,
    height: 100,
    backgroundColor: '#ddd',
    marginBottom: 5,
  },
  productName: {
    fontSize: 14,
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
  },
  productRating: {
    fontSize: 12,
    color: '#FFD700',
  },
});

export default HomeScreenStyles;
