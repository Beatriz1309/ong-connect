import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const listaEventos = [
  { id: '1', titulo: 'Mutirão de Adoção', data: '20/05/2026', local: 'Parque Central', icon: 'paw' },
  { id: '2', titulo: 'Plantio de Mudas', data: '25/05/2026', local: 'Reserva Ecológica', icon: 'leaf' },
  { id: '3', titulo: 'Arrecadação de Alimentos', data: '01/06/2026', local: 'Sede da ONG', icon: 'fast-food' },
];

export default function EventosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Próximos Eventos</Text>
      
      <FlatList
        data={listaEventos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => Alert.alert("Inscrição", `Deseja participar do evento: ${item.titulo}?`)}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon as any} size={30} color="#fff" />
            </View>
            <View style={styles.info}>
              <Text style={styles.eventTitle}>{item.titulo}</Text>
              <Text style={styles.eventDetails}><Ionicons name="calendar-outline" /> {item.data}</Text>
              <Text style={styles.eventDetails}><Ionicons name="location-outline" /> {item.local}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F6', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#4B2C82', marginTop: 40, marginBottom: 20 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconContainer: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#eb42dd', justifyContent: 'center', alignItems: 'center'
  },
  info: { marginLeft: 15, flex: 1 },
  eventTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  eventDetails: { fontSize: 14, color: '#666', marginTop: 2 },
});