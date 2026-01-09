import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {paymentMethodSelectorStyles as styles} from './PaymentMethodSelectorStyles';

interface PaymentMethodSelectorProps {
  selected: string;
  onSelect: (method: string) => void;
}

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  selected,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.methodRow}
        onPress={() => onSelect('credit_card')}>
        <View style={styles.radio}>
          {selected === 'credit_card' && <View style={styles.radioSelected} />}
        </View>
        <Text style={styles.methodText}>Credit Card</Text>
        <View style={styles.cardLogos}>
          <Text style={styles.cardLogo}>VISA</Text>
          <Text style={styles.cardLogo}>MC</Text>
          <Text style={styles.cardLogo}>INT</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.paymentButton}
        onPress={() => onSelect('apple_pay')}>
        <Text style={styles.paymentIcon}> Apple Pay</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.paymentButton}
        onPress={() => onSelect('google_pay')}>
        <Text style={styles.paymentIcon}>G Google Pay</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentMethodSelector;