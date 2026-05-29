// Importamos React y los hooks useState y useEffect desde la librería de React.
// useState nos permite guardar variables que, al cambiar, vuelven a pintar la pantalla.
// useEffect nos permite ejecutar código cuando el componente se monta (aparece en pantalla).
import React, { useState, useEffect } from 'react';

// Importamos los componentes nativos de React Native que vamos a usar en esta pantalla:
// - View: es como un <div> en HTML, sirve para agrupar y organizar elementos.
// - Text: para mostrar texto en pantalla.
// - StyleSheet: para crear los estilos (equivalente al CSS en HTML).
// - FlatList: componente optimizado para listas largas. Solo renderiza lo que está visible.
// - ActivityIndicator: la "bolita" o "rueda" de carga animada.
// - RefreshControl: permite jalar la lista hacia abajo para recargar (pull to refresh).
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';

// Definimos y exportamos el componente funcional ScrollLoadingScreen.
// Este componente representa la Parte 5 del taller: Scroll Loading.
export default function ScrollLoadingScreen() {
  // Estado que controla si la pantalla está en la carga inicial (true = cargando, false = listo).
  const [cargando, setCargando] = useState(true);

  // Estado que controla si el usuario está jalando para recargar (pull to refresh).
  const [recargando, setRecargando] = useState(false);

  // Estado que guarda el arreglo de datos que se va a mostrar en la lista.
  // Empieza vacío porque los datos "llegan" después de simular la carga.
  const [datos, setDatos] = useState([]);

  // Función que genera el arreglo de 25 elementos de prueba.
  // Array.from crea un nuevo arreglo: { length: 25 } le dice cuántos elementos queremos.
  // El segundo argumento (_, i) es una función que se ejecuta para cada posición 'i' del arreglo.
  // Cada elemento es un objeto con tres propiedades: id, nombre y descripcion.
  const generarDatos = () =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i.toString(),          // Identificador único del elemento (requerido por FlatList)
      nombre: `Tarea #${i + 1}`,  // Nombre del elemento que se muestra en pantalla
      descripcion: `Descripción de la tarea número ${i + 1}. Desliza para ver más elementos.`,
    }));

  // useEffect se ejecuta UNA SOLA VEZ cuando el componente aparece en pantalla.
  // El arreglo vacío [] al final es lo que garantiza que solo se ejecute al montar.
  useEffect(() => {
    // Usamos setTimeout para simular que estamos esperando datos de un servidor.
    // Después de 2500ms (2.5 segundos), ejecutamos el código dentro.
    const cargarDatos = setTimeout(() => {
      setDatos(generarDatos()); // Guardamos los datos generados en el estado.
      setCargando(false);        // Cambiamos el estado a "ya terminé de cargar".
    }, 2500);

    // Esta función de limpieza cancela el temporizador si el usuario sale de la pantalla
    // antes de que terminen los 2.5 segundos. Evita errores de memoria.
    return () => clearTimeout(cargarDatos);
  }, []);

  // Función que se activa cuando el usuario jala la lista hacia abajo (pull to refresh).
  const handleRefresh = () => {
    setRecargando(true); // Activamos el indicador de recarga en la parte superior de la lista.
    setTimeout(() => {
      setDatos(generarDatos()); // Regeneramos los datos (simula una nueva llamada al servidor).
      setRecargando(false);     // Desactivamos el indicador de recarga.
    }, 1500); // Esperamos 1.5 segundos para simular la recarga.
  };

  // Función que le dice a FlatList cómo debe pintar cada elemento de la lista.
  // Recibe el objeto 'item' que viene del arreglo 'datos'.
  const renderItem = ({ item }) => (
    // Cada tarjeta de la lista
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.nombre}</Text>
      <Text style={styles.itemDescription}>{item.descripcion}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Mostramos la rueda de carga si 'cargando' es true, si no, mostramos la lista */}
      {cargando ? (
        // Vista de carga inicial: aparece cuando la pantalla se monta por primera vez
        <View style={styles.loadingContainer}>
          {/* ActivityIndicator: la rueda de carga giratoria. size="large" la hace grande. */}
          <ActivityIndicator size="large" color="#1f6aa5" />
          <Text style={styles.loadingText}>Cargando lista de elementos...</Text>
        </View>
      ) : (
        // FlatList: renderiza la lista de forma eficiente (solo los elementos visibles).
        <FlatList
          data={datos}                          // Los datos que se van a mostrar.
          keyExtractor={(item) => item.id}      // La clave única de cada elemento.
          renderItem={renderItem}               // La función que pinta cada tarjeta.
          contentContainerStyle={styles.listContent} // Estilos del contenedor interno.
          // RefreshControl añade el comportamiento de "jalar para recargar"
          refreshControl={
            <RefreshControl
              refreshing={recargando}      // true/false: controla si se muestra la bolita.
              onRefresh={handleRefresh}    // Función que se llama cuando el usuario jala.
              colors={['#1f6aa5']}         // Color de la bolita en Android.
              tintColor="#1f6aa5"          // Color de la bolita en iOS.
            />
          }
        />
      )}
    </View>
  );
}

// Objeto de estilos. Usamos StyleSheet.create() para que React Native optimice los estilos.
const styles = StyleSheet.create({
  // Contenedor principal que ocupa toda la pantalla disponible
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // Contenedor centrado para mostrar la rueda de carga inicial
  loadingContainer: {
    flex: 1,
    justifyContent: 'center', // Centra verticalmente
    alignItems: 'center',     // Centra horizontalmente
  },
  // Texto debajo de la rueda de carga
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  // Padding del contenedor interno de FlatList
  listContent: {
    padding: 15,
  },
  // Tarjeta blanca de cada elemento de la lista
  itemCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    // Sombras: en iOS se usa shadowColor/Opacity/Radius, en Android se usa elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  // Título de cada tarjeta
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  // Descripción de cada tarjeta
  itemDescription: {
    fontSize: 14,
    color: '#666',
  },
});
