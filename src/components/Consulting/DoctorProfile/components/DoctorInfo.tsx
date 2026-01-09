import React from 'react';
import { View, Text } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './DoctorInfoStyles';

interface DoctorInfoProps {
  doctor: {
    name: string;
    specialty: string;
    verified: boolean;
  };
}

const DoctorInfo = ({ doctor }: DoctorInfoProps) => {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.doctorName}>{doctor.name}</Text>
        <View style={styles.specialtyRow}>
          <View style={styles.specialtyIconBg}>
            <MaterialCommunityIcons name="stethoscope" size={12} color="#2d5f4d" />
          </View>
          <Text style={styles.specialtyText}>{doctor.specialty}</Text>
        </View>
        {doctor.verified && (
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default DoctorInfo;