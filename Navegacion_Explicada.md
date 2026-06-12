# 🧭 Guía Completa de Navegación — Taller React Native

> **Archivo fuente:** `App.js` (raíz del proyecto)  
> Este archivo define **toda** la arquitectura de navegación de la app.

---

## ¿Qué es React Navigation?

**React Navigation** es la librería oficial de React Native para manejar el movimiento entre pantallas.
Sin ella no existiría forma de ir de una pantalla a otra.

Este taller usa **3 tipos de navegadores anidados** (uno dentro del otro):

```
Drawer  →  contiene  →  Bottom Tabs  →  contiene  →  Stack
```

---

## ☰ NAVEGADOR 1: Drawer Navigator
### (Menú Hamburguesa / Menú Lateral)

### ¿Qué es?

Es el **menú lateral deslizante** que aparece desde el borde izquierdo de la pantalla.

- **Nombre técnico:** `Drawer Navigator`
- **Nombre popular:** "Menú hamburguesa", porque el ícono que lo abre (☰) tiene tres
  líneas horizontales que se parecen a una hamburguesa vista de lado.

### ¿Cómo se abre?

- **Gesto:** Deslizar el dedo desde el **borde izquierdo** de la pantalla hacia la derecha.
- **Botón:** Tocar el ícono **☰** que aparece en la esquina superior izquierda del header.

### ¿Qué librería se instaló?

```bash
npm install @react-navigation/drawer
npm install react-native-gesture-handler
npm install react-native-reanimated
```

> ⚠️ `react-native-gesture-handler` **debe importarse en la primera línea** de `App.js`.
> Si no se hace así, el gesto de deslizar para abrir el menú no funciona en el celular.

### Código del Drawer en App.js

```js
// LÍNEA 1 — importación obligatoria antes de todo
import 'react-native-gesture-handler';

// Importamos la función que crea el Drawer
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';

// Creamos la instancia del navegador
// Esto nos da acceso a <Drawer.Navigator> y <Drawer.Screen>
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>

        {/* El Drawer envuelve toda la app — es el navegador más externo */}
        <Drawer.Navigator
          initialRouteName="TabsMain"     // Pantalla que se muestra al abrir la app
          screenOptions={{
            drawerActiveTintColor: Colors.primary,       // Azul: ítem activo del menú
            drawerLabelStyle: { fontSize: 15 },          // Tamaño de fuente de los ítems
            headerStyle: { backgroundColor: Colors.primary }, // Header azul
            headerTintColor: Colors.textOnDark,          // Texto del header en blanco
          }}
        >
          {/* Pantalla principal: muestra los Bottom Tabs (sin header propio) */}
          <Drawer.Screen
            name="TabsMain"
            component={TabsNavigator}
            options={{ headerShown: false, drawerLabel: 'Inicio' }}
          />

          {/* Cada Drawer.Screen agrega un ítem al menú lateral */}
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
```

### ¿Cómo se pone el ícono ☰ en el header?

El ícono ☰ se configura manualmente dentro del Stack. Al presionarlo, abre o cierra el Drawer:

```js
// Dentro de HomeStack() — App.js
<Stack.Screen
  name="HomeMain"
  component={PantallaInicio}
  options={({ navigation }) => ({
    title: 'Inicio',
    headerLeft: () => (
      <MaterialIcons
        name="menu"       // ← Ícono ☰ de la librería @expo/vector-icons
        size={28}
        color="#1f2d3d"
        style={{ marginLeft: 5, marginRight: 15 }}
        onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
        // toggleDrawer() abre el Drawer si está cerrado, o lo cierra si está abierto
      />
    ),
  })}
/>
```

### Ítems del menú lateral

| Ítem visible en el menú | Pantalla que abre |
|---|---|
| Inicio | Pantalla principal con tarjetas |
| Botones | Parte 1 – Botones |
| Modal / Dialog | Parte 2 – Modal |
| Dropdown | Parte 3 – Dropdown / Picker |
| Calculadora | Parte 4 – Calculadora Básica |
| Scroll Loading | Parte 5 – Scroll Loading |
| Pantalla Detalle | Pantalla de detalle (navegación Stack) |

---

## 📱 NAVEGADOR 2: Bottom Tab Navigator
### (Barra de Pestañas Inferior)

### ¿Qué es?

Es la **barra fija en la parte inferior** de la pantalla con íconos y texto.
Permite cambiar entre las secciones principales con un solo toque.

- **Nombre técnico:** `Bottom Tab Navigator`
- **Nombre popular:** "Barra de navegación inferior" o "barra de pestañas".

