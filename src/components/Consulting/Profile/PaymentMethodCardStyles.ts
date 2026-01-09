import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d0d0d0',
  },
  cardInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  logoContainer: { marginRight: 15 },
  visaLogo: { fontSize: 20, fontWeight: '700', color: '#1434cb', fontStyle: 'italic' },
  cardNumber: { fontSize: 15, color: '#333' },
  expiry: { fontSize: 15, color: '#666' },
});