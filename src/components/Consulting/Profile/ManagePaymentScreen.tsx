import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import CreditCardDisplay from './CreditCardDisplay';
import PaymentMethodCard from './PaymentMethodCard';
import { styles } from './ManagePaymentScreenStyles';

const ManagePaymentScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Method</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <CreditCardDisplay
          bankName="ADRBank"
          cardNumber="8763 2736 9873 0329"
          holderName="Jiaying Feng"
          expiryDate="10/28"
        />

        <View style={styles.paymentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Payment</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AddPaymentMethod')}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <PaymentMethodCard
            cardType="visa"
            lastFourDigits="7863"
            expiryDate="07/26"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default ManagePaymentScreen;