import React, {useState} from 'react';
import {View, Text, TextInput, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {paymentScreenStyles as styles} from './paymentScreenStyles';

const PaymentScreen = ({navigation}: any) => {
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [securityCode, setSecurityCode] = useState('');

  const handleConfirm = () => {
    navigation.navigate('OrderSummary', {
      cardNumber: cardNumber.slice(-4) || '7863',
      expiryDate: expiryDate || '07/26',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mainSection}>
          <Text style={styles.title}>Choose a payment method</Text>
          <Text style={styles.subtitle}>
            Please select a payment method most convenient to you.
          </Text>

          <TouchableOpacity
            style={styles.methodRow}
            onPress={() => setPaymentMethod('credit_card')}>
            <View style={styles.radio}>
              {paymentMethod === 'credit_card' && <View style={styles.radioSelected} />}
            </View>
            <Text style={styles.methodText}>Credit Card</Text>
            <View style={styles.cardLogos}>
              <View style={styles.visaLogo}>
                <Text style={styles.visaText}>VISA</Text>
              </View>
              <View style={styles.mastercardLogo}>
                <View style={styles.mcCircle1} />
                <View style={styles.mcCircle2} />
              </View>
              <View style={styles.interacLogo}>
                <Text style={styles.interacText}>interac</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentButton, paymentMethod === 'apple_pay' && styles.selectedPayment]}
            onPress={() => setPaymentMethod('apple_pay')}>
            <Icon name="logo-apple" size={20} color="#000" />
            <Text style={styles.paymentText}>Apple Pay</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentButton, paymentMethod === 'google_pay' && styles.selectedPayment]}
            onPress={() => setPaymentMethod('google_pay')}>
            <Text style={styles.googleG}>G</Text>
            <Text style={styles.paymentText}>Google Pay</Text>
          </TouchableOpacity>

          {paymentMethod === 'credit_card' && (
            <View style={styles.formSection}>
              <Text style={styles.label}>Name on card</Text>
              <TextInput style={styles.input} value={cardName} onChangeText={setCardName} placeholder="" />

              <Text style={styles.label}>Card number</Text>
              <TextInput style={styles.input} value={cardNumber} onChangeText={setCardNumber}
                keyboardType="numeric" maxLength={16} placeholder="" />

              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Expiry Date</Text>
                  <TextInput style={styles.input} value={expiryDate} onChangeText={setExpiryDate}
                    placeholder="" maxLength={5} />
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Security Code</Text>
                  <TextInput style={styles.input} value={securityCode} onChangeText={setSecurityCode}
                    keyboardType="numeric" maxLength={3} placeholder="" />
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmText}>Confirm and continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PaymentScreen;