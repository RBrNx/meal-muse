import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DiamondPlus } from 'lucide-react-native';
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AddMealScreen from '@features/addMeal/AddMealScreen';
import { Colours, Theme } from '@library/styles';

export type RootTabParamList = {
  Home: undefined;
  AddMeal: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export const RootNavigator = React.forwardRef<NavigationContainerRef<RootTabParamList>>((_, ref) => {
  return (
    <NavigationContainer ref={ref} theme={Theme.NavigationTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colours.primary,
          tabBarInactiveTintColor: Colours.mutedText,
        }}
      >
        <Tab.Screen
          name='Home'
          component={HomeScreen}
          options={{
            title: 'Home',
            tabBarLabel: 'Home',
          }}
        />
        <Tab.Screen
          name='AddMeal'
          component={AddMealScreen}
          options={{
            title: 'Add Meal',
            tabBarLabel: 'Add Meal',
            tabBarIcon: ({ color, size }) => <DiamondPlus color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name='Settings'
          component={SettingsScreen}
          options={{
            title: 'Settings',
            tabBarLabel: 'Settings',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
});

RootNavigator.displayName = 'RootNavigator';
