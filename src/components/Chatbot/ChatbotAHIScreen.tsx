import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function ChatbotAHIScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chatbot AHI</Text>
      {/* Add chatbot UI here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
});
