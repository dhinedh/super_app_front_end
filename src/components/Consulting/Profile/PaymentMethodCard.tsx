import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './PaymentMethodCardStyles';

interface PaymentMethodCardProps {
  cardType: 'visa' | 'mastercard';
  lastFourDigits: string;
  expiryDate: string;
}

const PaymentMethodCard = ({ lastFourDigits, expiryDate }: PaymentMethodCardProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.cardInfo}>
        <View style={styles.logoContainer}>
          <Text style={styles.visaLogo}>VISA</Text>
        </View>
        <Text style={styles.cardNumber}>**** **** {lastFourDigits}</Text>
      </View>
      <Text style={styles.expiry}>{expiryDate}</Text>
    </View>
  );
};

export default PaymentMethodCard;