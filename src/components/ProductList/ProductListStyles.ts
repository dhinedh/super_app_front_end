import {StyleSheet} from 'react-native';
import Colors from '../../styles/Colors';

const ProductListStyles = StyleSheet.create({
  // LIST
  listItemContainer: {
    flexDirection: 'row',
    paddingVertical: 24,
    marginHorizontal: 28,

    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  icon: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productTitleText: {
    fontSize: 16,
  },
  categoryText: {
    fontSize: 12,
    color: '#888',
  },

  priceRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'flex-end',
  },

  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  saleText: {
    textDecorationLine: 'line-through',
  },

  textColumn: {
    paddingLeft: 16,
    paddingRight: 32,
    maxWidth: 260,
    gap: 4,
  },

  saleBubbleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  saleBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  invisibleBubble: {
    opacity: 0, // Ensures button still exists, is just hidden for spacing
  },
  saleBubbleText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 8,
    lineHeight: 10,
  },

  // FILTER
  filterDrawerContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    // Android shadow for drawer
    elevation: 10,
    // iOS shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: -2},
    shadowRadius: 6,
  },
  innerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 64,
    paddingHorizontal: 36,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  section: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  divider: {
    height: 24,
    width: 1,
    backgroundColor: '#AAA',
  },
});

export default ProductListStyles;
