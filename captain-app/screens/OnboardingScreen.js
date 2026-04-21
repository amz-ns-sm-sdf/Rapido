import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function OnboardingScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [vehicleType, setVehicleType] = useState('bike');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [helmetAvailable, setHelmetAvailable] = useState(false);

  const handleNextStep = () => {
    if (step === 1 && !vehicleNumber.trim()) {
      Alert.alert('Error', 'Please enter vehicle number');
      return;
    }
    if (step === 2 && !licenseNumber.trim()) {
      Alert.alert('Error', 'Please enter license number');
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      navigation.replace('Main');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.stepIndicator}>Step {step} of 3</Text>

      {step === 1 && (
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Select Vehicle Type</Text>
          {['bike', 'auto', 'cab'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.option, vehicleType === type && styles.optionSelected]}
              onPress={() => setVehicleType(type)}
            >
              <Text style={styles.optionIcon}>
                {type === 'bike' ? '🏍️' : type === 'auto' ? '🛺' : '🚕'}
              </Text>
              <Text style={styles.optionText}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.label}>Vehicle Number</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. KA07AB1234"
            value={vehicleNumber}
            onChangeText={setVehicleNumber}
          />
        </View>
      )}

      {step === 2 && (
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Upload Documents</Text>
          <TouchableOpacity style={styles.uploadBox}>
            <Text style={styles.uploadIcon}>📄</Text>
            <Text style={styles.uploadText}>License</Text>
            <Text style={styles.uploadSubtext}>Tap to upload photo</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="License Number"
            value={licenseNumber}
            onChangeText={setLicenseNumber}
          />

          <TouchableOpacity style={styles.uploadBox}>
            <Text style={styles.uploadIcon}>🏠</Text>
            <Text style={styles.uploadText}>Address Proof</Text>
            <Text style={styles.uploadSubtext}>Tap to upload photo</Text>
          </TouchableOpacity>
        </View>
      )}

      {step === 3 && (
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Safety & Amenities</Text>
          
          <TouchableOpacity
            style={[styles.checkboxContainer, helmetAvailable && styles.checkboxSelected]}
            onPress={() => setHelmetAvailable(!helmetAvailable)}
          >
            <Text style={styles.checkbox}>{helmetAvailable ? '✓' : '☐'}</Text>
            <Text style={styles.checkboxText}>I provide helmets for passengers</Text>
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Why this matters?</Text>
            <Text style={styles.infoText}>Providing helmets increases your rating and helps attract more passengers.</Text>
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.nextButton} onPress={handleNextStep}>
        <Text style={styles.nextButtonText}>
          {step === 3 ? 'Start Earning' : 'Next'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  stepIndicator: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
  },
  stepContent: {
    marginBottom: 30,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 2,
    borderColor: '#DDD',
    borderRadius: 8,
    marginBottom: 10,
  },
  optionSelected: {
    borderColor: '#FF6B00',
    backgroundColor: '#FFF8F0',
  },
  optionIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 30,
    alignItems: 'center',
    marginBottom: 15,
  },
  uploadIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#999',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  checkboxSelected: {
    backgroundColor: '#F0F8FF',
  },
  checkbox: {
    fontSize: 24,
    marginRight: 12,
    color: '#FF6B00',
  },
  checkboxText: {
    fontSize: 15,
    flex: 1,
  },
  infoBox: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 13,
    color: '#558B2F',
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#FF6B00',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
