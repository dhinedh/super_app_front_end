import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#333' },
  content: { padding: 20, paddingBottom: 100 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 20 },
  label: { fontSize: 15, color: '#666', marginBottom: 8, marginTop: 15 },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 15,
  },
  row: { flexDirection: 'row', gap: 15 },
  halfInput: { flex: 1 },
  confirmButton: {
    backgroundColor: '#d4e8d4',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 40,
  },
  confirmButtonText: { fontSize: 16, fontWeight: '600', color: '#2d5f4d' },
});