import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ReportScreen from './screens/ReportScreen';
import DrivesScreen from './screens/DrivesScreen';
import PickupStatusScreen from './screens/PickupStatusScreen';
import GetStartedScreen from './screens/GetStartedScreen';
import SignUpScreen from './screens/CitizenSignupScreen';
import RoleSelectionScreen from './screens/RoleSelectionScreen';

import OTPScreen from './screens/OTPScreen';
import VerifiedScreen from './screens/VerifiedScreen';
import BulkFormScreen from './screens/BulkFormScreen';

// Create a stack navigator
const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={homeStyles.container}>
      <Text style={homeStyles.title}>Welcome to Eco-sync!</Text>
      <TouchableOpacity
        style={homeStyles.button}
        onPress={() => navigation.navigate('Report')}
      >
        <Text style={homeStyles.buttonText}>Go to Report Screen</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={homeStyles.button}
        onPress={() => navigation.navigate('Drives')}
      >
        <Text style={homeStyles.buttonText}>Go to Drives Screen</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={homeStyles.button}
        onPress={() => navigation.navigate('PickupStatus')}
      >
        <Text style={homeStyles.buttonText}>Go to Pickup Status</Text>
      </TouchableOpacity>
    </View>
  );
}

const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6b8e23',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="GetStarted">
        <Stack.Screen
          name="GetStarted"
          component={GetStartedScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{ headerShown: false }}
        />
       
        <Stack.Screen
          name="RoleSelection"
          component={RoleSelectionScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Report"
          component={ReportScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Drives"
          component={DrivesScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PickupStatus"
          component={PickupStatusScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OTPScreen"
          component={OTPScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="VerifiedScreen"
          component={VerifiedScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="BulkFormScreen"
          component={BulkFormScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
