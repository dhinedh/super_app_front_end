import {StyleSheet} from 'react-native';

const CategoryFilterStyles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'flex-start',
  },

  checkboxList: {
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  checkboxSeparator: {
    height: 2,
    backgroundColor: '#DDD',
    width: '100%',
  },
  checkboxListItem: {
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  buttonWrapper: {
    alignSelf: 'center',
    paddingVertical: 40,
  },
});

export default CategoryFilterStyles;
