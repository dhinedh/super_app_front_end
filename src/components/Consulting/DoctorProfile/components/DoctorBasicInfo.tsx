import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface DoctorBasicInfoProps {
  name: string;
  specialty: string;
  verified: boolean;
}

const DoctorBasicInfo: React.FC<DoctorBasicInfoProps> = ({
  name,
  specialty,
  verified,
}) => {
  return (
    <View style={styles.doctorInfo}>
      <Text style={styles.doctorName}>{name}</Text>
      
      <View style={styles.specialtyRow}>
        <View style={styles.specialtyBadge}>
          <MaterialCommunityIcons name="stethoscope" size={16} color="#4a7c59" />
        </View>
        <Text style={styles.specialty}>{specialty}</Text>
      </View>

      {verified && (
        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>Verified</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  doctorInfo: {
    alignItems: 'center',
  },
  doctorName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  specialtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  specialtyBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e8f0ed',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  specialty: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
  },
  verifiedBadge: {
    backgroundColor: '#4a7c59',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  verifiedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default DoctorBasicInfo;