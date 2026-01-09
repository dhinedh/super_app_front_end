import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './CreditCardDisplayStyles';

interface CreditCardDisplayProps {
  bankName: string;
  cardNumber: string;
  holderName: string;
  expiryDate: string;
}

const CreditCardDisplay = ({ bankName, cardNumber, holderName, expiryDate }: CreditCardDisplayProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.bankName}>{bankName}</Text>
        <Icon name="card" size={32} color="#fff" />
      </View>

      <Text style={styles.cardNumber}>{cardNumber}</Text>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.label}>Card Holder Name</Text>
          <Text style={styles.holderName}>{holderName}</Text>
        </View>
        <View>
          <Text style={styles.label}>Expired Date</Text>
          <Text style={styles.expiryDate}>{expiryDate}</Text>
        </View>
        <View style={styles.logoContainer}>
          <View style={[styles.circle, { backgroundColor: '#eb001b' }]} />
          <View style={[styles.circle, { backgroundColor: '#f79e1b', marginLeft: -12 }]} />
        </View>
      </View>
    </View>
  );
};

export default CreditCardDisplay;