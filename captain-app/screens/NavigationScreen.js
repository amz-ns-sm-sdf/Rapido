import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function NavigationScreen({ navigation }) {
  const [stage, setStage] = useState('to_pickup'); // to_pickup, to_dropoff, at_destination

  const handleArriveAtPickup = () => {
    Alert.alert('Success', 'You have arrived at pickup location');
    setStage('to_dropoff');
  };

  const handleArriveAtDropoff = () => {
    Alert.alert('Success', 'Ride completed!');
    navigation.navigate('PINVerification');
  };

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
        <Marker
          coordinate={{ latitude: 12.9716, longitude: 77.5946 }}
          title="Your Location"
          pinColor="#FF6B00"
        />
        <Marker
          coordinate={{ latitude: 12.9750, longitude: 77.5900 }}
          title={stage === 'to_pickup' ? 'Pickup Location' : 'Dropoff Location'}
        />
      </MapView>

      <View style={styles.navigationInfo}>
        <View>
          <Text style={styles.eta}>ETA: 5 minutes</Text>
          <Text style={styles.distance}>2.3 km away</Text>
        </View>

        {stage === 'to_pickup' && (
          <TouchableOpacity style={styles.actionButton} onPress={handleArriveAtPickup}>
            <Text style={styles.actionButtonText}>Arrived at Pickup ✓</Text>
          </TouchableOpacity>
        )}

        {stage === 'to_dropoff' && (
          <TouchableOpacity style={styles.actionButton} onPress={handleArriveAtDropoff}>
            <Text style={styles.actionButtonText}>Arrived at Dropoff ✓</Text>
          </TouchableOpacity>
        )}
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
  navigationInfo: {
    backgroundColor: '#FFF',
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  eta: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  distance: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
