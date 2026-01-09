import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './DetailRowStyles';

interface DetailRowProps {
  icon: string;
  text: string;
}

const DetailRow = ({ icon, text }: DetailRowProps) => {
  const isIonicons = ['location-sharp'].includes(icon);
  return (
    <View style={styles.detailRow}>
      <View style={styles.iconBg}>
        {isIonicons ? (
          <Icon name={icon} size={16} color="#fff" />
        ) : (
          <MaterialCommunityIcons name={icon} size={16} color="#fff" />
        )}
      </View>
      <Text style={styles.detailText}>{text}</Text>
    </View>
  );
};

export default DetailRow;