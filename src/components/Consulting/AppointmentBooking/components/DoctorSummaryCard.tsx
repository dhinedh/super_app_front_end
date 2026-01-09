import React from 'react';
import {View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {doctorSummaryCardStyles as styles} from './DoctorSummaryCardStyles';

interface DoctorSummaryCardProps {
  name: string;
  specialty: string;
  qualifications: string;
}

const DoctorSummaryCard: React.FC<DoctorSummaryCardProps> = ({
  name,
  specialty,
  qualifications,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Icon name="person-outline" size={50} color="#999" />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.row}>
          <MaterialCommunityIcons name="stethoscope" size={16} color="#2d5f4d" />
          <Text style={styles.specialty}>{specialty}</Text>
        </View>
        <View style={styles.row}>
          <Icon name="school" size={16} color="#2d5f4d" />
          <Text style={styles.qualifications}>{qualifications}</Text>
        </View>
      </View>
    </View>
  );
};

export default DoctorSummaryCard;