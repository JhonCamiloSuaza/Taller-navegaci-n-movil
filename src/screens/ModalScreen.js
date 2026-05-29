// Importamos React y useState para manejar el estado de visibilidad del modal.
import React, { useState } from 'react';

// Modal: componente de React Native que muestra una ventana superpuesta sobre la pantalla actual.
// Los demás componentes son los habituales para construir la interfaz.
import { View, Text, Pressable, Modal, StyleSheet } from 'react-native';

// Componente de la Parte 2 del taller: Modal / Dialog.
export default function ModalScreen() {
  // Estado booleano que controla si el modal está visible o no.
  // false = oculto (estado inicial), true = visible.
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Título de la sección */}
      <Text style={styles.title}>Parte 2 - Modal / Dialog</Text>

      {/* Descripción de instrucciones para el usuario */}
      <Text style={styles.subtitle}>
        Presiona el botón para abrir el modal. Dentro del modal encontrarás un botón para cerrarlo.
      </Text>

      {/* Botón que abre el modal: cambia modalVisible a true */}
      <Pressable style={styles.openButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.openButtonText}>Abrir Modal</Text>
      </Pressable>

      {/* Caja informativa que muestra el estado actual del modal en texto */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Estado del modal:{' '}
          {/* Operador ternario: si modalVisible es true muestra "Abierto", si no "Cerrado" */}
          <Text style={styles.statusText}>{modalVisible ? 'Abierto' : 'Cerrado'}</Text>
        </Text>
      </View>

      {/* ============================================================
          COMPONENTE MODAL
          visible: recibe el estado. Cuando es true, el modal aparece.
          animationType="slide": el modal se desliza desde abajo.
          transparent={true}: el fondo queda semi-transparente.
          onRequestClose: se llama cuando el usuario presiona "Atrás" en Android.
          ============================================================ */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        {/* Capa oscura semi-transparente que cubre toda la pantalla */}
        <View style={styles.overlay}>
          {/* Tarjeta blanca del modal con el contenido informativo */}
          <View style={styles.modalCard}>
            {/* Título del modal */}
            <Text style={styles.modalTitle}>Mensaje Informativo</Text>

            {/* Texto informativo que muestra el modal */}
            <Text style={styles.modalBody}>
              Este es un Modal de React Native. Se usa para mostrar mensajes o alertas
              sin salir de la pantalla actual.
            </Text>

            {/* Botón para cerrar el modal: cambia modalVisible a false */}
            <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Cerrar Modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // Contenedor principal de la pantalla
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f4f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#4b6270',
    marginBottom: 32,
    lineHeight: 20,
  },
  // Botón morado que abre el modal
  openButton: {
    backgroundColor: '#6a1fa5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#6a1fa5',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    marginBottom: 24,
  },
  openButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
  // Caja que muestra el estado del modal
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#6a1fa5',
  },
  infoText: {
    fontSize: 15,
    color: '#333',
  },
  statusText: {
    fontWeight: '700',
    color: '#1f6aa5',
  },
  // Capa oscura que cubre toda la pantalla cuando el modal está abierto
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Negro con 50% de transparencia
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  // La tarjeta blanca del modal
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2d3d',
    marginBottom: 14,
  },
  modalBody: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  // Botón rojo para cerrar el modal
  closeButton: {
    backgroundColor: '#c62828',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    elevation: 2,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
