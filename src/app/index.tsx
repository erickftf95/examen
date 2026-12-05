import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

interface RecetaItem {
  id: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  ruta: '/encebollado' | '/lasana' | '/arroz';
}

const RECETAS: RecetaItem[] = [
  {
    id: '1',
    titulo: 'Encebollado',
    descripcion: 'Clásico caldo ecuatoriano de albacora, yuca y cebolla curtida.',
    imagen: 'https://storage.googleapis.com/fitia_recipe_images/EC-R-V-00000007%2Fv4%2Frect.jpeg',
    ruta: '/encebollado',
  },
  {
    id: '2',
    titulo: 'Lasaña',
    descripcion: 'Capas de pasta horneada con salsa boloñesa, bechamel y queso gratinado.',
    imagen: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
    ruta: '/lasana',
  },
  {
    id: '3',
    titulo: 'Arroz con Pollo',
    descripcion: 'Arroz sazonado con pollo desmechado, vegetales frescos y especias.',
    imagen: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    ruta: '/arroz',
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerTitle}>RECETAS DE COCINA</Text>
        <Text style={styles.headerSubtitle}>Seleccione un plato</Text>

        {RECETAS.map((receta) => (
          <View key={receta.id} style={styles.card}>
            <Image source={{ uri: receta.imagen }} style={styles.cardImage} />

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{receta.titulo}</Text>
              <Text style={styles.cardDescription}>{receta.descripcion}</Text>

              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => router.push(receta.ruta)}
              >
                <Text style={styles.buttonText}>Ver Receta</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginTop: 10,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 16,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#EA580C',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#C2410C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});