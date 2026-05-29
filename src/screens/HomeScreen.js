// Importamos React (obligatorio para usar JSX en cualquier componente)
import React from 'react';

// ScrollView: componente que permite hacer scroll en el contenido.
// Pressable: botón moderno de React Native que detecta el evento onPress.
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';

// HomeScreen recibe 'navigation' como prop.
// React Navigation la inyecta automáticamente en cualquier pantalla que esté registrada en el Stack.
// Con 'navigation.navigate("NombrePantalla")' podemos ir a otra pantalla.
export default function HomeScreen({ navigation }) {
  // Arreglo de objetos que define las secciones del taller.
  // Cada objeto tiene: el texto a mostrar, el nombre de la ruta y el color de la tarjeta.
  const sections = [
    { label: 'Botones', screen: 'Botones', color: '#1f6aa5' },
    { label: 'Modal', screen: 'Modal', color: '#6a1fa5' },
    { label: 'Dropdown', screen: 'Dropdown', color: '#0077b6' },
    { label: 'Calculadora', screen: 'Calculadora', color: '#2e7d32' },
    { label: 'Scroll Loading', screen: 'ScrollLoading', color: '#e65100' },
    { label: 'Detalle', screen: 'Detail', color: '#546e7a' },
  ];

  return (
    // ScrollView permite desplazar la pantalla si el contenido no cabe en la pantalla.
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Título principal */}
      <Text style={styles.title}>Taller React Native</Text>
      <Text style={styles.subtitle}>Selecciona una sección para explorar:</Text>

      {/* Recorremos el arreglo 'sections' y por cada elemento creamos una tarjeta presionable.
          El método .map() retorna un nuevo arreglo de componentes JSX.
          La prop 'key' es obligatoria para que React identifique cada elemento en la lista. */}
      {sections.map((item) => (
        <Pressable
          key={item.screen}  // Identificador único (React lo necesita internamente)
          // Combinamos el estilo base 'card' con el color de borde dinámico de cada sección
          style={[styles.card, { borderLeftColor: item.color }]}
          // Al presionar, navegamos a la pantalla correspondiente del Stack
          onPress={() => navigation.navigate(item.screen)}
        >
          {/* Nombre de la sección */}
          <Text style={styles.cardText}>{item.label}</Text>
          {/* Flecha decorativa con el color de la sección */}
          <Text style={[styles.cardArrow, { color: item.color }]}>›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // ScrollView: necesita flex: 1 para ocupar toda la pantalla disponible
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  // contentContainerStyle aplica estilos al contenido interno del ScrollView
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#4b6270',
    marginBottom: 28,
  },
  // Tarjeta de cada sección
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',      // Pone el texto y la flecha en la misma línea horizontal
    justifyContent: 'space-between', // Separa el texto a la izquierda y la flecha a la derecha
    alignItems: 'center',
    borderLeftWidth: 5,         // Línea de color en el lado izquierdo (color dinámico)
    elevation: 2,               // Sombra en Android
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },
  cardText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2d3d',
  },
  cardArrow: {
    fontSize: 26,
    fontWeight: '700',
  },
});
