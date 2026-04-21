import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import RideDetailsScreen from './screens/RideDetailsScreen';
import NavigationScreen from './screens/NavigationScreen';
import PINVerificationScreen from './screens/PINVerificationScreen';
import EarningsScreen from './screens/EarningsScreen';
import IncentivesScreen from './screens/IncentivesScreen';
import HistoryScreen from './screens/HistoryScreen';
import SupportScreen from './screens/SupportScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RideDetails" component={RideDetailsScreen} />
      <Stack.Screen name="Navigation" component={NavigationScreen} />
      <Stack.Screen name="PINVerification" component={PINVerificationScreen} />
    </Stack.Navigator>
  );
}

function EarningsTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="EarningsMain" component={EarningsScreen} />
      <Stack.Screen name="Incentives" component={IncentivesScreen} />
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

function SupportTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SupportMain" component={SupportScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isOnboarded, setIsOnboarded] = React.useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            {isLoggedIn && !isOnboarded && (
              <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
            )}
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
                    tabBarLabel: 'Home',
                    headerShown: false,
                  }}
                />
                <Tab.Screen
                  name="Earnings"
                  component={EarningsTab}
                  options={{
                    tabBarLabel: 'Earnings',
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
                  name="Support"
                  component={SupportTab}
                  options={{
                    tabBarLabel: 'Support',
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
