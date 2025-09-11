import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const GetStartedScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Image
          source={require('../../assets/logo.png')} // Assuming you have a logo asset in your assets folder
          style={styles.logo}
        />
        <Text style={styles.title}>Eco-Sync</Text>
        <Text style={styles.tagline}>
          Your daily companion for a cleaner planet.
        </Text>
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.subtitle}>
          Together, let's make waste management simple and sustainable.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('RoleSelection')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  topContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  bottomContainer: {
    width: '100%',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6b8e23',
    marginTop: 10,
  },
  tagline: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
    marginTop: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6b8e23',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  loginText: {
    fontSize: 14,
    color: '#888',
  },
  loginLink: {
    fontSize: 14,
    color: '#6b8e23',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default GetStartedScreen;
