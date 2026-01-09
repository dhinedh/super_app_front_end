import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  iconBg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#2d5f4d',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detailText: {
    flex: 1,
    fontSize: 13,
    color: '#757575',
    lineHeight: 18,
    paddingTop: 6,
  },
});