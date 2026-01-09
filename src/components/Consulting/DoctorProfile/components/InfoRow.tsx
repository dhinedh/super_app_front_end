import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface InfoRowProps {
  iconName: string;
  text: string;
}

const InfoRow: React.FC<InfoRowProps> = ({iconName, text}) => {
  return (
    <View style={styles.infoRow}>
      <View style={styles.iconCircle}>
        <Icon name={iconName} size={20} color="#4a7c59" />
      </View>
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e8f0ed',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    paddingTop: 6,
  },
});

export default InfoRow;