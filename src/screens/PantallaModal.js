// CAPA: Presentación (View) — src/screens/PantallaModal.js
// QUÉ HACE: Muestra un botón que abre una ventana emergente (Modal).
//   Dentro del Modal hay un botón para cerrarlo.
// PRINCIPIO SOLID aplicado: S — esta pantalla SOLO decide cuándo mostrar el Modal.
//   Los estilos del botón están en BotonAccion.js.
//   Los colores están en colors.js.

import { useState } from 'react';
// useState: guarda true/false para saber si el Modal está abierto o cerrado.

import { Modal, StyleSheet, Text, View } from 'react-native';
// Modal: componente de React Native que aparece ENCIMA de la pantalla actual.
//   No navega a ningún lado; se superpone como una capa flotante.

import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';
import BotonAccion from '../components/BotonAccion';

export default function PantallaModal() {

  // false = Modal oculto (estado inicial).
  // Al presionar "Abrir Modal" → true. Al presionar "Cerrar Modal" → false.
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>

      {/* Encabezado reutilizable: mismo componente en todas las pantallas del taller */}
      <CabeceraPantalla
        titulo="Parte 2 – Modal / Dialog"
        subtitulo="Presiona el botón para abrir el modal. Dentro encontrarás un botón para cerrarlo."
      />

      {/* Al presionar: modalVisible pasa a true → el Modal se vuelve visible */}
      <BotonAccion
        color="#6a1fa5"
        texto="Abrir Modal"
        onPress={() => setModalVisible(true)}
        estiloExtra={{ marginBottom: 24 }}
      />

      {/* Muestra en texto el estado actual del booleano modalVisible */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Estado del modal:{' '}
          {/* Operador ternario: si modalVisible es true → "Abierto", si es false → "Cerrado" */}
          <Text style={styles.statusText}>{modalVisible ? 'Abierto' : 'Cerrado'}</Text>
        </Text>
      </View>

      {/* ── MODAL ────────────────────────────────────────────────────────────── */}
      {/* visible: cuando es true, React Native muestra el Modal por encima de todo */}
      {/* animationType="slide": el Modal entra deslizándose desde abajo */}
      {/* transparent: la pantalla de atrás sigue visible (oscurecida por el overlay) */}
      {/* onRequestClose: OBLIGATORIO en Android — cierra el Modal con el botón Atrás físico */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        {/* Fondo negro semitransparente que oscurece la pantalla detrás del Modal */}
        <View style={styles.overlay}>

          {/* Tarjeta blanca flotante: aquí va el contenido del Modal */}
          <View style={styles.modalCard}>

            <Text style={styles.modalTitle}>Mensaje Informativo</Text>

            <Text style={styles.modalBody}>
              Este es un Modal de React Native. Se usa para mostrar mensajes o
              alertas sin salir de la pantalla actual.
            </Text>

            {/* Al presionar: modalVisible pasa a false → el Modal desaparece */}
            <BotonAccion
              color="#c62828"
              texto="Cerrar Modal"
              onPress={() => setModalVisible(false)}
              estiloExtra={{ paddingHorizontal: 32 }}
            />

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 24,
    backgroundColor: Colors.background,
  },

  // Recuadro que muestra el texto "Abierto" o "Cerrado" según el estado
  infoBox: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 5,          // Franja decorativa izquierda color púrpura
    borderLeftColor: '#6a1fa5',
  },

  infoText: {
    fontSize: 15,
    color: '#333',
  },

  // Texto "Abierto" / "Cerrado" resaltado en azul
  statusText: {
    fontWeight: '700',
    color: Colors.primary,
  },

  // Capa negra semitransparente que cubre TODA la pantalla cuando el Modal está abierto
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // 50% de opacidad negra
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  // Tarjeta blanca que "flota" en el centro de la pantalla
  modalCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    elevation: 10,                // Sombra pronunciada para que se vea flotando
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },

  modalBody: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
});
