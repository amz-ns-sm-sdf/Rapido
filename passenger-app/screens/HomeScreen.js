import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, MapView, TextInput, TouchableOpacity, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [currentLocation, setCurrentLocation] = useState({
    latitude: 12.9716,
    longitude: 77.5946,
  });
  const [pickupLocation, setPickupLocation] = useState('Current Location');
  const [dropoffLocation, setDropoffLocation] = useState('');

  useEffect(() => {
    // Get current location
    // In production: use expo-location
  }, []);

  const handleBookRide = () => {
    if (!dropoffLocation.trim()) {
      Alert.alert('Error', 'Please enter a destination');
      return;
    }

    navigation.navigate('RideSearch', {
      pickup: pickupLocation,
      dropoff: dropoffLocation,
      pickupCoords: currentLocation,
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          ...currentLocation,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={currentLocation}
          title="Your Location"
          pinColor="#FF6B00"
        />
      </MapView>

      <View style={styles.searchContainer}>
        <View style={styles.locationInputs}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Pickup</Text>
            <TextInput
              style={styles.input}
              value={pickupLocation}
              onChangeText={setPickupLocation}
              placeholder="From"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dropoff</Text>
            <TextInput
              style={styles.input}
              value={dropoffLocation}
              onChangeText={setDropoffLocation}
              placeholder="To"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.bookButton} onPress={handleBookRide}>
          <Text style={styles.bookButtonText}>Book Ride 🏍️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  map: {
    flex: 1,
  },
  searchContainer: {
    backgroundColor: '#FFF',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  locationInputs: {
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  bookButton: {
    backgroundColor: '#FF6B00',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
