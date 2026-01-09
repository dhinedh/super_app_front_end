import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';

interface PaymentMethodsProps {
  selectedPayment: string;
  onSelectPayment: (method: string) => void;
}

const PaymentMethods = ({
  selectedPayment,
  onSelectPayment,
}: PaymentMethodsProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment Methods</Text>

      <View style={styles.methodsCard}>
        {/* Card Payment */}
        <TouchableOpacity
          style={styles.methodRow}
          onPress={() => onSelectPayment('card')}>
          <View style={styles.radioOuter}>
            {selectedPayment === 'card' && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.methodText}>Debit / Credit Card</Text>
          <View style={styles.cardLogos}>
            <Image
              source={{
                uri: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg',
              }}
              style={styles.cardLogo}
            />
            <Image
              source={{
                uri: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
              }}
              style={styles.cardLogo}
            />
            <Image
              source={{
                uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg',
              }}
              style={styles.cardLogo}
            />
          </View>
        </TouchableOpacity>

        {/* BNPL */}
        <TouchableOpacity
          style={styles.methodRow}
          onPress={() => onSelectPayment('bnpl')}>
          <View style={styles.radioOuter}>
            {selectedPayment === 'bnpl' && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.methodText}>BNPL</Text>
        </TouchableOpacity>

        {/* Crypto */}
        <TouchableOpacity
          style={styles.methodRow}
          onPress={() => onSelectPayment('crypto')}>
          <View style={styles.radioOuter}>
            {selectedPayment === 'crypto' && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.methodText}>Crypto-currency</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 16,
  },
  methodsCard: {
    borderWidth: 2,
    borderColor: '#1B4332',
    borderRadius: 16,
    padding: 16,
    gap: 20,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#1B4332',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1B4332',
  },
  methodText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },
  cardLogos: {
    flexDirection: 'row',
    gap: 8,
  },
  cardLogo: {
    width: 40,
    height: 24,
    resizeMode: 'contain',
  },
});

export default PaymentMethods;