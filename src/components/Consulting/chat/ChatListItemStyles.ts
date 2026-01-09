import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#d0d0d0',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  credentials: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  specialty: {
    fontSize: 13,
    color: '#999',
  },
  actionContainer: {
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: '#2d5f4d',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#2d5f4d',
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 20,
  },
  secondaryBtnText: {
    color: '#2d5f4d',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
});