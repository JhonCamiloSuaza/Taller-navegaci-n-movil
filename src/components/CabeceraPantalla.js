import { StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';

// CAPA: Componentes Reutilizables — src/components/CabeceraPantalla.js
// PROPÓSITO: Encabezado reutilizable que renderiza título y subtítulo de cada sección.
// ARQUITECTURA / SOLID: Centraliza la visualización de cabeceras para mantener
//   consistencia visual y evitar duplicidad de estilos en múltiples pantallas.

export default function CabeceraPantalla({ titulo, subtitulo }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginBottom: 28,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
