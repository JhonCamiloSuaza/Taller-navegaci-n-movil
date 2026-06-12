// CAPA: Componentes Reutilizables — src/components/TarjetaContenido.js
// QUÉ HACE: Caja blanca con sombra y esquinas redondeadas.
//   Sirve como contenedor visual para agrupar elementos relacionados.
// POR QUÉ EXISTE: La "tarjeta blanca con sombra" es el contenedor más común
//   de la app. Sin este componente, los mismos 7 estilos se repetirían
//   en cada pantalla que la use.
// PRINCIPIO SOLID: L (Liskov) — puede contener CUALQUIER JSX como hijos.
//   Funciona igual si adentro hay un Picker, un texto, o cualquier otro elemento.

import { StyleSheet, View } from 'react-native';
import Colors from '../constants/colors';

// Props:
//   children    → cualquier JSX colocado entre <TarjetaContenido> y </TarjetaContenido>
//   estiloExtra → estilos adicionales opcionales (ej: { marginBottom: 10 })
export default function TarjetaContenido({ children, estiloExtra }) {
  return (
    // El arreglo fusiona el estilo base de la tarjeta con cualquier estilo extra
    <View style={[styles.tarjeta, estiloExtra]}>

      {/* 'children' es la prop especial de React: renderiza todo lo que se ponga
          entre las etiquetas de apertura y cierre del componente */}
      {children}

    </View>
  );
}

const styles = StyleSheet.create({

  tarjeta: {
    backgroundColor: Colors.cardBackground, // Blanco puro (colors.js)
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    // Sombra Android: da efecto de "tarjeta flotante"
    elevation: 2,
    // Sombra iOS: requiere estas 4 propiedades para el mismo efecto
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, // Sombra muy sutil para no distraer
    shadowRadius: 4,
  },
});
