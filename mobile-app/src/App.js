import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ReportScreen from './screens/ReportScreen';
import DrivesScreen from './screens/DrivesScreen';
import PickupStatusScreen from './screens/PickupStatusScreen';
import GetStartedScreen from './screens/GetStartedScreen';
import SignUpScreen from './screens/CitizenSignupScreen';
import RoleSelectionScreen from './screens/RoleSelectionScreen';
import BulkFormScreen from './screens/BulkFormScreen';
import OTPScreen from './screens/OTPScreen';
import VerifiedScreen from './screens/VerifiedScreen';

// Create a stack navigator
const Stack = createNativeStackNavigator();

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
          name="BulkFormScreen"
          component={BulkFormScreen}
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}
