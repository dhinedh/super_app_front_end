import {StyleSheet, Dimensions} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const itemWidth = (screenWidth - 48) / 2;

export const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  largeContainer: {
    width: itemWidth,
    height: 120,
  },
  smallContainer: {
    width: itemWidth,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  largeIconContainer: {
    marginBottom: 8,
  },
  smallIconContainer: {
    marginBottom: 6,
  },
  largeIcon: {
    fontSize: 48,
  },
  smallIcon: {
    fontSize: 36,
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
    lineHeight: 16,
  },
});