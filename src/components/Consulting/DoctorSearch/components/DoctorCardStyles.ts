import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  doctorCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  doctorCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#e8e8e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  underline: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 8,
  },
  qualificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  qualifications: {
    fontSize: 13,
    color: '#888',
    fontWeight: '400',
  },
  separator: {
    fontSize: 13,
    color: '#d0d0d0',
    marginHorizontal: 8,
  },
  specialty: {
    fontSize: 13,
    color: '#888',
    fontWeight: '400',
  },
  distanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distance: {
    fontSize: 13,
    color: '#f5b841',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
});