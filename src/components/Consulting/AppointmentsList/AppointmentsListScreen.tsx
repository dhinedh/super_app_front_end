import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import FilterTabs from './components/FilterTabs';
import AppointmentCard from './components/AppointmentCard';
import { styles } from './AppointmentsListStyles';

const AppointmentsListScreen = ({ navigation }: any) => {
  const [filter, setFilter] = useState<'all' | 'past' | 'upcoming'>('all');

  // Sample appointments data
  const appointments = [
    {
      id: 1,
      doctorName: 'Dr. Charlie Dettman',
      time: 'Oct 27, 2025 at 1:00 PM',
      status: 'upcoming' as const,
    },
    {
      id: 2,
      doctorName: 'Dr. Charlie Dettman',
      time: 'Oct 21, 2025 at 3:00 PM',
      status: 'past' as const,
    },
    {
      id: 3,
      doctorName: 'Dr. Charlie Dettman',
      time: 'Oct 21, 2025 at 3:00 PM',
      status: 'past' as const,
    },
    {
      id: 4,
      doctorName: 'Dr. Charlie Dettman',
      time: 'Oct 21, 2025 at 3:00 PM',
      status: 'past' as const,
    },
    {
      id: 5,
      doctorName: 'Dr. Charlie Dettman',
      time: 'Oct 21, 2025 at 3:00 PM',
      status: 'past' as const,
    },
  ];

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointment</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <FilterTabs selected={filter} onSelect={setFilter} />

        {filteredAppointments.map(appointment => (
          <AppointmentCard
            key={appointment.id}
            doctorName={appointment.doctorName}
            time={appointment.time}
            status={appointment.status}
            onPress={() => {
              // Navigate to appointment details
            }}
            onActionPress={() => {
              if (appointment.status === 'upcoming') {
                navigation.navigate('ChooseAppointmentTime');
              }
            }}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AppointmentsListScreen;