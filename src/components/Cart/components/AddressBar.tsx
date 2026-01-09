import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const AddressBar = () => {
  return (
    <View style={styles.addressBar}>
      <View style={styles.addressContent}>
        <Text style={styles.locationIcon}>📍</Text>
        <View style={styles.addressTextContainer}>
          <Text style={styles.addressText}>
            Lorem Ipsum Palace, Work Tower, Toronto- MH1 1T1
          </Text>
          <Text style={styles.userInfo}>Abhishek    Abhishek@gmail.com</Text>
        </View>
      </View>
      <TouchableOpacity>
        <Text style={styles.changeButton}>Change</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  addressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  addressContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: 8,
  },
  locationIcon: {
    fontSize: 20,
    marginTop: 2,
  },
  addressTextContainer: {
    flex: 1,
  },
  addressText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 18,
    marginBottom: 4,
  },
  userInfo: {
    fontSize: 13,
    color: '#666666',
  },
  changeButton: {
    fontSize: 14,
    color: '#1B4332',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default AddressBar;