### ¿Cómo se usa?

Se **toca** uno de los tres íconos de la barra inferior.
El ícono de la pestaña activa se muestra en azul; los demás en gris.

### ¿Qué librería se instaló?

```bash
npm install @react-navigation/bottom-tabs
npm install @expo/vector-icons   # Para los íconos de Material Design
```

### Código del Bottom Tab Navigator en App.js

```js
// Importamos la función creadora y los íconos
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

// Creamos la instancia
const BottomTabs = createBottomTabNavigator();

function TabsNavigator() {
  return (
    <BottomTabs.Navigator
      screenOptions={({ route }) => ({

        headerShown: false, // Ocultamos el header del Tab (el Stack ya tiene el suyo)

        tabBarActiveTintColor: Colors.tabActive,     // Azul: pestaña activa
        tabBarInactiveTintColor: Colors.tabInactive, // Gris: pestañas inactivas

        tabBarStyle: {
          backgroundColor: Colors.cardBackground, // Fondo blanco de la barra
          height: 80,            // Barra de 80dp para que no quede pegada al borde Android
          borderTopWidth: 1,
          borderTopColor: Colors.borderLight, // Línea separadora gris arriba de la barra
        },

        tabBarItemStyle: {
          paddingBottom: 20, // Sube los íconos lejos de los botones del sistema Android
          paddingTop: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' }, // Texto pequeño bajo el ícono

        // Función que asigna el ícono correcto según el nombre de la ruta
        tabBarIcon: ({ color }) => {
          const icons = {
            Home:          'home',      //  Ícono de casa
            Perfil:        'person',    //  Ícono de persona
            Configuración: 'settings',  //  Ícono de engranaje
          };
          return <MaterialIcons name={icons[route.name] || 'circle'} size={24} color={color} />;
        },
      })}
    >
      {/* Pestaña 1 — Inicio: contiene el Stack con todas las secciones */}
      <BottomTabs.Screen name="Home" component={HomeStack} options={{ title: 'Inicio' }} />

      {/* Pestaña 2 — Perfil: abre directamente PantallaPerfil */}
      <BottomTabs.Screen name="Perfil" component={PantallaPerfil} options={{ title: 'Perfil' }} />

      {/* Pestaña 3 — Configuración: abre directamente PantallaConfiguracion */}
      <BottomTabs.Screen name="Configuración" component={PantallaConfiguracion} options={{ title: 'Config' }} />

    </BottomTabs.Navigator>
  );
}
```

### Pestañas de la barra inferior

| Ícono | Nombre | Pantalla |
|---|---|---|
| 🏠 | Inicio | Todo el Stack del taller |
| 👤 | Perfil | PantallaPerfil |
| ⚙️ | Config | PantallaConfiguracion |

---

## 📚 NAVEGADOR 3: Stack Navigator
### (Navegación en Pila / Historial)

### ¿Qué es?

Es la navegación que funciona como un **historial de páginas**: cada pantalla nueva se "apila" encima de la anterior. La **flecha ← (retroceso)** en el header elimina la pantalla actual y regresa a la anterior.

- **Nombre técnico:** `Stack Navigator` (versión `Native Stack`, que es más eficiente).
- **Nombre popular:** "Navegación con flecha de volver" o "navegación en pila".

### ¿Cómo funciona?

```
Inicio  →  (toco la tarjeta "Botones")  →  Botones
                                              ←  (toco la flecha)  →  vuelvo a Inicio
```

Cada vez que se navega a una pantalla, React Navigation la pone encima de la pila.
Cada vez que se toca la flecha ←, la quita de la pila y vuelve a la anterior.

### ¿Qué librería se instaló?

```bash
npm install @react-navigation/native-stack
```

### Código del Stack Navigator en App.js

