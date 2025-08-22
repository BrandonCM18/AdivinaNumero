# 🎯 Juego: Adivina el Número

## 📌 Descripción
Este proyecto es un sencillo juego en **JavaScript**, **HTML** y **CSS**, donde el jugador debe adivinar un número aleatorio entre **1 y 100**.  
El jugador tiene **10 intentos máximos** para descubrirlo, y después de cada intento el juego le dará pistas:

- Si acertó ✅  
- Si el número ingresado es **mayor** 📈 o **menor** 📉 que el número secreto  
- Se muestran los **intentos previos** para no repetir números  

Cuando se acaban los intentos o el jugador adivina, el juego finaliza y se puede **reiniciar** con un botón.  

---

## ⚙️ Funcionamiento del Código

### 1. Generación del número aleatorio
En `script.js`, al iniciar o reiniciar el juego, se genera un número entre 1 y 100:
```js
let numeroAleatorio = Math.floor(Math.random() * 100) + 1;
```

### 2. Intentos del jugador

- El jugador escribe un número en el campo de entrada y presiona el botón Probar.
Cada vez que lo hace:
- Se incrementa el contador de intentos.
- El número ingresado se guarda en una lista de intentos previos.

### 3. Comparación

- El número ingresado se compara con el número secreto:
- Si coincide → se muestra un mensaje de victoria 🎉.
- Si no coincide → se muestra un mensaje indicando si el número ingresado fue demasiado bajo 📉 o demasiado alto 📈.
- Si se alcanzan los 10 intentos → se muestra un mensaje de derrota 💀 y se revela el número secreto.

### 4. Finalización y reinicio

- Cuando el juego termina:
- Se deshabilita la entrada de números y el botón de probar.
- Se muestra un botón Jugar de nuevo, que al presionarlo reinicia el juego:
- Se genera un nuevo número aleatorio.
- Se limpian los intentos previos.
- Se habilitan nuevamente los controles.

``` 📂 Estructura del proyecto

La carpeta del proyecto contiene los siguientes archivos:
📦 adivina-el-numero
├── index.html      # Estructura de la página
├── styles.css      # Estilos del juego
├── script.js       # Lógica en JavaScript
└── README.md       # Reporte y documentación
```

### 🎮 Instrucciones para jugar
1.	Abre el archivo index.html en tu navegador.
2.	Ingresa un número entre 1 y 100 en el campo de texto.
3.	Haz clic en el botón Probar.
4.	Revisa el mensaje que aparece:
-	Si el número es correcto, ganarás 🎉.
-	Si no, recibirás una pista indicando si fue muy alto o muy bajo.
5.	Repite hasta adivinar el número o agotar los intentos.
6.	Si ganas o pierdes, presiona el botón Jugar de nuevo para reiniciar la partida.


### 📸 Evidencia de funcionamiento


1. Pantalla inicial

![Captura de pantalla 1](img/PantallaInicial.png)

2. Intentos realizados

![Captura de pantalla 1](img/IntentosRealizados.png)

3. Victoria

![Captura de pantalla 1](img/Victoria.png)

4. Derrota

![Captura de pantalla 1](img/Derrota.png)


### 🚀 Tecnologías utilizadas
- HTML5 → estructura de la página.
- CSS3 → estilos y diseño visual.
- JavaScript (ES6) → lógica y funcionamiento del juego.

### ✨ Autor
- Axel Brandon Chavez Medrano
