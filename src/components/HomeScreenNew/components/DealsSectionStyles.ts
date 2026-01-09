import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  tagEmoji: {
    fontSize: 18,
  },
  showMore: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  dealsContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
});
