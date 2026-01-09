import {StyleSheet} from 'react-native';
import Colors from '../../styles/Colors';

export const OrderStyles = StyleSheet.create({
  // MAIN ORDER SCREEN
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    padding: 16,
    gap: 8,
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

  // LIST
  listContainer: {
    width: '100%',
  },
  orderContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,

    marginVertical: 4,
    height: 100,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  leftColumn: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  middleColumn: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    flex: 2,
    height: '100%',
  },
  rightColumn: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  emptyText: {
    fontSize: 14,
  },

  // LIST ITEM
  statusDeliveredText: {
    color: Colors.confirmed, // Green
  },
  statusInProgressText: {
    color: Colors.pending, // Yellow
  },
  statusCancelledText: {
    color: Colors.cancelled, // Red
  },
  priceText: {
    fontWeight: '500',
  },
  productRating: {
    fontSize: 12,
    color: '#000',
  },
  //
});
