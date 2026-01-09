import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './DoctorCardStyles';

interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  specialty: string;
  distance: string;
  price: string;
  isFavorite: boolean;
}

interface DoctorCardProps {
  doctor: Doctor;
  onPress?: () => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.doctorCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.doctorCardContent}>
        <View style={styles.avatarContainer}>
          <Icon name="person-outline" size={50} color="#999" />
        </View>

        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <View style={styles.underline} />
          <View style={styles.qualificationRow}>
            <Text style={styles.qualifications}>{doctor.qualifications}</Text>
            <Text style={styles.separator}>|</Text>
            <Text style={styles.specialty}>{doctor.specialty}</Text>
          </View>
          <View style={styles.distanceRow}>
            <Text style={styles.distance}>{doctor.distance}</Text>
            <Text style={styles.price}>{doctor.price}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DoctorCard;