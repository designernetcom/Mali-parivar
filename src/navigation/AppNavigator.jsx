import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../hooks/useAuth';

// Screens
import HomeScreen from '../screens/common/HomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegistrationScreen from '../screens/registration/RegistrationScreen';
import FamilyTreeScreen from '../screens/family/FamilyTreeScreen';
import CommunityScreen from '../screens/community/CommunityScreen';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';

const Stack = createNativeStackNavigator();

// Main Stack Navigator
export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1976d2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {user ? (
          // Admin is logged in - show Admin Dashboard directly without tabs
          <>
            <Stack.Screen
              name="AdminDashboard"
              component={AdminDashboardScreen}
              options={{
                headerShown: false,
                title: 'Admin Dashboard'
              }}
            />
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'क्षत्रिय माळी परिवार' }}
            />
            <Stack.Screen
              name="Registration"
              component={RegistrationScreen}
              options={{
                title: 'Member Registration',
                headerBackTitle: 'Back'
              }}
            />
            <Stack.Screen
              name="Community"
              component={CommunityScreen}
              options={{
                title: 'Community',
                headerBackTitle: 'Back'
              }}
            />
            <Stack.Screen
              name="Family"
              component={FamilyTreeScreen}
              options={{
                title: 'Family',
                headerBackTitle: 'Back'
              }}
            />
          </>
        ) : (
          // Unauthenticated Stack
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                title: 'क्षत्रिय माळी परिवार',
                headerShown: true,
                headerStyle: {
                  backgroundColor: '#1976d2',
                },
              }}
            />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{
                title: 'Admin Login',
                headerBackTitle: 'Back'
              }}
            />
            <Stack.Screen
              name="Registration"
              component={RegistrationScreen}
              options={{
                title: 'Member Registration',
                headerBackTitle: 'Back'
              }}
            />
            <Stack.Screen
              name="Community"
              component={CommunityScreen}
              options={{
                title: 'Community',
                headerBackTitle: 'Back'
              }}
            />
            <Stack.Screen
              name="Family"
              component={FamilyTreeScreen}
              options={{
                title: 'Family',
                headerBackTitle: 'Back'
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
