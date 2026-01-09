import {StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');
const LEFT_WIDTH = 145;
const PADDING = 16;
const GAP = 16;
const itemWidth = (width - LEFT_WIDTH - PADDING * 2 - GAP) / 2;

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFFFFF'},
  contentContainer: {flex: 1, flexDirection: 'row'},
  
  mainCategoryContainer: {
    width: LEFT_WIDTH,
    backgroundColor: '#FFFFFF',
    paddingTop: 8,
  },
  categoryItem: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 8,
    marginHorizontal: 8,
    borderRadius: 20,
    position: 'relative',
  },
  selectedCategory: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {marginBottom: 8},
  mainIcon: {fontSize: 40},
  categoryName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 18,
  },
  selectedCategoryName: {color: '#1A1A1A', fontWeight: '800'},
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: '30%',
    bottom: '30%',
    width: 4,
    backgroundColor: '#1c3f2fff',
    borderRadius: 2,
  },
  
  subCategoryContainer: {flex: 1, backgroundColor: '#F8F8F8', padding: PADDING},
  subCategoryGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: GAP},
  subCategoryCard: {
    width: itemWidth,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 140,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  subIconContainer: {marginBottom: 12},
  subIcon: {fontSize: 48},
  subCategoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 18,
  },
});