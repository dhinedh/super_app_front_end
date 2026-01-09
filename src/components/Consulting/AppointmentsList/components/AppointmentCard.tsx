import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './AppointmentCardStyles';

interface AppointmentCardProps {
  doctorName: string;
  time: string;
  status: 'upcoming' | 'past';
  onPress: () => void;
  onActionPress: () => void;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({
  doctorName,
  time,
  status,
  onPress,
  onActionPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.avatar}>
        <Icon name="person" size={32} color="#4A90A4" />
        <View style={styles.stethoscope}>
          <Icon name="medkit" size={12} color="#2d5f4d" />
        </View>
      </View>

      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.label}>Doctor's name</Text>
          <Text style={styles.value}>{doctorName}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Time</Text>
          <Text style={styles.value}>{time}</Text>
        </View>

        {status === 'upcoming' ? (
          <TouchableOpacity style={styles.changeButton} onPress={onActionPress}>
            <Text style={styles.changeText}>Change or reschedule appointment</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.doneButton}>
            <Text style={styles.doneText}>Done</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default AppointmentCard;