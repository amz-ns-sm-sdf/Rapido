import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import RideSearchScreen from './screens/RideSearchScreen';
import LiveRideScreen from './screens/LiveRideScreen';
import RideSummaryScreen from './screens/RideSummaryScreen';
import RatingScreen from './screens/RatingScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import WalletScreen from './screens/WalletScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RideSearch" component={RideSearchScreen} />
      <Stack.Screen name="LiveRide" component={LiveRideScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RideSummary" component={RideSummaryScreen} />
      <Stack.Screen name="Rating" component={RatingScreen} />
    </Stack.Navigator>
  );
}

function HistoryTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HistoryMain" component={HistoryScreen} />
    </Stack.Navigator>
  );
}

function ProfileTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="WalletScreen" component={WalletScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          </>
        ) : (
          <Stack.Screen
            name="Main"
            options={{ headerShown: false }}
          >
            {() => (
              <Tab.Navigator
                screenOptions={{
                  tabBarActiveTintColor: '#FF6B00',
                  tabBarInactiveTintColor: '#999',
                }}
              >
                <Tab.Screen
                  name="Home"
                  component={HomeTab}
                  options={{
                    tabBarLabel: 'Book',
                    headerShown: false,
                  }}
                />
                <Tab.Screen
                  name="History"
                  component={HistoryTab}
                  options={{
                    tabBarLabel: 'Rides',
                    headerShown: false,
                  }}
                />
                <Tab.Screen
                  name="Profile"
                  component={ProfileTab}
                  options={{
                    tabBarLabel: 'Account',
                    headerShown: false,
                  }}
                />
              </Tab.Navigator>
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
