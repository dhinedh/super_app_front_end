import React, {useState} from 'react';
import {View, Text, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import FormInput from './components/FormInput';
import GenderSelector from './components/GenderSelector';
import {newProfileStyles as styles} from './NewProfileStyles';

const NewProfileScreen = ({navigation}: any) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Male');
  const [mobile, setMobile] = useState('+1');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <FormInput label="First Name" value={firstName} onChangeText={setFirstName} />
        <FormInput label="Last Name" value={lastName} onChangeText={setLastName} />
        <FormInput label="Date of Birth" value={dob} onChangeText={setDob} />
        <GenderSelector selected={gender} onSelect={setGender} />
        <FormInput label="Mobile number" value={mobile} onChangeText={setMobile} />

        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => navigation.navigate('TellUsMore')}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NewProfileScreen;