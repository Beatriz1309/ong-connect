import React, { useState } from "react";
import { Text, View, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const router = useRouter();

    const handleLogin = () => {
        if (email.includes('@') && senha.length > 6) {
            console.log("✅ Acesso autorizado para:", email);
            // Futuramente: Navegar para a Home
        } else {
            console.log("❌ Falha no login: E-mail inválido ou senha muito curta.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Faça seu Login</Text>

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />


            {email.length > 0 && (
                <Text style={styles.helpText}>Logando como: {email}</Text>
            )}

            <TextInput
                style={styles.input}
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Confirmar Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.backLink}>Voltar para o Início</Text>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 10 },
    helpText: { fontSize: 14, marginBottom: 15, color: '#555' },
    button: { backgroundColor: '#40E0D0', padding: 15, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    backLink: { marginTop: 20, color: '#FFB6C1', textAlign: 'center' },
});