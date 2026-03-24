import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect, useState } from 'react';
import dados from './produtosPesquisa';

export function Pesquisa() {
  const [pesquisa, setpesquisa] = useState('');
  const [lista, setlista] = useState(dados);

  useEffect(() => {
    if (pesquisa === '') {
      setlista(dados);
    } else {
      setlista(
        dados.filter((produto) => {
          if (produto.nome.toLowerCase().indexOf(pesquisa.toLowerCase()) > -1) {
            return true;
          } else {
            return false;
          }
        })
      );
    }
  }, [pesquisa]);
  return (
    <View style={{ flex: 1, backgroundColor: '#000', paddingTop: 60 }}>
      <Text style={styles.titulo}>Pesquisa</Text>

      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder={'Pesquisar'}
          placeholderTextColor="#000"
          value={pesquisa}
          onChangeText={(p) => setpesquisa(p)}
        />
        <FontAwesome name="search" style={styles.icon} size={20} color="#000" />
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.imagem} style={styles.img} />

            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.descricao}>{item.descricao}</Text>
              <Text style={styles.preco}>{item.preco}</Text>
            </View>

            <TouchableOpacity style={styles.botao}>
              <Text style={{ color: '#fff' }}>Comprar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
  },

  container: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  input: {
    flex: 1,
    color: '#000',
    fontSize: 16,
  },

  icon: {
    marginLeft: 10,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 10,
    borderRadius: 15,
  },

  img: {
    width: 60,
    height: 60,
    borderRadius: 10,
    resizeMode: 'cover',
  },

  nome: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  descricao: {
    marginTop: 10,
    color: '#aaa',
  },

  preco: {
    marginTop: 10,
    color: '#fff',
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
});
