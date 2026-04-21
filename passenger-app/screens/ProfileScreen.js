import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.avatar}>👤</Text>
        <View>
          <Text style={styles.name}>Arjun Singh</Text>
          <Text style={styles.phone}>+91 9876543210</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('WalletScreen')}>
        <Text style={styles.menuIcon}>💳</Text>
        <Text style={styles.menuText}>Wallet</Text>
        <Text style={styles.menuValue}>₹500</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.menuIcon}>🏠</Text>
        <Text style={styles.menuText}>Saved Addresses</Text>
        <Text style={styles.menuValue}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.menuIcon}>⭐</Text>
        <Text style={styles.menuText}>My Ratings</Text>
        <Text style={styles.menuValue}>4.8</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.menuIcon}>🎟️</Text>
        <Text style={styles.menuText}>Promo Codes</Text>
        <Text style={styles.menuValue}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.menuIcon}>🆘</Text>
        <Text style={styles.menuText}>Emergency Contacts</Text>
        <Text style={styles.menuValue}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.menuIcon}>❓</Text>
        <Text style={styles.menuText}>Help & Support</Text>
        <Text style={styles.menuValue}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    marginBottom: 15,
  },
  avatar: {
    fontSize: 48,
    marginRight: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  phone: {
    fontSize: 14,
    color: '#999',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  menuValue: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#FF6B00',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 30,
  },
  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
