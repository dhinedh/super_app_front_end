import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import {styles} from './ChangeAddressModalStyles';

interface Address {
  id: string;
  name: string;
  address: string;
  type: 'Home' | 'Work' | 'Other' | 'Current';
}

interface ChangeAddressModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectAddress: (address: Address) => void;
  currentAddress?: string;
}

const ChangeAddressModal = ({
  visible,
  onClose,
  onSelectAddress,
  currentAddress,
}: ChangeAddressModalProps) => {
  const [selectedId, setSelectedId] = useState('1');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    address: '',
    type: 'Home' as 'Home' | 'Work' | 'Other',
  });
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      name: 'Home',
      address: 'Lorem Ipsum Palace, Work Tower, Street 123, City',
      type: 'Home',
    },
    {
      id: '2',
      name: 'Office',
      address: '456 Business Park, Tech Tower, Floor 5',
      type: 'Work',
    },
    {
      id: '3',
      name: 'Other',
      address: '789 Shopping Mall, Main Street, Downtown',
      type: 'Other',
    },
  ]);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs access to your location',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
      );
      const data = await response.json();

      if (data && data.display_name) {
        return data.display_name;
      }
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  };

  const handleUseCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Location permission is required to use this feature.',
      );
      return;
    }

    setIsLoadingLocation(true);

    Geolocation.getCurrentPosition(
      async position => {
        const {latitude, longitude} = position.coords;

        const address = await reverseGeocode(latitude, longitude);

        const existingCurrentIndex = addresses.findIndex(
          addr => addr.type === 'Current',
        );

        const newAddress: Address = {
          id: 'current',
          name: 'Current Location',
          address: address,
          type: 'Current',
        };

        if (existingCurrentIndex >= 0) {
          const updatedAddresses = [...addresses];
          updatedAddresses[existingCurrentIndex] = newAddress;
          setAddresses(updatedAddresses);
        } else {
          setAddresses([newAddress, ...addresses]);
        }

        setSelectedId('current');
        setIsLoadingLocation(false);

        Alert.alert('Success', 'Current location detected successfully!');
      },
      error => {
        setIsLoadingLocation(false);
        console.error('Location error:', error);
        Alert.alert(
          'Error',
          'Unable to get your current location. Please try again.',
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    );
  };

  const handleAddAddress = () => {
    if (!newAddress.name.trim() || !newAddress.address.trim()) {
      Alert.alert('Error', 'Please enter both name and address');
      return;
    }

    const addressToAdd: Address = {
      id: Date.now().toString(),
      name: newAddress.name,
      address: newAddress.address,
      type: newAddress.type,
    };

    setAddresses([...addresses, addressToAdd]);
    setSelectedId(addressToAdd.id);
    setShowAddForm(false);
    setNewAddress({name: '', address: '', type: 'Home'});

    Alert.alert('Success', 'Address added successfully!');
  };

  const handleSelect = () => {
    const selected = addresses.find(addr => addr.id === selectedId);
    if (selected) {
      onSelectAddress(selected);
      onClose();
    }
  };

  const handleCancelAdd = () => {
    setShowAddForm(false);
    setNewAddress({name: '', address: '', type: 'Home'});
  };

  if (showAddForm) {
    return (
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={onClose}>
        <View style={styles.overlay}>
          <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={handleCancelAdd}>
                <Text style={styles.backButton}>←</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Add New Address</Text>
              <View style={{width: 32}} />
            </View>

            <ScrollView style={styles.formContainer}>
              {/* Address Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Address Label</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Home, Office, Other"
                  placeholderTextColor="#999999"
                  value={newAddress.name}
                  onChangeText={text => setNewAddress({...newAddress, name: text})}
                />
              </View>

              {/* Address Type Selector */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Address Type</Text>
                <View style={styles.typeSelector}>
                  {(['Home', 'Work', 'Other'] as const).map(type => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.typeButton,
                        newAddress.type === type && styles.typeButtonActive,
                      ]}
                      onPress={() => setNewAddress({...newAddress, type})}>
                      <Text
                        style={[
                          styles.typeButtonText,
                          newAddress.type === type && styles.typeButtonTextActive,
                        ]}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Full Address */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Address</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Enter complete address with street, area, city, pincode"
                  placeholderTextColor="#999999"
                  value={newAddress.address}
                  onChangeText={text =>
                    setNewAddress({...newAddress, address: text})
                  }
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>

              {/* Use Current Location Button */}
              <TouchableOpacity
                style={styles.useLocationButton}
                onPress={async () => {
                  const hasPermission = await requestLocationPermission();
                  if (!hasPermission) {
                    Alert.alert(
                      'Permission Denied',
                      'Location permission is required.',
                    );
                    return;
                  }

                  setIsLoadingLocation(true);
                  Geolocation.getCurrentPosition(
                    async position => {
                      const {latitude, longitude} = position.coords;
                      const address = await reverseGeocode(latitude, longitude);
                      setNewAddress(prev => ({...prev, address}));
                      setIsLoadingLocation(false);
                    },
                    error => {
                      setIsLoadingLocation(false);
                      Alert.alert('Error', 'Unable to get current location');
                    },
                    {enableHighAccuracy: true, timeout: 15000},
                  );
                }}
                disabled={isLoadingLocation}>
                <View style={styles.useLocationContent}>
                  <Text style={styles.useLocationIcon}>📍</Text>
                  <Text style={styles.useLocationText}>
                    Use my current location
                  </Text>
                </View>
                {isLoadingLocation && (
                  <ActivityIndicator size="small" color="#1B4332" />
                )}
              </TouchableOpacity>
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancelAdd}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleAddAddress}>
                <Text style={styles.confirmText}>Save Address</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Delivery Address</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Current Location Button */}
          <TouchableOpacity
            style={styles.currentLocationButton}
            onPress={handleUseCurrentLocation}
            disabled={isLoadingLocation}>
            <View style={styles.currentLocationContent}>
              <Text style={styles.currentLocationIcon}>📍</Text>
              <View style={styles.currentLocationTextContainer}>
                <Text style={styles.currentLocationTitle}>
                  Use Current Location
                </Text>
                <Text style={styles.currentLocationSubtitle}>
                  Enable location services for accurate delivery
                </Text>
              </View>
            </View>
            {isLoadingLocation ? (
              <ActivityIndicator size="small" color="#1B4332" />
            ) : (
              <Text style={styles.currentLocationArrow}>→</Text>
            )}
          </TouchableOpacity>

          {/* Saved Addresses Title */}
          <Text style={styles.savedAddressesTitle}>Saved Addresses</Text>

          {/* Address List */}
          <ScrollView style={styles.addressList}>
            {addresses.map(address => (
              <TouchableOpacity
                key={address.id}
                style={[
                  styles.addressCard,
                  selectedId === address.id && styles.selectedCard,
                ]}
                onPress={() => setSelectedId(address.id)}>
                <View style={styles.radioContainer}>
                  <View
                    style={[
                      styles.radioOuter,
                      selectedId === address.id && styles.radioOuterSelected,
                    ]}>
                    {selectedId === address.id && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </View>

                <View style={styles.addressContent}>
                  <View style={styles.addressHeader}>
                    <Text style={styles.addressType}>{address.name}</Text>
                    <View
                      style={[
                        styles.typeBadge,
                        address.type === 'Current' &&
                          styles.currentLocationBadge,
                      ]}>
                      <Text
                        style={[
                          styles.typeBadgeText,
                          address.type === 'Current' &&
                            styles.currentLocationBadgeText,
                        ]}>
                        {address.type}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.addressText}>{address.address}</Text>
                </View>
              </TouchableOpacity>
            ))}

            {/* Add New Address Button */}
            <TouchableOpacity
              style={styles.addAddressButton}
              onPress={() => setShowAddForm(true)}>
              <Text style={styles.addIcon}>+</Text>
              <Text style={styles.addText}>Add New Address</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Confirm Button */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleSelect}>
              <Text style={styles.confirmText}>Confirm Address</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ChangeAddressModal;