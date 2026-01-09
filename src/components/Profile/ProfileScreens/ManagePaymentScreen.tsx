import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {ProfileStackParamList} from '../../../types/navigation';

const ManagePaymentScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  // Dummy card data
  const cards = [
    {
      id: '1',
      cardNumber: '**** **** **** 1234',
      expiry: '12/24',
      name: 'John Doe',
    },
    {
      id: '2',
      cardNumber: '**** **** **** 5678',
      expiry: '08/25',
      name: 'John Doe',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {cards.map(card => (
          <View key={card.id} style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.cardNumber}>{card.cardNumber}</Text>
              <Text style={styles.cardDetails}>
                Exp: {card.expiry}  •  {card.name}
              </Text>
            </View>
            <TouchableOpacity>
              <Icon name="trash-outline" size={22} color="#900" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Add Card button fixed at bottom */}
      <TouchableOpacity
        style={styles.addCardButton}
        // onPress={() => navigation.navigate('AddCard')}
      >
        <Text style={styles.addCardButtonText}>+ Add New Card</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ManagePaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    padding: 16,
    paddingBottom: 100, // space for button
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDetails: {
    color: '#ccc',
    fontSize: 14,
  },
  addCardButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  addCardButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});