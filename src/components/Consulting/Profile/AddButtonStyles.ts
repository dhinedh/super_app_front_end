import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: { fontSize: 15, color: '#333', marginBottom: 10 },
  largeButton: {
    height: 70,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  smallButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, marginBottom: 15 },
  smallButtonText: { fontSize: 15, color: '#333', marginLeft: 10 },
});