```js
// Importamos la función creadora
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Creamos la instancia
const Stack = createNativeStackNavigator();

// Estilo compartido del header — se aplica a todas las pantallas del Stack
// Al definirlo una sola vez aquí, no hay que repetirlo en cada Stack.Screen
const headerStyle = {
  headerStyle: { backgroundColor: Colors.cardBackground }, // Fondo blanco del header
  headerTintColor: Colors.textPrimary,                     // Color de la flecha ← y del título
  headerTitleStyle: { fontWeight: '700' },                 // Título en negrita
  contentStyle: { backgroundColor: Colors.background },   // Fondo de la pantalla
};

function HomeStack() {
  return (
    // screenOptions aplica headerStyle a TODAS las pantallas automáticamente
    <Stack.Navigator screenOptions={headerStyle}>

      {/* Pantalla raíz — la primera que aparece dentro del Stack */}
      <Stack.Screen
        name="HomeMain"
        component={PantallaInicio}
        options={({ navigation }) => ({
          title: 'Inicio',
          headerLeft: () => (
            // Ícono ☰ para abrir el Drawer desde la pantalla de Inicio
            <MaterialIcons
              name="menu" size={28} color="#1f2d3d"
              style={{ marginLeft: 5, marginRight: 15 }}
              onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
            />
          ),
        })}
      />

      {/* Las demás pantallas se apilan encima de HomeMain al navegar */}
      <Stack.Screen name="Botones"       component={PantallaBotones}     options={{ title: 'Parte 1 - Botones' }} />
      <Stack.Screen name="Modal"         component={PantallaModal}       options={{ title: 'Parte 2 - Modal' }} />
      <Stack.Screen name="Dropdown"      component={PantallaDropdown}    options={{ title: 'Parte 3 - Dropdown' }} />
      <Stack.Screen name="Calculadora"   component={PantallaCalculadora} options={{ title: 'Parte 4 - Calculadora' }} />
      <Stack.Screen name="ScrollLoading" component={PantallaScrollCarga} options={{ title: 'Parte 5 - Scroll Loading' }} />
      <Stack.Screen name="Detail"        component={PantallaDetalle}     options={{ title: 'Detalle' }} />

    </Stack.Navigator>
  );
}
```

### ¿Cómo navega PantallaInicio a las demás pantallas?

```js
// Dentro de PantallaInicio.js
// 'navigation' es una prop que React Navigation inyecta automáticamente
navigation.navigate('Botones')        // Abre PantallaBotones
navigation.navigate('Modal')          // Abre PantallaModal
navigation.navigate('Dropdown')       // Abre PantallaDropdown
navigation.navigate('Calculadora')    // Abre PantallaCalculadora
navigation.navigate('ScrollLoading')  // Abre PantallaScrollCarga
navigation.navigate('Detail')         // Abre PantallaDetalle
```

### Pantallas del Stack

| Ruta (`name`) | Componente | Título en el header |
|---|---|---|
| `HomeMain` | PantallaInicio | Inicio |
| `Botones` | PantallaBotones | Parte 1 - Botones |
| `Modal` | PantallaModal | Parte 2 - Modal |
| `Dropdown` | PantallaDropdown | Parte 3 - Dropdown |
| `Calculadora` | PantallaCalculadora | Parte 4 - Calculadora |
| `ScrollLoading` | PantallaScrollCarga | Parte 5 - Scroll Loading |
| `Detail` | PantallaDetalle | Detalle |

---

## 📦 Todas las librerías de navegación instaladas

```bash
npm install @react-navigation/native
npm install @react-navigation/drawer
npm install @react-navigation/bottom-tabs
npm install @react-navigation/native-stack
npm install react-native-gesture-handler
npm install react-native-reanimated
npm install react-native-safe-area-context
npm install react-native-screens
```

---

## 🏗️ Diagrama de anidamiento

```
SafeAreaProvider
 └── NavigationContainer          ← Contenedor raíz obligatorio
      └── Drawer Navigator        ← 1️⃣ Menú Hamburguesa (más externo)
           └── Bottom Tab Navigator ← 2️⃣ Barra de Pestañas Inferior
                └── Stack Navigator  ← 3️⃣ Pila de Pantallas (más interno)
                     ├── PantallaInicio
                     ├── PantallaBotones
                     ├── PantallaModal
                     ├── PantallaDropdown
                     ├── PantallaCalculadora
                     ├── PantallaScrollCarga
                     └── PantallaDetalle
```

---

## 🎯 Resumen para la sustentación

| Nombre popular | Nombre técnico | ¿Cómo se activa? | Librería |
|---|---|---|---|
| **Menú hamburguesa** | **Drawer Navigator** | Deslizar desde izquierda o tocar ☰ | `@react-navigation/drawer` |
| **Barra de abajo** | **Bottom Tab Navigator** | Tocar los íconos de la barra inferior | `@react-navigation/bottom-tabs` |
| **Flecha de volver** | **Stack Navigator** | Entrar a una pantalla y tocar ← | `@react-navigation/native-stack` |

> **Concepto clave:** El `Drawer` contiene al `Bottom Tab`, y el `Bottom Tab` contiene al `Stack`.
> Esto se llama **navegación anidada** (*nested navigation*): un navegador vive dentro de otro
> para combinar sus comportamientos en una sola app.
