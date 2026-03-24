import { View, Text, Image, StyleSheet } from 'react-native';

export function Card({ imagem, titulo, width, height }) {
  return (
    <View style={[styles.card, { width: width }, { height: height }]}>
      <Image source={imagem} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 100,
  },
});
