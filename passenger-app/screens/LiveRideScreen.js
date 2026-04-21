import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, MapView, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { io } from 'socket.io-client';

export default function LiveRideScreen({ route, navigation }) {
  const { rideType, pickup, dropoff, estimatedFare } = route.params;
  const [rideData, setRideData] = useState({
    pin: '1234',
    captainLocation: { latitude: 12.9750, longitude: 77.5900 },
    eta: '3 min',
  });

  useEffect(() => {
    const socket = io('http://localhost:5000');

    socket.on('ride:captain-assigned', (data) => {
      console.log('Captain assigned:', data);
    });

    socket.on('captain:location-update', (data) => {
      setRideData((prev) => ({
        ...prev,
        captainLocation: { latitude: data.lat, longitude: data.lng },
      }));
    });

    return () => socket.disconnect();
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker coordinate={rideData.captainLocation} title="Captain" pinColor="#FF6B00" />
      </MapView>

      <View style={styles.infoContainer}>
        <View style={styles.captainInfo}>
          <Text style={styles.captainName}>Driver: Rajesh Kumar</Text>
          <Text style={styles.captainRating}>⭐ 4.8 • KA 07 AB 1234</Text>
        </View>

        <View style={styles.rideDetails}>
          <Text style={styles.eta}>ETA: {rideData.eta}</Text>
          <Text style={styles.pin}>PIN: {rideData.pin}</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.callButton}>
            <Text style={styles.buttonText}>📞 Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sosButton}>
            <Text style={styles.sosButtonText}>🆘 SOS</Text>
          </TouchableOpacity>
        </View>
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
  infoContainer: {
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
  captainInfo: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 10,
    marginBottom: 15,
  },
  captainName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  captainRating: {
    fontSize: 13,
    color: '#666',
  },
  rideDetails: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  eta: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  pin: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  callButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  sosButton: {
    flex: 1,
    backgroundColor: '#FF0000',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sosButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
