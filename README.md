# Taller de Navegación Móvil – React Native con Expo

Aplicación móvil desarrollada en **React Native con Expo** como parte de un taller de formación en desarrollo móvil. La app implementa 3 tipos de navegación anidada y cubre 6 temas fundamentales: botones, modales, dropdowns, calculadora, scroll infinito con carga dinámica y navegación completa.

---

## ¿Qué hace la aplicación?

La app tiene **6 secciones principales** accesibles desde 3 sistemas de navegación diferentes (Drawer, Bottom Tabs y Stack). Cada sección demuestra un componente o funcionalidad clave de React Native:

1. **Botones** — Tres botones (`Pressable`) con estilos distintos (azul, verde, rojo). Al presionar cada uno, actualiza un texto en pantalla usando `useState`.
2. **Modal** — Un botón que abre una ventana emergente (`Modal`) con animación tipo *slide*. Incluye un botón para cerrarla. Funciona con el botón Atrás de Android gracias a `onRequestClose`.
3. **Dropdown** — Un selector nativo (`Picker`) con 6 países. Al seleccionar uno, muestra el nombre elegido en una tarjeta de resultado. En Android se ve como lista desplegable; en iPhone como rueda giratoria (comportamiento nativo de cada sistema).
4. **Calculadora** — Dos campos de texto numéricos y cuatro botones de operación (suma, resta, multiplicación, división). Maneja división por cero y entradas inválidas. El teclado se sube automáticamente en iOS con `KeyboardAvoidingView`.
5. **Scroll Loading** — Lista infinita de tareas generadas dinámicamente usando `FlatList`. Simula carga inicial con spinner, carga más elementos al llegar al final del scroll (`onEndReached`) y permite "jalar para recargar" (`RefreshControl`).
6. **Detalle** — Pantalla de demostración de navegación tipo pila (Stack). Se accede desde la pantalla de Inicio y se regresa con la flecha ← del header.

---

## Navegación implementada

La app usa **3 tipos de navegadores anidados** (uno dentro del otro):

| Nombre técnico | Nombre popular | ¿Cómo se activa? |
|---|---|---|
| **Drawer Navigator** | Menú hamburguesa ☰ | Deslizar desde el borde izquierdo o tocar ☰ |
| **Bottom Tab Navigator** | Barra inferior de pestañas | Tocar los íconos de la barra de abajo |
| **Stack Navigator** | Navegación en pila | Navegar a una pantalla y volver con ← |

```
Drawer Navigator
 └── Bottom Tab Navigator
      └── Stack Navigator
           ├── PantallaInicio
           ├── PantallaBotones
           ├── PantallaModal
           ├── PantallaDropdown
           ├── PantallaCalculadora
           ├── PantallaScrollCarga
           └── PantallaDetalle
```

---

## Tecnologías usadas

| Librería | Versión | Uso |
|---|---|---|
| **React Native** | — | Framework principal para apps móviles con JavaScript |
| **Expo SDK** | 54 | Entorno de desarrollo y prueba con Expo Go |
| **React Navigation** | v7 | Sistema de navegación entre pantallas |
| **@react-navigation/drawer** | v7 | Menú lateral deslizante (hamburguesa) |
| **@react-navigation/bottom-tabs** | v7 | Barra de pestañas inferior |
| **@react-navigation/native-stack** | v7 | Navegación en pila con historial |
| **@react-native-picker/picker** | — | Selector nativo (dropdown en Android, rueda en iOS) |
| **@expo/vector-icons** | — | Íconos Material Design para la barra inferior |
| **react-native-gesture-handler** | — | Habilita el gesto táctil del Drawer |
| **react-native-safe-area-context** | — | Respeta los bordes seguros del dispositivo (notch, etc.) |

---

## Cómo ejecutar el proyecto

**Requisitos:** tener Node.js instalado y la app **Expo Go** instalada en el celular.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo (con caché limpia)
npx expo start -c

# 3. Si hay problemas de conexión de red, usar modo túnel
npx expo start -c --tunnel
```

Luego **escanear el código QR** que aparece en la terminal desde la app **Expo Go** en el celular.

---

## Estructura del proyecto

```
Taller-navegaci-n-movil/
├── App.js                          ← Arquitectura de navegación (Drawer + Tabs + Stack)
├── app.json                        ← Configuración de Expo (nombre, ícono, versión)
├── package.json                    ← Dependencias del proyecto
├── Navegacion_Explicada.md         ← Guía completa de los 3 tipos de navegación
├── Arquitectura_y_SOLID.md         ← Principios SOLID aplicados al proyecto
└── src/
    ├── screens/                    ← Pantallas principales de la app
    │   ├── PantallaInicio.js       ← Menú principal con tarjetas de navegación
    │   ├── PantallaBotones.js      ← Parte 1: Botones con Pressable y useState
    │   ├── PantallaModal.js        ← Parte 2: Ventana emergente con Modal
    │   ├── PantallaDropdown.js     ← Parte 3: Selector de países con Picker
    │   ├── PantallaCalculadora.js  ← Parte 4: Calculadora con TextInput
    │   ├── PantallaScrollCarga.js  ← Parte 5: Lista infinita con FlatList
    │   ├── PantallaDetalle.js      ← Pantalla de detalle (demo de Stack)
    │   ├── PantallaPerfil.js       ← Pestaña Perfil del Bottom Tab
    │   └── PantallaConfiguracion.js← Pestaña Configuración del Bottom Tab
    ├── components/                 ← Componentes reutilizables
    │   ├── CabeceraPantalla.js     ← Encabezado estándar (título + subtítulo)
    │   ├── TarjetaContenido.js     ← Tarjeta blanca con sombra y bordes redondeados
    │   └── BotonAccion.js          ← Botón de acción con color dinámico
    ├── constants/                  ← Valores fijos compartidos
    │   ├── colors.js               ← Paleta de colores centralizada de la app
    │   └── countries.js            ← Lista de países para el Dropdown
    └── hooks/                      ← Lógica de negocio separada (Custom Hooks)
        └── useCountryPicker.js     ← Estado y handler del selector de países
```

---

## Compatibilidad Android e iOS

Todos los componentes funcionan en **Android e iOS**. El código incluye ajustes específicos por plataforma donde es necesario:

| Ajuste | Archivo | ¿Qué hace? |
|---|---|---|
| `Platform.select()` en el Picker | `PantallaDropdown.js` | Altura 55dp en Android / 180dp en iOS |
| `itemStyle` con color explícito | `PantallaDropdown.js` | Evita texto invisible en iOS |
| `KeyboardAvoidingView behavior` | `PantallaCalculadora.js` | `'padding'` en iOS, `undefined` en Android |
| `onRequestClose` en Modal | `PantallaModal.js` | Cierra el modal con el botón Atrás de Android |
| `tintColor` en RefreshControl | `PantallaScrollCarga.js` | Color del spinner de recarga en iOS |
| `paddingBottom` en Tab Bar | `App.js` | Separa los íconos de los botones del sistema Android |
