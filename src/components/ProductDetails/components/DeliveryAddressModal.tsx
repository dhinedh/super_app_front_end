import React, { useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { RadioButton } from 'react-native-paper';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../../types/navigation';
import { useAddress } from '../../../context/AddressContext';
import { ScrollView } from 'react-native-gesture-handler';

interface DeliveryAddressModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: () => void;
  cameFrom?: 'CartScreen' | 'ProductDetails';
}

const DeliveryAddressModal: React.FC<DeliveryAddressModalProps> = ({
  visible,
  onClose,
  onSubmit,
  cameFrom,
}) => {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const isFocused = useIsFocused();

  const {
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    fetchAddresses,
  } = useAddress();

  useEffect(() => {
    if (visible || isFocused) {
      fetchAddresses();
    }
  }, [visible, isFocused]);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <KeyboardAvoidingView
          style={styles.modalContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <Icon name="close-circle" size={24} color="red" />
          </TouchableOpacity>

          <Text style={styles.title}>Select Delivery Address</Text>
        <ScrollView>
          <RadioButton.Group
            onValueChange={(value) => setSelectedAddressId(value)}
            value={selectedAddressId}
          >
            {addresses.map((addr) => (
              <View key={addr.id} style={styles.addressRow}>
                <RadioButton value={addr.id} />
                <Text style={styles.addressText}>
                  {`${addr.street}, ${addr.building}, ${addr.city}, ${addr.state}, ${addr.country} - ${addr.zip}`}
                </Text>
              </View>
            ))}
          </RadioButton.Group>
          </ScrollView>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ManageAddressScreen', {
                cameFrom: 'DeliveryAddressModal',
              })
            }
          >
            <Text style={styles.addNew}>+ Add/Edit Address</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 20,
    height: '40%',
    width: '100%',          
  alignSelf: 'center',
  },
  closeIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressText: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
    flexShrink: 1,
  },
  addNew: {
    color: '#007bff',
    marginVertical: 16,
    fontSize: 15,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DeliveryAddressModal;
