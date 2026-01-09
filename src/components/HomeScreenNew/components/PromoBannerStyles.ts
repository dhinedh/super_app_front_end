import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  bannerCard: {
    backgroundColor: '#2D5F3F',
    borderRadius: 20,
    padding: 20,
    height: 180,
    position: 'relative',
    overflow: 'hidden',
  },
  contentContainer: {
    zIndex: 1,
  },
  saleText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
    marginBottom: 4,
  },
  productName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  shopButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  productImage: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 180,
    height: 180,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    left: 20,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
    width: 24,
  },
});
