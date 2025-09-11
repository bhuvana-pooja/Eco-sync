import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';

const OTPScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>&lt;</Text>
      </TouchableOpacity>
      <Text style={styles.title}>OTP</Text>
      <View style={styles.imageContainer}>
        {/* Placeholder for OTP image */}
      </View>
      <View style={styles.otpInputContainer}>
        <TextInput style={styles.otpInput} keyboardType="numeric" maxLength={1} />
        <TextInput style={styles.otpInput} keyboardType="numeric" maxLength={1} />
        <TextInput style={styles.otpInput} keyboardType="numeric" maxLength={1} />
        <TextInput style={styles.otpInput} keyboardType="numeric" maxLength={1} />
      </View>
      <Text style={styles.infoText}>OTP has been sent to your mobile number</Text>
      <TouchableOpacity>
        <Text style={styles.resendText}>Resend OTP</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('VerifiedScreen')}
      >
        <Text style={styles.buttonText}>Verify OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6b8e23',
    marginBottom: 30,
  },
  imageContainer: {
    width: 250,
    height: 250,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 20,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 24,
  },
  infoText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5,
  },
  resendText: {
    fontSize: 14,
    color: '#6b8e23',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#6b8e23',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OTPScreen;
