import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import ProfileHeader from './components/ProfileHeader';
import DoctorInfo from './components/DoctorInfo';
import DetailRow from './components/DetailRow';
import PriceBookSection from './components/PriceBookSection';
import PhotosSection from './components/PhotosSection';
import AboutSection from './components/AboutSection';
import { styles } from './HealerProfileStyles';

const HealerProfileScreen = ({ navigation, route }: any) => {
  const doctor = route.params?.doctor || {
    name: 'Dr. Charlie Dettman',
    specialty: 'Neurologist',
    qualifications: 'M.A., M.Ed, MHC-LP',
    address: "Lorem Ipsum Road, Doctor's Housing Colony, New York, NY 10013",
    price: 'C$43',
    verified: true,
    ethnicity: 'French',
    experience: '08 Years',
    languages: 'English, French',
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader navigation={navigation} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <DoctorInfo doctor={doctor} />
        <DetailRow icon="school" text={doctor.qualifications} />
        <DetailRow icon="location-sharp" text={doctor.address} />
        <PriceBookSection price={doctor.price} />
        <PhotosSection />
        <AboutSection doctor={doctor} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HealerProfileScreen;