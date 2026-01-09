import React, {useState} from 'react';
import {View, Text, TextInput, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import PhotoUpload from './components/PhotoUpload';
import styles from './TellUsMoreStyles';

const TellUsMoreScreen = ({navigation}: any) => {
  const [symptoms, setSymptoms] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleContinue = () => {
    navigation.navigate('ConsultationSummary');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.content} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Tell Us More</Text>
          <Text style={styles.subtitle}>
            Tell Us about your symptoms, condition or reason for booking.
          </Text>

          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={6}
            value={symptoms}
            onChangeText={setSymptoms}
            placeholder=""
          />

          <Text style={styles.photoLabel}>Add photos(optional)</Text>
          <PhotoUpload onPress={() => {}} />
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgreed(!agreed)}>
            <View style={[styles.checkbox, agreed && styles.checked]} />
            <Text style={styles.checkboxText}>
              By continuing, you consent and agree to Myherbalshop.ai's{'\n'}
              Privacy Notice and Terms of Use.{'\n'}
              <Text style={styles.link}>Read more.</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.continueButton} 
            onPress={handleContinue}>
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TellUsMoreScreen;