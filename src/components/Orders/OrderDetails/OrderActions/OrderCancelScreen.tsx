import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import LargeDropdown from '../../../common/LargeDropdown';
import {TextInput} from 'react-native-gesture-handler';
import {PrimaryButton} from '../../../common/Buttons/PrimaryButton';

const cancelReasons = [
  'Wrong item received',
  'Product is damaged',
  'Changed my mind',
  'Item arrived late',
  'Other',
];

const OrderCancelScreen = () => {
  const [reason, setReason] = useState('');
  const [comment, setComment] = useState('');

  return (
    <View style={styles.container}>
      <View>
        <View>
          <Text style={styles.label}>Cancellation Reason</Text>
          <LargeDropdown
            placeholderText={'Select a Reason'}
            items={cancelReasons}
            onSelect={setReason}
          />
        </View>
        <View>
          <Text style={styles.label}>Write a Description (Optional)</Text>
          <TextInput
            style={styles.textArea}
            multiline
            placeholder="Enter the description"
            value={comment}
            onChangeText={setComment}
          />
        </View>
      </View>
      <PrimaryButton buttonText={'Return'}></PrimaryButton>
    </View>
  );
};

export default OrderCancelScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    paddingVertical: 12,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 4,
    minHeight: 120,
    padding: 12,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
});
