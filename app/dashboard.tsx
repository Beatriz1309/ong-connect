import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router'; 
import { StatusBar } from 'expo-status-bar';
import { Accelerometer } from 'expo-sensors';

export default function Dashboard() {
    const router = useRouter();
    const { usuarioNome, usuarioId } = useLocalSearchParams();

    // Estado e lógica do Shake to Refresh
    const [subscription, setSubscription] = useState<any>(null);
    const SHAKE_THRESHOLD = 1.8;

    const subscribe = () => {
        Accelerometer.setUpdateInterval(100);
        const sub = Accelerometer.addListener((accelerometerData) => {
            const { x, y, z } = accelerometerData;
            const totalAcceleration = Math.sqrt(x * x + y * y + z * z);

            if (totalAcceleration > SHAKE_THRESHOLD) {
                Alert.alert("Sincronizando...", "Buscando novas doações e eventos no servidor!");
            }
        });
        setSubscription(sub);
    };

    const unsubscribe = () => {
        subscription && subscription.remove();
        setSubscription(null);
    };

    useEffect(() => {
        subscribe();
        return () => unsubscribe();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView contentContainerStyle={styles.scrollContent}>
              
                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Bem-vindo, {usuarioNome || 'Voluntário'}</Text>
                    <Text style={styles.brandText}>ONG CONNECT (ID: {usuarioId || '0'})</Text>
                </View>

                <View style={styles.mainCard}>
                    <View style={{ padding: 20 }}> 
                        <Text style={styles.cardTitle}>Impacto de Hoje</Text>
                        <Text style={styles.cardValue}>+15 Vidas Transformadas</Text>
                        <Text style={styles.cardSubtitle}>💡 Chacoalhe o celular para atualizar!</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Ações Rápidas</Text>

                <View style={styles.menuGrid}>
                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => router.push('/evento')}
                    >
                        <Text style={styles.menuIcon}>🗓️</Text>
                        <Text style={styles.menuLabel}>Ver Eventos</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.menuItem} 
                        onPress={() => router.push('/doacao')}
                    >
                        <Text style={styles.menuIcon}>🎁</Text>
                        <Text style={styles.menuLabel}>Nova Doação</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => router.push('/perfil')}
                >
                    <Text style={styles.profileButtonText}>Meu Perfil de Voluntário</Text>
                </TouchableOpacity>

            </ScrollView>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={() => router.replace('/')}
            >
                <Text style={styles.logoutText}>Sair</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F7F8', 
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        marginTop: 20,
        marginBottom: 30,
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 16,
        color: '#888',
    },
    brandText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4B2C82', 
    },
    mainCard: {
        backgroundColor: '#E840D8', 
        borderRadius: 20,
        marginBottom: 30,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    cardTitle: {
        color: '#FFF',
        fontSize: 14,
        opacity: 0.9,
    },
    cardValue: {
        color: '#FFF',
        fontSize: 22,
        fontWeight: 'bold',
        marginVertical: 5,
    },
    cardSubtitle: {
        color: '#FFF',
        fontSize: 12,
        opacity: 0.9,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    menuGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    menuItem: {
        backgroundColor: '#40E0D0', 
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        width: '48%', 
    },
    menuIcon: {
        fontSize: 30,
        marginBottom: 10,
    },
    menuLabel: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    profileButton: {
        borderWidth: 2,
        borderColor: '#40E0D0',
        padding: 15,
        borderRadius: 15,
        alignItems: 'center',
    },
    profileButtonText: {
        color: '#00A896',
        fontWeight: 'bold',
    },
    logoutButton: {
        padding: 20,
        alignItems: 'center',
        marginBottom: 10,
    },
    logoutText: {
        color: '#888',
        fontWeight: '600',
    },
});