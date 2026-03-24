import { StyleSheet, View, Image, Dimensions } from 'react-native';
import { useEffect, useState } from 'react';

const imagens = [
  require('../assets/hamburguer_carrousel.jpg'),
  require('../assets/refrigerantes_carrousel.jpg'),
  require('../assets/coxinha_carrousel.avif'),
  require('../assets/torta_de_morango_carrousel.jpg'),
];

export function Carrousel() {
  const [imagematual, setImagematual] = useState(0);
  const largura = Dimensions.get('window').width;

  useEffect(() => {
    const interval = setInterval(() => {
      setImagematual((atual) => (atual + 1) % imagens.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        style={{ width: largura - 40, height: 200, borderRadius: 10 }}
        source={imagens[imagematual]}
      />
      <View style={styles.indicadorcontainer}>
        {imagens.map((_, indicador) => (
          <View
            key={indicador}
            style={[
              styles.indicador,
              {
                backgroundColor:
                  indicador === imagematual ? '#007AFF' : '#808080',
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ecf0f1',
    padding: 8,
    borderRadius: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 15,
  },
  indicador: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginLeft: 10,
  },
  indicadorcontainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
});