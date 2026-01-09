import React from 'react';
import {View, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const DoctorAvatar: React.FC = () => {
  return (
    <View style={styles.avatarContainer}>
      <Icon name="person-outline" size={80} color="#999" />
    </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e8e8e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
});

export default DoctorAvatar;