import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {VehicleDetailScreen} from '../screens/VehicleDetailScreen';
import {VehicleListScreen} from '../screens/VehicleListScreen';
import {colors, typography} from '../theme';
import {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {backgroundColor: colors.surface},
          headerTitleStyle: {
            fontSize: typography.subtitle.fontSize,
            fontWeight: typography.subtitle.fontWeight,
            color: colors.textPrimary,
          },
          headerTintColor: colors.primary,
          headerShadowVisible: false,
          contentStyle: {backgroundColor: colors.background},
        }}>
        <Stack.Screen
          name="VehicleList"
          component={VehicleListScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="VehicleDetail"
          component={VehicleDetailScreen}
          options={{title: 'Detail Kendaraan'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
