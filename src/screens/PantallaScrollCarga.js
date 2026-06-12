import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet, Text, View,
} from 'react-native';
import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';

// CAPA: Presentación (View) — src/screens/PantallaScrollCarga.js
// PROPÓSITO: Demuestra el scroll infinito y la recarga por gestos utilizando FlatList.
// ARQUITECTURA / SOLID: Implementa virtualización de elementos mediante FlatList para optimizar
//   el consumo de memoria ram y la fluidez del renderizado en dispositivos móviles.

export default function PantallaScrollCarga() {
  const [cargando, setCargando] = useState(true);
  const [recargando, setRecargando] = useState(false);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [datos, setDatos] = useState([]);

  const generarDatos = (offset = 0, limite = 15) =>
    Array.from({ length: limite }, (_, i) => ({
      id: (offset + i).toString(),
      nombre: `Tarea #${offset + i + 1}`,
      descripcion: `Descripción de la tarea #${offset + i + 1}. Desliza hacia abajo para continuar.`,
    }));

  useEffect(() => {
    const timer = setTimeout(() => {
      setDatos(generarDatos(0, 15));
      setCargando(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setRecargando(true);
    setTimeout(() => {
      setDatos(generarDatos(0, 15));
      setRecargando(false);
    }, 1500);
  };

  const handleLoadMore = () => {
    if (cargandoMas || cargando || recargando) return;
    setCargandoMas(true);
    setTimeout(() => {
      const offsetActual = datos.length;
      const nuevosDatos = generarDatos(offsetActual, 15);
      setDatos(prevDatos => [...prevDatos, ...nuevosDatos]);
      setCargandoMas(false);
    }, 1500);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.nombre}</Text>
      <Text style={styles.itemDescription}>{item.descripcion}</Text>
    </View>
  );

  const renderHeader = () => (
    <CabeceraPantalla
      titulo="Parte 5 – Scroll Loading"
      subtitulo="Desliza hacia abajo para cargar más elementos."
    />
  );

  const renderFooter = () => {
    if (!cargandoMas) return null;
    return (
      <View style={styles.footerLoading}>
        <ActivityIndicator size="small" color={Colors.primary} />
        <Text style={styles.footerLoadingText}>Cargando más tareas...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {cargando ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Cargando lista de elementos...</Text>
        </View>
      ) : (
        <FlatList
          data={datos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={renderFooter}
          contentContainerStyle={styles.listContent}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2} // Umbral del 20% antes de llegar al final para realizar la carga perezosa
          refreshControl={
            <RefreshControl
              refreshing={recargando}
              onRefresh={handleRefresh}
              colors={[Colors.primary]}
              tintColor={Colors.primary}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  listContent: {
    padding: 24,
  },
  itemCard: {
    backgroundColor: Colors.cardBackground,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  footerLoading: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  footerLoadingText: {
    marginLeft: 10,
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
