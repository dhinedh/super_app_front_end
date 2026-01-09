import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfilePhotoEditor from './ProfilePhotoEditor';
import EditableField from './EditableField';
import AddButton from './AddButton';
import { styles } from './PersonalDetailsScreenStyles';

const PersonalDetailsScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <ProfilePhotoEditor />

        <EditableField label="Mobile number" value="+1-090-909-0990" />
        <EditableField label="Email address" value="JohnDoe@accenture.com" />

        <AddButton label="Preferred languages for consultation" />
        <AddButton label="Height/ Weigh/ Blood Group (optional)" large />
        <AddButton label="Known medical conditions" large />
        <AddButton label="Known allergies" large />

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default PersonalDetailsScreen;