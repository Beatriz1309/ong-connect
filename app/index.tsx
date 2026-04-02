import React from "react";
import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router"; 

export default function Index() {
  const router = useRouter(); 

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.text}>Ajude a fazer a diferença</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.buttonEntrar} 
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => console.log('Eventos')}>
          <Text style={styles.buttonText}>Eventos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => console.log('Doação')}>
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
  },
  formContainer: {
    width: '80%',
    alignItems: "center",
  },
  footer: {
    width: '100%',
    alignItems: "center",
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginTop: 15,
    backgroundColor: '#fff',
  },
  helpText: {
    marginTop: 10,
    color: '#666',
    fontSize: 14,
  },
  buttonEntrar: {
    width: '80%',
    alignItems: "center",
    backgroundColor: "#eb42dd",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    width: '80%',
    backgroundColor: "#40E0D0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#faf7fa",
    fontWeight: "bold",
    fontSize: 16,
  },
  text: {
    color: "#FFB6C1",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: 'center',
  }
});
