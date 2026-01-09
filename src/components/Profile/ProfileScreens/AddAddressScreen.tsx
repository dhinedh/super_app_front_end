import React, {useState, useEffect, useCallback, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
  Linking,
} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {ProfileStackParamList} from '../../../types/navigation';
import Geolocation from '@react-native-community/geolocation';
import {debounce} from 'lodash';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';

interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

interface AddressForm {
  name: string;
  house: string;
  apartment: string;
  street: string;
  city: string;
  zip: string;
}

const GOOGLE_API_KEY = 'AIzaSyCJ30ALV65JdQNS9UO8JwhwwdOVghMlMGc';

const AddAddressScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const mapRef = useRef<MapView>(null);
  const watchId = useRef<number | null>(null);
  const isMounted = useRef(true);
  const isLocationRequested = useRef(false);
  const geocodeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [region, setRegion] = useState<MapRegion>({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });

  const [markerPosition, setMarkerPosition] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  const [resolvedAddress, setResolvedAddress] = useState('');
  const [form, setForm] = useState<AddressForm>({
    name: '',
    house: '',
    apartment: '',
    street: '',
    city: '',
    zip: '',
  });

  const [loading, setLoading] = useState({
    location: false,
    geocoding: false,
    lookup: false,
  });
  const [hasLocationPermission, setHasLocationPermission] = useState(false);

  useEffect(() => {
    return () => {
      isMounted.current = false;
      isLocationRequested.current = false;
      if (watchId.current !== null) {
        Geolocation.clearWatch(watchId.current);
        watchId.current = null;
      }
      if (geocodeTimeoutRef.current) {
        clearTimeout(geocodeTimeoutRef.current);
      }
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      isMounted.current = true;
      isLocationRequested.current = false;

      handleUseCurrentLocation();

      return () => {
        isMounted.current = false;
      };
    }, []),
  );
  const checkAndRequestPermission = useCallback(async () => {
    try {
      if (Platform.OS === 'android') {
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (hasPermission) {
          setHasLocationPermission(true);
          return true;
        }

        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission Required',
            message:
              'This app needs location access to detect your current position.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Deny',
            buttonPositive: 'Allow',
          },
        );
        const granted = result === PermissionsAndroid.RESULTS.GRANTED;
        setHasLocationPermission(granted);
        return granted;
      } else {
        const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        console.log(status);
        if (status === RESULTS.GRANTED) {
          setHasLocationPermission(true);
          return true;
        } else if (
          status === RESULTS.DENIED ||
          status === RESULTS.LIMITED ||
          status === RESULTS.UNAVAILABLE
        ) {
          const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
          const granted = result === RESULTS.GRANTED;
          setHasLocationPermission(granted);
          return granted;
        } else {
          Alert.alert(
            'Permission Required',
            'Please enable location access from settings to proceed.',
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Open Settings', onPress: () => Linking.openSettings()},
            ],
          );
          return false;
        }
      }
    } catch (error) {
      console.error('Permission error:', error);
      return false;
    }
  }, []);

  const reverseGeocode = useCallback(
    async (latitude: number, longitude: number) => {
      if (!GOOGLE_API_KEY) {
        console.warn('Google Maps API key not configured');
        return;
      }

      if (!isMounted.current) return;

      if (geocodeTimeoutRef.current) {
        clearTimeout(geocodeTimeoutRef.current);
      }

      setLoading(prev => ({...prev, geocoding: true}));

      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (
          data.status === 'OK' &&
          data.results &&
          data.results.length > 0 &&
          isMounted.current
        ) {
          const result = data.results[0];
          const address = result.formatted_address;
          setResolvedAddress(address);

          const components = result.address_components || [];

          const getAddressComponent = (types: string[]) => {
            for (const type of types) {
              const component = components.find((c: any) =>
                c.types.includes(type),
              );
              if (component) {
                return component.long_name || component.short_name || '';
              }
            }
            return '';
          };

          const streetNumber = getAddressComponent(['street_number']);
          const route = getAddressComponent(['route', 'street_address']);
          const subpremise = getAddressComponent(['subpremise']);
          const locality = getAddressComponent(['locality']);
          const sublocality = getAddressComponent([
            'sublocality',
            'sublocality_level_1',
            'sublocality_level_2',
          ]);
          const adminLevel1 = getAddressComponent([
            'administrative_area_level_1',
          ]);
          const adminLevel2 = getAddressComponent([
            'administrative_area_level_2',
          ]);
          const postalCode = getAddressComponent(['postal_code']);

          setForm(prev => ({
            ...prev,
            street: route || prev.street,
            house: streetNumber || prev.house,
            apartment: subpremise || prev.apartment,
            city:
              locality ||
              sublocality ||
              adminLevel2 ||
              adminLevel1 ||
              prev.city,
            zip: postalCode || prev.zip,
          }));
        } else {
          console.warn('No geocoding results found:', data);
          if (data.status === 'ZERO_RESULTS') {
            setResolvedAddress('Location found but no address available');
          } else if (data.status === 'OVER_QUERY_LIMIT') {
            Alert.alert('Error', 'Too many requests. Please try again later.');
          } else {
            Alert.alert('Error', 'Could not get address for this location');
          }
        }
      } catch (error) {
        console.error('Geocoding error:', error);
        if (isMounted.current) {
          setResolvedAddress('Could not get address');
        }
      } finally {
        if (isMounted.current) {
          setLoading(prev => ({...prev, geocoding: false}));
        }
      }
    },
    [],
  );

  const debouncedReverseGeocode = useCallback(
    debounce((latitude: number, longitude: number) => {
      reverseGeocode(latitude, longitude);
    }, 800),
    [reverseGeocode],
  );

  const getCurrentPosition = useCallback(async () => {
    if (!isMounted.current) return;

    return new Promise<void>((resolve, reject) => {
      if (watchId.current !== null) {
        Geolocation.clearWatch(watchId.current);
        watchId.current = null;
      }

      const options = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      };

      const handleSuccess = (position: any) => {
        if (!isMounted.current) return;

        const {latitude, longitude} = position.coords;
        console.log('Location found:', {latitude, longitude});

        const newRegion = {
          latitude,
          longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };

        setRegion(newRegion);
        setMarkerPosition({latitude, longitude});
        reverseGeocode(latitude, longitude);
        mapRef.current?.animateToRegion(newRegion, 1000);

        setLoading(prev => ({...prev, location: false}));
        resolve();
      };

      const handleError = (error: any) => {
        console.log('Location error:', error);

        if (!isMounted.current) return;

        setLoading(prev => ({...prev, location: false}));

        let errorMessage = 'Could not get your current location.';
        let showSettings = false;

        switch (error.code) {
          case 1: // PERMISSION_DENIED
            errorMessage =
              'Location permission denied. Please enable permissions in settings.';
            showSettings = true;
            break;
          case 2: // POSITION_UNAVAILABLE
            errorMessage =
              'Location services unavailable. Please check your device settings.';
            showSettings = true;
            break;
          case 3: // TIMEOUT
            errorMessage = 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage = 'Error getting location. Please try again.';
        }

        Alert.alert('Location Error', errorMessage);

        reject(error);
      };

      watchId.current = Geolocation.watchPosition(
        handleSuccess,
        handleError,
        options,
      );
    });
  }, [reverseGeocode]);

  const handleUseCurrentLocation = useCallback(async () => {
    if (loading.location || isLocationRequested.current) return;

    isLocationRequested.current = true;
    setLoading(prev => ({...prev, location: true}));

    try {
      const permissionGranted = await checkAndRequestPermission();
      if (!permissionGranted) {
        return;
      }

      await getCurrentPosition();
    } catch (error) {
      console.error('Location request error:', error);
      Alert.alert('Error', 'Failed to get your location. Please try again.');
    } finally {
      isLocationRequested.current = false;
    }
  }, [loading.location, checkAndRequestPermission, getCurrentPosition]);

  const handleRegionChangeComplete = useCallback(
    (newRegion: MapRegion) => {
      if (!isMounted.current) return;

      setRegion(newRegion);
      setMarkerPosition({
        latitude: newRegion.latitude,
        longitude: newRegion.longitude,
      });

      debouncedReverseGeocode(newRegion.latitude, newRegion.longitude);
    },
    [debouncedReverseGeocode],
  );

  const handleAddressLookup = useCallback(async () => {
    const query = encodeURIComponent(
      `${form.house} ${form.street}, ${form.city} ${form.zip}`.trim(),
    );

    if (!query || query === encodeURIComponent('')) {
      Alert.alert('Error', 'Please enter address details to search');
      return;
    }

    setLoading(prev => ({...prev, lookup: true}));

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${query}&key=${GOOGLE_API_KEY}`,
      );
      const data = await response.json();

      if (data.results && data.results.length > 0 && isMounted.current) {
        const {lat, lng} = data.results[0].geometry.location;
        const newRegion = {
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };

        setRegion(newRegion);
        setMarkerPosition({latitude: lat, longitude: lng});
        setResolvedAddress(data.results[0].formatted_address);
        mapRef.current?.animateToRegion(newRegion, 1000);
      } else {
        Alert.alert('Not Found', 'Could not find the specified address');
      }
    } catch (error) {
      console.error('Address lookup error:', error);
      Alert.alert('Error', 'Failed to search for address');
    } finally {
      if (isMounted.current) {
        setLoading(prev => ({...prev, lookup: false}));
      }
    }
  }, [form]);

  const validateForm = useCallback(() => {
    const requiredFields = [
      {field: 'name', message: 'Please enter your name'},
      {field: 'street', message: 'Please enter street address'},
      {field: 'city', message: 'Please enter city'},
      {field: 'zip', message: 'Please enter ZIP code'},
    ];

    for (const {field, message} of requiredFields) {
      if (!form[field as keyof AddressForm]?.trim()) {
        Alert.alert('Validation Error', message);
        return false;
      }
    }
    return true;
  }, [form]);

  const handleSaveAddress = useCallback(() => {
    if (!validateForm()) return;

    const address = {
      ...form,
      coordinates: region,
      fullAddress: resolvedAddress,
    };

    console.log('Saving address:', address);
    Alert.alert('Success', 'Address saved successfully', [
      {text: 'OK', onPress: () => navigation.goBack()},
    ]);
  }, [form, region, resolvedAddress, validateForm, navigation]);

  const isLoading = loading.location || loading.geocoding || loading.lookup;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity
          style={[styles.locationButton, isLoading && styles.disabledButton]}
          onPress={handleUseCurrentLocation}
          disabled={isLoading}>
          {loading.location ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#1976d2" />
              <Text style={styles.locationButtonText}>
                Fetching Your Location...
              </Text>
            </View>
          ) : (
            <Text style={styles.locationButtonText}>
              📍 Use Current Location
            </Text>
          )}
        </TouchableOpacity>

        <View style={styles.mapContainer}>
          <MapView
            ref={mapRef}
            style={styles.map}
            region={region}
            onRegionChangeComplete={handleRegionChangeComplete}
            showsUserLocation={hasLocationPermission}
            showsMyLocationButton={false}
            scrollEnabled={!isLoading}
            zoomEnabled={!isLoading}
            rotateEnabled={false}
            pitchEnabled={false}>
            <Marker
              coordinate={markerPosition}
              title="Selected Location"
              description={resolvedAddress || 'Drag map to select location'}
              pinColor="#1976d2"
            />
          </MapView>

          <View style={styles.crosshair}>
            <View style={styles.crosshairLine} />
            <View
              style={[styles.crosshairLine, styles.crosshairLineVertical]}
            />
          </View>
        </View>

        {loading.geocoding && (
          <View style={styles.geocodingLoader}>
            <ActivityIndicator size="small" color="#1976d2" />
            <Text style={styles.geocodingText}>Finding address...</Text>
          </View>
        )}

        {resolvedAddress ? (
          <View style={styles.addressContainer}>
            <Text style={styles.addressLabel}>📍 Detected Address:</Text>
            <Text style={styles.addressText}>{resolvedAddress}</Text>
          </View>
        ) : (
          <View style={styles.addressContainer}>
            <Text style={styles.addressLabel}>📍 Your address location </Text>
          </View>
        )}

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Full Name *"
            value={form.name}
            onChangeText={text => setForm(prev => ({...prev, name: text}))}
          />

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="House No."
              value={form.house}
              onChangeText={text => setForm(prev => ({...prev, house: text}))}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Apartment"
              value={form.apartment}
              onChangeText={text =>
                setForm(prev => ({...prev, apartment: text}))
              }
            />
          </View>

          <TextInput
            style={styles.input}
            placeholder="Street Address *"
            value={form.street}
            onChangeText={text => setForm(prev => ({...prev, street: text}))}
          />

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="City *"
              value={form.city}
              onChangeText={text => setForm(prev => ({...prev, city: text}))}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="ZIP Code *"
              value={form.zip}
              onChangeText={text => setForm(prev => ({...prev, zip: text}))}
              keyboardType="number-pad"
            />
          </View>

          <TouchableOpacity
            style={[styles.lookupButton, isLoading && styles.disabledButton]}
            onPress={handleAddressLookup}
            disabled={isLoading}>
            <Text style={styles.lookupButtonText}>🔍 Find Address on Map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.saveButton, isLoading && styles.disabledButton]}
        onPress={handleSaveAddress}
        disabled={isLoading}>
        <Text style={styles.saveButtonText}>Save Address</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  locationButton: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  locationButtonText: {
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mapContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: 280,
  },
  crosshair: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -10,
    marginTop: -10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairLine: {
    position: 'absolute',
    backgroundColor: '#1976d2',
    width: 20,
    height: 2,
  },
  crosshairLineVertical: {
    width: 2,
    height: 20,
  },
  geocodingLoader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  geocodingText: {
    fontSize: 14,
    color: '#1976d2',
    fontStyle: 'italic',
  },
  addressContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1976d2',
  },
  addressLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  form: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  halfInput: {
    flex: 1,
    marginRight: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lookupButton: {
    backgroundColor: '#bbdefb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  lookupButtonText: {
    fontSize: 16,
    color: '#0d47a1',
    fontWeight: '600',
  },
  saveButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#1976d2',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default AddAddressScreen;
