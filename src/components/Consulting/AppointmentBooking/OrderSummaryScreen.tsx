import React from 'react';
import {View, Text, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {orderSummaryStyles as styles} from './ordersummarystyles';

const OrderSummaryScreen = ({navigation, route}: any) => {
  const {cardNumber = '7863', expiryDate = '07/26'} = route.params || {};

  const handleConfirm = () => {
    navigation.navigate('SuccessModal');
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
          <View style={styles.summaryCard}>
            <Text style={styles.cardTitle}>Order summary</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>C$143</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount</Text>
              <Text style={styles.summaryValue}>C$100</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>C$43</Text>
            </View>
          </View>

          <Text style={styles.confirmTitle}>Please confirm and submit your order</Text>

          <View style={styles.paymentCard}>
            <View style={styles.paymentHeader}>
              <Text style={styles.paymentLabel}>Payment</Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardInfo}>
              <View style={styles.visaContainer}>
                <Text style={styles.visaText}>VISA</Text>
              </View>
              <Text style={styles.cardNumber}>**** **** {cardNumber}</Text>
              <Text style={styles.expiry}>{expiryDate}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderSummaryScreen;