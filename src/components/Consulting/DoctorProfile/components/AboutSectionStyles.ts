import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#000',
    marginBottom: 14,
  },
  aboutGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  aboutColumn: {
    flex: 1,
  },
  aboutLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  aboutValue: {
    fontSize: 13,
    color: '#000',
    fontWeight: '500',
  },
});