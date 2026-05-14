import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DoacaoScreen() {
  const handleDoar = (valor: string) => {
    Alert.alert("Obrigado!", `Sua intenção de doação de R$ ${valor} foi registrada. Você será redirecionado para o pagamento.`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="heart" size={80} color="#eb42dd" />
        <Text style={styles.title}>Faça uma Doação</Text>
        <Text style={styles.subtitle}>Sua contribuição transforma vidas e apoia nossas causas.</Text>
      </View>

      <View style={styles.valuesGrid}>
        {['10', '20', '50', '100'].map((valor) => (
          <TouchableOpacity 
            key={valor} 
            style={styles.valueButton} 
            onPress={() => handleDoar(valor)}
          >
            <Text style={styles.valueText}>R$ {valor}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.customButton} onPress={() => Alert.alert("Valor Personalizado", "Digite o valor que deseja doar.")}>
        <Text style={styles.customButtonText}>Outro Valor</Text>
      </TouchableOpacity>

      <View style={styles.footerInfo}>
        <Text style={styles.footerText}>Doação 100% segura via PIX ou Cartão</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { alignItems: 'center', marginTop: 50, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#4B2C82', marginTop: 10 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 10, paddingHorizontal: 20 },
  valuesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  valueButton: {
    width: '45%',
    backgroundColor: '#40E0D0',
    paddingVertical: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
  },
  valueText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  customButton: {
    borderWidth: 2,
    borderColor: '#eb42dd',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  customButtonText: { color: '#eb42dd', fontWeight: 'bold', fontSize: 16 },
  footerInfo: { marginTop: 40, alignItems: 'center' },
  footerText: { color: '#bbb', fontSize: 12 },
});