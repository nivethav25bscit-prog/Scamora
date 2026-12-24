import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import { colors } from '../theme/theme';

const Stack = createNativeStackNavigator();

export default function AuthStack({ onAuthSuccess }) {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerStyle: { backgroundColor: colors.midnightBlack },
        headerTintColor: colors.white,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.midnightBlack },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Login" options={{ title: '' }}>
        {(props) => <LoginScreen {...props} onLoginSuccess={onAuthSuccess} />}
      </Stack.Screen>
      <Stack.Screen name="Register" options={{ title: '' }}>
        {(props) => (
          <RegisterScreen {...props} onRegisterSuccess={onAuthSuccess} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
