import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoContainer: { flex: 1 },
  type: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 4 },
  date: { fontSize: 14, color: '#666' },
  actions: { alignItems: 'flex-end' },
  reviewText: { fontSize: 14, color: '#2d5f4d', textDecorationLine: 'underline', marginBottom: 4 },
  deleteText: { fontSize: 14, color: '#2d5f4d', textDecorationLine: 'underline' },
});