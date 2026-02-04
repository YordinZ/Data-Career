# 🏇 Carrera de Datos

Juego de consola en **Python** basado en un tablero con reglas especiales. Los jugadores lanzan un dado, avanzan por casillas y se enfrentan a efectos como avanzar, retroceder o perder turnos hasta que uno alcance la meta. (REGLAS VARIADAS MEDIANTE UN ARCHIVO TXT= tablero.txt)

---

## 🎯 Objetivo

Ser el **primer jugador** en llegar o superar la **casilla final** definida en el archivo de configuración del tablero.

---

## 🧩 Características

* 🎲 Lanzamiento de dado (1–6)
* 👥 De **2 a 4 jugadores**
* 📄 Tablero configurable desde archivo `.txt`
* ⚙️ Casillas especiales:

  * `AVANZA`
  * `RETROCEDE`
  * `PIERDE_TURNO`
* 🧾 Registro completo de jugadas
* 🔁 Opción de volver a jugar

---

## 📁 Estructura del proyecto

```bash
python proyecto.py
```

---

## 🛠️ Requisitos

* Python **3.8+**
* No requiere librerías externas

---

## ▶️ Cómo ejecutar

### Opción 1: Ejecutar en consola (Python)

```bash
python proyecto.py
```

### Opción 2: Ejecutar mediante la **Demo Web**

Este proyecto cuenta además con una **demo interactiva en una página web**, donde se puede jugar directamente desde el navegador.

* La demo representa visualmente el tablero, los jugadores y las casillas especiales.
* Permite lanzar el dado, avanzar por turnos y ver el registro de jugadas en tiempo real.
* Está pensada como una **versión visual y educativa** del juego original en Python.

👉 En el repositorio encontrarás el botón **“Ver Código Fuente”** y/o el enlace a la **Demo**, donde puedes probar el juego sin necesidad de ejecutar Python localmente.

## ▶️ Ejecución local de la Demo Web

Para ejecutar la demo web de forma local es necesario tener Node.js y npm instalados.

```bash
npm install
npm run dev
```

---

## 🧱 Formato del archivo `tablero.txt`

```text
20
posicion;accion;valor
5;AVANZA;2
10;RETROCEDE;3
15;PIERDE_TURNO;1
20;AVANZA;4
25;RETROCEDE;2

6;AVANZA;1
11;RETROCEDE;2
16;PIERDE_TURNO;1
21;AVANZA;3
26;RETROCEDE;1
```

### 📌 Reglas

* La **primera línea** indica el total de casillas (meta)
* Las siguientes líneas definen reglas especiales
* Acciones válidas:

  * `AVANZA`
  * `RETROCEDE`
  * `PIERDE_TURNO`

---

> Flujo del juego

1. Menú principal
2. Selección de jugadores
3. Carga del tablero
4. Rondas por turnos
5. Aplicación de reglas
6. Verificación de victoria
7. Registro final de jugadas

---

## 🧠 Detalles técnicos

* Uso de **diccionarios** para reglas y posiciones
* Manejo de errores en lectura de archivos
* Entrada segura (`exit` / `salir` en cualquier momento)
* Código comentado y estructurado para aprendizaje

---

## 📜 Ejemplo de registro

```text
Ronda 3: Ana | Dado: 4 | Antes: 10 | Después: 14 | Tipo: AVANZA +2 | Casilla especial
```

---

¡Gracias por jugar a **Carrera de Datos**! 🎉
