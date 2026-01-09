import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './SuccessModalStyles';

const SuccessModalScreen = ({navigation}: any) => {
  const handleClose = () => {
    // Navigate to AppointmentsList screen
    navigation.reset({
      index: 0,
      routes: [{name: 'AppointmentsList'}],
    });
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Icon name="close" size={26} color="#000" />
        </TouchableOpacity>

        <View style={styles.checkmarkCircle}>
          <Icon name="checkmark" size={45} color="#fff" />
        </View>

        <Text style={styles.title}>Confirmed</Text>

        <Text style={styles.message}>
          Please enter the chat five minutes in advance.{'\n'}
          If you want to change or cancel your reservation,{'\n'}
          please do so two hours in advance.
        </Text>

        <View style={styles.timeSection}>
          <Text style={styles.preferredLabel}>Preferred time:</Text>
          <Text style={styles.preferredTime}>
            1: 00 PM -2:00 PM, Monday{'\n'}
            Oct 27, 2025
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SuccessModalScreen;