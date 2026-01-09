import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, Pressable} from 'react-native';
import {PrimaryButton} from '../../../../common/Buttons/PrimaryButton';
import GlobalStyles from '../../../../../styles/GlobalStyles';
import RadioButton from '../../../../common/RadioButton';

const OrderReturnOptionScreen = () => {
  const [selectedMethod, setSelectedMethod] = useState<'bank' | 'wallet'>(
    'bank',
  );
  const [accountType, setAccountType] = useState<'savings' | 'current'>(
    'savings',
  );
  const [form, setForm] = useState({
    customerName: '',
    accountNumber: '',
    reAccountNumber: '',
    ifsc: '',
    bankName: '',
    branchName: '',
  });

  const handleInput = (key: keyof typeof form, value: string) => {
    setForm(prev => ({...prev, [key]: value}));
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Select a Refund Account</Text>

        <RadioButton
          label={'To Bank Account'}
          selected={selectedMethod === 'bank'}
          onPress={() => setSelectedMethod('bank')}
        />
        <RadioButton
          label={'Wallet'}
          selected={selectedMethod === 'wallet'}
          onPress={() => setSelectedMethod('wallet')}
        />
      </View>

      {selectedMethod === 'bank' && (
        <View style={styles.bankForm}>
          <TextInput
            style={GlobalStyles.input}
            placeholder="Customer Name (as per the bank records)*"
            value={form.customerName}
            onChangeText={text => handleInput('customerName', text)}
          />
          <TextInput
            style={GlobalStyles.input}
            placeholder="Account Number*"
            keyboardType="numeric"
            value={form.accountNumber}
            onChangeText={text => handleInput('accountNumber', text)}
          />
          <TextInput
            style={GlobalStyles.input}
            placeholder="Re-enter Account Number*"
            keyboardType="numeric"
            value={form.reAccountNumber}
            onChangeText={text => handleInput('reAccountNumber', text)}
          />
          <TextInput
            style={GlobalStyles.input}
            placeholder="Bank IFSC Code*"
            value={form.ifsc}
            onChangeText={text => handleInput('ifsc', text)}
          />
          <TextInput
            style={GlobalStyles.input}
            placeholder="Bank Name*"
            value={form.bankName}
            onChangeText={text => handleInput('bankName', text)}
          />
          <TextInput
            style={GlobalStyles.input}
            placeholder="Branch Name*"
            value={form.branchName}
            onChangeText={text => handleInput('branchName', text)}
          />

          <Text style={styles.accountTypeLabel}>Account Type</Text>

          <RadioButton
            label={'Savings Account'}
            selected={accountType === 'savings'}
            onPress={() => setAccountType('savings')}
          />
          <RadioButton
            label={'Current Account'}
            selected={accountType === 'current'}
            onPress={() => setAccountType('current')}
          />
        </View>
      )}

      <PrimaryButton buttonText="Return" />
    </View>
  );
};

export default OrderReturnOptionScreen;
const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#333',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#333',
  },
  radioLabel: {
    fontSize: 16,
    color: '#333',
  },
  bankForm: {
    marginTop: 24,
    marginBottom: 32,
  },
  accountTypeLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 16,
    marginBottom: 8,
  },
});
