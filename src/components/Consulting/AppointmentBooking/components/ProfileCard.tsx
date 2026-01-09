import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {profileCardStyles as styles} from './ProfileCardStyles';

interface ProfileCardProps {
  name: string;
  subtitle: string;
  onPress: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({name, subtitle, onPress}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <Icon name="chevron-forward" size={24} color="#666" />
    </TouchableOpacity>
  );
};

export default ProfileCard;