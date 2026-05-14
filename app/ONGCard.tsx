import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface ONGProps {
  nome: string;
  causa: string;
  imagem: string;
}

export const ONGCard = ({ nome, causa, imagem }: ONGProps) => (
  <View style={styles.card}>
    <Image source={{ uri: imagem }} style={styles.foto} />
    <View style={styles.info}>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.causa}>{causa}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  foto: { width: 60,
     height: 60, 
     borderRadius: 30, 
     marginRight: 15
     },
     info: { 
    flex: 1, // Faz o texto ocupar o resto do espaço
    justifyContent: 'center' 
  },

  nome: { fontSize: 18,
     fontWeight: 'bold',
      color: '#333'
     },
  causa: { fontSize: 14, 
    color: '#666'
 },
});