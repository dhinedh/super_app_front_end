import React, {useState} from 'react';
import {View, Text, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {consultationSummaryStyles as styles} from './ConsultationSummaryStyles';

const ConsultationSummaryScreen = ({navigation, route}: any) => {
  const [agreed, setAgreed] = useState(false);
  
  const appointment = route.params?.appointment || {
    doctor: 'Dr. Charlie Dettman',
    specialty: 'Neurologist',
    qualifications: 'M.A., M.Ed, MHC-LP',
    date: 'Oct 27, 2025 at 1:00 PM',
    price: 'C$43',
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Consultation Summary</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mainSection}>
          <View style={styles.doctorCard}>
            <View style={styles.avatar}>
              <Icon name="person-outline" size={50} color="#999" />
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{appointment.doctor}</Text>
              <View style={styles.iconRow}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons name="stethoscope" size={14} color="#2d5f4d" />
                </View>
                <Text style={styles.infoText}>{appointment.specialty}</Text>
              </View>
              <View style={styles.iconRow}>
                <View style={styles.iconCircle}>
                  <Icon name="school" size={14} color="#2d5f4d" />
                </View>
                <Text style={styles.infoText}>{appointment.qualifications}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.includesTitle}>Your consultation includes:</Text>
          <View style={styles.bulletList}>
            <View style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>Video, audio and chat consultation</Text>
            </View>
            <View style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>Unlimited 7 days free follow-up</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.label}>Time</Text>
            <Text style={styles.timeValue}>{appointment.date}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.changeButton}>
              <Text style={styles.changeButtonText}>Change or reschedule appointment</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.label}>Charges</Text>
            <Text style={styles.priceValue}>{appointment.price}</Text>
          </View>

          <View style={styles.divider} />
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
            style={styles.confirmButton}
            onPress={() => navigation.navigate('Payment')}>
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ConsultationSummaryScreen;