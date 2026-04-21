import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';

export default function SupportScreen() {
  const handleCall = () => {
    Linking.openURL('tel:+918080808080');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@rapido.com');
  };

  const handleChat = () => {
    // Open chat support
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Help & Support</Text>

      <View style={styles.supportCard}>
        <Text style={styles.cardTitle}>Quick Support</Text>
        
        <TouchableOpacity style={styles.supportButton} onPress={handleCall}>
          <Text style={styles.buttonIcon}>📞</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>Call Support</Text>
            <Text style={styles.buttonSubtitle}>+91 808-080-8080</Text>
          </View>
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportButton} onPress={handleChat}>
          <Text style={styles.buttonIcon}>💬</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>Live Chat</Text>
            <Text style={styles.buttonSubtitle}>Chat with support team</Text>
          </View>
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportButton} onPress={handleEmail}>
          <Text style={styles.buttonIcon}>📧</Text>
          <View style={styles.buttonContent}>
            <Text style={styles.buttonTitle}>Email Support</Text>
            <Text style={styles.buttonSubtitle}>support@rapido.com</Text>
          </View>
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.faqCard}>
        <Text style={styles.cardTitle}>FAQs</Text>

        <TouchableOpacity style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How do I withdraw my earnings?</Text>
          <Text style={styles.faqArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.faqItem}>
          <Text style={styles.faqQuestion}>What payment methods are available?</Text>
          <Text style={styles.faqArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How to report a passenger complaint?</Text>
          <Text style={styles.faqArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Document verification process</Text>
          <Text style={styles.faqArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Need more help?</Text>
        <Text style={styles.infoText}>
          Visit our website or check the app for detailed guides and tutorials.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  supportCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  buttonContent: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  buttonSubtitle: {
    fontSize: 12,
    color: '#999',
  },
  buttonArrow: {
    fontSize: 16,
    color: '#FF6B00',
  },
  faqCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  faqItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  faqQuestion: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  faqArrow: {
    fontSize: 16,
    color: '#FF6B00',
    marginLeft: 10,
  },
  infoCard: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 8,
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
});
