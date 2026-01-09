import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useAddress} from '../../../context/AddressContext';
import {useGeoapifyAutocomplete} from '../../../hooks/useGeoapify';
import type {HomeStackParamList} from '../../../types/navigation';
import type {RouteProp} from '@react-navigation/native';
import type {StackNavigationProp} from '@react-navigation/stack';

type RouteProps = RouteProp<HomeStackParamList, 'ManageAddressScreen'>;
type NavProps = StackNavigationProp<HomeStackParamList, 'ManageAddressScreen'>;

const ManageAddressScreen = () => {
  const navigation = useNavigation<NavProps>();
  const {params} = useRoute<RouteProps>();
  const cameFrom = params?.cameFrom || 'CartScreen';

  const {
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
    updateAddress,
    deleteAddress,
    fetchAddresses,
  } = useAddress();

  const [form, setForm] = useState({
    id: '',
    street: '',
    building: '',
    city: '',
    state: '',
    country: '',
    zip: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const {results, loading} = useGeoapifyAutocomplete(form.street);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleSave = async () => {
    const {street, building, city, state, country, zip} = form;

    if (!street || !building || !city || !state || !zip) {
      Alert.alert('Please fill in all required fields.');
      return;
    }

    try {
      if (isEditing && form.id) {
        await updateAddress(form.id, {street, building, city, state, zip});
      } else {
        await addAddress({street, building, city, state, zip, country});
      }

      resetForm();
    } catch (error) {
      console.error('Error saving address:', error);
    }
  };

  const resetForm = () => {
    setForm({
      id: '',
      street: '',
      building: '',
      city: '',
      state: '',
      country: '',
      zip: '',
    });
    setIsEditing(false);
    setShowForm(false);
    setShowSuggestions(true);
  };

  const handleEdit = (address: typeof form) => {
    setForm(address);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    await deleteAddress(id);
    resetForm();
  };

  const handleSelect = (id: string) => {
    setSelectedAddressId(id);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.header}>Manage Addresses</Text>

        {addresses.length === 0 ? (
          <Text>No addresses found.</Text>
        ) : (
          addresses.map(item => (
            <View key={item.id} style={styles.addressCard}>
              <Text style={styles.addressText}>
                {item.street}, {item.building}, {item.city}, {item.state},{' '}
                {item.country} - {item.zip}
              </Text>
              <View style={styles.actionsRow}>
                <TouchableOpacity onPress={() => handleEdit(item)}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleSelect(item.id)}>
                  <Text style={styles.selectText}>Select</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {!showForm && (
          <TouchableOpacity
            onPress={() => setShowForm(true)}
            style={styles.addNewButton}>
            <Text style={styles.addNewText}>+ Add Address</Text>
          </TouchableOpacity>
        )}

        {showForm && (
          <View style={styles.formContainer}>
            <Text style={styles.formHeader}>
              {isEditing ? 'Edit' : 'Add'} Address
            </Text>

            <TextInput
              placeholder="Street"
              style={styles.input}
              value={form.street}
              onChangeText={text => {
                setForm({...form, street: text});
                setShowSuggestions(true);
              }}
            />

            {loading && <Text>Loading suggestions...</Text>}
            {showSuggestions &&
              results.map((item, index) => (
                <TouchableOpacity
                  key={`${item.properties.place_id}_${index}`} // unique fallback
                  onPress={() => {
                    const p = item.properties;
                    setForm({
                      ...form,
                      street: p.address_line1 || p.street || '',
                      city: p.city || '',
                      state: p.state || '',
                      zip: p.postcode || '',
                      country: p.country || '',
                    });
                    setShowSuggestions(false);
                  }}>
                  <Text style={styles.suggestionText}>
                    {item.properties.formatted}
                  </Text>
                </TouchableOpacity>
              ))}

            {['building', 'city', 'state', 'country', 'zip'].map(field => (
              <TextInput
                key={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                style={styles.input}
                value={form[field as keyof typeof form]}
                onChangeText={text => setForm({...form, [field]: text})}
              />
            ))}

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>
                {isEditing ? 'Update' : 'Add'} Address
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {cameFrom === 'CartScreen' && (
          <TouchableOpacity
            style={styles.proceedButton}
            onPress={() => navigation.navigate('Payment')}>
            <Text style={styles.proceedText}>Proceed to Payment</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

export default ManageAddressScreen;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {fontSize: 20, fontWeight: 'bold', marginBottom: 10},
  addressCard: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  addressText: {fontSize: 14, marginBottom: 8},
  actionsRow: {flexDirection: 'row', justifyContent: 'space-between'},
  editText: {color: 'black', fontWeight: 'bold'},
  deleteText: {color: 'black', fontWeight: 'bold'},
  selectText: {color: 'black', fontWeight: 'bold'},

  addNewButton: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  addNewText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '600',
  },

  formContainer: {marginTop: 10},
  formHeader: {fontSize: 16, fontWeight: 'bold', marginBottom: 10},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  suggestionText: {
    padding: 10,
    backgroundColor: '#eee',
    marginBottom: 4,
    borderRadius: 4,
  },
  saveButton: {
    backgroundColor: 'black',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 4,
  },
  saveText: {color: 'white', fontWeight: 'bold'},
  proceedButton: {
    marginTop: 20,
    backgroundColor: 'black',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  proceedText: {color: 'white', fontWeight: 'bold'},
});
