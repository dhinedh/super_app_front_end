import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './LocationRowStyles';

const LocationRow = () => {
  return (
    <TouchableOpacity style={styles.locationRow}>
      <Text style={styles.label}>My Location</Text>
      <View style={styles.locationValue}>
        <Text style={styles.locationText}>Los Angeles, California</Text>
        <Icon name="chevron-forward" size={20} color="#999" />
      </View>
    </TouchableOpacity>
  );
};

export default LocationRow;