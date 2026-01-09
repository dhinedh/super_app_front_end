import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const WalletSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wallet</Text>

      <View style={styles.walletCard}>
        <View style={styles.walletAmount}>
          <Text style={styles.walletIcon}>💰</Text>
          <Text style={styles.amountText}>C$ 43</Text>
          <TouchableOpacity style={styles.infoButton}>
            <Text style={styles.infoIcon}>ⓘ</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Current Wallet Balance:</Text>
          <Text style={styles.balanceValue}>C$ 498</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 16,
  },
  walletCard: {
    borderWidth: 2,
    borderColor: '#1B4332',
    borderRadius: 16,
    padding: 16,
  },
  walletAmount: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1B4332',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 16,
    gap: 12,
  },
  walletIcon: {
    fontSize: 24,
  },
  amountText: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: '#1B4332',
  },
  infoButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1B4332',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIcon: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666666',
  },
  balanceValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B4332',
  },
});

export default WalletSection;