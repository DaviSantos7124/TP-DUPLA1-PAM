import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import * as Font from 'expo-font';

export default function CustomSplash({ onFinish }) {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    Font.loadAsync({
      Debby: require('../assets/fonts/Debby.ttf'),
    }).then(() => setFontsLoaded(true));

    const timer = setTimeout(() => onFinish(), 7000);
    return () => clearTimeout(timer);
  }, []);

  if (!fontsLoaded) {
    return null; 
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>
        Cardápio{"\n"}Digital
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 250,
    height: 270,
  },
  title: {
    color: '#fff',
    fontSize: 64,
    lineHeight: 70,
    letterSpacing: 5.12,
    fontFamily: 'Debby',
    textAlign: 'center',
    marginTop: 20,
  },
});