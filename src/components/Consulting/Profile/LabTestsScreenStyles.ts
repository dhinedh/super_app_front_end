import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
    marginRight: 24,
  },
  content: { padding: 20, paddingBottom: 100 },
  recordsContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d0d0d0',
    padding: 15,
    marginBottom: 30,
  },
  uploadTitle: { fontSize: 15, color: '#333', marginBottom: 15 },
  confirmButton: {
    backgroundColor: '#d4e8d4',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  confirmButtonText: { fontSize: 16, fontWeight: '600', color: '#2d5f4d' },
});