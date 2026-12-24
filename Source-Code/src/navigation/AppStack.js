import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookmarksScreen from '../screens/BookmarksScreen';
import EmergencyScreen from '../screens/EmergencyScreen';
import HomeScreen from '../screens/HomeScreen';
import MessageCheckerScreen from '../screens/MessageCheckerScreen';
import ProfileScreen from '../screens/ProfileScreen';
import QuizScreen from '../screens/QuizScreen';
import ResourcesScreen from '../screens/ResourcesScreen';
import RightsScreen from '../screens/RightsScreen';
import ScamDetailsScreen from '../screens/ScamDetailsScreen';
import ScamExamplesScreen from '../screens/ScamExamplesScreen';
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
        name="ScamDetails"
        component={ScamDetailsScreen}
        options={({ route }) => ({
          title: route.params?.category?.title || 'Scam Details',
        })}
      />
      <Stack.Screen
        name="Rights"
        component={RightsScreen}
        options={{ title: 'Rights & Responsibilities' }}
      />
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ title: 'Awareness Quiz' }}
      />
      <Stack.Screen
        name="ScamExamples"
        component={ScamExamplesScreen}
        options={{ title: 'Real-Life Examples' }}
      />
      <Stack.Screen
        name="MessageChecker"
        component={MessageCheckerScreen}
        options={{ title: 'Message Checker' }}
      />
      <Stack.Screen
        name="Emergency"
        component={EmergencyScreen}
        options={{ title: 'Emergency Assistance' }}
      />
      <Stack.Screen
        name="Resources"
        component={ResourcesScreen}
        options={{ title: 'Safety Resources' }}
      />
      <Stack.Screen
        name="Bookmarks"
        component={BookmarksScreen}
        options={{ title: 'Bookmarks' }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Stack.Navigator>
  );
}
