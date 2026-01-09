import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface DeliveryInfoProps {
  delivery: string;
  returnPolicy: string;
}

const DeliveryInfo = ({delivery, returnPolicy}: DeliveryInfoProps) => {
  return (
    <View style={styles.container}>
      {/* Delivery */}
      <View style={styles.infoRow}>
        <Text style={styles.infoIcon}>🚚</Text>
        <Text style={styles.infoText}>
          Delivery by <Text style={styles.boldText}>{delivery}</Text>
        </Text>
        <TouchableOpacity>
          <Text style={styles.changeButton}>Change</Text>
        </TouchableOpacity>
      </View>

      {/* Payment */}
      <View style={styles.infoRow}>
        <Text style={styles.infoIcon}>💳</Text>
        <Text style={styles.infoText}>Credit / Debit Card Accept</Text>
      </View>

      {/* Return Policy */}
      <View style={styles.infoRow}>
        <Text style={styles.infoIcon}>↩️</Text>
        <Text style={styles.infoText}>{returnPolicy}</Text>
        <TouchableOpacity style={styles.infoButton}>
          <Text style={styles.infoButtonText}>ⓘ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  infoIcon: {
    fontSize: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
  },
  boldText: {
    fontWeight: '600',
  },
  changeButton: {
    fontSize: 14,
    color: '#1B4332',
    fontWeight: '600',
  },
  infoButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoButtonText: {
    fontSize: 12,
    color: '#666666',
  },
});

export default DeliveryInfo;