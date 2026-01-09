import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LargeDropdown from '../../../../common/LargeDropdown';
import {PrimaryButton} from '../../../../common/Buttons/PrimaryButton';
import {Product} from '../../../../../types/product';
import productData from '../../../../../static/json/productData.json';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {OrderStackParamList} from '../../../../../types/navigation';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

const returnReasons = [
  'Wrong item received',
  'Product is damaged',
  'Changed my mind',
  'Item arrived late',
  'Other',
];

type OrderDetailsRouteProp = RouteProp<OrderStackParamList, 'OrderReturn'>;

const OrderReturnScreen = () => {
  const route = useRoute<OrderDetailsRouteProp>();
  const {order} = route.params;

  const products: Product[] = productData.products;
  const product = products.find(p => p.id === order.productId);

  const [reason, setReason] = useState('');
  const [comment, setComment] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleReturn = () => {};
  const navigation =
    useNavigation<NativeStackNavigationProp<OrderStackParamList>>();

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View>
          <Text style={styles.label}>Select a Reason</Text>
          <LargeDropdown
            placeholderText={'Select a Reason'}
            items={returnReasons}
            onSelect={setReason}
          />
        </View>
        <View>
          <Text style={styles.label}>Additional Comment (Optional)</Text>
          <TextInput
            style={styles.textArea}
            multiline
            placeholder="Enter the description"
            value={comment}
            onChangeText={setComment}
          />
        </View>

        <Pressable
          style={styles.checkboxRow}
          onPress={() => setAgreed(!agreed)}>
          <Icon
            name={agreed ? 'checkbox-outline' : 'square-outline'}
            size={24}
            color="#333"
          />
          <Text style={styles.checkboxText}>
            I confirm that the product is unused with original packaging.
          </Text>
        </Pressable>
      </View>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.refundLabel}>Refund Amount:</Text>
          <Text style={styles.refundValue}>C${product?.offerPrice}</Text>
        </View>

        <PrimaryButton
          buttonText={'Return'}
          disabled={!agreed}
          onPress={() =>
            navigation.navigate('OrderReturnOption')
          }></PrimaryButton>
      </View>
    </View>
  );
};

export default OrderReturnScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  contentWrapper: {
    gap: 24,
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
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    gap: 12,
  },
  checkboxText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  bottomBar: {
    borderTopWidth: 1,
    borderColor: '#ccc',
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  refundLabel: {
    fontSize: 14,
    color: '#333',
  },
  refundValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  returnButton: {
    backgroundColor: '#333',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  returnButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
