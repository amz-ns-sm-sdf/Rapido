import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, FlatList, Alert } from 'react-native';
import api from '../services/api';

export default function RideSearchScreen({ route, navigation }) {
  const { pickup, dropoff, pickupCoords } = route.params;
  const [loading, setLoading] = useState(true);
  const [rideTypes, setRideTypes] = useState([
    { id: 'bike_taxi', name: 'Bike Taxi', price: '₹60', eta: '2 min', icon: '🏍️' },
    { id: 'auto', name: 'Auto', price: '₹120', eta: '5 min', icon: '🛺' },
    { id: 'cab', name: 'Cab', price: '₹200', eta: '8 min', icon: '🚕' },
  ]);

  useEffect(() => {
    // Simulate fare calculation
    setLoading(false);
  }, []);

  const handleSelectRideType = (rideType) => {
    navigation.navigate('LiveRide', {
      rideType: rideType.id,
      pickup,
      dropoff,
      estimatedFare: rideType.price,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Ride Type</Text>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B00" />
        </View>
      ) : (
        <FlatList
          data={rideTypes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.rideOption}
              onPress={() => handleSelectRideType(item)}
            >
              <Text style={styles.icon}>{item.icon}</Text>
              <View style={styles.rideInfo}>
                <Text style={styles.rideName}>{item.name}</Text>
                <Text style={styles.eta}>{item.eta}</Text>
              </View>
              <Text style={styles.price}>{item.price}</Text>
            </TouchableOpacity>
          )}
          scrollEnabled={true}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rideOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  icon: {
    fontSize: 32,
    marginRight: 15,
  },
  rideInfo: {
    flex: 1,
  },
  rideName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  eta: {
    fontSize: 13,
    color: '#999',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
});
