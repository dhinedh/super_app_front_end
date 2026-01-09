import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

const CardForm = () => {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [securityCode, setSecurityCode] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add a New Card</Text>

      <View style={styles.formCard}>
        {/* Name on Card */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name on card</Text>
          <TextInput
            style={styles.input}
            placeholder="Name on card"
            placeholderTextColor="#CCCCCC"
            value={cardName}
            onChangeText={setCardName}
          />
        </View>

        {/* Card Number */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Card number</Text>
          <TextInput
            style={styles.input}
            placeholder="0000 0000 0000 0000"
            placeholderTextColor="#CCCCCC"
            value={cardNumber}
            onChangeText={setCardNumber}
            keyboardType="numeric"
            maxLength={19}
          />
        </View>

        {/* Expiry and Security */}
        <View style={styles.rowInputs}>
          <View style={[styles.inputGroup, {flex: 1}]}>
            <Text style={styles.label}>Expiry Date</Text>
            <TextInput
              style={styles.input}
              placeholder="mm/yy"
              placeholderTextColor="#CCCCCC"
              value={expiryDate}
              onChangeText={setExpiryDate}
              maxLength={5}
            />
          </View>

          <View style={[styles.inputGroup, {flex: 1}]}>
            <Text style={styles.label}>Security Code</Text>
            <TextInput
              style={styles.input}
              placeholder="123"
              placeholderTextColor="#CCCCCC"
              value={securityCode}
              onChangeText={setSecurityCode}
              keyboardType="numeric"
              maxLength={3}
              secureTextEntry
            />
          </View>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>+</Text>
          <Text style={styles.addText}>Add</Text>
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
  formCard: {
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderRadius: 16,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333333',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#1B4332',
    borderRadius: 25,
    paddingVertical: 12,
    gap: 8,
    marginTop: 8,
  },
  addIcon: {
    fontSize: 20,
    color: '#1B4332',
    fontWeight: 'bold',
  },
  addText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B4332',
  },
});

export default CardForm;