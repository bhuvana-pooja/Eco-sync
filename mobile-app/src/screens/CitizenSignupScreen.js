import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// Removed react-native-paper import
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

function CitizenSignupScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isBulkGenerator, setIsBulkGenerator] = useState(false);

  const handleSignUp = () => {
    if (isBulkGenerator) {
      navigation.navigate('BulkFormScreen');
    } else {
      navigation.navigate('OTPScreen');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Join the</Text>
          <Text style={styles.headerText}>Green Movement Today!</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign up!!!</Text>
          <Text style={styles.cardSubtitle}>
            To access doorstep waste services, rewards, and a cleaner community
          </Text>

          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Phone number</Text>
          <TextInput
            style={styles.input}
            placeholder="+91"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />
          <Text style={styles.hintText}>
            We'll send a one-time password to verify your number
          </Text>

          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enable location to auto-fill your address."
            value={location}
            onChangeText={setLocation}
          />
          <Text style={styles.hintText}>
            Enable location to auto-fill your address.
          </Text>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity onPress={() => setTermsAccepted(!termsAccepted)}>
              <MaterialCommunityIcons
                name={termsAccepted ? 'checkbox-marked-outline' : 'checkbox-blank-outline'}
                size={24}
                color="#6b8e23"
              />
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>I agree to the Terms & Privacy Policy</Text>
          </View>
          <View style={styles.checkboxContainer}>
            <TouchableOpacity onPress={() => setIsBulkGenerator(!isBulkGenerator)}>
              <MaterialCommunityIcons
                name={isBulkGenerator ? 'checkbox-marked-outline' : 'checkbox-blank-outline'}
                size={24}
                color="#6b8e23"
              />
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>Bulk Waste Generator</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSignUp}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  header: {
    backgroundColor: '#6b8e23',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'orange',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 5,
    fontSize: 16,
    color: '#333',
  },
  hintText: {
    fontSize: 12,
    color: '#9e9e9e',
    marginTop: 5,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#555',
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#6b8e23',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CitizenSignupScreen;
