import {StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import MapView from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';

const LocationScreen = () => {
  const [position, setPosition] = useState({
    latitude: 43.6532, // fallback to Toronto
    longitude: -79.3832,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    Geolocation.getCurrentPosition(
      pos => {
        setPosition(prev => ({
          ...prev,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }));
      },
      error => {
        console.error(error);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={position} />
    </View>
  );
};

export default LocationScreen;

const styles = StyleSheet.create({
  container: {flex: 1},
  map: {
    width: '100%',
    height: '100%',
  },
});
