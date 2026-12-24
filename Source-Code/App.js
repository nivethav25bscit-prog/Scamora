import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { BookmarksProvider } from './src/context/BookmarksContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <BookmarksProvider>
          <StatusBar barStyle="light-content" backgroundColor="#05090D" />
          <RootNavigator />
        </BookmarksProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
