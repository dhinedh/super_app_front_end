import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';
import {styles} from '../components/Payments/PaymentStyles'; // plural
import AddressBar from '../components/Cart/components/AddressBar';
import PriceDetails from '../components/Payments/components/PriceDetails'; // plural
import WalletSection from '../components/Payments/components/WalletSection'; // plural
import PaymentMethods from '../components/Payments/components/PaymentMethods';

type PaymentNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Payment'>;

const PaymentScreen = () => {
  const navigation = useNavigation<PaymentNavigationProp>();
  const [selectedPayment, setSelectedPayment] = useState('card');

  const handleProceed = () => {
    // Handle payment processing
    console.log('Processing payment with:', selectedPayment);
  };

  const handleAddCard = () => {
    navigation.navigate('AddCard');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <View style={{width: 40}} />
      </View>

      {/* Address Bar */}
      <AddressBar />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {/* Price Details */}
        <PriceDetails />

        {/* Wallet Section */}
        <WalletSection />

        {/* Payment Methods */}
        <PaymentMethods
          selectedPayment={selectedPayment}
          onSelectPayment={setSelectedPayment}
          onAddCard={handleAddCard}
        />
      </ScrollView>

      {/* Proceed Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
          <Text style={styles.proceedText}>Proceed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PaymentScreen;