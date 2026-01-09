import {StyleSheet} from 'react-native';
import Colors from '../../../styles/Colors';

export const OrderDetailsStyles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  // HEADER
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.primary,
  },
  separator: {
    marginTop: 8,
    height: 1,
    backgroundColor: Colors.secondary,
  },

  // PRODUCT SUMMARY
  summaryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
  },
  leftColumn: {
    flex: 1,
    gap: 8,
  },
  rightColumn: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  productName: {
    fontSize: 18,
    fontWeight: '500',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  weight: {
    fontSize: 14,
    color: '#333',
  },
  weightValue: {
    fontWeight: '700',
  },
  quantityWrapper: {
    backgroundColor: '#eee',
    borderRadius: 4,
    padding: 8,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  quantityText: {
    fontSize: 14,
  },
  quantityValue: {
    fontWeight: '700',
  },
  image: {
    width: 64,
    height: 64,
    resizeMode: 'cover',
  },
  // TIMELINE
  timelineContainer: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  dotColumn: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4CD964',
    marginTop: 3,
  },
  line: {
    position: 'absolute',
    top: 12,
    width: 2,
    height: 40,
    backgroundColor: '#4CD964',
  },
  textColumn: {
    marginLeft: 12,
  },
  timelineText: {
    fontWeight: '600',
    fontSize: 16,
  },
  timelineDate: {
    fontSize: 12,
    color: '#666',
  },

  // ACTIONS
  buttonContainer: {
    padding: 24,
    gap: 12,
  },
  policyText: {
    alignSelf: 'center',
    paddingTop: 8,
  },
  cancelledText: {
    alignSelf: 'center',
  },
});
