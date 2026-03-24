import React, { useState, useEffect } from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FontAwesome from '@expo/vector-icons/FontAwesome';

import CustomSplash from './components/CustomSplash';
import home from './telas/home';
import conta from './telas/conta';
import hamburguer from './telas/Hamburguer';
import pesquisar from './telas/pesquisar';
import bebidas from './telas/bebidas';
import salgados from './telas/salgados';
import doces from './telas/doces';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function homestack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={home} />
      <Stack.Screen name="Hambúrguer" component={hamburguer} />
      <Stack.Screen name="Bebidas" component={bebidas} />
      <Stack.Screen name="Salgados" component={salgados} />
      <Stack.Screen name="Doces" component={doces} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [appReady, setAppReady] = useState(false);

  if (!appReady) {
    return <CustomSplash onFinish={() => setAppReady(true)} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#000',
            borderTopColor: '#000',
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#777',
        }}>
        <Tab.Screen
          name="HomeTab"
          component={homestack}
          options={{
            headerShown: false,
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="home" size={size} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name="Pesquisar"
          component={pesquisar}
          options={{
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="search" size={size} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name="Conta"
          component={conta}
          options={{
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="user-circle" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>

      <SafeAreaView style={styles.container}>
        <StatusBar
          backgroundColor="#000"
          barStyle="light-content"
          translucent={true}
        />
      </SafeAreaView>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 1,
    backgroundColor: '#000',
  },
});
