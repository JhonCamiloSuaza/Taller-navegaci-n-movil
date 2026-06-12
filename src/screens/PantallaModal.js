import { useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';
import BotonAccion from '../components/BotonAccion';

// CAPA: Presentación (View) — src/screens/PantallaModal.js
// PROPÓSITO: Muestra una ventana emergente (Modal) con información.
// ARQUITECTURA / SOLID: Cumple con Responsabilidad Única (S). Los botones y la estructura
//   de la tarjeta son componentes reutilizables; esta pantalla solo gestiona el estado de visibilidad.

export default function PantallaModal() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <CabeceraPantalla
        titulo="Parte 2 – Modal / Dialog"
        subtitulo="Presiona el botón para abrir el modal. Dentro encontrarás un botón para cerrarlo."
      />

      <BotonAccion
        color="#6a1fa5"
        texto="Abrir Modal"
        onPress={() => setModalVisible(true)}
        estiloExtra={{ marginBottom: 24 }}
      />

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Estado del modal:{' '}
          <Text style={styles.statusText}>{modalVisible ? 'Abierto' : 'Cerrado'}</Text>
        </Text>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)} // Requerido para soportar el botón físico "Atrás" en Android
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Mensaje Informativo</Text>

            <Text style={styles.modalBody}>
              Este es un Modal de React Native. Se usa para mostrar mensajes o
              alertas sin salir de la pantalla actual.
            </Text>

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
  infoBox: {
    backgroundColor: Colors.cardBackground,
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
    color: Colors.primary,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    elevation: 10,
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
