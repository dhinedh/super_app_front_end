import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  clearText: {
    fontSize: 14,
    color: '#4a7c59',
    fontWeight: '600',
  },
  specialtyList: {
    maxHeight: 400,
  },
  specialtyItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  specialtyItemActive: {
    backgroundColor: '#e8f0ed',
    borderColor: '#4a7c59',
  },
  specialtyText: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  specialtyTextActive: {
    color: '#4a7c59',
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#4a7c59',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  applyText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});