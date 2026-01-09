import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import HealthRecordItem from './HealthRecordItem';
import UploadArea from './UploadArea';
import { styles } from './LabTestsScreenStyles';

const LabTestsScreen = ({ navigation }: any) => {
  const records = [
    { type: 'Healt Record', date: '2025/10/20' },
    { type: 'Lab Test', date: '2025/10/05' },
    { type: 'Lab Test', date: '2025/04/16' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lab Tests & Health Records</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.recordsContainer}>
          {records.map((record, index) => (
            <HealthRecordItem key={index} type={record.type} date={record.date} />
          ))}
        </View>

        <Text style={styles.uploadTitle}>Upload your new health records / lab tests</Text>
        <UploadArea />

        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default LabTestsScreen;