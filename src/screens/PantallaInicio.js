// CAPA: Presentación (View) — src/screens/PantallaInicio.js
// QUÉ HACE: Pantalla principal (menú). Muestra tarjetas presionables que llevan
//   a cada sección del taller usando el Stack Navigator.
// CÓMO NAVEGA: React Navigation inyecta 'navigation' como prop automáticamente
//   porque esta pantalla está registrada en un Stack.Navigator en App.js.

import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import Colors from '../constants/colors';

export default function PantallaInicio({ navigation }) {
  // 'navigation' viene de React Navigation — contiene el método navigate()
  // que empuja la pantalla destino encima de la pila (Stack).

  // Datos de las secciones separados del JSX para no repetir código.
  // Si quiero agregar una sección nueva, solo agrego un objeto aquí.
  //   label  → texto que el usuario ve en la tarjeta
  //   screen → nombre exacto de la ruta registrada en App.js (Stack.Screen name=...)
  //   color  → franja de color izquierda de la tarjeta (identidad visual de cada sección)
  const sections = [
    { label: 'Botones',       screen: 'Botones',       color: '#1f6aa5' },
    { label: 'Modal',         screen: 'Modal',          color: '#6a1fa5' },
    { label: 'Dropdown',      screen: 'Dropdown',       color: '#0077b6' },
    { label: 'Calculadora',   screen: 'Calculadora',    color: '#2e7d32' },
    { label: 'Scroll Loading',screen: 'ScrollLoading',  color: '#e65100' },
    { label: 'Detalle',       screen: 'Detail',         color: '#546e7a' },
  ];

  return (
    // ScrollView: si el contenido es más alto que la pantalla, el usuario puede desplazarse
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.title}>Taller React Native</Text>
      <Text style={styles.subtitle}>Selecciona una sección para explorar:</Text>

      {/* .map() recorre 'sections' y genera una tarjeta JSX por cada objeto.
          'key' es obligatorio: React lo usa internamente para actualizar solo
          la tarjeta que cambió, sin re-renderizar toda la lista. */}
      {sections.map((item) => (
        <Pressable
          key={item.screen}
          style={[styles.card, { borderLeftColor: item.color }]}
          // navigate() empuja la pantalla 'item.screen' al tope del Stack
          onPress={() => navigation.navigate(item.screen)}
        >
          <Text style={styles.cardText}>{item.label}</Text>
          {/* Flecha '›' con el color de la sección como indicador visual de que es presionable */}
          <Text style={[styles.cardArrow, { color: item.color }]}>›</Text>
        </Pressable>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 28,
  },

  // Cada tarjeta es una fila horizontal: texto a la izquierda, flecha a la derecha
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',            // Pone el texto y la flecha en la misma línea
    justifyContent: 'space-between', // Separa el texto (izq) de la flecha (der)
    alignItems: 'center',
    borderLeftWidth: 5,              // Franja de color en el borde izquierdo (color del .map)
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },

  cardText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },

  cardArrow: {
    fontSize: 26,
    fontWeight: '700',
    // color se aplica dinámicamente desde el .map con { color: item.color }
  },
});
