// ============================================================
// App.js - Archivo principal de la aplicación
// Este archivo define TODA la estructura de navegación.
// Es el primero que se ejecuta cuando la app abre.
// ============================================================

// Importación obligatoria: debe ir SIEMPRE en la primera línea de App.js
// cuando usamos react-navigation/drawer. Configura los gestos táctiles nativos.
import 'react-native-gesture-handler';

// React es la librería base. Sin ella, JSX (el HTML de React Native) no funciona.
import React from 'react';

// SafeAreaProvider: detecta los bordes seguros del celular (notch, barra de navegación Android).
// Es fundamental para que el contenido no quede tapado por los botones del sistema.
import { SafeAreaProvider } from 'react-native-safe-area-context';

// MaterialIcons: paquete de íconos de Google incluido en Expo. Usamos íconos para el Tab Bar.
import { MaterialIcons } from '@expo/vector-icons';

// Importamos las funciones que crean cada tipo de navegador
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // Menú inferior
import { createDrawerNavigator } from '@react-navigation/drawer';          // Menú lateral
import { NavigationContainer, DrawerActions } from '@react-navigation/native'; // Contenedor raíz
import { createNativeStackNavigator } from '@react-navigation/native-stack';   // Navegación en pila

// StatusBar controla la barra de estado del celular (donde aparece la hora y la batería)
import { StatusBar } from 'expo-status-bar';

// ---- Importamos todas las pantallas del proyecto ----
// Cada import apunta a un archivo .js dentro de la carpeta src/screens/
import ButtonsScreen from './src/screens/ButtonsScreen';
import ModalScreen from './src/screens/ModalScreen';
import DropdownScreen from './src/screens/DropdownScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import ScrollLoadingScreen from './src/screens/ScrollLoadingScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Creamos las instancias de cada tipo de navegador.
// Estas constantes se usan abajo para crear las pantallas con <Drawer.Screen>, etc.
const Drawer = createDrawerNavigator();
const BottomTabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Objeto de estilos reutilizable para todos los headers (barra superior azul)
const headerStyle = {
  headerStyle: { backgroundColor: '#fff' },      // Fondo blanco neutral para no chocar con los colores de las secciones
  headerTintColor: '#1f2d3d',                      // Color del texto y flecha de retroceso (gris oscuro)
  headerTitleStyle: { fontWeight: '700' },          // Título en negrilla
  contentStyle: { backgroundColor: '#f4f7fb' },    // Color de fondo del contenido de la pantalla
};

// ============================================================
// STACK NAVIGATOR (Navegación en Pila)
// Funciona como un historial: cada pantalla nueva se "apila" sobre la anterior.
// El botón de retroceso (flecha) en el header elimina la pantalla actual y regresa.
// ============================================================
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerStyle}>
      {/* Pantalla raíz del Stack: HomeScreen. Tiene botón de menú hamburguesa. */}
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Inicio',
          // headerLeft reemplaza el botón izquierdo del header con un ícono de menú
          headerLeft: () => (
            <MaterialIcons
              name="menu"
              size={28}
              color="#1f2d3d"
              style={{ marginLeft: 5, marginRight: 15 }}
              // Al presionar el ícono, abre o cierra el Drawer lateral
              onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
            />
          ),
        })}
      />
      {/* Pantalla Botones: accesible desde HomeScreen con navigation.navigate('Botones') */}
      <Stack.Screen name="Botones" component={ButtonsScreen} options={{ title: 'Parte 1 - Botones' }} />
      {/* Pantalla Modal */}
      <Stack.Screen name="Modal" component={ModalScreen} options={{ title: 'Parte 2 - Modal' }} />
      {/* Pantalla Dropdown */}
      <Stack.Screen name="Dropdown" component={DropdownScreen} options={{ title: 'Parte 3 - Dropdown' }} />
      {/* Pantalla Calculadora */}
      <Stack.Screen name="Calculadora" component={CalculatorScreen} options={{ title: 'Parte 4 - Calculadora' }} />
      {/* Pantalla Scroll Loading */}
      <Stack.Screen name="ScrollLoading" component={ScrollLoadingScreen} options={{ title: 'Parte 5 - Scroll Loading' }} />
      {/* Pantalla Detalle: demuestra la navegación Stack (se puede volver con la flecha) */}
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

