import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2b2b2b',
    borderRadius: 16,
    padding: 24,
    height: 200,
    justifyContent: 'space-between',
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bankName: { fontSize: 20, fontWeight: '600', color: '#fff' },
  cardNumber: { fontSize: 24, fontWeight: '500', color: '#fff', letterSpacing: 2 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  label: { fontSize: 11, color: '#ccc', marginBottom: 4 },
  holderName: { fontSize: 14, fontWeight: '500', color: '#fff' },
  expiryDate: { fontSize: 14, fontWeight: '500', color: '#fff' },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  circle: { width: 28, height: 28, borderRadius: 14 },
});