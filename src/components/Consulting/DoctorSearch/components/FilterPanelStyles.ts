import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  categoryContainer: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryScroll: {
    paddingHorizontal: 16,
  },
  categoryPill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#4a7c59',
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: '#4a7c59',
    borderColor: '#4a7c59',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4a7c59',
  },
  categoryTextActive: {
    color: '#fff',
  },
});