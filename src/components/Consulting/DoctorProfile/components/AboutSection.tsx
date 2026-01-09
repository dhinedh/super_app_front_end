import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './AboutSectionStyles';

interface AboutSectionProps {
  doctor: {
    ethnicity: string;
    experience: string;
    languages: string;
  };
}

const AboutSection = ({ doctor }: AboutSectionProps) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>About the Healer</Text>
      <View style={styles.aboutGrid}>
        <View style={styles.aboutColumn}>
          <Text style={styles.aboutLabel}>Ethnicity</Text>
          <Text style={styles.aboutValue}>{doctor.ethnicity}</Text>
        </View>
        <View style={styles.aboutColumn}>
          <Text style={styles.aboutLabel}>Years of Experience</Text>
          <Text style={styles.aboutValue}>{doctor.experience}</Text>
        </View>
        <View style={styles.aboutColumn}>
          <Text style={styles.aboutLabel}>Speaks</Text>
          <Text style={styles.aboutValue}>{doctor.languages}</Text>
        </View>
      </View>
    </View>
  );
};

export default AboutSection;