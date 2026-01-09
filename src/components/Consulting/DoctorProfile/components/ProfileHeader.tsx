import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './ProfileHeaderStyles';

interface ProfileHeaderProps {
  navigation: any;
}

const ProfileHeader = ({ navigation }: ProfileHeaderProps) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={20} color="#000" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Healer Profile</Text>
      <View style={styles.placeholder} />
    </View>
  );
};

export default ProfileHeader;