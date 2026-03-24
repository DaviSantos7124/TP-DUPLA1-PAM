import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  Modal,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';

import * as Font from 'expo-font';
import { useEffect, useState } from 'react';

const contas = [
  {
    nome: 'Davi Santos',
    email: 'davisantosinacioaraujo10@gmail.com',
    foto: require('../assets/foto_conta/Foto_Davi.jpeg'),
  },
  {
    nome: 'Isaque Severo',
    email: 'isaquesevero8305@gmail.com',
    foto: require('../assets/foto_conta/foto-perfil-isaque.jpg'),
  },
];

export default function Conta() {
  const [loaded, setLoaded] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [conta, setconta] = useState(0);

  useEffect(() => {
    Font.loadAsync({
      Debby: require('../assets/fonts/Debby.ttf'),
    }).then(() => setLoaded(true));
  }, []);

  if (!loaded) return null;

  return (
    <View style={styles.container}>
      <Image source={contas[conta].foto} style={styles.foto} />
      <Text style={styles.nome}>{contas[conta].nome}</Text>
      <Text style={styles.email}>{contas[conta].email}</Text>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>Editar Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>Alterar Senha</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => setModalVisible(true)}>
        <Text style={styles.textoBotao}>Trocar Conta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSair}>
        <Text style={styles.textoBotao}>Sair</Text>
      </TouchableOpacity>

      <StatusBar style="light" />

      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.textotitulo}>Trocar De Conta</Text>

            {contas.map((c, index) => (
              <TouchableOpacity
                key={index}
                style={styles.botaoconta}
                onPress={() => {
                  setconta(index);
                  setModalVisible(false);
                }}>
                <Image source={c.foto} style={styles.fotomodal} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.nomeModal}>{c.nome}</Text>
                  <Text
                    style={styles.emailModal}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {c.email}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.botaoFechar}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.textofechar}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    backgroundColor: '#000',
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 100,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#fff',
  },
  nome: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Debby',
    letterSpacing: 1.5,
  },
  email: {
    color: '#aaa',
    marginBottom: 30,
  },
  botao: {
    backgroundColor: '#222',
    width: '80%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  botaoSair: {
    backgroundColor: '#ff4444',
    width: '80%',
    padding: 15,
    borderRadius: 10,
    marginTop: 230,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: '80%',
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  textotitulo: {
    color: '#fff',
    fontSize: 24,
    marginBottom: 10,
  },
  botaoconta: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#222',
    marginTop: 4,
  },
  fotomodal: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  nomeModal: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Debby',
    letterSpacing: 1,
  },
  emailModal: {
    color: '#aaa',
    fontSize: 14,
  },
  botaoFechar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#222',
    justifyContent: 'center',
    marginTop: 5,
  },
  textofechar: {
    color: '#fff',
    fontSize: 19,
  },
});