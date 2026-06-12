// CAPA: Presentación (View) — src/screens/PantallaBotones.js
// QUÉ HACE: Muestra 3 botones. Cada botón cambia el texto del recuadro inferior.
// PRINCIPIO SOLID aplicado: S (Responsabilidad Única) — esta pantalla SOLO pinta la UI.
//   Los estilos del botón NO están aquí; están en BotonAccion.js (componente reutilizable).
//   Los colores NO están aquí; están en colors.js (constantes).

import { useState } from 'react';
// useState: guarda el mensaje del último botón presionado.
// Cuando cambia, React actualiza solo el Text del resultado (no toda la pantalla).

import { StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';

// BotonAccion y CabeceraPantalla son componentes REUTILIZABLES (src/components/).
// Usarlos aquí demuestra que la arquitectura por capas funciona:
// una pantalla CONSUME componentes; no redefine estilos desde cero.
import CabeceraPantalla from '../components/CabeceraPantalla';
import BotonAccion from '../components/BotonAccion';

export default function PantallaBotones() {

  // 'message' empieza con instrucción al usuario.
  // Cada botón lo sobreescribe con su propio texto via setMessage().
  const [message, setMessage] = useState('Presiona un botón para ver el mensaje aquí.');

  return (
    <View style={styles.container}>

      {/* Encabezado reutilizable: el mismo componente en TODAS las pantallas del taller */}
      <CabeceraPantalla
        titulo="Parte 1 – Uso de Botones"
        subtitulo="Cada botón tiene un estilo diferente y cambia el mensaje al presionarse."
      />

      {/* Botón Azul: color primario, representa una acción principal */}
      <BotonAccion
        color={Colors.primary}
        texto="Botón Azul"
        onPress={() => setMessage('Botón azul presionado')}
        estiloExtra={{ marginBottom: 16 }}
      />

      {/* Botón Verde: representa confirmación o acción positiva */}
      <BotonAccion
        color="#2e7d32"
        texto="Botón Verde"
        onPress={() => setMessage('Botón verde presionado')}
        estiloExtra={{ marginBottom: 16 }}
      />

      {/* Botón Rojo: representa una acción destructiva o de alerta */}
      <BotonAccion
        color="#c62828"
        texto="Botón Rojo"
        onPress={() => setMessage('Botón rojo presionado')}
        estiloExtra={{ marginBottom: 28 }}
      />

      {/* Recuadro de resultado: muestra el estado 'message' actualizado por cada botón */}
      <View style={styles.messageBox}>
        <Text style={styles.messageLabel}>Resultado:</Text>
        {/* Las llaves {} permiten mostrar una variable de JavaScript dentro del JSX */}
        <Text style={styles.message}>{message}</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,                            // Ocupa todo el alto de la pantalla disponible
    padding: 24,
    backgroundColor: Colors.background,
  },

  // Recuadro blanco donde aparece el texto del botón presionado
  messageBox: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  messageLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 6,
    textTransform: 'uppercase', // CSS pone el texto en MAYÚSCULAS automáticamente
    letterSpacing: 0.5,
  },

  message: {
    fontSize: 16,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
});
