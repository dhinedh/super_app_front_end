import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const AddCardScreen = () => {
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Add a new card</Text>

      <View style={styles.cardBox}>
        {/* Name */}
        <Text style={styles.label}>NAME ON CARD</Text>
        <TextInput
          style={styles.input}
          placeholder="Name on card"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />

        {/* Card Number */}
        <Text style={styles.label}>CARD NUMBER</Text>
        <View style={styles.cardInputRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="0000 0000 0000 0000"
            placeholderTextColor="#999"
            value={cardNumber}
            onChangeText={setCardNumber}
            keyboardType="number-pad"
          />
          <Icon name="card" size={24} color="#999" style={{ marginLeft: 8 }} />
        </View>

        {/* Expiry & CVV */}
        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>EXPIRY DATE</Text>
            <TextInput
              style={styles.input}
              placeholder="MM/YY"
              placeholderTextColor="#999"
              value={expiry}
              onChangeText={setExpiry}
              keyboardType="numbers-and-punctuation"
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>CVC/CVV</Text>
            <TextInput
              style={styles.input}
              placeholder="123"
              placeholderTextColor="#999"
              value={cvv}
              onChangeText={setCvv}
              keyboardType="number-pad"
              secureTextEntry
            />
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitText}>Add Card</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default AddCardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 20,
  },
  cardBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
    color: '#555',
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  cardInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  submitButton: {
    backgroundColor: 'black',
    padding: 16,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 30,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
