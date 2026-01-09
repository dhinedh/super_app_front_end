import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import PaymentMethodSelector from './PaymentMethodSelector';
import { styles } from './AddPaymentMethodScreenStyles';

const AddPaymentMethodScreen = ({ navigation }: any) => {
  const [selectedMethod, setSelectedMethod] = useState('card');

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
        <Text style={styles.sectionTitle}>Change a payment method</Text>

        <PaymentMethodSelector selectedMethod={selectedMethod} onSelect={setSelectedMethod} />

        <Text style={styles.label}>Name on card</Text>
        <TextInput style={styles.input} />

        <Text style={styles.label}>Card number</Text>
        <TextInput style={styles.input} keyboardType="number-pad" />

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Expiry Date</Text>
            <TextInput style={styles.input} placeholder="MM/YY" />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Security Code</Text>
            <TextInput style={styles.input} keyboardType="number-pad" maxLength={3} />
          </View>
        </View>

        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddPaymentMethodScreen;