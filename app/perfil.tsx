import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function PerfilScreen() {
  const route = useRoute();
  const { userName } = route.params as { userName: string };

  const escolherInteresses = () => {
    Alert.alert(
      "Editar Interesses",
      "Qual causa você prefere apoiar?",
      [
        { text: "Educação", onPress: () => console.log("Escolheu Educação") },
        { text: "Meio Ambiente", onPress: () => console.log("Escolheu Meio Ambiente") },
        { text: "Saúde", onPress: () => console.log("Escolheu Saúde") },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
         <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userName.substring(0,1)}</Text>
         </View>
         <Text style={styles.userName}>{userName}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={escolherInteresses}>
        <Text style={styles.buttonText}>Editar Interesses</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F6', padding: 20, alignItems: 'center' },
  header: { alignItems: 'center', marginVertical: 30 },
  avatar: { 
    width: 80, height: 80, borderRadius: 40, 
    backgroundColor: '#4B2C82', justifyContent: 'center', alignItems: 'center',
    elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3, shadowRadius: 3 // Refinamento Visual (Item 3)
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: 'bold' },
  userName: { fontSize: 22, fontWeight: 'bold', marginTop: 10, color: '#333' },
  button: {
    backgroundColor: '#40E0D0',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25, // Borda arredondada
    elevation: 3, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});