import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

export default function BookingScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.scrollContainer}>
          <Text style={styles.switcherTitle}>Explore Apps</Text>
          {/* <IconButtonsRow /> */}
          <Text style={styles.sectionTitle}>Booking Screen</Text>
          {/* Add your booking content here */}
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  switcherTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
    alignSelf: 'flex-start',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 12,
    paddingHorizontal: 10,
  },

  scrollContainer: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
  },
});
