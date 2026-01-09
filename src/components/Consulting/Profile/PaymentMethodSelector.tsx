import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './PaymentMethodSelectorStyles';

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  onSelect: (method: string) => void;
}

const PaymentMethodSelector = ({ selectedMethod, onSelect }: PaymentMethodSelectorProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.option} onPress={() => onSelect('card')}>
        <View style={styles.radioOuter}>
          {selectedMethod === 'card' && <View style={styles.radioInner} />}
        </View>
        <Text style={styles.optionText}>Credit Card</Text>
        <View style={styles.logos}>
          <Text style={styles.visaLogo}>VISA</Text>
          <View style={styles.mastercardContainer}>
            <View style={[styles.circle, { backgroundColor: '#eb001b' }]} />
            <View style={[styles.circle, { backgroundColor: '#f79e1b', marginLeft: -8 }]} />
          </View>
          <Text style={styles.interacLogo}>Interac</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.payButton} onPress={() => onSelect('apple')}>
        <Icon name="logo-apple" size={20} color="#000" />
        <Text style={styles.payButtonText}>Apple Pay</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.payButton} onPress={() => onSelect('google')}>
        <MaterialCommunityIcons name="google" size={20} color="#4285f4" />
        <Text style={styles.payButtonText}>Google Pay</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentMethodSelector;