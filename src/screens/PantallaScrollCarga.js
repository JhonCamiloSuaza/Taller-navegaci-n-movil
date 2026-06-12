// CAPA: Presentación (View) — src/screens/PantallaScrollCarga.js
// QUÉ HACE: Lista infinita de tareas con 3 comportamientos:
//   1. Carga inicial: spinner de 2.5s antes de mostrar los primeros 15 elementos.
//   2. Scroll infinito: al llegar al final, carga 15 elementos más automáticamente.
//   3. Pull-to-refresh: al jalar hacia abajo, reinicia la lista desde el principio.
// POR QUÉ FlatList y no ScrollView: FlatList virtualiza la lista → solo renderiza
//   las tarjetas visibles en pantalla, no todas al mismo tiempo. Más eficiente.

import { useEffect, useState } from 'react';
// useState: guarda el estado de cada spinner y el arreglo de tareas.
// useEffect: ejecuta la carga inicial una sola vez al montar la pantalla.

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet, Text, View,
} from 'react-native';
// ActivityIndicator: rueda de carga (spinner) circular nativa.
// FlatList: lista optimizada que solo renderiza lo visible en pantalla.
// RefreshControl: permite el gesto "jalar hacia abajo para recargar".

import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';

export default function PantallaScrollCarga() {

  const [cargando, setCargando]       = useState(true);  // true = muestra pantalla de carga inicial
  const [recargando, setRecargando]   = useState(false); // true = muestra spinner de pull-to-refresh
  const [cargandoMas, setCargandoMas] = useState(false); // true = muestra spinner al final de la lista
  const [datos, setDatos]             = useState([]);    // Arreglo de tareas que alimenta la FlatList

  // generarDatos(): crea un bloque de tareas.
  //   offset → número desde donde empiezan los IDs (evita duplicados al cargar más)
  //   limite → cuántas tareas generar en este bloque
  const generarDatos = (offset = 0, limite = 15) =>
    Array.from({ length: limite }, (_, i) => ({
      id: (offset + i).toString(), // ID único como string (FlatList lo requiere así)
      nombre: `Tarea #${offset + i + 1}`,
      descripcion: `Descripción detallada de la tarea #${offset + i + 1}. Esta lista no tiene fin, sigue deslizando.`,
    }));

  // useEffect con [] vacío: se ejecuta UNA SOLA VEZ cuando la pantalla se monta.
  // Simula una llamada a un servidor con 2.5 segundos de espera.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDatos(generarDatos(0, 15)); // Carga los primeros 15 elementos
      setCargando(false);             // Oculta la pantalla de carga inicial
    }, 2500);
    return () => clearTimeout(timer); // Limpieza: cancela el timer si se desmonta la pantalla
  }, []);

  // handleRefresh(): se activa cuando el usuario jala la lista hacia abajo.
  // Reinicia la lista con los primeros 15 elementos.
  const handleRefresh = () => {
    setRecargando(true);
    setTimeout(() => {
      setDatos(generarDatos(0, 15));
      setRecargando(false);
    }, 1500);
  };

  // handleLoadMore(): se activa al llegar al 80% del final de la lista (onEndReachedThreshold=0.2).
  // Agrega 15 tareas más al final del arreglo existente.
  const handleLoadMore = () => {
    if (cargandoMas || cargando || recargando) return; // Evita llamadas duplicadas simultáneas
    setCargandoMas(true);
    setTimeout(() => {
      const offsetActual = datos.length;                    // Posición actual en la lista
      const nuevosDatos = generarDatos(offsetActual, 15);   // 15 tareas nuevas desde esa posición
      setDatos(prevDatos => [...prevDatos, ...nuevosDatos]); // Concatena sin perder los anteriores
      setCargandoMas(false);
    }, 1500);
  };

  // Plantilla de cada tarjeta de tarea en la lista
  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.nombre}</Text>
      <Text style={styles.itemDescription}>{item.descripcion}</Text>
    </View>
  );

  // Encabezado que se desplaza junto con la lista (no queda fijo en la pantalla)
  const renderHeader = () => (
    <CabeceraPantalla
      titulo="Parte 5 – Scroll Loading"
      subtitulo="Desliza hacia abajo para cargar más elementos."
    />
  );

  // Spinner que aparece al FINAL de la lista mientras carga más elementos
  const renderFooter = () => {
    if (!cargandoMas) return null; // Si no está cargando, no muestra nada
    return (
      <View style={styles.footerLoading}>
        <ActivityIndicator size="small" color={Colors.primary} />
        <Text style={styles.footerLoadingText}>Cargando más tareas...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>

      {/* Mientras 'cargando' sea true, muestra el spinner inicial en lugar de la lista */}
      {cargando ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Cargando lista de elementos...</Text>
        </View>

      ) : (
        <FlatList
          data={datos}                          // Arreglo de tareas a renderizar
          keyExtractor={(item) => item.id}       // ID único de cada tarjeta (obligatorio en FlatList)
          renderItem={renderItem}               // Cómo se ve cada tarjeta
          ListHeaderComponent={renderHeader}    // Encabezado que se desplaza con la lista
          ListFooterComponent={renderFooter}    // Spinner al final mientras carga más
          contentContainerStyle={styles.listContent}
          onEndReached={handleLoadMore}         // Se llama al llegar al final de la lista
          onEndReachedThreshold={0.2}           // Dispara cuando falta un 20% para llegar al final
          refreshControl={
            <RefreshControl
              refreshing={recargando}
              onRefresh={handleRefresh}
              colors={[Colors.primary]}         // Color del spinner de recarga en Android
              tintColor={Colors.primary}        // Color del spinner de recarga en iOS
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

  // Contenedor centrado del spinner de carga inicial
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

  // Tarjeta blanca de cada tarea en la lista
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

  // Fila del spinner al pie de la lista (scroll infinito)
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
