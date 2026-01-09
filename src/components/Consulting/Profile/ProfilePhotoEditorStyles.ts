import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 30 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#d0d0d0',
    borderWidth: 2,
    borderColor: '#5a8f7b',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  cameraButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: -5,
    borderWidth: 2,
    borderColor: '#5a8f7b',
  },
});