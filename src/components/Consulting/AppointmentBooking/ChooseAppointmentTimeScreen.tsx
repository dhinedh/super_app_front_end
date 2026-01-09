import React, {useState} from 'react';
import {View, Text, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Calendar from './components/Calendar';
import TimeSlot from './components/TimeSlot';
import {styles} from './AppointmentStyles';

const ChooseAppointmentTimeScreen = ({navigation}: any) => {
  const [selectedDate, setSelectedDate] = useState(7);
  const [selectedSlot, setSelectedSlot] = useState('02:00 PM - 02:30 PM');

  const timeSlots = [
    '02:00 PM - 02:30 PM',
    '02:00 PM - 02:30 PM',
    '02:00 PM - 02:30 PM',
    '02:00 PM - 02:30 PM',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Appointment Time</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />

        <Text style={styles.sectionTitle}>Consulting Slots</Text>

        <View style={styles.slotsContainer}>
          {timeSlots.map((slot, index) => (
            <TimeSlot
              key={index}
              time={slot}
              isSelected={selectedSlot === slot && index === 0}
              onSelect={() => setSelectedSlot(slot)}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.bookButton} // "Book a Session" button now navigates
onPress={() => navigation.navigate('PersonalHealthProfile')}>
          <Text style={styles.bookButtonText}>Book a Session</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButtonBottom}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChooseAppointmentTimeScreen;