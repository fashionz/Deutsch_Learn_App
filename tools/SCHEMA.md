# Esquema de contenido

Cada nivel es un fichero `data/<id>.js` (p. ej. `data/a1-1.js`) con esta forma:

```js
window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "a1-1",            // a1-1, a1-2, a2-1, a2-2, b1-1, b1-2, b2-1, b2-2
  code: "A1.1",
  cefr: "A1",
  order: 1,              // 1..8
  title: "Primeros pasos",
  description: "Texto breve en español",
  goals: ["Presentarte", "..."],
  lessons: [ /* Lesson */ ]
});
```

Los exámenes finales están en `data/exams*.js` (Goethe en `exams.js`; telc y ÖSD en `exams-a.js`, `exams-b1.js`, `exams-b2.js`):

```js
COURSE.exams.push({
  id: "exam-a1", code: "A1", title: "...", description: "...",
  provider: "Goethe-Institut",    // entidad: Goethe-Institut (por defecto) | telc | ÖSD
  order: 1,                       // orden dentro del nivel (1 Goethe, 2 telc, 3 ÖSD)
  requires: "a1-2",               // nivel cuya prueba hay que superar para desbloquearlo
  officialUrl: "https://www.goethe.de/...", officialName: "Goethe-Zertifikat A1: Start Deutsch 1",
  modules: [ { id: "lesen", section: "reading", title: "Lesen", minutes: 25,
               parts: [ { title: "Teil 1", instructions: "...", blocks: [/* Block */], exercises: [/* Exercise */] } ] } ]
});
```

## Lesson

```js
{
  id: "a1-1-g01",                 // <nivel>-<g|r|l|w|s|m><nn>
  section: "grammar",             // grammar | reading | listening | writing | speaking | mediation
  title: "El verbo sein y los pronombres",
  summary: "Una frase en español",
  theory: [ /* Block */ ],
  vocab: [ { de: "der Tisch", es: "la mesa" } ],   // opcional
  exercises: [ /* Exercise */ ]
}
```

## Block (teoría)

Se permite HTML sencillo (`<b>`, `<i>`, `<br>`, `<u>`) en los textos.

| type | campos |
|---|---|
| `text` | `title?`, `html` (explicación en español) |
| `table` | `title?`, `headers: [..]`, `rows: [[..], ..]`, `note?` |
| `examples` | `title?`, `items: [{ de, es, note? }]` (cada `de` se puede escuchar) |
| `tip` | `title?`, `html` (truco / recuerda) |
| `warning` | `title?`, `html` (error típico de hispanohablantes) |
| `reading` | `title?`, `de` (texto alemán, `\n` = salto de línea), `es?` (traducción, oculta por defecto) |
| `dialogue` | `title?`, `lines: [{ s: "Anna", de, es? }]` (visible, se puede escuchar) |
| `audio` | `title?`, `text?` o `lines?` (transcripción oculta hasta que el alumno la muestre), `es?` |

## Exercise

Campos comunes opcionales en cualquier ejercicio:
`explain` (explicación que se muestra tras corregir), `text` (texto alemán que se muestra encima),
`audio` (texto alemán que se reproduce con voz), `lines` (diálogo `[{s, de}]` que se reproduce con varias voces),
`source` (texto en español a mediar), `hint`.

| type | campos obligatorios | corrección |
|---|---|---|
| `mc` | `q`, `options: [..]`, `answer` (índice desde 0) | exacta |
| `tf` | `q` (afirmación), `answer: true/false` | Richtig/Falsch |
| `fill` | `q` con `___` (un hueco) + `answers: [alternativas]`; o varios `___` + `blanks: [[alts hueco1], [alts hueco2]]` | sin mayúsc./puntuación; ae=ä, oe=ö, ue=ü, ss=ß |
| `order` | `q` (instrucción / traducción), `words: [..]` **en el orden correcto** (la app los desordena), `answers?` (otras frases correctas completas) | |
| `match` | `q`, `pairs: [[izq, der], ..]` (4–6 pares) | proporcional |
| `translate` | `q` (frase en español), `answers: [traducciones alemanas válidas]` | casi-correcto = 0,5 |
| `dictation` | `audio`, `answers?` (por defecto = audio) | tolerancia pequeña |
| `speak` | `prompt`; y `target` (frase a decir/repetir) **o** `checklist` + `model` (respuesta libre) | reconocimiento de voz de-DE o autoevaluación |
| `write` | `prompt`, `minWords`, `checklist: [{ label, keywords: [..] }]`, `model` | % de la checklist presente (keywords = raíces en minúscula, basta una) |

Reglas de calidad:
- Todo el alemán debe ser correcto (ortografía actual, mayúsculas de sustantivos, ß/ä/ö/ü).
- Explicaciones en español claro, pensadas para hispanohablantes principiantes.
- `answers` de `fill`/`translate` deben recoger todas las variantes razonables (orden alternativo, contracciones).
