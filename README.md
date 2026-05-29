# Taller de Navegación Móvil – React Native con Expo

Aplicación móvil desarrollada en React Native con Expo como parte de un taller de formación en desarrollo móvil. La app cubre 6 temas fundamentales: botones, modales, dropdowns, calculadora, scroll con carga y navegación completa.

## ¿Qué hace la aplicación?

La app tiene 6 secciones principales, accesibles mediante un menú inferior (Bottom Tabs), un menú lateral deslizable (Drawer) y una navegación tipo pila (Stack). Cada sección demuestra un componente o funcionalidad diferente de React Native:

1. **Botones**: tres botones con estilos distintos. Al presionar cada uno, cambia un texto en pantalla.
2. **Modal**: un botón que abre una ventana emergente con información, y un botón dentro del modal para cerrarlo.
3. **Dropdown**: un selector con 6 opciones de países. Muestra la opción elegida debajo y detecta si corre en Android o iOS.
4. **Calculadora**: dos campos de texto para ingresar números y cuatro botones con las operaciones básicas (suma, resta, multiplicación, división).
5. **Scroll Loading**: simula la carga de datos mostrando un indicador de actividad y luego lista 25 elementos desplazables. También soporta "jalar para recargar".
6. **Navegación**: toda la app usa Stack Navigator, Bottom Tabs y Drawer anidados entre sí.

## Tecnologías usadas

- **React Native**: framework para construir apps móviles con JavaScript.
- **Expo SDK 54**: entorno de desarrollo que simplifica la configuración y permite probar en el celular con Expo Go.
- **React Navigation v7**: librería de navegación entre pantallas.
- **@react-native-picker/picker**: componente de selección nativo compatible con Android e iOS.
- **expo-vector-icons**: íconos de Material Design para el menú inferior.
- **react-native-safe-area-context**: manejo de bordes seguros del dispositivo.

## Cómo ejecutar el proyecto

Requisitos: tener Node.js instalado y la app **Expo Go** en el celular.

```bash
# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npx expo start -c

# Si hay problemas de red, usar modo túnel
npx expo start -c --tunnel
```

Luego escanear el código QR desde la app Expo Go en el celular.

## Estructura del proyecto

```
TallerNavegacionMovil/
├── App.js                     ← Navegación principal (Drawer + Tabs + Stack)
├── app.json                   ← Configuración de Expo
├── package.json               ← Dependencias
└── src/
    └── screens/
        ├── HomeScreen.js
        ├── ButtonsScreen.js
        ├── ModalScreen.js
        ├── DropdownScreen.js
        ├── CalculatorScreen.js
        ├── ScrollLoadingScreen.js
        ├── DetailScreen.js
        ├── ProfileScreen.js
        └── SettingsScreen.js
```

## Compatibilidad

Todos los componentes implementados funcionan en **Android** e **iOS** sin modificaciones adicionales, cumpliendo con el requisito de compatibilidad multiplataforma del taller.
