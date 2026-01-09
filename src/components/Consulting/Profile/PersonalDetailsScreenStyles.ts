import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#333' },
  content: { padding: 20, paddingBottom: 100 },
  saveButton: {
    backgroundColor: '#d4e8d4',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: { fontSize: 16, fontWeight: '600', color: '#2d5f4d' },
  cancelButton: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#2d5f4d',
  },
  cancelButtonText: { fontSize: 16, fontWeight: '600', color: '#2d5f4d' },
});