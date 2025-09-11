import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';

const BulkFormScreen = ({ navigation }) => {
  const [wasteGeneration, setWasteGeneration] = useState(null);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>&lt;</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Bulk waste generator</Text>
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Organization/Apartment Name"
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Number of Units/Residents"
          placeholderTextColor="#888"
          keyboardType="numeric"
        />
        <Text style={styles.sectionTitle}>Approx. daily waste generation</Text>
        <View style={styles.radioContainer}>
          <TouchableOpacity 
            style={styles.radioOption}
            onPress={() => setWasteGeneration('high')}
          >
            <View style={[styles.radio, wasteGeneration === 'high' && styles.radioSelected]}></View>
            <Text style={styles.radioText}>High</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.radioOption}
            onPress={() => setWasteGeneration('medium')}
          >
            <View style={[styles.radio, wasteGeneration === 'medium' && styles.radioSelected]}></View>
            <Text style={styles.radioText}>Medium</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.radioOption}
            onPress={() => setWasteGeneration('low')}
          >
            <View style={[styles.radio, wasteGeneration === 'low' && styles.radioSelected]}></View>
            <Text style={styles.radioText}>Low</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.sectionTitle}>Contact Person details</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Contact no."
          placeholderTextColor="#888"
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Position (Eg: Security, Community head, etc.)"
          placeholderTextColor="#888"
        />
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('OTPScreen')}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
  },
  backText: {
    fontSize: 24,
    color: '#6b8e23',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 100,
    marginBottom: 30,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    marginTop: 10,
  },
  radioContainer: {
    flexDirection: 'column',
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6b8e23',
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: '#6b8e23',
  },
  radioText: {
    fontSize: 16,
    color: '#555',
  },
  button: {
    backgroundColor: '#6b8e23',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default BulkFormScreen;
