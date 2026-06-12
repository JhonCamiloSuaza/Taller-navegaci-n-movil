// CAPA: Componentes Reutilizables — src/components/CabeceraPantalla.js
// QUÉ HACE: Muestra el título grande (azul) y el subtítulo gris de cada pantalla.
// POR QUÉ EXISTE: Todas las pantallas del taller tienen el mismo encabezado.
//   Sin este componente, el mismo JSX (título + subtítulo) se copiaría en
//   cada uno de los 9 archivos de pantalla → código duplicado.
//   Con este componente, se escribe UNA vez y se reutiliza en todas partes.
// PRINCIPIO SOLID: S (Responsabilidad Única) — este componente SOLO pinta encabezados.

import { StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';

// Props:
//   titulo    → texto del encabezado principal (grande, azul, negrita)
//   subtitulo → texto descriptivo/instructivo debajo del título (pequeño, gris)
export default function CabeceraPantalla({ titulo, subtitulo }) {
  return (
    <View style={styles.contenedor}>

      {/* Las llaves {} muestran el valor de la prop 'titulo' como texto */}
      <Text style={styles.titulo}>{titulo}</Text>

      {/* El subtítulo es opcional: si no se pasa la prop, no se renderiza nada */}
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}

    </View>
  );
}

const styles = StyleSheet.create({

  contenedor: {
    marginBottom: 28, // Espacio uniforme entre el encabezado y el primer elemento de la pantalla
  },

  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,  // Azul de la paleta centralizada (colors.js)
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 14,
    color: Colors.textSecondary, // Gris azulado de la paleta centralizada (colors.js)
    lineHeight: 20,              // Espaciado de línea para mejor lectura en texto largo
  },
});
