import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './ChatHeaderStyles';

interface ChatHeaderProps {
  doctor: any;
  navigation: any;
  onOptionsPress: () => void;
}

const ChatHeader = ({ doctor, navigation, onOptionsPress }: ChatHeaderProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Icon name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.avatar} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{doctor?.name || 'Dr. John Kelly'}</Text>
        <Text style={styles.status}>03 Days Remaining</Text>
      </View>

      <TouchableOpacity onPress={onOptionsPress} style={styles.moreButton}>
        <Icon name="ellipsis-vertical" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  );
};

export default ChatHeader;