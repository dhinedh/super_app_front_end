import {StyleSheet} from 'react-native';

export const paymentMethodSelectorStyles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2d5f4d',
  },
  methodText: {
    fontSize: 15,
    color: '#000',
    flex: 1,
  },
  cardLogos: {
    flexDirection: 'row',
    gap: 8,
  },
  cardLogo: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  paymentButton: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  paymentIcon: {
    fontSize: 15,
    color: '#000',
    textAlign: 'center',
  },
});