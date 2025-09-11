import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

function RoleSelectionScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Choose Your <Text style={styles.headerHighlight}>Role</Text></Text>
        <Text style={styles.subheaderText}>Choose your path to a cleaner tomorrow.</Text>
      </View>
      <View style={styles.rolesContainer}>
        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Image
            source={require('../../assets/citizen.png')}
            style={styles.roleImage}
          />
          <Text style={styles.roleLabel}>Citizen</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => navigation.navigate('Login')}
        >
          <Image
            source={require('../../assets/worker.png')}
            style={styles.roleImage}
          />
          <Text style={styles.roleLabel}>Worker</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  headerHighlight: {
    color: '#6b8e23',
  },
  subheaderText: {
    fontSize: 16,
    color: '#777',
  },
  rolesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  roleCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: '45%',
  },
  roleImage: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  roleLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default RoleSelectionScreen;
