# PlanEat App – Unidad 4 Parte B

## Descripción del proyecto

PlanEat es una aplicación móvil desarrollada con **React Native y Expo** que permite al usuario explorar recetas y planificar comidas de manera sencilla. Este proyecto corresponde al **Trabajo de la Unidad 4 – Parte B**, donde se finaliza la aplicación iniciada en la Parte A, incorporando nuevos componentes y funcionalidades.

La aplicación está orientada a dispositivos móviles y fue probada utilizando **Expo Go en iOS**.

---

## Objetivo del trabajo

* Finalizar la aplicación iniciada en la Parte A.
* Incorporar **al menos dos nuevos componentes** del framework móvil.
* Asegurar el correcto funcionamiento de la aplicación sin errores.
* Publicar el código en un repositorio Git y documentar el proceso de desarrollo.

---

## Componentes utilizados

En esta segunda parte se incorporaron y utilizaron correctamente los siguientes componentes:

1. **React Navigation (Stack Navigator)**
   Permite la navegación entre pantallas dentro de la aplicación.

2. **Picker (@react-native-picker/picker)**
   Utilizado para seleccionar opciones dentro de la pantalla de recetas.

Además, se emplearon componentes base de React Native como:

* View
* Text
* Button
* StyleSheet

---

## Estructura del proyecto

```
PlanEat-App-B-Final/
│── App.js
│── package.json
│── package-lock.json
│── README.md
│
├── navigation/
│   └── AppNavigation.js
│
├── screens/
│   ├── HomeScreen.js
│   └── RecipeScreen.js
```

---

## Instalación y ejecución

### Requisitos previos

* Node.js
* npm
* Expo CLI
* Aplicación **Expo Go** en un dispositivo móvil

### Pasos para ejecutar el proyecto

1. Clonar el repositorio:

```bash
git clone https://github.com/gianlucabravo-ops/PlanEat-App-B-Final.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd PlanEat-App-B-Final
```

3. Instalar dependencias:

```bash
npm install
```

4. Ejecutar la aplicación:

```bash
npx expo start
```

5. Escanear el código QR con **Expo Go** desde el dispositivo móvil.

---

## Problemas enfrentados y soluciones

* **Errores de dependencias y módulos no encontrados**:
  Se solucionó revisando la instalación correcta de los paquetes y reiniciando el servidor Metro.

* **Problemas con rutas de navegación**:
  Se corrigieron los nombres de archivos y rutas de importación para coincidir con la estructura real del proyecto.

* **Confusión entre proyectos Parte A y Parte B**:
  Se decidió crear un proyecto limpio para la Parte B, manteniendo la coherencia y evitando conflictos.

---

## Estado del proyecto

✔ Aplicación funcional
✔ Navegación operativa
✔ Uso correcto de componentes requeridos
✔ Código publicado en Git
✔ Sin errores al ejecutar

---

## Autor

**Gianluca Bravo**
Trabajo individual – Unidad 4 Parte B
