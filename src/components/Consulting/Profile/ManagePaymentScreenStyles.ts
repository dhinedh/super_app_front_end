import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#333' },
  content: { padding: 20 },
  paymentSection: { marginTop: 30 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  editText: {
    fontSize: 15,
    color: '#2d5f4d',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});