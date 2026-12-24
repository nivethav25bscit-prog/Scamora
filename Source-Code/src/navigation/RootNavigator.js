import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppStack from './AppStack';
import AuthStack from './AuthStack';

export default function RootNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppStack onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <AuthStack onAuthSuccess={() => setIsAuthenticated(true)} />
      )}
    </NavigationContainer>
  );
}
