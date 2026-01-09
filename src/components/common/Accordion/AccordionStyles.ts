import {StyleSheet} from 'react-native';

const AccordionStyles = StyleSheet.create({
  container: {},

  // MAIN ACCORDION
  titleContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: '#000',
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  parent: {
    width: 200,
  },
  wrapper: {
    width: '100%',
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
  },

  // ACCORDION ITEM
  itemWrapper: {
    width: '100%',
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
  },
  itemAnimatedView: {
    width: '100%',
    overflow: 'hidden',
  },
});

export default AccordionStyles;
