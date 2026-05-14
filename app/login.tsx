import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "./navigation";

type Prop = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Prop) {
    const [nome, setNome] = useState('Bia');
    const [email, setEmail] = useState('beatriz.korekane@aluno.senai.br');
    const [senha, setSenha] = useState('12345678');

 const handleLogin = () => {
    if (nome.trim() === "") {
        Alert.alert("Erro", "Por favor, digite o seu nome.");
        return;
    }

    if (email.includes('@') && senha.length > 6) {
        // Navega para a estrutura de abas passando o nome
        navigation.navigate('AppPrincipal', { userName: nome });
    } else {
        Alert.alert("Erro", "E-mail ou senha inválidos.");
    }
};
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Faça seu Login</Text>

        
            <TextInput
                style={styles.input}
                placeholder="Nome do Voluntário"
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.backLink}>Voltar para o Início</Text>
            </TouchableOpacity>
        </View>
    );
}


const styles = StyleSheet.create({
    container: { 
    flex: 1,
    justifyContent: 'center', 
    padding: 20, 
    backgroundColor: '#fff' 
},

    title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center' 
},

    input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 10 
},

    button: { 
    backgroundColor: '#40E0D0', 
    padding: 15, 
    borderRadius: 8, 
    alignItems: 'center' 
},

    buttonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 
},

    backLink: { 
    marginTop: 20, 
    color: '#FFB6C1', 
    textAlign: 'center' 
},

});

