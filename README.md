# Deutsch lernen · De A1 a B2

Aplicación web para aprender alemán desde cero hasta el nivel **B2**, pensada para hispanohablantes, con
especial énfasis en la **gramática** (explicaciones paso a paso, tablas y muchísimos ejemplos con audio).

## Cómo usarla

### En línea con GitHub Pages (recomendado)

La app es 100 % estática (HTML + CSS + JS, rutas relativas y navegación por `#`), así que funciona en cualquier
subruta de GitHub Pages y con HTTPS, por lo que el micrófono funciona.

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta a la rama `main`.
2. En **Settings → Pages → Build and deployment → Source** elige **GitHub Actions**.
3. Cada `git push` a `main` valida el contenido (`tools/validate.js`) y publica `index.html`, `css`, `js`, `data` e `img` en
   `https://<usuario>.github.io/<repositorio>/`. El flujo está en `.github/workflows/pages.yml` y añade el hash del commit a los
   ficheros (`?v=…`) para evitar que el navegador use versiones antiguas en caché.

El progreso y el modo claro/oscuro se guardan en el navegador de cada usuario (`localStorage`), no en el servidor.
Usa *Ajustes → Exportar progreso* para pasar tu progreso de un dispositivo a otro.

### En local

1. Haz doble clic en **`iniciar.cmd`**: arranca un pequeño servidor local y abre `http://localhost:8080`.
2. Usa **Microsoft Edge** o **Google Chrome** (son los que tienen voz alemana y reconocimiento de voz).

También puedes abrir `index.html` directamente, pero el micrófono puede no funcionar fuera de `localhost` o HTTPS.

## Qué incluye

- **8 subniveles**: A1.1, A1.2, A2.1, A2.2, B1.1, B1.2, B2.1 y B2.2.
- En cada subnivel, lecciones divididas en:
  - 📘 **Gramática** (el apartado más amplio)
  - 📖 Comprensión de textos escritos (Reading · *Lesen*)
  - 🎧 Comprensión de textos orales (Listening · *Hören*)
  - ✍️ Producción y coproducción de textos escritos (Writing · *Schreiben*)
  - 🗣️ Producción y coproducción de textos orales (Speaking · *Sprechen*)
  - 🔁 Mediación escrita y oral (*Sprachmittlung*)
- Ejercicios autocorregidos: test, verdadero/falso, huecos, ordenar frases, relacionar, traducir, dictado,
  expresión oral con micrófono y redacciones con lista de control y texto modelo.
- **Progresión**: cada lección se supera con un **70 %** y desbloquea la siguiente; la **prueba de nivel** (60 %) desbloquea el
  siguiente subnivel (puedes hacerla directamente para saltar lo que ya sabes).
- **Repeticiones aleatorias**: al repetir una lección, el orden de las preguntas y de las opciones de respuesta cambia.
- **❗ Mis errores**: guarda cada ejercicio fallado en lecciones y pruebas de nivel, separado por apartado (gramática,
  lectura, audición…). El **examen de errores** (por apartado o mezclado, hasta 20 preguntas) elimina los que aciertes y
  sube el porcentaje de aciertos de su lección, que puede quedar superada.
- **Errores por nivel**: cada subnivel (A1.1, A1.2…) muestra sus errores pendientes por apartado y por lección, con el
  porcentaje actual y el que alcanzarías al corregirlos. El botón **🛠️ Corregir** (también en la página de cada lección)
  hace un examen solo con los fallos de esa lección: cada acierto sube su porcentaje sin repetir la lección entera.
- **Tarea final**: simulacros (no oficiales, contenido original) con el formato de los exámenes **Goethe-Zertifikat**, **telc** y **ÖSD**
  de cada nivel (A1, A2, B1 y B2; Lesen, Hören, Schreiben, Sprechen), con temporizador y enlaces al material oficial. Se bloquean
  hasta superar el nivel requerido.
- Buscador de gramática, tarjetas de vocabulario, modo desbloqueo por niveles (menú lateral), ajuste de voz/velocidad y copia de seguridad del progreso.

El progreso se guarda en el navegador (`localStorage`). Usa *Ajustes → Exportar progreso* para hacer una copia.

## Estructura

```
index.html          interfaz
css/styles.css      estilos
js/app.js           motor (navegación, ejercicios, voz, progreso, exámenes)
data/*.js           contenido de cada subnivel y de los exámenes
img/                imágenes
.github/workflows/pages.yml   despliegue automático a GitHub Pages
.nojekyll           evita el procesado Jekyll de Pages
tools/SCHEMA.md     formato del contenido (para ampliar o corregir lecciones)
tools/validate.js   validador del contenido:  node tools/validate.js
tools/server.js     servidor local:           node tools/server.js 8080
```
