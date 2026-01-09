import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  priceBookContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#d0d0d0',
  },
  priceSection: {},
  priceLabel: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  bookButton: {
    backgroundColor: '#2d5f4d',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});