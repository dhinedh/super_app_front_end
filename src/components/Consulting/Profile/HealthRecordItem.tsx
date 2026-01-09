import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './HealthRecordItemStyles';

interface HealthRecordItemProps {
  type: string;
  date: string;
}

const HealthRecordItem = ({ type, date }: HealthRecordItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.type}>{type}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity>
          <Text style={styles.reviewText}>Review</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HealthRecordItem;