import React from 'react';
import {View, Image, Text} from 'react-native';
import {styles} from './SplashScreenStyles';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brandName}>Myherbalshop.ai</Text>
        <Text style={styles.tagline}>
          Your Trusted Hub for Holistic Wellness Solutions
        </Text>
      </View>
    </View>
  );
}