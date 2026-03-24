import { Text, View, StyleSheet, Image } from 'react-native';

export function Logo({ logo, titulo }) {
  return (
    <View style={styles.container}>
      <Image
        style={{
          width: 65,
          height: 65,
          borderRadius: 100,
          borderColor: '#fff',
          borderWidth: 2.5,
        }}
        source={logo}
      />

      <Text style={styles.logo}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    color: '#fff',
    fontSize: 34,
    marginLeft: 45,
    fontFamily: 'Debby',
    letterSpacing: 4,
  },
});
