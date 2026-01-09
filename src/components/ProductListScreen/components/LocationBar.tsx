import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from './LocationBarStyles';

interface LocationBarProps {
  onChangePress?: () => void;
}

const LocationBar = ({onChangePress}: LocationBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.locationInfo}>
        <Text style={styles.locationIcon}>📍</Text>
        <Text style={styles.locationText} numberOfLines={1}>
          Lorem Ipsum Palace, Work Tower...
        </Text>
      </View>
      <TouchableOpacity onPress={onChangePress}>
        <Text style={styles.changeButton}>Change</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LocationBar;