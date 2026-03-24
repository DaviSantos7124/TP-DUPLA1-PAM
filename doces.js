import { View, Image, StyleSheet } from 'react-native';

export function Cardhamburguer({ imagem, width, height }) {
  return (
    <View style={[styles.card, { width, height }]}>
      <Image
        source={imagem}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderColor: '#fff',
    borderWidth: 2,
  },

  image: {
    width: '100%',
    height: '100%',
  },
});