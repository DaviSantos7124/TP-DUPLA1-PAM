import {StatusBar} from 'expo-status-bar';
 import {StyleSheet,Text,View} from 'react-native';
import {Pesquisa} from'../components/pesquisa.js';
 export default function Pesquisar(){
   return(
    <View style={styles.container}>
       <Pesquisa  />
    <Text>Pesquisar</Text>
    </View>
   );
 }
 const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop:90,
  
  

    backgroundColor:'#000',
  },
inputpesquisa:{
     
}
  
});