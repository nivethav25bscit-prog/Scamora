import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ScamDetailScreen from '../screens/ScamDetailScreen';
import { colors } from '../theme/theme';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: colors.midnightBlack },
        headerTintColor: colors.white,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.midnightBlack },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'SCAMORA' }}
      />
      <Stack.Screen
        name="ScamDetail"
        component={ScamDetailScreen}
        options={({ route }) => ({
          title: route.params?.category?.title || 'Scam Details',
        })}
      />
    </Stack.Navigator>
  );
}
