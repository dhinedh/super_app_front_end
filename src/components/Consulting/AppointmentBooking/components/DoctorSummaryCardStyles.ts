import {StyleSheet} from 'react-native';

export const doctorSummaryCardStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  qualifications: {
    fontSize: 13,
    color: '#666',
    marginLeft: 6,
  },
});