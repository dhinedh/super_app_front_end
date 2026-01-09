import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {timeSlotStyles as styles} from './TimeSlotStyles';

interface TimeSlotProps {
  time: string;
  isSelected: boolean;
  onSelect: () => void;
}

const TimeSlot: React.FC<TimeSlotProps> = ({time, isSelected, onSelect}) => {
  return (
    <TouchableOpacity
      style={[styles.slot, isSelected && styles.selectedSlot]}
      onPress={onSelect}>
      <Text style={[styles.slotText, isSelected && styles.selectedText]}>
        {time}
      </Text>
    </TouchableOpacity>
  );
};

export default TimeSlot;