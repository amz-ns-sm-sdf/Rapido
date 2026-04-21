import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function PINVerificationScreen({ navigation }) {
  const [pin, setPin] = useState('');
  const correctPIN = '1234';

  const handleVerifyPIN = () => {
    if (pin === correctPIN) {
      Alert.alert('Success', 'PIN verified! Ride completed.');
      navigation.navigate('HomeMain');
    } else {
      Alert.alert('Error', 'Incorrect PIN. Please try again.');
      setPin('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Passenger PIN</Text>
      <Text style={styles.subtitle}>Ask the passenger for their PIN</Text>

      <View style={styles.pinDisplay}>
        <Text style={styles.pinLabel}>Expected PIN to Confirm</Text>
        <Text style={styles.pinValue}>1234</Text>
        <Text style={styles.pinHint}>(Show to passenger)</Text>
      </View>

      <TextInput
        style={styles.pinInput}
        placeholder="Enter passenger PIN"
        keyboardType="number-pad"
        value={pin}
        onChangeText={setPin}
        maxLength={4}
        secureTextEntry={false}
      />

      <TouchableOpacity style={styles.verifyButton} onPress={handleVerifyPIN}>
        <Text style={styles.verifyButtonText}>Verify PIN ✓</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skipButton}>
        <Text style={styles.skipButtonText}>Skip Verification</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  pinDisplay: {
    backgroundColor: '#F5F5F5',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  pinLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  pinValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B00',
    marginBottom: 5,
    letterSpacing: 8,
  },
  pinHint: {
    fontSize: 12,
    color: '#999',
  },
  pinInput: {
    borderWidth: 2,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 8,
    marginBottom: 20,
  },
  verifyButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  verifyButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    borderWidth: 2,
    borderColor: '#FF6B00',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#FF6B00',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
