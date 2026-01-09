import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const ReturnPolicyModal: React.FC<Props> = ({ visible, onClose }) => {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Icon name="close" size={20} color="#D10000" />
          </TouchableOpacity>
          <Text style={styles.heading}>Return Policy Instructions</Text>
          <View style={styles.list}>
            <Text style={styles.item}>• Products must be unopened, unused, and in original packaging.</Text>
            <Text style={styles.item}>• Prescription medications are generally not returnable.</Text>
            <Text style={styles.item}>• Non-prescription items may be eligible for return.</Text>
            <Text style={styles.item}>• Return requests usually need to be made within 7–10 days of delivery.</Text>
            <Text style={styles.item}>• Refunds are processed via the original payment method or store credit.</Text>
          </View>
          <TouchableOpacity style={styles.submitBtn} onPress={onClose}>
            <Text style={styles.submitText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modal: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  closeBtn: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  list: {
    marginBottom: 20,
  },
  item: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
  },
  submitBtn: {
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

export default ReturnPolicyModal;
