import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
    paddingTop: 60,
    paddingRight: 20,
  },
  menu: {
    backgroundColor: '#fff',
    borderRadius: 8,
    alignSelf: 'flex-end',
    minWidth: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '400',
  },
  deleteText: {
    color: '#d32f2f',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
});