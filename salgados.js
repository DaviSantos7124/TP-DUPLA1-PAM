
import { StyleSheet, Text, View,ScrollView,TouchableOpacity } from 'react-native';


import { Cardhamburguer } from './cardHamburguer';
 export  function Produto({imagem,preco,titulo}){
    
   return(
    <View style={styles.container}>
     <View style={styles.produto} >
     <Cardhamburguer   imagem={imagem} height={135} width={155}/>
     <Text style={styles.texto} >{titulo}</Text>
          <Text style={styles.textopreco} >{preco}</Text>
       </View>
    </View>
   );
 }
 const styles = StyleSheet.create({
  container: {
 

  backgroundColor:'#111',
  padding:10,
  height:270,
borderRadius:10,
  },
texto:{
  color:'#fff',
  fontSize:25,
  marginTop:10,
},
textopreco:{
  color: '#fff',
  fontSize: 16,
  fontWeight:'bold',
  backgroundColor: '#ff3b30', 
  borderRadius: 10,
  padding:8,
  alignSelf: 'flex-start',
  marginTop:10,

},
produto:{
  width:155,
  
}
});