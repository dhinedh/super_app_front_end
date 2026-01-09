import {StyleSheet} from 'react-native';

export const timeSlotStyles = StyleSheet.create({
  slot: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
    marginBottom: 10,
  },
  selectedSlot: {
    backgroundColor: '#d4e8d4',
    borderWidth: 1,
    borderColor: '#2d5f4d',
  },
  slotText: {
    fontSize: 14,
    color: '#666',
  },
  selectedText: {
    color: '#2d5f4d',
    fontWeight: '600',
  },
});