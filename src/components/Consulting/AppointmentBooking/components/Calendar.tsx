import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {calendarStyles as styles} from './CalendarStyles';

interface CalendarProps {
  selectedDate: number;
  onDateSelect: (date: number) => void;
}

const Calendar: React.FC<CalendarProps> = ({selectedDate, onDateSelect}) => {
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const dates = Array.from({length: 30}, (_, i) => i + 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.navButton}>
          <Icon name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.monthText}>April 2025</Text>
        <TouchableOpacity style={styles.navButton}>
          <Icon name="chevron-forward" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.daysRow}>
        {days.map((day, index) => (
          <Text key={index} style={styles.dayLabel}>{day}</Text>
        ))}
      </View>

      <View style={styles.datesGrid}>
        {dates.map((date) => (
          <TouchableOpacity
            key={date}
            style={[styles.dateCell, date === selectedDate && styles.selectedDate]}
            onPress={() => onDateSelect(date)}>
            <Text style={[styles.dateText, date === selectedDate && styles.selectedDateText]}>
              {date}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Calendar;