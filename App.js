// App.js — Punto de entrada principal de la aplicación
// QUÉ HACE: Define TODA la arquitectura de navegación del taller.
// ESTRUCTURA (de afuera hacia adentro):
//   Drawer Navigator  →  menú lateral (hamburguesa ☰)
//     └── Bottom Tab Navigator  →  barra inferior de 3 pestañas
//           └── Stack Navigator  →  historial de pantallas con flecha ←

// OBLIGATORIO en la primera línea cuando se usa Drawer Navigator.
// Activa los gestos táctiles nativos del dispositivo (deslizar para abrir el Drawer).
// Si se mueve a otra línea, el gesto de deslizar deja de funcionar en el celular.
import 'react-native-gesture-handler';

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// SafeAreaProvider: detecta los bordes seguros del celular (notch, barra de navegación).
// Garantiza que el contenido no quede tapado por el hardware del dispositivo.

import { MaterialIcons } from '@expo/vector-icons';
// MaterialIcons: librería de íconos de Google. Usamos los íconos de la barra inferior
// y el ícono ☰ del menú hamburguesa.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator }    from '@react-navigation/drawer';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// NavigationContainer: contenedor raíz OBLIGATORIO. Sin él, ningún navegador funciona.
// DrawerActions: objeto de acciones para controlar el Drawer desde código (ej: abrirlo/cerrarlo).

import { StatusBar } from 'expo-status-bar';
// StatusBar: controla la barra del sistema (hora, batería, señal).
// style="light" → texto blanco para que sea visible sobre el header azul.

import Colors from './src/constants/colors';

// ── IMPORTACIÓN DE TODAS LAS PANTALLAS ────────────────────────────────────────
import PantallaBotones      from './src/screens/PantallaBotones';
import PantallaModal        from './src/screens/PantallaModal';
import PantallaDropdown     from './src/screens/PantallaDropdown';
import PantallaCalculadora  from './src/screens/PantallaCalculadora';
import PantallaScrollCarga  from './src/screens/PantallaScrollCarga';
import PantallaInicio       from './src/screens/PantallaInicio';
import PantallaDetalle      from './src/screens/PantallaDetalle';
import PantallaPerfil       from './src/screens/PantallaPerfil';
import PantallaConfiguracion from './src/screens/PantallaConfiguracion';

// Creamos las instancias de cada tipo de navegador.
// Cada una nos da acceso a su par de componentes <X.Navigator> y <X.Screen>.
const Drawer     = createDrawerNavigator();
const BottomTabs = createBottomTabNavigator();
const Stack      = createNativeStackNavigator();

// Estilo del header compartido por TODAS las pantallas del Stack.
// Al definirlo una sola vez aquí y pasarlo a screenOptions, no hay que repetirlo
// en cada Stack.Screen → principio DRY (Don't Repeat Yourself).
const headerStyle = {
  headerStyle: { backgroundColor: Colors.cardBackground }, // Header blanco
  headerTintColor: Colors.textPrimary,                     // Color de la flecha ← y del título
  headerTitleStyle: { fontWeight: '700' },                 // Título en negrita
  contentStyle: { backgroundColor: Colors.background },   // Fondo gris de la pantalla
};

// ══════════════════════════════════════════════════════════════════════════════
// CAPA 3 — STACK NAVIGATOR (el más interno)
// Funciona como historial: cada navigate() apila la pantalla nueva encima.
// La flecha ← del header quita la pantalla actual y vuelve a la anterior.
// ══════════════════════════════════════════════════════════════════════════════
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerStyle}>

      {/* Pantalla raíz del Stack. Es la primera que se muestra al abrir la pestaña "Inicio". */}
      <Stack.Screen
        name="HomeMain"
        component={PantallaInicio}
        options={({ navigation }) => ({
          title: 'Inicio',
          // El ícono ☰ reemplaza el espacio vacío del lado izquierdo del header.
          // Al presionarlo, toggleDrawer() abre el Drawer si está cerrado, o lo cierra si está abierto.
          headerLeft: () => (
            <MaterialIcons
              name="menu"
              size={28}
              color="#1f2d3d"
              style={{ marginLeft: 5, marginRight: 15 }}
              onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
            />
          ),
        })}
      />

      {/* Estas pantallas se "apilan" encima de HomeMain al presionar una tarjeta en PantallaInicio */}
      <Stack.Screen name="Botones"       component={PantallaBotones}     options={{ title: 'Parte 1 - Botones' }} />
      <Stack.Screen name="Modal"         component={PantallaModal}       options={{ title: 'Parte 2 - Modal' }} />
      <Stack.Screen name="Dropdown"      component={PantallaDropdown}    options={{ title: 'Parte 3 - Dropdown' }} />
      <Stack.Screen name="Calculadora"   component={PantallaCalculadora} options={{ title: 'Parte 4 - Calculadora' }} />
      <Stack.Screen name="ScrollLoading" component={PantallaScrollCarga} options={{ title: 'Parte 5 - Scroll Loading' }} />
      <Stack.Screen name="Detail"        component={PantallaDetalle}     options={{ title: 'Detalle' }} />

    </Stack.Navigator>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// CAPA 2 — BOTTOM TAB NAVIGATOR (el del medio)
