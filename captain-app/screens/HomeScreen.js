import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, MapView, TouchableOpacity, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { io } from 'socket.io-client';

export default function HomeScreen({ navigation }) {
  const [isOnline, setIsOnline] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({
    latitude: 12.9716,
    longitude: 77.5946,
  });
  const [rideRequests, setRideRequests] = useState([]);
  const [rideRequest, setRideRequest] = useState(null);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const socket = io('http://localhost:5000');

    socket.on('ride:new-request', (data) => {
      setRideRequest(data);
      setTimer(15);
    });

    return () => socket.disconnect();
  }, []);

  useEffect(() => {
    let interval;
    if (timer > 0 && rideRequest) {
      interval = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            setRideRequest(null);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer, rideRequest]);

  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
    if (!isOnline) {
      Alert.alert('Success', 'You are now online');
    }
  };

  const handleAcceptRide = () => {
    if (rideRequest) {
      navigation.navigate('RideDetails', { rideId: rideRequest.rideId });
      setRideRequest(null);
      setTimer(0);
    }
  };

  const handleDeclineRide = () => {
    setRideRequest(null);
    setTimer(0);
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
          pinColor={isOnline ? '#FF6B00' : '#999'}
        />
      </MapView>

      <View style={styles.statusBar}>
        <View style={styles.statusContent}>
          <View>
            <Text style={styles.statusLabel}>Status</Text>
            <Text style={[styles.statusValue, { color: isOnline ? '#4CAF50' : '#999' }]}>
              {isOnline ? '🟢 Online' : '🔴 Offline'}
            </Text>
          </View>
          <Switch
            value={isOnline}
            onValueChange={handleToggleOnline}
            trackColor={{ false: '#767577', true: '#FF6B00' }}
            thumbColor={isOnline ? '#FFF' : '#FFF'}
          />
        </View>
      </View>

      {rideRequest && (
        <View style={styles.rideRequestPopup}>
          <View style={styles.requestHeader}>
            <Text style={styles.requestTitle}>New Ride Request!</Text>
            <Text style={styles.timer}>{timer}s</Text>
          </View>

          <View style={styles.requestDetails}>
            <Text style={styles.pickupLabel}>Pickup Location</Text>
            <Text style={styles.pickupText}>123 Main Street, Bangalore</Text>
            
            <Text style={styles.dropoffLabel}>Dropoff Location</Text>
            <Text style={styles.dropoffText}>456 Park Avenue, Bangalore</Text>

            <View style={styles.fareInfo}>
              <Text style={styles.fareLabel}>Estimated Fare</Text>
              <Text style={styles.fareAmount}>₹85</Text>
            </View>
          </View>

          <View style={styles.requestButtons}>
            <TouchableOpacity style={styles.declineButton} onPress={handleDeclineRide}>
              <Text style={styles.declineText}>❌ Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acceptButton} onPress={handleAcceptRide}>
              <Text style={styles.acceptText}>✓ Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!isOnline && (
        <View style={styles.offlineMessage}>
          <Text style={styles.offlineText}>You are offline. Go online to receive ride requests.</Text>
        </View>
      )}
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
  statusBar: {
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
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  rideRequestPopup: {
    position: 'absolute',
    bottom: 80,
    left: 15,
    right: 15,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottomWidth: 1,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  requestTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  timer: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  requestDetails: {
    marginBottom: 15,
  },
  pickupLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  pickupText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  dropoffLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  dropoffText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  fareInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 6,
  },
  fareLabel: {
    fontSize: 13,
    color: '#666',
  },
  fareAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  requestButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  acceptButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  acceptText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  declineButton: {
    flex: 1,
    backgroundColor: '#FF6B00',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  declineText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  offlineMessage: {
    position: 'absolute',
    bottom: 20,
    left: 15,
    right: 15,
    backgroundColor: '#FF6B00',
    padding: 12,
    borderRadius: 6,
  },
  offlineText: {
    color: '#FFF',
    fontSize: 13,
    textAlign: 'center',
  },
});
