import {StyleSheet} from 'react-native';

export const calendarStyles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navButton: {
    padding: 8,
  },
  monthText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  dayLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 40,
    textAlign: 'center',
  },
  datesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dateCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  selectedDate: {
    backgroundColor: '#2d5f4d',
    borderRadius: 8,
  },
  dateText: {
    fontSize: 16,
    color: '#000',
  },
  selectedDateText: {
    color: '#fff',
    fontWeight: '700',
  },
});