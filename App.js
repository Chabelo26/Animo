import { useFonts, Orbitron_700Bold } from '@expo-google-fonts/orbitron';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [contadorAnimo, setContadorAnimo] = useState(0);
  const aumentarAnimo = () => {
    setContadorAnimo(contadorAnimo + 1);
  }
  const disminuirAnimo = () => {
    setContadorAnimo(contadorAnimo - 1);
  }
  const cambioImagen = () => {
    if (contadorAnimo === 0) {
      return require('./assets/Imagenes/sad1.jpeg');
    }
    else if (contadorAnimo === 1) {
      return require('./assets/Imagenes/sad2.jpeg');
    }
    else if (contadorAnimo === 2) {
      return require('./assets/Imagenes/sad3.jpeg');
    }
    else if (contadorAnimo === 3) {
      return require('./assets/Imagenes/sad4.jpeg');
    }
    else if (contadorAnimo === 4) {
      return require('./assets/Imagenes/sad5.jpeg');
    }
    else if (contadorAnimo === 5) {
      return require('./assets/Imagenes/feliz6.jpeg');
    }
    if (contadorAnimo === 6) {
      return require('./assets/Imagenes/feliz1.jpeg');
    }
    else if (contadorAnimo === 7) {
      return require('./assets/Imagenes/feliz2.jpeg');
    }
    else if (contadorAnimo === 8) {
      return require('./assets/Imagenes/feliz3.jpeg');
    }
    else if (contadorAnimo === 9) {
      return require('./assets/Imagenes/feliz4.jpeg');
    }
    else if (contadorAnimo === 10) {
      return require('./assets/Imagenes/feliz5.jpeg');
    } 
  };
  const cambioAnimo = () => {
    if (contadorAnimo === 0) {
      return "Ando bien achicoplado";
    }
    else if (contadorAnimo === 2) {
      return "Sigo achicoplado pero no tan achicoplado";
    }
    else if (contadorAnimo === 4) {
      return "No se como me siento, pero me siento bien";
    }
    else if (contadorAnimo === 6) {
      return "Puede que haya luz al final del tunel";
    }
    else if (contadorAnimo === 8) {
      return "Definitvimente nada puede contra mi";
    }
    else if (contadorAnimo === 10) {
      return "El espiritu humano es indomable, nada me puede vencer";
    }
  };
  let [fontsLoaded] = useFonts({
    Orbitron_700Bold,
  });
  // Si la fuente aún no carga, retornamos null para no mostrar una pantalla rota
  if (!fontsLoaded) return null;
  return (
    <View style={styles.container}>
        <View style={styles.titleContainer}> 
          <Text style={styles.textTile}>ANIMO?</Text>
        </View>
        <View style={styles.ImagenContainer}>
          <Image source={cambioImagen()} style={styles.AnimoIma} />
          <Text style={styles.cantidad}>{contadorAnimo}</Text>
          <Text style={styles.mensaje}>{cambioAnimo()}</Text>
        </View>
        <View style={styles.butonContainer}>
          <Pressable style={styles.botonAnimo}onPress={aumentarAnimo}disabled={contadorAnimo >= 10}>
          <Text style={styles.textoboton}>Animado</Text>
          </Pressable>
          <Pressable style={styles.botonDesanimo}onPress={disminuirAnimo}disabled={contadorAnimo <= 0}
>
          <Text style={styles.textoboton}>Desanimado</Text>
          </Pressable>
            </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },

  titleContainer:{
    marginBottom:20
  },

  textTile:{
    fontSize:40,
    color:'#1B5E20',
    fontFamily:'Orbitron_700Bold',
    letterSpacing:3
  },

  ImagenContainer:{
    alignItems:'center',
    backgroundColor:'#FFFFFF',
    padding:25,
    borderRadius:20,
    shadowColor:'#000',
    shadowOpacity:0.2,
    shadowRadius:10,
    elevation:8,
    marginBottom:30
  },

  AnimoIma:{
    width:180,
    height:180,
    borderRadius:20,
    marginBottom:15
  },

  cantidad:{
    fontSize:45,
    color:'#2E7D32',
    fontWeight:'bold'
  },

  mensaje:{
    fontSize:18,
    color:'#33691E',
    textAlign:'center',
    marginTop:10,
    width:250
  },

  butonContainer:{
    flexDirection:'row',
    gap:20
  },

  botonAnimo:{
    backgroundColor:'#2E7D32',
    paddingVertical:15,
    paddingHorizontal:25,
    borderRadius:15
  },

  botonDesanimo:{
    backgroundColor:'#81C784',
    paddingVertical:15,
    paddingHorizontal:25,
    borderRadius:15
  },

  textoboton:{
    color:'white',
    fontSize:16,
    fontWeight:'bold'
  }

});