// ============================================================
// BOTTOM TAB NAVIGATOR (Menú Inferior)
// Muestra una barra fija en la parte inferior con 3 pestañas.
// El usuario puede cambiar entre Home, Perfil y Configuración con un solo toque.
// ============================================================
function TabsNavigator() {
  return (
    <BottomTabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // Ocultamos el header del Tab porque el Stack ya tiene el suyo

        tabBarActiveTintColor: '#1f6aa5',   // Color del ícono y texto de la pestaña activa
        tabBarInactiveTintColor: '#999',     // Color de las pestañas inactivas

        // Estilos de la barra inferior (Normal, pegada al fondo)
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 80, // Barra más alta para dar espacio
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0', // Línea sutil separadora
        },
        // Aquí aplicamos el padding a cada botón individualmente para obligarlos a subir
        tabBarItemStyle: {
          paddingBottom: 20, // Esto los levanta lejos de los botones del celular
          paddingTop: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' }, // Texto pequeño y sutil
        
        // Función que asigna el ícono de MaterialIcons a cada pestaña según su nombre
        tabBarIcon: ({ color }) => {
          const icons = {
            Home: 'home',          // Ícono de casa para la pestaña Home
            Perfil: 'person',      // Ícono de persona para Perfil
            Configuración: 'settings', // Ícono de engranaje para Configuración
          };
          // Forzamos tamaño 24 (más pequeño que antes) para los íconos
          return <MaterialIcons name={icons[route.name] || 'circle'} size={24} color={color} />;
        },
      })}
    >
      {/* Pestaña Home: muestra el Stack de pantallas de contenido */}
      <BottomTabs.Screen name="Home" component={HomeStack} options={{ title: 'Inicio' }} />
      {/* Pestaña Perfil: muestra directamente la pantalla de perfil */}
      <BottomTabs.Screen name="Perfil" component={ProfileScreen} options={{ title: 'Perfil' }} />
      {/* Pestaña Configuración */}
      <BottomTabs.Screen name="Configuración" component={SettingsScreen} options={{ title: 'Config' }} />
    </BottomTabs.Navigator>
  );
}

// ============================================================
// COMPONENTE PRINCIPAL (App)
// Aquí se ensambla todo. El orden de anidación es:
// SafeAreaProvider → NavigationContainer → Drawer → (Bottom Tabs → Stack)
// ============================================================
export default function App() {
  return (
    // SafeAreaProvider: necesario para que los componentes respeten los bordes del celular
    <SafeAreaProvider>
      {/* NavigationContainer: contenedor raíz obligatorio de React Navigation.
          Maneja el historial de navegación de toda la app. */}
      <NavigationContainer>
        {/* Drawer Navigator: el menú lateral que se abre deslizando desde la izquierda */}
        <Drawer.Navigator
          initialRouteName="TabsMain" // La pantalla que se muestra al abrir la app
          screenOptions={{
            drawerActiveTintColor: '#1f6aa5', // Color del ítem activo en el menú lateral
            drawerLabelStyle: { fontSize: 15 },
            headerStyle: { backgroundColor: '#1f6aa5' },
            headerTintColor: '#fff',
          }}
        >
          {/* Pantalla principal del Drawer: contiene los Bottom Tabs completos.
              headerShown: false porque el Stack interno ya maneja su propio header. */}
          <Drawer.Screen
            name="TabsMain"
            component={TabsNavigator}
            options={{ headerShown: false, drawerLabel: 'Inicio' }}
          />
          {/* Las demás secciones son accesibles directamente desde el menú lateral */}
          <Drawer.Screen name="DrawerBotones" component={ButtonsScreen} options={{ title: 'Botones', drawerLabel: 'Botones' }} />
          <Drawer.Screen name="DrawerModal" component={ModalScreen} options={{ title: 'Modal', drawerLabel: 'Modal / Dialog' }} />
          <Drawer.Screen name="DrawerDropdown" component={DropdownScreen} options={{ title: 'Dropdown', drawerLabel: 'Dropdown' }} />
          <Drawer.Screen name="DrawerCalculadora" component={CalculatorScreen} options={{ title: 'Calculadora', drawerLabel: 'Calculadora' }} />
          <Drawer.Screen name="DrawerScroll" component={ScrollLoadingScreen} options={{ title: 'Scroll Loading', drawerLabel: 'Scroll Loading' }} />
        </Drawer.Navigator>

        {/* StatusBar en modo "light" para que el texto de la hora sea blanco sobre el fondo azul */}
        <StatusBar style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
