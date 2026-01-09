import {StyleSheet} from 'react-native';

const ButtonStyles = StyleSheet.create({
  primaryButtonContainer: {
    alignItems: 'center',
    backgroundColor: '#111',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 4,
  },

  primaryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  secondaryButtonContainer: {
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    width: 159,
    height: 39,
    borderWidth: 1,
    borderColor: '#111',
  },

  secondaryText: {
    color: '#111',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ButtonStyles;
