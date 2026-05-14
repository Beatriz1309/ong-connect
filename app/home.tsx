import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "./navigation";

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function Home({ navigation }: Props) {

  // Funções de Navegação
  const direcionarLogin = () => {
    navigation.navigate('Login');
  };

  const direcionarEventos = () => {
    navigation.navigate('Eventos');
  };

  const direcionarDoacao = () => {
    navigation.navigate('Doacao');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Certifique-se que o caminho da logo está correto no seu projeto */}
        <Image source={require('../assets/images/logo.png')} style={styles.logo} />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.text}>Ajude a fazer a diferença</Text>
      </View>

      <View style={styles.footer}>
        {/* Botão Entrar (Rosa) */}
        <TouchableOpacity 
          style={styles.buttonEntrar} 
          onPress={direcionarLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        {/* Botão Eventos (Turquesa) */}
        <TouchableOpacity 
          style={styles.button} 
          onPress={direcionarEventos}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Eventos</Text>
        </TouchableOpacity>

        {/* Botão Doação (Turquesa) */}
        <TouchableOpacity 
          style={styles.button} 
          onPress={direcionarDoacao}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Faça uma doação</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F6",
    paddingVertical: 40,
    justifyContent: "space-between",
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginTop: 20,
  },
  formContainer: {
    width: '80%',
    alignItems: "center",
  },
  footer: {
    width: '100%',
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
  buttonEntrar: {
    width: '80%',
    alignItems: "center",
    backgroundColor: "#eb42dd", // Rosa do briefing
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    // Sombra para refinamento visual
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  button: {
    width: '80%',
    backgroundColor: "#40E0D0", // Turquesa do briefing
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    // Sombra para refinamento visual
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: {
    color: "#faf7fa",
    fontWeight: "bold",
    fontSize: 16,
  },
  text: {
    color: "#FFB6C1", // Rosa claro do texto
    fontSize: 22,
    fontWeight: "bold",
    textAlign: 'center',
  }
});