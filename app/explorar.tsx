import React, { useState, useEffect } from 'react';
import { 
  View, 
  FlatList, 
  ActivityIndicator, 
  StyleSheet, 
  Text, 
  Alert, 
  TouchableOpacity 
} from 'react-native';
import { ONGCard } from './ONGCard'; 

const dadosONGs = [
  { id: '1', nome: 'Patinhas Felizes', causa: 'Proteção Animal', imagem: 'https://picsum.photos/200' },
  { id: '2', nome: 'Verde Vida', causa: 'Meio Ambiente', imagem: 'https://picsum.photos/201' },
  { id: '3', nome: 'Educa Mais', causa: 'Educação Infantil', imagem: 'https://picsum.photos/202' },
  { id: '4', nome: 'Sopa do Bem', causa: 'Combate à Fome', imagem: 'https://picsum.photos/203' },
];

export default function ExploraScreen() {
  const [carregando, setCarregando] = useState(true);
  const [ongs, setOngs] = useState<any[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOngs(dadosONGs);
      setCarregando(false);
    }, 2000); 

    return () => clearTimeout(timer); 
  }, []);

  // Função para lidar com o clique na ONG (Objetivo 1 da nova etapa)
  const handlePressONG = (ong: any) => {
    Alert.alert(
      ong.nome,
      `Causa: ${ong.causa}\n\nEsta é uma descrição detalhada simulada sobre como esta ONG impacta positivamente a sociedade através da causa de ${ong.causa.toLowerCase()}.`,
      [{ text: "Fechar", style: "cancel" }]
    );
  };

  if (carregando) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#40E0D0" />
        <Text style={styles.loadingText}>Buscando causas próximas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explorar ONGs</Text>
      
      <FlatList
        data={ongs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          /* Envolvemos o card com TouchableOpacity para torná-lo clicável */
          <TouchableOpacity 
            onPress={() => handlePressONG(item)}
            activeOpacity={0.7}
          >
            <ONGCard 
              nome={item.nome} 
              causa={item.causa} 
              imagem={item.imagem} 
            />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F4F7F6', 
    paddingHorizontal: 20 
  },
  centered: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginTop: 50, 
    marginBottom: 20, 
    color: '#4B2C82' 
  },
  list: { 
    paddingBottom: 20 
  },
  loadingText: { 
    marginTop: 10, 
    color: '#666' 
  }
});