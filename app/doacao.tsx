import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function DoacaoScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const handleDoar = (valor: string) => {
    Alert.alert("Obrigado!", `Sua intenção de doação de R$ ${valor} foi registrada. Você será redirecionado para o pagamento.`);
  };

  // Selecionar imagem da galeria
  const pickImageFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permissão Negada', 'É necessária a permissão para acessar suas fotos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    } else {
      // Caso cancele a escolha na galeria
      setImageUri(null);
    }
  };

  // Tirar foto com a câmera
  const takePhotoWithCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permissão Negada', 'É necessária a permissão para usar a câmera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    } else {
      // Caso cancele ao tirar a foto
      setImageUri(null);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Ionicons name="heart" size={80} color="#eb42dd" />
        <Text style={styles.title}>Faça uma Doação</Text>
        <Text style={styles.subtitle}>Sua contribuição transforma vidas e apoia nossas causas.</Text>
      </View>

      {/* Seção de Anexo / Foto da Causa ou Comprovante */}
      <View style={styles.imageSection}>
        <Text style={styles.sectionTitle}>Foto da Causa ou Comprovante</Text>

        {imageUri ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
            <TouchableOpacity style={styles.removeImageButton} onPress={() => setImageUri(null)}>
              <Ionicons name="trash-outline" size={18} color="#FFF" />
              <Text style={styles.removeImageText}>Remover Foto</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <Ionicons name="image-outline" size={40} color="#aaa" />
            <Text style={styles.placeholderText}>Nenhuma imagem anexada</Text>
          </View>
        )}

        <View style={styles.pickerButtonsRow}>
          <TouchableOpacity style={styles.pickerButton} onPress={pickImageFromGallery}>
            <Ionicons name="images-outline" size={20} color="#FFF" />
            <Text style={styles.pickerButtonText}>Galeria</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.pickerButton, styles.cameraButton]} onPress={takePhotoWithCamera}>
            <Ionicons name="camera-outline" size={20} color="#FFF" />
            <Text style={styles.pickerButtonText}>Câmera</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Valores de Doação */}
      <Text style={styles.sectionTitle}>Selecione o Valor</Text>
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
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', marginTop: 30, marginBottom: 25 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#4B2C82', marginTop: 10 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 10, paddingHorizontal: 20 },
  
  // Estilos da Seção de Imagem
  imageSection: {
    marginBottom: 25,
    backgroundColor: '#F9F9F9',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  imageContainer: { alignItems: 'center', marginBottom: 15 },
  previewImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 8 },
  removeImageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E74C3C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 5,
  },
  removeImageText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  placeholderContainer: {
    height: 120,
    backgroundColor: '#EFEFEF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#CCC',
  },
  placeholderText: { color: '#888', marginTop: 5, fontSize: 13 },
  pickerButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  pickerButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#40E0D0',
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  cameraButton: { backgroundColor: '#eb42dd' },
  pickerButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },

  // Estilos dos Botões de Valores
  valuesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  valueButton: {
    width: '45%',
    backgroundColor: '#40E0D0',
    paddingVertical: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  valueText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  customButton: {
    borderWidth: 2,
    borderColor: '#eb42dd',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  customButtonText: { color: '#eb42dd', fontWeight: 'bold', fontSize: 16 },
  footerInfo: { marginTop: 30, alignItems: 'center' },
  footerText: { color: '#bbb', fontSize: 12 },
});