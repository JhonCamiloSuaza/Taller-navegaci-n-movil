import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import Colors from '../constants/colors';

// CAPA: Presentación (View) — src/screens/PantallaInicio.js
// PROPÓSITO: Menú principal de la aplicación que lista las secciones disponibles del taller.
// ARQUITECTURA / SOLID: Implementa mapeo dinámico de rutas y delega la navegación a la propiedad
//   'navigation' inyectada por el Stack Navigator de manera desacoplada.

export default function PantallaInicio({ navigation }) {
  const sections = [
    { label: 'Botones',        screen: 'Botones',       color: '#1f6aa5' },
    { label: 'Modal',          screen: 'Modal',          color: '#6a1fa5' },
    { label: 'Dropdown',       screen: 'Dropdown',       color: '#0077b6' },
    { label: 'Calculadora',    screen: 'Calculadora',    color: '#2e7d32' },
    { label: 'Scroll Loading', screen: 'ScrollLoading',  color: '#e65100' },
    { label: 'Detalle',        screen: 'Detail',         color: '#546e7a' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Taller React Native</Text>
      <Text style={styles.subtitle}>Selecciona una sección para explorar:</Text>

      {sections.map((item) => (
        <Pressable
          key={item.screen}
          style={[styles.card, { borderLeftColor: item.color }]}
          onPress={() => navigation.navigate(item.screen)}
        >
          <Text style={styles.cardText}>{item.label}</Text>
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
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 5,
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
  },
});
