import {Dimensions, StyleSheet} from 'react-native';

const NUM_COLUMNS = 5;
const ICON_SIZE = Dimensions.get('window').width / NUM_COLUMNS - 16;

const AllCategoryStyle = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  categoryContainer: {
    padding: 16,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gridContainer: {
    gap: 8,
  },
  gridItem: {
    margin: 4,
  },
  image: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: {
    paddingTop: 12,
    fontSize: 12,
    alignSelf: 'center',
  },
});

export default AllCategoryStyle;
