import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { RootState } from '../../../redux/store';
import { ConsultingTabParamList } from '../../../types/navigation';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './ConsultingHomeScreenStyles';

type Props = BottomTabScreenProps<ConsultingTabParamList, 'ConsultingHome'>;

const ConsultingHomeScreen = ({ navigation }: Props) => {
  const { user } = useSelector((state: RootState) => state.profile);

  const mockDoctors = [
    {
      id: '1',
      name: 'Dr. Charlie Dettman',
      qualifications: 'MA, M.Ed, MHC-LP',
      specialty: 'Neurologist',
      distance: '2.5 miles away',
      price: 'C$43',
      isFavorite: true,
      verified: true,
      ethnicity: 'French',
      experience: '08 Years',
      languages: 'English, French',
      address: "Lorem Ipsum Road, Doctor's Housing Colony, New York, NY 10013",
    },
    {
      id: '2',
      name: 'Dr. Charlie Dettman',
      qualifications: 'MA, M.Ed, MHC-LP',
      specialty: 'Neurologist',
      distance: '2.5 miles away',
      price: 'C$43',
      isFavorite: false,
      verified: true,
      ethnicity: 'French',
      experience: '08 Years',
      languages: 'English, French',
      address: "Lorem Ipsum Road, Doctor's Housing Colony, New York, NY 10013",
    },
  ];

  const handleDoctorPress = (doctor: any) => {
    (navigation as any).navigate('DoctorSearch', {
      screen: 'HealerProfile',
      params: { doctor }
    });
  };

  const handleBookAppointment = () => {
    // Navigate to Booking tab, which shows AppointmentsList as initial screen
    (navigation as any).navigate('Booking');
  };

  return (
    <View style={styles.container}>
      <View style={styles.greenBackground} />

      <View style={styles.whiteCard}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good Morning,</Text>
              <Text style={styles.name}>{user?.name ?? 'Jlaying'}</Text>
            </View>
            <TouchableOpacity style={styles.profileIcon}>
              <Icon name="person" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.helpText}>How can we help today?</Text>

          <TouchableOpacity 
            style={styles.bookButton}
            onPress={handleBookAppointment}
            activeOpacity={0.7}
          >
            <Text style={styles.bookButtonText}>Book appointment</Text>
          </TouchableOpacity>

          <View style={styles.suggestSection}>
            <Text style={styles.sectionTitle}>Suggest Healers</Text>
            <TouchableOpacity>
              <Text style={styles.moreLink}>More Healers</Text>
            </TouchableOpacity>
          </View>

          {mockDoctors.map(doctor => (
            <TouchableOpacity 
              key={doctor.id} 
              style={styles.doctorCard}
              onPress={() => handleDoctorPress(doctor)}
              activeOpacity={0.7}
            >
              <View style={styles.doctorCardContent}>
                <View style={styles.avatarContainer}>
                  <Icon name="person-outline" size={36} color="#5a8f7b" />
                </View>

                <View style={styles.doctorInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.doctorName}>{doctor.name}</Text>
                    <TouchableOpacity 
                      style={styles.favoriteButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        // Add favorite toggle logic here
                      }}
                    >
                      <Icon
                        name={doctor.isFavorite ? 'heart' : 'heart-outline'}
                        size={22}
                        color={doctor.isFavorite ? '#5a8f7b' : '#d0d0d0'}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.underline} />
                  <View style={styles.qualificationRow}>
                    <Text style={styles.qualifications}>{doctor.qualifications}</Text>
                    <Text style={styles.separator}>|</Text>
                    <Text style={styles.specialty}>{doctor.specialty}</Text>
                  </View>
                  <Text style={styles.distance}>{doctor.distance}</Text>
                </View>
              </View>

              <Text style={styles.price}>{doctor.price}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default ConsultingHomeScreen;