// Barra fija en la parte inferior con 3 pestañas: Inicio, Perfil, Configuración.
// Al tocar una pestaña, cambia entre secciones sin perder el historial del Stack.
// ══════════════════════════════════════════════════════════════════════════════
function TabsNavigator() {
  return (
    <BottomTabs.Navigator
      screenOptions={({ route }) => ({

        headerShown: false, // El Stack ya tiene su propio header; ocultamos el del Tab.

        tabBarActiveTintColor: Colors.tabActive,     // Azul: pestaña seleccionada
        tabBarInactiveTintColor: Colors.tabInactive, // Gris: pestañas no seleccionadas

        tabBarStyle: {
          backgroundColor: Colors.cardBackground,
          height: 80,                    // Altura mayor para que los íconos no queden pegados
          borderTopWidth: 1,             // al borde inferior del celular en Android
          borderTopColor: Colors.borderLight,
        },

        tabBarItemStyle: {
          paddingBottom: 20, // Sube los íconos alejándolos de los botones del sistema Android
          paddingTop: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },

        // Asigna el ícono correcto según el nombre de la pestaña
        tabBarIcon: ({ color }) => {
          const icons = {
            Home:          'home',
            Perfil:        'person',
            Configuración: 'settings',
          };
          return <MaterialIcons name={icons[route.name] || 'circle'} size={24} color={color} />;
        },
      })}
    >
      {/* Pestaña Inicio: muestra el Stack completo con todas las secciones del taller */}
      <BottomTabs.Screen name="Home"          component={HomeStack}            options={{ title: 'Inicio' }} />
      {/* Pestaña Perfil: pantalla independiente, NO forma parte del Stack */}
      <BottomTabs.Screen name="Perfil"        component={PantallaPerfil}       options={{ title: 'Perfil' }} />
      {/* Pestaña Configuración: pantalla independiente, NO forma parte del Stack */}
      <BottomTabs.Screen name="Configuración" component={PantallaConfiguracion} options={{ title: 'Config' }} />
    </BottomTabs.Navigator>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// CAPA 1 — DRAWER NAVIGATOR (el más externo) + componente raíz App()
// Menú lateral que se abre deslizando desde el borde izquierdo o tocando ☰.
// Envuelve TODO: el Bottom Tab y el Stack están DENTRO del Drawer.
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  return (
    <SafeAreaProvider>
      {/* NavigationContainer: contenedor raíz obligatorio. Maneja el historial global. */}
      <NavigationContainer>

        <Drawer.Navigator
          initialRouteName="TabsMain" // Pantalla que se muestra al abrir la app por primera vez
          screenOptions={{
            drawerActiveTintColor: Colors.primary,            // Azul: ítem activo del menú lateral
            drawerLabelStyle: { fontSize: 15 },
            headerStyle: { backgroundColor: Colors.primary }, // Header azul del Drawer
            headerTintColor: Colors.textOnDark,               // Texto e íconos del header en blanco
          }}
        >

          {/* TabsMain: muestra los Bottom Tabs. headerShown:false porque el Stack tiene el suyo. */}
          <Drawer.Screen
            name="TabsMain"
            component={TabsNavigator}
            options={{ headerShown: false, drawerLabel: 'Inicio' }}
          />

          {/* Estas pantallas son accesibles directamente desde el menú lateral (sin pasar por el Stack) */}
          <Drawer.Screen name="DrawerBotones"     component={PantallaBotones}     options={{ title: 'Botones',        drawerLabel: 'Botones' }} />
          <Drawer.Screen name="DrawerModal"       component={PantallaModal}       options={{ title: 'Modal',          drawerLabel: 'Modal / Dialog' }} />
          <Drawer.Screen name="DrawerDropdown"    component={PantallaDropdown}    options={{ title: 'Dropdown',       drawerLabel: 'Dropdown' }} />
          <Drawer.Screen name="DrawerCalculadora" component={PantallaCalculadora} options={{ title: 'Calculadora',    drawerLabel: 'Calculadora' }} />
          <Drawer.Screen name="DrawerScroll"      component={PantallaScrollCarga} options={{ title: 'Scroll Loading', drawerLabel: 'Scroll Loading' }} />
          <Drawer.Screen name="DrawerDetalle"     component={PantallaDetalle}     options={{ title: 'Detalle',        drawerLabel: 'Pantalla Detalle' }} />

        </Drawer.Navigator>

        <StatusBar style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
