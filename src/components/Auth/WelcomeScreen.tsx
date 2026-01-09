import React from 'react';
import {View, Text, Image} from 'react-native';
import {styles} from './WelcomeScreenStyles';
import WelcomeButtons from './components/WelcomeButtons';
import PaginationDots from './components/PaginationDots';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to{'\n'}Myherbalshop.ai</Text>
      
      <View style={styles.illustrationContainer}>
        <Image
          source={require('../../../assets/images/welcome-1.jpg')}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.description}>
        Welcome to the super app for wellness, connecting you with holistic
        healers and herbal vendors worldwide to create personalized wellness
        journeys tailored to your unique needs.
      </Text>

      <PaginationDots currentIndex={1} total={3} />
      <WelcomeButtons />
    </View>
  );
}