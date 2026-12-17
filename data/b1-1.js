window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "b1-1",
  code: "B1.1",
  cefr: "B1",
  order: 5,
  title: "Experiencias y argumentos",
  description: "Primer tramo del nivel B1: aprendes a contar experiencias y biografías en pasado (Präteritum y Plusquamperfekt), a enlazar ideas con oraciones temporales, de relativo y de infinitivo, a usar el genitivo y a expresar hipótesis, deseos y consejos con el Konjunktiv II. Además practicas las tareas del Goethe-Zertifikat B1: leer opiniones, entender avisos, escribir correos y comentarios, planificar algo juntos y mediar entre español y alemán.",
  goals: [
    "Narrar experiencias y biografías en Präteritum y expresar anterioridad con el Plusquamperfekt",
    "Usar correctamente als, wenn, wann, während, bevor, nachdem, seit, bis y sobald",
    "Formar oraciones de relativo en todos los casos, con preposición y con wo/was",
    "Construir infinitivos con zu, um…zu, damit, ohne…zu y statt…zu",
    "Usar el genitivo y las preposiciones wegen, trotz, während, statt, innerhalb y außerhalb",
    "Expresar situaciones irreales, deseos y consejos con el Konjunktiv II",
    "Entender artículos de opinión, entrevistas de radio y avisos de la vida diaria",
    "Escribir un correo informal y un comentario de opinión de unas 80 palabras",
    "Planificar algo en pareja y dar tu opinión oralmente",
    "Resumir y transmitir información entre español y alemán"
  ],
  lessons: [
    // ───────────────────────── GRAMMAR 1 ─────────────────────────
    {
      id: "b1-1-g01",
      section: "grammar",
      title: "El Präteritum: verbos regulares, irregulares y mixtos",
      summary: "Aprende a formar el Präteritum de todos los verbos y a decidir cuándo usarlo en lugar del Perfekt.",
      theory: [
        {
          type: "text",
          title: "¿Qué es el Präteritum?",
          html: "El <b>Präteritum</b> es el pasado «simple» del alemán: <i>ich ging</i>, <i>ich machte</i>. Ya conoces sus formas con <b>sein</b> (war), <b>haben</b> (hatte) y los <b>modales</b> (konnte, musste…). En B1 lo necesitas para <b>todos los verbos</b>, porque es el tiempo típico de la <b>narración escrita</b>: novelas, cuentos, biografías, noticias, blogs de viaje…<br><br>Ojo, comparación con el español: el alemán <b>no distingue</b> entre pretérito indefinido e imperfecto. <i>Ich las</i> puede significar «leí» o «leía», según el contexto. No tienes que elegir entre dos pasados como en español."
        },
        {
          type: "text",
          title: "Paso 1: los verbos regulares (débiles)",
          html: "Se forman con la <b>raíz del verbo + -te + terminación</b>:<br>mach-en → mach<b>te</b> · spiel-en → spiel<b>te</b> · wohn-en → wohn<b>te</b><br><br>Si la raíz termina en <b>-t, -d</b> o en grupos difíciles de pronunciar (<b>-chn, -ffn, -gn</b>), se añade una <b>-e-</b> de apoyo: arbeit<b>ete</b>, red<b>ete</b>, öffn<b>ete</b>, rechn<b>ete</b>.<br><br>Fíjate en que la <b>1ª y la 3ª persona del singular son iguales</b> y <b>no llevan -t final</b> de presente: <i>ich machte, er machte</i>."
        },
        {
          type: "table",
          title: "Conjugación de los verbos regulares",
          headers: ["Persona", "machen", "arbeiten", "öffnen"],
          rows: [
            ["ich", "machte", "arbeitete", "öffnete"],
            ["du", "machtest", "arbeitetest", "öffnetest"],
            ["er / sie / es", "machte", "arbeitete", "öffnete"],
            ["wir", "machten", "arbeiteten", "öffneten"],
            ["ihr", "machtet", "arbeitetet", "öffnetet"],
            ["sie / Sie", "machten", "arbeiteten", "öffneten"]
          ],
          note: "Las terminaciones son -te, -test, -te, -ten, -tet, -ten."
        },
        {
          type: "text",
          title: "Paso 2: los verbos irregulares (fuertes)",
          html: "Los verbos irregulares <b>cambian la vocal de la raíz</b> y <b>no llevan -te</b>: gehen → <b>ging</b>, fahren → <b>fuhr</b>, sprechen → <b>sprach</b>.<br><br>Las terminaciones son: <b>–, -st, –, -en, -t, -en</b>. Es decir, <i>ich</i> y <i>er/sie/es</i> no tienen terminación: <i>ich ging, er ging</i>.<br><br>No hay una regla fiable para saber el cambio de vocal: hay que <b>aprender cada verbo con sus tres formas</b> (infinitivo – Präteritum – participio), igual que en inglés <i>go – went – gone</i>. Muchos siguen patrones (ei → ie: bleiben – blieb; i → a: trinken – trank), que te ayudan a memorizarlos."
        },
        {
          type: "table",
          title: "Conjugación de los verbos irregulares",
          headers: ["Persona", "gehen", "fahren", "lesen"],
          rows: [
            ["ich", "ging", "fuhr", "las"],
            ["du", "gingst", "fuhrst", "last"],
            ["er / sie / es", "ging", "fuhr", "las"],
            ["wir", "gingen", "fuhren", "lasen"],
            ["ihr", "gingt", "fuhrt", "last"],
            ["sie / Sie", "gingen", "fuhren", "lasen"]
          ],
          note: "Cuando la raíz termina en -s, -ß o -z, la forma de du se simplifica o lleva -est: du last / du lasest, du saßt / du saßest."
        },
        {
          type: "table",
          title: "Los verbos irregulares más frecuentes",
          headers: ["Infinitivo", "Präteritum", "Partizip II", "Español"],
          rows: [
            ["sein", "war", "ist gewesen", "ser / estar"],
            ["haben", "hatte", "hat gehabt", "tener"],
            ["werden", "wurde", "ist geworden", "llegar a ser / ponerse"],
            ["gehen", "ging", "ist gegangen", "ir (a pie)"],
            ["kommen", "kam", "ist gekommen", "venir"],
            ["fahren", "fuhr", "ist gefahren", "ir (en vehículo)"],
            ["fliegen", "flog", "ist geflogen", "volar"],
            ["laufen", "lief", "ist gelaufen", "correr / andar"],
            ["bleiben", "blieb", "ist geblieben", "quedarse"],
            ["sterben", "starb", "ist gestorben", "morir"],
            ["schreiben", "schrieb", "hat geschrieben", "escribir"],
            ["lesen", "las", "hat gelesen", "leer"],
            ["sehen", "sah", "hat gesehen", "ver"],
            ["sprechen", "sprach", "hat gesprochen", "hablar"],
            ["nehmen", "nahm", "hat genommen", "tomar / coger"],
            ["geben", "gab", "hat gegeben", "dar"],
            ["essen", "aß", "hat gegessen", "comer"],
            ["trinken", "trank", "hat getrunken", "beber"],
            ["finden", "fand", "hat gefunden", "encontrar"],
            ["helfen", "half", "hat geholfen", "ayudar"],
            ["treffen", "traf", "hat getroffen", "encontrarse con"],
            ["beginnen", "begann", "hat begonnen", "empezar"],
            ["schlafen", "schlief", "hat geschlafen", "dormir"],
            ["sitzen", "saß", "hat gesessen", "estar sentado"],
            ["stehen", "stand", "hat gestanden", "estar de pie"],
            ["liegen", "lag", "hat gelegen", "estar tumbado"],
            ["tun", "tat", "hat getan", "hacer"],
            ["rufen", "rief", "hat gerufen", "llamar (gritar)"],
            ["vergessen", "vergaß", "hat vergessen", "olvidar"],
            ["verlieren", "verlor", "hat verloren", "perder"],
            ["anfangen", "fing … an", "hat angefangen", "empezar"],
            ["einladen", "lud … ein", "hat eingeladen", "invitar"]
          ],
          note: "En el sur de Alemania y en Austria se dice también «ist gesessen / ist gestanden / ist gelegen»."
        },
        {
          type: "text",
          title: "Paso 3: los verbos mixtos",
          html: "Unos pocos verbos muy frecuentes son <b>mixtos</b>: cambian la vocal como los irregulares, pero llevan <b>-te</b> como los regulares: denken → <b>dachte</b>, bringen → <b>brachte</b>, wissen → <b>wusste</b>.<br><br>Con los <b>verbos separables</b> el prefijo se separa y va al final, igual que en presente: <i>Ich <b>stand</b> um sieben Uhr <b>auf</b>.</i> · <i>Der Zug <b>kam</b> pünktlich <b>an</b>.</i>"
        },
        {
          type: "table",
          title: "Verbos mixtos",
          headers: ["Infinitivo", "Präteritum", "Partizip II", "Español"],
          rows: [
            ["denken", "dachte", "hat gedacht", "pensar"],
            ["bringen", "brachte", "hat gebracht", "traer / llevar"],
            ["kennen", "kannte", "hat gekannt", "conocer"],
            ["wissen", "wusste", "hat gewusst", "saber"],
            ["nennen", "nannte", "hat genannt", "nombrar / llamar"],
            ["rennen", "rannte", "ist gerannt", "correr (deprisa)"],
            ["verbringen", "verbrachte", "hat verbracht", "pasar (el tiempo)"]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: verbos regulares y mixtos",
          items: [
            { de: "Als Kind <b>spielte</b> ich jeden Tag Fußball.", es: "De niño jugaba al fútbol todos los días." },
            { de: "Meine Mutter <b>arbeitete</b> damals in einem Krankenhaus.", es: "Mi madre trabajaba entonces en un hospital.", note: "Raíz en -t → -ete." },
            { de: "Wir <b>wohnten</b> zehn Jahre in Valencia.", es: "Vivimos diez años en Valencia." },
            { de: "Er <b>öffnete</b> langsam die Tür.", es: "Abrió lentamente la puerta.", note: "öffn- → öffnete (con -e- de apoyo)." },
            { de: "Plötzlich <b>klingelte</b> das Telefon.", es: "De repente sonó el teléfono." },
            { de: "Ich <b>dachte</b>, du <b>wusstest</b> das schon.", es: "Pensaba que ya lo sabías.", note: "denken y wissen son mixtos." },
            { de: "Sie <b>brachte</b> uns einen Kuchen mit.", es: "Nos trajo un pastel." },
            { de: "Damals <b>kannte</b> ich noch niemanden in Berlin.", es: "Entonces todavía no conocía a nadie en Berlín." }
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: verbos irregulares en una narración",
          items: [
            { de: "Am Morgen <b>stand</b> ich früh <b>auf</b> und <b>ging</b> zum Bahnhof.", es: "Por la mañana me levanté temprano y fui a la estación.", note: "aufstehen es separable: stand … auf." },
            { de: "Der Zug <b>kam</b> mit zwanzig Minuten Verspätung <b>an</b>.", es: "El tren llegó con veinte minutos de retraso." },
            { de: "Wir <b>fuhren</b> nach Hamburg und <b>blieben</b> dort eine Woche.", es: "Fuimos a Hamburgo y nos quedamos allí una semana." },
            { de: "Im Hotel <b>traf</b> ich eine alte Freundin.", es: "En el hotel me encontré con una vieja amiga." },
            { de: "Wir <b>aßen</b> zusammen und <b>sprachen</b> stundenlang über früher.", es: "Comimos juntas y hablamos durante horas de los viejos tiempos." },
            { de: "Sie <b>lud</b> mich zu ihrer Hochzeit <b>ein</b>.", es: "Me invitó a su boda." },
            { de: "Leider <b>verlor</b> ich am letzten Tag mein Handy.", es: "Por desgracia, el último día perdí el móvil." },
            { de: "Die Geschichte <b>begann</b> an einem kalten Wintertag.", es: "La historia empezó un frío día de invierno." }
          ]
        },
        {
          type: "text",
          title: "¿Präteritum o Perfekt?",
          html: "Los dos tiempos significan lo mismo; la diferencia es de <b>estilo</b>:<br>• En la <b>lengua hablada</b> (conversaciones, mensajes, correos informales) se usa sobre todo el <b>Perfekt</b>: <i>Gestern habe ich einen Film gesehen.</i><br>• Pero incluso hablando, con <b>sein, haben, los modales</b> y algunos verbos como <b>es gibt, wissen, finden (opinión)</b> se prefiere el <b>Präteritum</b>: <i>Ich war müde. Ich musste arbeiten. Es gab viel zu essen.</i><br>• En la <b>lengua escrita narrativa</b> (cuentos, biografías, noticias, informes) se usa el <b>Präteritum</b>: <i>Er wurde 1942 geboren und zog 1964 nach Stuttgart.</i>"
        },
        {
          type: "table",
          title: "Resumen del uso",
          headers: ["Situación", "Tiempo preferido", "Ejemplo"],
          rows: [
            ["Conversación, WhatsApp, correo a un amigo", "Perfekt", "Ich habe gestern Pizza gegessen."],
            ["sein, haben, modales (también hablando)", "Präteritum", "Ich war krank und konnte nicht kommen."],
            ["Cuento, novela, biografía, blog narrativo", "Präteritum", "Sie öffnete die Tür und sah einen Brief."],
            ["Noticias, informes", "Präteritum", "Der Minister sprach mit den Journalisten."]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: Perfekt en la conversación, Präteritum en la narración",
          items: [
            { de: "Was <b>hast</b> du am Wochenende <b>gemacht</b>? – Ich <b>bin</b> ins Kino <b>gegangen</b>.", es: "¿Qué hiciste el fin de semana? – Fui al cine.", note: "Conversación → Perfekt." },
            { de: "Ich <b>war</b> gestern krank und <b>konnte</b> nicht arbeiten.", es: "Ayer estaba enfermo y no pude trabajar.", note: "sein y modales → Präteritum incluso hablando." },
            { de: "Auf der Party <b>gab</b> es viel zu essen.", es: "En la fiesta había mucho de comer." },
            { de: "Es <b>war</b> einmal ein König, der drei Töchter <b>hatte</b>.", es: "Érase una vez un rey que tenía tres hijas.", note: "Inicio típico de un cuento." }
          ]
        },
        {
          type: "tip",
          title: "Truco para memorizar",
          html: "Aprende los verbos irregulares siempre en <b>serie de tres</b> y en voz alta: <i>gehen – ging – gegangen, fahren – fuhr – gefahren</i>. Agrúpalos por sonido: <b>ei → ie → ie</b> (bleiben – blieb – geblieben, schreiben – schrieb – geschrieben), <b>i → a → u</b> (trinken – trank – getrunken, finden – fand – gefunden). Y recuerda: si el participio es irregular (ge…<b>en</b>), el Präteritum casi siempre también lo es."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Ich gingte</i> → ✅ <i>Ich ging</i>. Los verbos irregulares <b>no</b> llevan -te.<br>• ❌ <i>Ich spielt</i> → ✅ <i>Ich spielte</i>. En Präteritum, <i>ich</i> y <i>er</i> terminan igual: en <b>-te</b>.<br>• ❌ <i>Er gingt</i> → ✅ <i>Er ging</i>. La 3ª persona de los irregulares <b>no</b> tiene terminación.<br>• ❌ Buscar un «imperfecto» alemán: <i>leía</i> y <i>leí</i> son los dos <b>ich las</b>.<br>• ❌ Olvidar el prefijo separable: <i>Ich stand um 7 Uhr.</i> (= estaba de pie) → ✅ <i>Ich stand um 7 Uhr <b>auf</b>.</i> (= me levanté)"
        }
      ],
      vocab: [
        { de: "damals", es: "entonces, en aquella época" },
        { de: "früher", es: "antes, antiguamente" },
        { de: "die Kindheit", es: "la infancia" },
        { de: "die Jugend", es: "la juventud" },
        { de: "aufwachsen (wuchs auf, ist aufgewachsen)", es: "criarse, crecer" },
        { de: "umziehen (zog um, ist umgezogen)", es: "mudarse" },
        { de: "das Erlebnis, -se", es: "la experiencia, la vivencia" },
        { de: "plötzlich", es: "de repente" },
        { de: "erzählen", es: "contar, narrar" },
        { de: "sich erinnern an + Akk.", es: "acordarse de" },
        { de: "die Geschichte, -n", es: "la historia, el cuento" },
        { de: "verbringen (verbrachte, verbracht)", es: "pasar (tiempo)" },
        { de: "einmal", es: "una vez" },
        { de: "die Verspätung, -en", es: "el retraso" }
      ],
      exercises: [
        { type: "mc", q: "Er ___ gestern früh nach Hause.", options: ["gehte", "ging", "gang", "gegangen"], answer: 1, explain: "gehen es irregular: gehen – ging – gegangen. La 3ª persona singular no tiene terminación: er ging." },
        { type: "fill", q: "Gestern ___ ich bis 20 Uhr im Büro. (arbeiten)", answers: ["arbeitete"], explain: "arbeiten es regular y su raíz termina en -t, por eso necesita una -e- de apoyo: ich arbeit-e-te." },
        { type: "fill", q: "Als Kind ___ sie jeden Tag Klavier. (spielen)", answers: ["spielte"], explain: "Verbo regular: spiel- + -te. Con «sie» (ella) la forma es igual que con «ich»: sie spielte." },
        { type: "fill", q: "Letzten Sommer ___ wir mit dem Auto nach Italien. (fahren)", answers: ["fuhren"], explain: "fahren – fuhr – gefahren. Con «wir» se añade -en: wir fuhren." },
        { type: "fill", q: "Er ___ den Brief und ___ ihn dann auf den Tisch. (lesen / legen)", blanks: [["las"], ["legte"]], explain: "lesen es irregular (las); legen es regular (legte). Ojo: liegen (estar tumbado) es otro verbo: lag." },
        { type: "match", q: "Relaciona cada infinitivo con su Präteritum.", pairs: [["bleiben", "blieb"], ["nehmen", "nahm"], ["finden", "fand"], ["sitzen", "saß"], ["denken", "dachte"], ["bringen", "brachte"]] },
        { type: "mc", q: "Ich ___ nicht, dass du heute Geburtstag hast. (wissen)", options: ["wisste", "wusste", "weißte", "wusst"], answer: 1, explain: "wissen es un verbo mixto: cambia la vocal (i → u) y lleva -te: ich wusste." },
        { type: "fill", q: "Plötzlich ___ das Telefon. (klingeln)", answers: ["klingelte"], explain: "klingeln es regular: klingel- + -te → klingelte." },
        { type: "fill", q: "Sie ___ alle ihre Freunde zur Party ___. (einladen)", blanks: [["lud"], ["ein"]], explain: "einladen es irregular y separable: lud … ein. El prefijo va al final de la oración." },
        { type: "order", q: "Ordena: «El tren llegó con retraso.»", words: ["Der", "Zug", "kam", "mit", "Verspätung", "an."], answers: ["Mit Verspätung kam der Zug an."], explain: "ankommen es separable: el verbo conjugado (kam) en 2ª posición y el prefijo (an) al final." },
        { type: "translate", q: "Usa el Präteritum: «Ayer vi a mi abuela.»", answers: ["Gestern sah ich meine Oma.", "Gestern sah ich meine Großmutter.", "Ich sah gestern meine Oma.", "Ich sah gestern meine Großmutter."], explain: "sehen – sah – gesehen. Si empiezas por «Gestern», el verbo va en 2ª posición y el sujeto detrás: Gestern sah ich…" },
        { type: "translate", q: "Usa el Präteritum: «Pensé en ti.»", answers: ["Ich dachte an dich."], explain: "denken an + Akk. es un verbo mixto: ich dachte. «En ti» = an dich (acusativo)." },
        { type: "mc", q: "¿Qué frase suena más natural en una conversación oral?", options: ["Gestern habe ich einen tollen Film gesehen.", "Gestern sah ich einen tollen Film.", "Gestern sehte ich einen tollen Film."], answer: 0, explain: "En la lengua hablada se usa el Perfekt para la mayoría de los verbos. «sah» es correcto pero suena a texto escrito; «sehte» no existe." },
        { type: "tf", q: "Hablando, los alemanes usan normalmente el Präteritum con sein, haben y los verbos modales (war, hatte, musste…).", answer: true, explain: "Correcto: «Ich war krank», «Ich musste arbeiten» son más naturales que «Ich bin krank gewesen» o «Ich habe arbeiten müssen»." },
        { type: "tf", q: "En alemán hay dos pasados distintos para traducir «leí» y «leía».", answer: false, explain: "Falso: el alemán no distingue entre indefinido e imperfecto. «leí» y «leía» se traducen los dos por «ich las» (o «ich habe gelesen»)." }
      ]
    },

    // ───────────────────────── GRAMMAR 2 ─────────────────────────
    {
      id: "b1-1-g02",
      section: "grammar",
      title: "El Plusquamperfekt y la secuencia temporal (nachdem)",
      summary: "Expresa que algo ocurrió antes que otra acción pasada: «había comido», «nachdem ich gegessen hatte…».",
      theory: [
        {
          type: "text",
          title: "¿Qué es el Plusquamperfekt?",
          html: "El <b>Plusquamperfekt</b> corresponde al <b>pretérito pluscuamperfecto</b> español: <i>había comido, había ido</i>. Sirve para hablar de una acción que ocurrió <b>antes</b> de otra acción que también está en pasado.<br><br><i>Als ich am Bahnhof ankam, <b>war</b> der Zug schon <b>abgefahren</b>.</i><br>= Cuando llegué a la estación, el tren ya <b>había salido</b>.<br><br>Primero salió el tren (Plusquamperfekt) y después llegué yo (Präteritum)."
        },
        {
          type: "text",
          title: "Formación: hatte / war + participio",
          html: "Es muy fácil si ya sabes el Perfekt: solo cambias el auxiliar del presente al <b>Präteritum</b>.<br>• Perfekt: ich <b>habe</b> gegessen → Plusquamperfekt: ich <b>hatte</b> gegessen<br>• Perfekt: ich <b>bin</b> gegangen → Plusquamperfekt: ich <b>war</b> gegangen<br><br>El auxiliar es <b>el mismo que en el Perfekt</b>: <b>sein</b> con verbos de movimiento o cambio de estado (gehen, fahren, kommen, aufstehen, einschlafen…) y con sein/bleiben/werden; <b>haben</b> con todos los demás. El participio va <b>al final</b> de la oración."
        },
        {
          type: "table",
          title: "Conjugación del Plusquamperfekt",
          headers: ["Persona", "con haben (essen)", "con sein (fahren)"],
          rows: [
            ["ich", "hatte gegessen", "war gefahren"],
            ["du", "hattest gegessen", "warst gefahren"],
            ["er / sie / es", "hatte gegessen", "war gefahren"],
            ["wir", "hatten gegessen", "waren gefahren"],
            ["ihr", "hattet gegessen", "wart gefahren"],
            ["sie / Sie", "hatten gegessen", "waren gefahren"]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: formación y uso",
          items: [
            { de: "Ich <b>hatte</b> meinen Schlüssel <b>vergessen</b>.", es: "Me había olvidado la llave." },
            { de: "Sie <b>war</b> schon <b>gegangen</b>, als ich ankam.", es: "Ella ya se había ido cuando llegué." },
            { de: "Wir <b>hatten</b> den Film schon zweimal <b>gesehen</b>.", es: "Ya habíamos visto la película dos veces." },
            { de: "Er war müde, weil er schlecht <b>geschlafen hatte</b>.", es: "Estaba cansado porque había dormido mal.", note: "En la subordinada, el auxiliar va al final." },
            { de: "Als wir ins Kino kamen, <b>hatte</b> der Film schon <b>begonnen</b>.", es: "Cuando llegamos al cine, la película ya había empezado." },
            { de: "Die Straßen waren nass, denn es <b>hatte</b> die ganze Nacht <b>geregnet</b>.", es: "Las calles estaban mojadas, pues había llovido toda la noche." },
            { de: "Vor seinem Umzug <b>war</b> er nie im Ausland <b>gewesen</b>.", es: "Antes de su mudanza nunca había estado en el extranjero." },
            { de: "Sie <b>hatte</b> vorher drei Jahre in London <b>gearbeitet</b>.", es: "Antes había trabajado tres años en Londres." }
          ]
        },
        {
          type: "text",
          title: "La línea del tiempo",
          html: "Piensa en dos acciones: la <b>anterior</b> va «un tiempo más atrás» que la <b>posterior</b>.<br>• Acción posterior en <b>pasado</b> (Präteritum/Perfekt) → acción anterior en <b>Plusquamperfekt</b>.<br>• Acción posterior en <b>presente o futuro</b> → acción anterior en <b>Perfekt</b>.<br><br>Esto es muy importante con la conjunción <b>nachdem</b> (después de que / después de + infinitivo)."
        },
        {
          type: "table",
          title: "Correlación de tiempos con nachdem",
          headers: ["Subordinada con nachdem (antes)", "Oración principal (después)", "Ejemplo"],
          rows: [
            ["Plusquamperfekt", "Präteritum / Perfekt", "Nachdem ich gegessen hatte, ging ich spazieren."],
            ["Perfekt", "Präsens / Futur", "Nachdem ich gegessen habe, gehe ich spazieren."]
          ],
          note: "nachdem nunca va con el mismo tiempo en las dos oraciones."
        },
        {
          type: "text",
          title: "nachdem: orden de las palabras",
          html: "<b>nachdem</b> es una conjunción subordinante: el <b>verbo conjugado va al final</b> (hatte, war, habe, bin).<br>Si la subordinada va primero, la principal empieza por el <b>verbo</b> (regla «verbo, coma, verbo»):<br><i>Nachdem er die Prüfung bestanden <b>hatte</b>, <b>feierte</b> er mit seinen Freunden.</i><br><i>Er <b>feierte</b> mit seinen Freunden, nachdem er die Prüfung bestanden <b>hatte</b>.</i><br><br>En español solemos decir «después de + infinitivo» (<i>después de comer</i>). En alemán puedes usar <b>nachdem + oración</b> o <b>nach + dativo</b> (<i>nach dem Essen</i>). Para un adverbio («después», «luego») usa <b>danach</b> o <b>dann</b>, nunca nachdem."
        },
        {
          type: "examples",
          title: "Ejemplos con nachdem y alternativas",
          items: [
            { de: "<b>Nachdem</b> sie geduscht <b>hatte</b>, frühstückte sie.", es: "Después de ducharse, desayunó." },
            { de: "<b>Nachdem</b> wir das Haus gekauft <b>hatten</b>, renovierten wir die Küche.", es: "Después de comprar la casa, reformamos la cocina." },
            { de: "Er rief mich an, <b>nachdem</b> er die E-Mail gelesen <b>hatte</b>.", es: "Me llamó después de haber leído el correo." },
            { de: "<b>Nachdem</b> ich die Hausaufgaben gemacht <b>habe</b>, sehe ich fern.", es: "Después de hacer los deberes, veo la tele.", note: "Rutina en presente → Perfekt en la subordinada." },
            { de: "<b>Nachdem</b> du angekommen <b>bist</b>, ruf mich bitte an.", es: "Cuando hayas llegado, llámame, por favor." },
            { de: "<b>Nach dem</b> Essen machten wir einen Spaziergang.", es: "Después de comer dimos un paseo.", note: "nach + Dativ: sin verbo." },
            { de: "Wir aßen zu Abend. <b>Danach</b> sahen wir fern.", es: "Cenamos. Después vimos la tele.", note: "danach = adverbio, con inversión." },
            { de: "Sie hatte <b>vorher</b> nie Ski fahren gelernt.", es: "Antes nunca había aprendido a esquiar." }
          ]
        },
        {
          type: "tip",
          title: "Regla de oro",
          html: "<b>nachdem = un tiempo más atrás.</b> Mira el verbo de la oración principal y «da un paso atrás»:<br>Präsens → Perfekt · Präteritum/Perfekt → Plusquamperfekt.<br>Palabras que suelen acompañar al Plusquamperfekt: <b>schon / bereits</b> (ya), <b>vorher / davor / zuvor</b> (antes), <b>noch nie</b> (nunca antes)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Ich hatte gegangen</i> → ✅ <i>Ich <b>war</b> gegangen</i>. El auxiliar es el mismo que en el Perfekt.<br>• ❌ <i>Nachdem ich esse, gehe ich.</i> → ✅ <i>Nachdem ich gegessen <b>habe</b>, gehe ich.</i> Nunca el mismo tiempo.<br>• ❌ <i>Nachdem ich hatte gegessen…</i> → ✅ <i>Nachdem ich gegessen <b>hatte</b>…</i> El auxiliar va al final.<br>• ❌ <i>Wir aßen. Nachdem gingen wir.</i> → ✅ <i>Wir aßen. <b>Danach</b> gingen wir.</i> nachdem no es un adverbio.<br>• No abuses del Plusquamperfekt: úsalo solo cuando quieras marcar que algo fue <b>anterior</b> a otro momento del pasado."
        }
      ],
      vocab: [
        { de: "nachdem", es: "después de que" },
        { de: "danach", es: "después, luego" },
        { de: "vorher / davor", es: "antes" },
        { de: "bereits", es: "ya" },
        { de: "ankommen (kam an, ist angekommen)", es: "llegar" },
        { de: "abfahren (fuhr ab, ist abgefahren)", es: "salir (un vehículo)" },
        { de: "verpassen", es: "perder (un tren, una oportunidad)" },
        { de: "der Bahnsteig, -e", es: "el andén" },
        { de: "aufräumen", es: "ordenar, recoger" },
        { de: "sich verabreden", es: "quedar (con alguien)" },
        { de: "das Gewitter, -", es: "la tormenta" },
        { de: "ausfallen (fiel aus, ist ausgefallen)", es: "suspenderse, cancelarse" },
        { de: "bestehen (bestand, bestanden)", es: "aprobar (un examen)" },
        { de: "feiern", es: "celebrar" }
      ],
      exercises: [
        { type: "mc", q: "Als ich am Bahnhof ankam, ___ der Zug schon abgefahren.", options: ["hatte", "war", "ist", "wurde"], answer: 1, explain: "abfahren forma el Perfekt con sein (ist abgefahren), así que el Plusquamperfekt es «war abgefahren»." },
        { type: "fill", q: "Nachdem wir ___ ___, gingen wir ins Kino. (essen)", blanks: [["gegessen"], ["hatten"]], explain: "La principal está en Präteritum (gingen) → nachdem + Plusquamperfekt: gegessen hatten. El auxiliar va al final." },
        { type: "fill", q: "Er war müde, weil er schlecht ___ ___. (schlafen)", blanks: [["geschlafen"], ["hatte"]], explain: "Primero durmió mal, después estaba cansado: Plusquamperfekt (hatte geschlafen). Con weil, el verbo conjugado va al final." },
        { type: "fill", q: "Sie ___ den Film schon zweimal gesehen.", answers: ["hatte"], explain: "sehen forma el Perfekt con haben → Plusquamperfekt: hatte gesehen." },
        { type: "fill", q: "Bevor er nach Berlin zog, ___ er noch nie in Deutschland gewesen.", answers: ["war"], explain: "sein forma el Perfekt con sein (ist gewesen) → Plusquamperfekt: war gewesen." },
        { type: "mc", q: "Nachdem ich die Prüfung bestanden habe, ___ ich eine Party.", options: ["mache", "machte", "hatte gemacht", "habe gemacht"], answer: 0, explain: "nachdem + Perfekt → la principal va en presente (o futuro): mache. Un tiempo de diferencia." },
        { type: "mc", q: "Wir aßen zu Abend. ___ sahen wir noch einen Film.", options: ["Nachdem", "Danach", "Bevor", "Als"], answer: 1, explain: "Aquí necesitas un adverbio («después»), no una conjunción: Danach + verbo en 2ª posición." },
        { type: "order", q: "Ordena: «Después de hacer los deberes, jugó al fútbol.»", words: ["Nachdem", "er", "die", "Hausaufgaben", "gemacht", "hatte,", "spielte", "er", "Fußball."], answers: ["Er spielte Fußball, nachdem er die Hausaufgaben gemacht hatte."], explain: "Subordinada con nachdem: auxiliar al final (hatte). Después de la coma, la principal empieza por el verbo (spielte)." },
        { type: "match", q: "Une las dos partes de cada frase.", pairs: [["Nachdem sie geduscht hatte,", "frühstückte sie."], ["Als wir ankamen,", "hatte der Film schon begonnen."], ["Er war traurig,", "weil sein Hund gestorben war."], ["Nachdem ich die E-Mail gelesen habe,", "rufe ich dich an."], ["Bevor er nach Deutschland zog,", "hatte er schon Deutsch gelernt."]] },
        { type: "tf", q: "El Plusquamperfekt usa el mismo auxiliar (haben o sein) que el Perfekt.", answer: true, explain: "Correcto: ich bin gegangen → ich war gegangen; ich habe gegessen → ich hatte gegessen." },
        { type: "tf", q: "En una oración con nachdem, el verbo conjugado va en segunda posición.", answer: false, explain: "Falso: nachdem es una conjunción subordinante, así que el verbo conjugado va al final: …, nachdem er angekommen war." },
        { type: "translate", q: "«Cuando llegué, ella ya se había ido.»", answers: ["Als ich ankam, war sie schon gegangen.", "Als ich ankam, war sie bereits gegangen.", "Sie war schon gegangen, als ich ankam.", "Sie war bereits gegangen, als ich ankam.", "Als ich ankam, war sie schon weggegangen.", "Sie war schon weggegangen, als ich ankam."], explain: "Llegar (después) → Präteritum: ankam. Irse (antes) → Plusquamperfekt con sein: war gegangen." },
        { type: "translate", q: "«Había perdido mis llaves.»", answers: ["Ich hatte meine Schlüssel verloren.", "Ich hatte meinen Schlüssel verloren."], explain: "verlieren forma el Perfekt con haben → hatte verloren. El participio va al final." },
        { type: "fill", q: "Weil es die ganze Nacht ___ ___, waren die Straßen nass. (regnen)", blanks: [["geregnet"], ["hatte"]], explain: "Primero llovió y después las calles estaban mojadas: Plusquamperfekt (hatte geregnet), con el auxiliar al final por weil." }
      ]
    },

    // ───────────────────────── GRAMMAR 3 ─────────────────────────
    {
      id: "b1-1-g03",
      section: "grammar",
      title: "Subordinadas temporales: als, wenn, wann, während, bevor, seit, bis, sobald",
      summary: "Di cuándo pasa algo con las conjunciones temporales y combina bien los tiempos verbales.",
      theory: [
        {
          type: "text",
          title: "Recuerda: verbo al final",
          html: "Todas las conjunciones de esta lección son <b>subordinantes</b>: el <b>verbo conjugado va al final</b> de la subordinada.<br><i>Ich lese, <b>während</b> ich im Zug <b>sitze</b>.</i><br><br>Si la subordinada va <b>delante</b>, ocupa la posición 1 y la principal empieza con el <b>verbo</b>:<br><i><b>Während</b> ich im Zug <b>sitze</b>, <b>lese</b> ich.</i> (verbo, coma, verbo)"
        },
        {
          type: "text",
          title: "El gran problema: «cuando» = als, wenn o wann",
          html: "En español decimos siempre «cuando», pero el alemán tiene tres palabras:<br>• <b>als</b>: algo que pasó <b>una sola vez en el pasado</b> o un <b>periodo único</b> del pasado (la infancia, aquel verano…). <i><b>Als</b> ich 18 war, machte ich den Führerschein.</i><br>• <b>wenn</b>: algo <b>repetido</b> (en cualquier tiempo: «cada vez que») o algo en el <b>presente/futuro</b>. <i><b>Wenn</b> ich nach Hause komme, rufe ich dich an.</i> · <i>(Immer) <b>wenn</b> wir Oma besuchten, backte sie Kuchen.</i><br>• <b>wann</b>: es una <b>pregunta</b> («¿cuándo?»), directa o indirecta. <i><b>Wann</b> kommst du? · Ich weiß nicht, <b>wann</b> er kommt.</i><br><br>Además, <b>wenn</b> también significa «si» (condicional): <i>Wenn es regnet, bleiben wir zu Hause.</i>"
        },
        {
          type: "table",
          title: "als, wenn, wann",
          headers: ["Palabra", "Cuándo se usa", "Ejemplo"],
          rows: [
            ["als", "Una vez / periodo único en el pasado", "Als ich in Madrid wohnte, lernte ich Spanisch."],
            ["wenn", "Repetición (pasado, presente)", "Immer wenn es regnete, blieben wir drinnen."],
            ["wenn", "Presente o futuro (una o varias veces)", "Wenn ich fertig bin, komme ich."],
            ["wann", "Pregunta directa o indirecta", "Weißt du, wann der Kurs beginnt?"]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: als, wenn y wann",
          items: [
            { de: "<b>Als</b> ich ein Kind war, wohnten wir auf dem Land.", es: "Cuando era niño, vivíamos en el campo.", note: "Periodo único del pasado → als." },
            { de: "<b>Als</b> ich sie zum ersten Mal sah, verliebte ich mich sofort.", es: "Cuando la vi por primera vez, me enamoré enseguida." },
            { de: "<b>Als</b> wir in Berlin ankamen, regnete es.", es: "Cuando llegamos a Berlín, llovía." },
            { de: "<b>Wenn</b> ich Zeit habe, gehe ich schwimmen.", es: "Cuando tengo tiempo, voy a nadar." },
            { de: "<b>Immer wenn</b> wir in den Ferien ans Meer fuhren, war ich glücklich.", es: "Siempre que íbamos al mar en vacaciones, era feliz.", note: "Repetido en el pasado → wenn." },
            { de: "<b>Wenn</b> du in Hamburg bist, besuch mich!", es: "Cuando estés en Hamburgo, ¡visítame!", note: "Futuro → wenn (+ presente alemán)." },
            { de: "<b>Wann</b> fängt das Konzert an?", es: "¿Cuándo empieza el concierto?" },
            { de: "Kannst du mir sagen, <b>wann</b> der nächste Bus fährt?", es: "¿Puedes decirme cuándo sale el próximo autobús?", note: "Pregunta indirecta → wann + verbo al final." }
          ]
        },
        {
          type: "text",
          title: "Otras conjunciones temporales",
          html: "• <b>während</b> = mientras (dos acciones al mismo tiempo).<br>• <b>bevor</b> = antes de que / antes de + infinitivo. En alemán necesita sujeto y verbo: <i>antes de salir</i> → <i>bevor ich gehe</i>.<br>• <b>nachdem</b> = después de que (ya la conoces: un tiempo más atrás).<br>• <b>seit / seitdem</b> = desde que. Si la acción <b>sigue hasta hoy</b>, el alemán usa el <b>presente</b> (en español también: «desde que vivo aquí»).<br>• <b>bis</b> = hasta que. Ojo: no lleva «no» como a veces en español («hasta que no llegue»).<br>• <b>sobald</b> = en cuanto, tan pronto como."
        },
        {
          type: "table",
          title: "Conjunciones temporales y correlación de tiempos",
          headers: ["Conjunción", "Significado", "Tiempos", "Ejemplo"],
          rows: [
            ["während", "mientras", "mismo tiempo en las dos oraciones", "Während ich koche, höre ich Radio."],
            ["bevor", "antes de (que)", "normalmente el mismo tiempo", "Bevor ich ins Bett gehe, lese ich."],
            ["nachdem", "después de (que)", "un tiempo más atrás", "Nachdem er gegessen hatte, ging er."],
            ["seit / seitdem", "desde que", "Präsens si continúa hoy", "Seit ich hier wohne, bin ich glücklich."],
            ["bis", "hasta que", "normalmente el mismo tiempo", "Ich warte, bis du kommst."],
            ["sobald", "en cuanto", "Präsens/Perfekt para el futuro", "Sobald ich angekommen bin, rufe ich an."]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: während, bevor, seit, bis, sobald",
          items: [
            { de: "<b>Während</b> ich koche, höre ich Musik.", es: "Mientras cocino, escucho música." },
            { de: "<b>Während</b> die Kinder schliefen, räumten wir die Wohnung auf.", es: "Mientras los niños dormían, ordenamos el piso." },
            { de: "<b>Bevor</b> du gehst, mach bitte das Licht aus.", es: "Antes de irte, apaga la luz, por favor." },
            { de: "Ich hatte drei Jahre gespart, <b>bevor</b> ich die Weltreise machte.", es: "Había ahorrado tres años antes de dar la vuelta al mundo." },
            { de: "<b>Seit</b> ich in Deutschland wohne, spreche ich jeden Tag Deutsch.", es: "Desde que vivo en Alemania, hablo alemán todos los días.", note: "Sigue siendo así → presente." },
            { de: "<b>Seitdem</b> sie das Kind haben, schlafen sie wenig.", es: "Desde que tienen el niño, duermen poco." },
            { de: "Warte hier, <b>bis</b> ich zurückkomme.", es: "Espera aquí hasta que vuelva." },
            { de: "Wir blieben auf der Party, <b>bis</b> die Musik aufhörte.", es: "Nos quedamos en la fiesta hasta que paró la música." },
            { de: "<b>Sobald</b> ich die Ergebnisse habe, schicke ich sie dir.", es: "En cuanto tenga los resultados, te los envío." },
            { de: "<b>Sobald</b> der Regen aufgehört hatte, gingen wir hinaus.", es: "En cuanto dejó de llover, salimos." }
          ]
        },
        {
          type: "tip",
          title: "Reglas rápidas",
          html: "• <b>als</b> = «una vez en el pasado» (o «cuando era…»).<br>• <b>wenn</b> = «cada vez que» o «cuando» en presente/futuro; también «si».<br>• <b>wann</b> = signo de interrogación (¿cuándo?).<br>• Detrás de <b>wenn, sobald, bis, bevor</b> para hablar del futuro, el alemán usa el <b>presente</b>, no el futuro con werden (en español usamos el subjuntivo: «cuando llegue»)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Wenn ich Kind war…</i> → ✅ <i><b>Als</b> ich ein Kind war…</i> (periodo único del pasado).<br>• ❌ <i>Als ich in Madrid bin, besuche ich dich.</i> → ✅ <i><b>Wenn</b> ich in Madrid bin…</i> (als solo en pasado).<br>• ❌ <i>Ich weiß nicht, wenn er kommt.</i> → ✅ <i>…, <b>wann</b> er kommt.</i> (pregunta indirecta).<br>• ❌ <i>Seit ich hier gewohnt habe…</i> → ✅ <i>Seit ich hier <b>wohne</b>…</i> si todavía vives aquí.<br>• ❌ <i>Bevor zu gehen…</i> (calco de «antes de ir») → ✅ <i>Bevor <b>ich gehe</b>…</i> o <i>Vor dem Gehen…</i><br>• No confundas <b>bevor</b> (conjunción) con <b>vor</b> (preposición: <i>vor dem Essen</i>) ni con <b>vorher</b> (adverbio: «antes»)."
        }
      ],
      vocab: [
        { de: "die Ausbildung, -en", es: "la formación profesional" },
        { de: "das Studium", es: "los estudios universitarios" },
        { de: "abschließen (schloss ab, abgeschlossen)", es: "terminar (estudios), cerrar con llave" },
        { de: "sich kennenlernen", es: "conocerse" },
        { de: "sich verlieben in + Akk.", es: "enamorarse de" },
        { de: "heiraten", es: "casarse" },
        { de: "die Hochzeit, -en", es: "la boda" },
        { de: "in Rente gehen", es: "jubilarse" },
        { de: "der Führerschein, -e", es: "el carné de conducir" },
        { de: "die Erfahrung, -en", es: "la experiencia" },
        { de: "aufhören", es: "parar, dejar de" },
        { de: "zurückkommen (kam zurück, ist zurückgekommen)", es: "volver" },
        { de: "das Ergebnis, -se", es: "el resultado" }
      ],
      exercises: [
        { type: "mc", q: "___ ich zehn Jahre alt war, zogen wir nach Hamburg.", options: ["Wenn", "Als", "Wann", "Ob"], answer: 1, explain: "Ocurrió una sola vez en el pasado (a los diez años) → als." },
        { type: "mc", q: "___ ich im Urlaub war, las ich jeden Tag ein Buch.", options: ["Als", "Immer wenn", "Wann", "Bis"], answer: 1, explain: "Se repetía cada vez que estaba de vacaciones → (immer) wenn, también en pasado." },
        { type: "mc", q: "Weißt du, ___ der Film beginnt?", options: ["wenn", "als", "wann", "ob"], answer: 2, explain: "Es una pregunta indirecta sobre el momento («¿cuándo?») → wann." },
        { type: "fill", q: "___ ich in Deutschland wohne, spreche ich jeden Tag Deutsch. (desde que)", answers: ["Seit", "Seitdem"], explain: "«Desde que» = seit o seitdem. Como sigues viviendo allí, el verbo va en presente." },
        { type: "fill", q: "Warte hier, ___ ich zurückkomme. (hasta que)", answers: ["bis"], explain: "«Hasta que» = bis. Verbo al final: …, bis ich zurückkomme." },
        { type: "fill", q: "___ du ankommst, ruf mich bitte an! (en cuanto)", answers: ["Sobald"], explain: "«En cuanto» = sobald. Para el futuro se usa el presente en alemán." },
        { type: "fill", q: "___ ich koche, höre ich gern Musik. (mientras)", answers: ["Während"], explain: "«Mientras» = während: dos acciones al mismo tiempo." },
        { type: "order", q: "Ordena: «Antes de irme a dormir, leo un poco.»", words: ["Bevor", "ich", "schlafen", "gehe,", "lese", "ich", "ein", "bisschen."], answers: ["Ich lese ein bisschen, bevor ich schlafen gehe."], explain: "En alemán «antes de + infinitivo» se dice bevor + sujeto + verbo al final. Después de la coma va el verbo de la principal." },
        { type: "order", q: "Ordena: «Cuando era niño, vivía en el campo.»", words: ["Als", "ich", "ein", "Kind", "war,", "wohnte", "ich", "auf", "dem", "Land."], answers: ["Ich wohnte auf dem Land, als ich ein Kind war."], explain: "Periodo único del pasado → als. Verbo al final (war) y luego la principal empieza por el verbo (wohnte)." },
        { type: "match", q: "Relaciona cada conjunción con su significado.", pairs: [["als", "cuando (una vez en el pasado)"], ["wenn", "cuando (repetido o futuro) / si"], ["wann", "¿cuándo? (pregunta)"], ["während", "mientras"], ["sobald", "en cuanto"], ["seitdem", "desde que"]] },
        { type: "translate", q: "«Cuando llegue a casa, te escribo.»", answers: ["Wenn ich nach Hause komme, schreibe ich dir.", "Wenn ich nach Hause komme, schreib ich dir.", "Wenn ich zu Hause bin, schreibe ich dir.", "Ich schreibe dir, wenn ich nach Hause komme.", "Ich schreibe dir, wenn ich zu Hause bin.", "Sobald ich nach Hause komme, schreibe ich dir.", "Sobald ich zu Hause bin, schreibe ich dir."], explain: "Futuro → wenn (no als). Tras wenn se usa el presente alemán (komme) donde el español usa subjuntivo (llegue)." },
        { type: "translate", q: "«Desde que tengo un perro, salgo más a pasear.»", answers: ["Seit ich einen Hund habe, gehe ich mehr spazieren.", "Seitdem ich einen Hund habe, gehe ich mehr spazieren.", "Seit ich einen Hund habe, gehe ich öfter spazieren.", "Seitdem ich einen Hund habe, gehe ich öfter spazieren.", "Ich gehe mehr spazieren, seit ich einen Hund habe.", "Ich gehe öfter spazieren, seit ich einen Hund habe."], explain: "seit/seitdem + presente, porque todavía tienes el perro. Verbo, coma, verbo: …habe, gehe ich…" },
        { type: "tf", q: "En «Seit ich hier wohne, …» el verbo va en presente porque la situación continúa.", answer: true, explain: "Correcto: con seit/seitdem, si la acción dura hasta hoy, se usa el presente, igual que en español." },
        { type: "tf", q: "Para una acción que se repetía muchas veces en el pasado se usa «als».", answer: false, explain: "Falso: para lo repetido se usa (immer) wenn. als es para un hecho o periodo único del pasado." },
        { type: "fill", q: "Nachdem er gegessen ___, machte er einen Spaziergang.", answers: ["hatte"], explain: "La principal está en Präteritum (machte) → nachdem + Plusquamperfekt: gegessen hatte." }
      ]
    },

    // ───────────────────────── GRAMMAR 4 ─────────────────────────
    {
      id: "b1-1-g04",
      section: "grammar",
      title: "Oraciones de relativo: der, den, dem, dessen… y wo/was",
      summary: "Describe personas, cosas y lugares con oraciones de relativo en todos los casos.",
      theory: [
        {
          type: "text",
          title: "¿Qué es una oración de relativo?",
          html: "Una oración de relativo da más información sobre un sustantivo, como en español con «que», «quien», «el que», «cuyo»:<br><i>Das ist der Mann, <b>der</b> neben mir <b>wohnt</b>.</i> = Ese es el hombre <b>que</b> vive a mi lado.<br><br>Tres reglas básicas:<br>1. Va siempre entre <b>comas</b>.<br>2. El <b>verbo conjugado va al final</b>.<br>3. El pronombre relativo <b>no se puede omitir</b> (en inglés sí: <i>the man I saw</i>; en alemán nunca)."
        },
        {
          type: "table",
          title: "Los pronombres relativos",
          headers: ["Caso", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["Nominativo", "der", "die", "das", "die"],
            ["Acusativo", "den", "die", "das", "die"],
            ["Dativo", "dem", "der", "dem", "<b>denen</b>"],
            ["Genitivo", "<b>dessen</b>", "<b>deren</b>", "<b>dessen</b>", "<b>deren</b>"]
          ],
          note: "Son casi iguales que el artículo definido. Las formas nuevas son: denen, dessen y deren."
        },
        {
          type: "text",
          title: "Cómo elegir el pronombre en dos pasos",
          html: "<b>Paso 1 – género y número:</b> míralos en el sustantivo al que se refiere (el antecedente).<br><b>Paso 2 – caso:</b> míralo <b>dentro de la oración de relativo</b>: ¿qué función tiene el pronombre ahí?<br>• Es el <b>sujeto</b> → nominativo.<br>• Es el <b>complemento directo</b> → acusativo.<br>• Lo pide un <b>verbo con dativo</b> (helfen, danken, gefallen, gehören…) → dativo.<br><br>Ejemplo: <i>Der Film, ___ ich gesehen habe, war toll.</i><br>Paso 1: der Film → masculino singular. Paso 2: en «ich habe ___ gesehen», el sujeto es <i>ich</i>; el film es el complemento directo → acusativo → <b>den</b>.<br>El caso del antecedente en la oración principal <b>no importa</b>."
        },
        {
          type: "examples",
          title: "Ejemplos: nominativo, acusativo y dativo",
          items: [
            { de: "Das ist der Mann, <b>der</b> neben mir wohnt.", es: "Ese es el hombre que vive a mi lado.", note: "der Mann es sujeto de «wohnt» → Nom." },
            { de: "Die Frau, <b>die</b> dort steht, ist meine Chefin.", es: "La mujer que está allí es mi jefa." },
            { de: "Das Kind, <b>das</b> so laut lacht, ist mein Neffe.", es: "El niño que se ríe tan alto es mi sobrino." },
            { de: "Der Film, <b>den</b> ich gestern gesehen habe, war spannend.", es: "La película que vi ayer era emocionante.", note: "ich es el sujeto; den Film es CD → Akk." },
            { de: "Die Stadt, <b>die</b> wir besucht haben, war wunderschön.", es: "La ciudad que visitamos era preciosa." },
            { de: "Das Buch, <b>das</b> du mir geliehen hast, ist super.", es: "El libro que me prestaste es genial." },
            { de: "Der Kollege, <b>dem</b> ich geholfen habe, hat mich zum Essen eingeladen.", es: "El compañero al que ayudé me ha invitado a comer.", note: "helfen + Dativ → dem." },
            { de: "Die Nachbarin, <b>der</b> das Auto gehört, ist im Urlaub.", es: "La vecina a la que pertenece el coche está de vacaciones.", note: "gehören + Dativ, femenino → der." },
            { de: "Die Freunde, <b>denen</b> ich vertraue, kann ich an einer Hand zählen.", es: "Los amigos en los que confío los puedo contar con una mano.", note: "Plural dativo → denen." }
          ]
        },
        {
          type: "text",
          title: "Relativo con preposición",
          html: "Si el verbo o la expresión lleva preposición, esta va <b>delante del pronombre</b>, como en español («con el que», «en la que»). La preposición decide el caso:<br><i>Der Freund, <b>mit dem</b> ich in Urlaub fahre, heißt Tom.</i> (mit + Dativ)<br><i>Die Firma, <b>für die</b> ich arbeite, ist groß.</i> (für + Akk.)<br><i>Das Thema, <b>über das</b> wir gesprochen haben, ist wichtig.</i> (sprechen über + Akk.)<br><br>La preposición <b>nunca va al final</b> de la oración (como en inglés <i>the friend I travel with</i>)."
        },
        {
          type: "text",
          title: "Genitivo: dessen y deren (= cuyo, cuya)",
          html: "Para expresar posesión («cuyo/cuya/cuyos») se usa:<br>• <b>dessen</b> si el poseedor es masculino o neutro.<br>• <b>deren</b> si el poseedor es femenino o plural.<br><i>Der Nachbar, <b>dessen</b> Hund immer bellt, …</i> = El vecino cuyo perro siempre ladra…<br><i>Meine Freundin, <b>deren</b> Eltern in Mexiko leben, …</i> = Mi amiga, cuyos padres viven en México…<br><br>Atención: en español «cuyo» concuerda con lo poseído (cuy<b>os</b> padres); en alemán dessen/deren dependen del <b>poseedor</b>. El sustantivo que sigue va <b>sin artículo</b>."
        },
        {
          type: "text",
          title: "wo y was",
          html: "• <b>wo</b> se puede usar para <b>lugares</b> en lugar de «in + dativo»: <i>die Stadt, <b>wo</b> ich wohne = die Stadt, <b>in der</b> ich wohne</i>. Con nombres de ciudades y países solo <b>wo</b>: <i>in Berlin, <b>wo</b> ich studiert habe</i>.<br>• <b>was</b> se usa después de <b>alles, nichts, etwas, vieles, das</b>, después de un <b>superlativo neutro</b> (<i>das Beste, was…</i>) y para referirse a <b>toda la oración anterior</b> («lo que», «lo cual»):<br><i>Er hat die Prüfung bestanden, <b>was</b> mich sehr freut.</i> = …, lo cual me alegra mucho."
        },
        {
          type: "table",
          title: "Resumen de casos especiales",
          headers: ["Estructura", "Pronombre", "Ejemplo"],
          rows: [
            ["preposición + relativo", "mit dem, für die, in der…", "Das ist das Haus, in dem ich geboren bin."],
            ["posesión (cuyo)", "dessen (m./n.), deren (f./pl.)", "Die Frau, deren Sohn Arzt ist, …"],
            ["lugar", "wo (= in + Dat.)", "Das Café, wo wir uns kennengelernt haben, …"],
            ["alles, nichts, etwas, das Beste", "was", "Das ist alles, was ich weiß."],
            ["toda la frase anterior", "was (= lo cual)", "Sie kam zu spät, was mich ärgerte."]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: preposición, dessen/deren, wo y was",
          items: [
            { de: "Die Frau, <b>mit der</b> ich gesprochen habe, ist meine Lehrerin.", es: "La mujer con la que hablé es mi profesora." },
            { de: "Das ist die Firma, <b>für die</b> ich seit fünf Jahren arbeite.", es: "Esta es la empresa para la que trabajo desde hace cinco años." },
            { de: "Die Leute, <b>auf die</b> wir warten, kommen aus Spanien.", es: "La gente a la que esperamos viene de España.", note: "warten auf + Akk. → auf die." },
            { de: "Der Nachbar, <b>dessen</b> Hund immer bellt, ist unfreundlich.", es: "El vecino cuyo perro siempre ladra es antipático." },
            { de: "Meine Freundin, <b>deren</b> Eltern in Mexiko leben, fliegt oft nach Amerika.", es: "Mi amiga, cuyos padres viven en México, vuela a menudo a América." },
            { de: "Das ist das Dorf, <b>wo</b> ich meine Kindheit verbracht habe.", es: "Ese es el pueblo donde pasé mi infancia." },
            { de: "Ich fahre nach Wien, <b>wo</b> meine Schwester wohnt.", es: "Voy a Viena, donde vive mi hermana." },
            { de: "Das ist alles, <b>was</b> ich weiß.", es: "Eso es todo lo que sé." },
            { de: "Das Beste, <b>was</b> mir passiert ist, war diese Reise.", es: "Lo mejor que me ha pasado fue ese viaje." },
            { de: "Er hat mir Blumen geschenkt, <b>was</b> ich sehr nett fand.", es: "Me regaló flores, lo cual me pareció muy amable." }
          ]
        },
        {
          type: "tip",
          title: "Truco",
          html: "Si dudas del caso, convierte la oración de relativo en una oración principal: <i>Der Mann, ___ ich geholfen habe</i> → <i>Ich habe <b>dem</b> Mann geholfen</i> → <b>dem</b>. El artículo que necesitas es casi siempre el pronombre relativo (salvo en dativo plural: <b>denen</b>, y en genitivo: <b>dessen/deren</b>)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Der Mann, der ich gesehen habe…</i> → ✅ <i>Der Mann, <b>den</b> ich gesehen habe…</i> (el sujeto es «ich»).<br>• ❌ <i>Das ist alles, das ich weiß.</i> → ✅ <i>…, <b>was</b> ich weiß.</i><br>• ❌ <i>Der Mann, der wohnt neben mir…</i> → ✅ <i>…, der neben mir <b>wohnt</b>.</i> Verbo al final.<br>• ❌ <i>Die Freunde, die ich vertraue…</i> → ✅ <i>…, <b>denen</b> ich vertraue.</i> (vertrauen + Dativ)<br>• ❌ Usar <b>dass</b> como «que» relativo: <i>Das Buch, dass ich lese</i> → ✅ <i>Das Buch, <b>das</b> ich lese</i>. dass es una conjunción, no un relativo."
        }
      ],
      vocab: [
        { de: "der Nachbar, -n / die Nachbarin, -nen", es: "el vecino / la vecina" },
        { de: "der Kollege, -n / die Kollegin, -nen", es: "el compañero / la compañera de trabajo" },
        { de: "ausleihen (lieh aus, ausgeliehen)", es: "prestar, tomar prestado" },
        { de: "empfehlen (empfahl, empfohlen)", es: "recomendar" },
        { de: "vertrauen + Dat.", es: "confiar en" },
        { de: "gehören + Dat.", es: "pertenecer a, ser de" },
        { de: "der Ort, -e", es: "el lugar" },
        { de: "die Gegend, -en", es: "la zona, la región" },
        { de: "die Sehenswürdigkeit, -en", es: "el lugar de interés turístico" },
        { de: "das Gebäude, -", es: "el edificio" },
        { de: "beschreiben (beschrieb, beschrieben)", es: "describir" },
        { de: "bellen", es: "ladrar" },
        { de: "passieren (ist passiert)", es: "pasar, ocurrir" }
      ],
      exercises: [
        { type: "fill", q: "Das ist der Mann, ___ neben mir wohnt.", answers: ["der"], explain: "der Mann es el sujeto de «wohnt» → nominativo masculino: der." },
        { type: "fill", q: "Das ist der Film, ___ ich gestern gesehen habe.", answers: ["den"], explain: "El sujeto de la relativa es «ich»; der Film es el complemento directo → acusativo masculino: den." },
        { type: "fill", q: "Die Kollegin, ___ ich geholfen habe, ist sehr nett.", answers: ["der"], explain: "helfen rige dativo; femenino dativo → der." },
        { type: "fill", q: "Die Kinder, mit ___ ich spiele, sind meine Neffen.", answers: ["denen"], explain: "mit + dativo, plural → denen (forma especial del relativo)." },
        { type: "fill", q: "Das Buch, ___ du mir geliehen hast, ist spannend.", answers: ["das"], explain: "das Buch es neutro y complemento directo → acusativo neutro: das (no «dass»)." },
        { type: "mc", q: "Die Stadt, in ___ ich geboren bin, liegt am Meer.", options: ["die", "der", "dem", "denen"], answer: 1, explain: "«in» indica aquí lugar (¿dónde?) → dativo; die Stadt es femenino → in der. También podrías decir «wo»." },
        { type: "mc", q: "Der Nachbar, ___ Hund immer bellt, ist unfreundlich.", options: ["der", "dem", "dessen", "deren"], answer: 2, explain: "Posesión («cuyo perro») y el poseedor (der Nachbar) es masculino → dessen." },
        { type: "mc", q: "Meine Freundin, ___ Eltern in Mexiko leben, besucht sie oft.", options: ["deren", "dessen", "der", "die"], answer: 0, explain: "Posesión con poseedor femenino (meine Freundin) → deren, aunque «Eltern» sea plural." },
        { type: "mc", q: "Das ist alles, ___ ich weiß.", options: ["das", "was", "wo", "dass"], answer: 1, explain: "Después de alles, nichts, etwas… se usa was." },
        { type: "fill", q: "Er hat die Prüfung bestanden, ___ mich sehr freut.", answers: ["was"], explain: "El relativo se refiere a toda la oración anterior («lo cual») → was." },
        { type: "match", q: "Elige el pronombre relativo correcto para cada frase.", pairs: [["Der Kuchen, ___ ich gebacken habe, …", "den"], ["Die Freunde, ___ ich vertraue, …", "denen"], ["Das Hotel, ___ sehr teuer war, …", "das"], ["Die Frau, ___ Sohn Arzt ist, …", "deren"], ["Der Kollege, mit ___ ich arbeite, …", "dem"]] },
        { type: "order", q: "Ordena: «La mujer con la que hablé es mi profesora.»", words: ["Die", "Frau,", "mit", "der", "ich", "gesprochen", "habe,", "ist", "meine", "Lehrerin."], explain: "La preposición va delante del relativo (mit der) y el verbo conjugado (habe) al final de la relativa." },
        { type: "translate", q: "«El libro que estoy leyendo es muy interesante.»", answers: ["Das Buch, das ich lese, ist sehr interessant.", "Das Buch, das ich gerade lese, ist sehr interessant.", "Das Buch, das ich im Moment lese, ist sehr interessant."], explain: "das Buch es complemento directo de «lese» → das. La relativa va entre comas y con el verbo al final." },
        { type: "translate", q: "«Ese es el pueblo donde pasé mi infancia.»", answers: ["Das ist das Dorf, wo ich meine Kindheit verbracht habe.", "Das ist das Dorf, in dem ich meine Kindheit verbracht habe.", "Das ist das Dorf, wo ich meine Kindheit verbrachte.", "Das ist das Dorf, in dem ich meine Kindheit verbrachte."], explain: "Para lugares puedes usar wo o in + dativo (in dem). verbringen es mixto: verbrachte / habe verbracht." },
        { type: "tf", q: "El caso del pronombre relativo depende de la función del sustantivo en la oración principal.", answer: false, explain: "Falso: el caso depende de la función del pronombre dentro de la oración de relativo. De la principal solo se toman el género y el número." }
      ]
    },

    // ───────────────────────── GRAMMAR 5 ─────────────────────────
    {
      id: "b1-1-g05",
      section: "grammar",
      title: "Infinitivo con zu; um…zu, damit, ohne…zu y statt…zu",
      summary: "Construye frases como «Es ist wichtig, Deutsch zu lernen» y expresa finalidad con um…zu y damit.",
      theory: [
        {
          type: "text",
          title: "El infinitivo con zu",
          html: "En español muchos verbos van seguidos directamente de un infinitivo: <i>intento dormir</i>, <i>olvidé llamar</i>. En alemán, muchos de esos verbos y expresiones necesitan <b>zu + infinitivo</b>, y el infinitivo va <b>al final</b> de la frase:<br><i>Ich versuche, mehr <b>zu schlafen</b>.</i> = Intento dormir más.<br><i>Ich habe vergessen, dich <b>anzurufen</b>.</i> = Olvidé llamarte.<br><br>La coma delante de la construcción con zu es recomendable (y muy habitual), sobre todo cuando la frase es larga."
        },
        {
          type: "table",
          title: "Cómo se forma",
          headers: ["Tipo de verbo", "Forma", "Ejemplo"],
          rows: [
            ["normal", "zu + infinitivo", "Ich habe keine Lust, zu <b>arbeiten</b>."],
            ["separable", "prefijo + zu + verbo (una palabra)", "Vergiss nicht, <b>einzukaufen</b> / <b>anzurufen</b>."],
            ["reflexivo", "sich + … + zu + infinitivo", "Es ist wichtig, <b>sich</b> zu entspannen."],
            ["con modal", "infinitivo + zu + modal", "Ich hoffe, dich bald sehen <b>zu können</b>."]
          ]
        },
        {
          type: "text",
          title: "¿Qué verbos y expresiones llevan zu?",
          html: "• <b>Verbos</b>: versuchen (intentar), vergessen (olvidar), anfangen/beginnen (empezar), aufhören (dejar de), vorhaben/planen (tener pensado), hoffen (esperar), sich freuen (alegrarse), bitten (pedir), erlauben (permitir), verbieten (prohibir), empfehlen (recomendar), vorschlagen (proponer).<br>• <b>Sustantivo + haben</b>: Lust haben (tener ganas), Zeit haben (tener tiempo), Angst haben (tener miedo), die Möglichkeit haben (tener la posibilidad).<br>• <b>Es ist + adjetivo</b>: es ist wichtig / schwer / leicht / gesund / verboten / schön…; <b>es macht Spaß</b>.<br><br><b>Sin zu</b>: los <b>modales</b> (können, müssen, wollen, dürfen, sollen, möchten), <b>werden</b>, <b>lassen</b> y los verbos de movimiento/percepción <b>gehen, fahren, sehen, hören</b>: <i>Ich <b>muss</b> arbeiten. Wir <b>gehen</b> schwimmen.</i>"
        },
        {
          type: "examples",
          title: "Ejemplos con verbos y expresiones + zu",
          items: [
            { de: "Ich versuche, jeden Tag Deutsch <b>zu sprechen</b>.", es: "Intento hablar alemán todos los días." },
            { de: "Hast du vergessen, die Tür <b>abzuschließen</b>?", es: "¿Te has olvidado de cerrar la puerta con llave?", note: "Separable: ab-zu-schließen." },
            { de: "Es ist wichtig, genug Wasser <b>zu trinken</b>.", es: "Es importante beber suficiente agua." },
            { de: "Wir haben vor, im Sommer nach Norwegen <b>zu fahren</b>.", es: "Tenemos pensado ir a Noruega en verano." },
            { de: "Ich habe keine Lust, heute <b>zu kochen</b>.", es: "No tengo ganas de cocinar hoy." },
            { de: "Es macht mir Spaß, neue Leute <b>kennenzulernen</b>.", es: "Me divierte conocer gente nueva." },
            { de: "Sie hat aufgehört, <b>zu rauchen</b>.", es: "Ha dejado de fumar." },
            { de: "Ich freue mich, dich wieder<b>zusehen</b>.", es: "Me alegro de volver a verte.", note: "wiedersehen es separable." },
            { de: "Der Arzt hat mir empfohlen, mehr Sport <b>zu machen</b>.", es: "El médico me ha recomendado hacer más deporte." }
          ]
        },
        {
          type: "text",
          title: "Finalidad: um … zu y damit («para»)",
          html: "Para decir <b>para qué</b> hacemos algo hay dos opciones:<br>• <b>um … zu + infinitivo</b> = «para + infinitivo». Solo si el <b>sujeto es el mismo</b> en las dos partes: <i>Ich lerne Deutsch, <b>um</b> in Berlin <b>zu arbeiten</b>.</i> (yo aprendo, yo trabajo)<br>• <b>damit + oración con verbo al final</b> = «para que + subjuntivo». Obligatorio si los <b>sujetos son distintos</b>: <i>Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>.</i> (yo hablo, tú entiendes)<br><br>Con el mismo sujeto también se puede usar damit, pero <b>um…zu</b> es más elegante. Nunca uses <i>für + infinitivo</i> como en español «para trabajar»."
        },
        {
          type: "text",
          title: "ohne … zu y statt … zu",
          html: "• <b>ohne … zu</b> = «sin + infinitivo»: <i>Er ging, <b>ohne</b> sich <b>zu verabschieden</b>.</i> = Se fue sin despedirse.<br>• <b>(an)statt … zu</b> = «en lugar de + infinitivo»: <i><b>Statt</b> den Bus <b>zu nehmen</b>, fahre ich Rad.</i> = En lugar de coger el autobús, voy en bici.<br><br>Igual que con um…zu, el sujeto tiene que ser el mismo. Si son distintos, se usa <b>ohne dass</b> / <b>(an)statt dass</b> con oración completa (nivel más alto)."
        },
        {
          type: "table",
          title: "Comparación",
          headers: ["Alemán", "Español", "Ejemplo"],
          rows: [
            ["um … zu + Inf.", "para + inf.", "Ich spare, um ein Auto zu kaufen."],
            ["damit + verbo al final", "para que + subj.", "Ich spare, damit meine Kinder studieren können."],
            ["ohne … zu + Inf.", "sin + inf.", "Sie ging, ohne etwas zu sagen."],
            ["(an)statt … zu + Inf.", "en lugar de + inf.", "Statt zu lernen, sah er fern."]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos con um…zu, damit, ohne…zu y statt…zu",
          items: [
            { de: "Ich gehe früh ins Bett, <b>um</b> morgen fit <b>zu sein</b>.", es: "Me acuesto pronto para estar en forma mañana." },
            { de: "Viele Menschen ziehen in die Stadt, <b>um</b> Arbeit <b>zu finden</b>.", es: "Mucha gente se muda a la ciudad para encontrar trabajo." },
            { de: "Ich spare, <b>um</b> mir ein neues Fahrrad kaufen <b>zu können</b>.", es: "Ahorro para poder comprarme una bici nueva." },
            { de: "Ich erkläre es noch einmal, <b>damit</b> alle es <b>verstehen</b>.", es: "Lo explico otra vez para que todos lo entiendan." },
            { de: "Sie sprach laut, <b>damit</b> man sie auch hinten <b>hörte</b>.", es: "Habló alto para que también la oyeran al fondo." },
            { de: "Er hat die Prüfung bestanden, <b>ohne</b> viel <b>zu lernen</b>.", es: "Aprobó el examen sin estudiar mucho." },
            { de: "Sie nahm mein Handy, <b>ohne</b> mich <b>zu fragen</b>.", es: "Cogió mi móvil sin preguntarme." },
            { de: "<b>Statt</b> in die Stadt <b>zu fahren</b>, bleiben wir zu Hause.", es: "En lugar de ir al centro, nos quedamos en casa." },
            { de: "<b>Anstatt</b> mir <b>zu helfen</b>, hat er nur gelacht.", es: "En lugar de ayudarme, solo se rió." }
          ]
        },
        {
          type: "tip",
          title: "Posición de zu",
          html: "<b>zu</b> va <b>justo delante del infinitivo</b>, al final de la frase. En los verbos separables se escribe <b>en medio</b> y en una sola palabra: an<b>zu</b>rufen, ein<b>zu</b>kaufen, auf<b>zu</b>stehen, kennen<b>zu</b>lernen. Con verbos con prefijo inseparable (be-, ver-, er-, ent-…) va delante: <b>zu</b> besuchen, <b>zu</b> verstehen."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Ich will zu lernen.</i> → ✅ <i>Ich will lernen.</i> Los modales nunca llevan zu.<br>• ❌ <i>Ich lerne Deutsch für arbeiten in Berlin.</i> → ✅ <i>…, <b>um</b> in Berlin <b>zu arbeiten</b>.</i><br>• ❌ <i>Ich spreche langsam, um du verstehst.</i> → ✅ <i>…, <b>damit</b> du verstehst.</i> (sujetos distintos)<br>• ❌ <i>zu anrufen</i> → ✅ <i>an<b>zu</b>rufen</i>.<br>• ❌ <i>Ich versuche zu heute mehr lernen.</i> → ✅ <i>Ich versuche, heute mehr <b>zu lernen</b>.</i> zu + infinitivo siempre al final."
        }
      ],
      vocab: [
        { de: "versuchen", es: "intentar" },
        { de: "vorhaben (hatte vor, vorgehabt)", es: "tener pensado, planear" },
        { de: "aufhören", es: "dejar de, parar" },
        { de: "die Lust", es: "las ganas" },
        { de: "erlauben", es: "permitir" },
        { de: "verbieten (verbot, verboten)", es: "prohibir" },
        { de: "sich bewerben (bewarb, beworben) um + Akk.", es: "solicitar (un puesto)" },
        { de: "die Stelle, -n", es: "el puesto de trabajo" },
        { de: "sparen", es: "ahorrar" },
        { de: "die Fremdsprache, -n", es: "la lengua extranjera" },
        { de: "sich entspannen", es: "relajarse" },
        { de: "sich verabschieden", es: "despedirse" },
        { de: "die Möglichkeit, -en", es: "la posibilidad" },
        { de: "abschließen", es: "cerrar con llave" }
      ],
      exercises: [
        { type: "fill", q: "Ich habe vergessen, dich ___. (anrufen)", answers: ["anzurufen"], explain: "anrufen es separable: zu va en medio y se escribe junto → anzurufen." },
        { type: "fill", q: "Es ist wichtig, jeden Tag Deutsch ___. (sprechen)", answers: ["zu sprechen"], explain: "«Es ist wichtig» exige zu + infinitivo al final: zu sprechen." },
        { type: "fill", q: "Hör endlich auf, so viel Kaffee ___! (trinken)", answers: ["zu trinken"], explain: "aufhören (dejar de) va con zu + infinitivo: zu trinken." },
        { type: "mc", q: "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", options: ["damit", "um", "ohne", "statt"], answer: 1, explain: "Finalidad con el mismo sujeto (yo aprendo / yo trabajo) y zu + infinitivo → um … zu." },
        { type: "mc", q: "Ich erkläre es dir noch einmal, ___ du es verstehst.", options: ["um", "damit", "zu", "ohne"], answer: 1, explain: "Sujetos distintos (yo explico / tú entiendes) y oración con verbo al final → damit." },
        { type: "mc", q: "Er verließ die Party, ___ sich zu verabschieden.", options: ["um", "damit", "ohne", "dass"], answer: 2, explain: "«Sin despedirse» = ohne sich zu verabschieden." },
        { type: "mc", q: "Kannst du morgen ___?", options: ["kommen", "zu kommen", "kommt", "zukommen"], answer: 0, explain: "können es un verbo modal: va con infinitivo sin zu." },
        { type: "fill", q: "___ den Bus zu nehmen, fahre ich mit dem Fahrrad. (en lugar de)", answers: ["Statt", "Anstatt"], explain: "«En lugar de + infinitivo» = (an)statt … zu." },
        { type: "order", q: "Ordena: «Tengo ganas de ir al cine.»", words: ["Ich", "habe", "Lust,", "ins", "Kino", "zu", "gehen."], explain: "Lust haben + zu + infinitivo; zu gehen va al final de la frase." },
        { type: "order", q: "Ordena: «Ahorro para poder comprarme un coche.»", words: ["Ich", "spare,", "um", "mir", "ein", "Auto", "kaufen", "zu", "können."], explain: "Con un modal, el orden final es: infinitivo + zu + modal (kaufen zu können)." },
        { type: "translate", q: "«Intento dormir más.»", answers: ["Ich versuche, mehr zu schlafen.", "Ich versuche mehr zu schlafen."], explain: "versuchen + zu + infinitivo al final: Ich versuche, mehr zu schlafen." },
        { type: "translate", q: "«Hablo despacio para que me entiendas.»", answers: ["Ich spreche langsam, damit du mich verstehst.", "Ich spreche langsam, damit du mich verstehen kannst."], explain: "Sujetos distintos → damit + verbo al final. «para que me entiendas» = damit du mich verstehst." },
        { type: "match", q: "Une las dos partes de cada frase.", pairs: [["Ich habe vor,", "nächstes Jahr nach Berlin zu ziehen."], ["Ich gehe früh ins Bett,", "um morgen fit zu sein."], ["Sie sprach laut,", "damit alle sie hören konnten."], ["Er hat bestanden,", "ohne viel zu lernen."], ["Wir bleiben zu Hause,", "statt in die Stadt zu fahren."]] },
        { type: "tf", q: "Con los verbos modales (können, müssen, wollen…) se usa «zu» delante del infinitivo.", answer: false, explain: "Falso: los modales van con infinitivo sin zu: Ich muss arbeiten, no «Ich muss zu arbeiten»." },
        { type: "tf", q: "«um … zu» solo se puede usar si el sujeto de las dos partes de la frase es el mismo.", answer: true, explain: "Correcto. Si los sujetos son distintos, necesitas damit + oración completa." }
      ]
    },

    // ───────────────────────── GRAMMAR 6 ─────────────────────────
    {
      id: "b1-1-g06",
      section: "grammar",
      title: "El genitivo y las preposiciones con genitivo",
      summary: "Expresa posesión con el genitivo (das Auto meines Vaters) y usa wegen, trotz, während, statt, innerhalb y außerhalb.",
      theory: [
        {
          type: "text",
          title: "¿Para qué sirve el genitivo?",
          html: "El genitivo expresa sobre todo <b>posesión o pertenencia</b>, como el «de» español: <i>el coche <b>de mi padre</b></i> → <i>das Auto <b>meines Vaters</b></i>.<br>El sustantivo en genitivo va <b>detrás</b> de lo poseído, igual que en español.<br><br>En la lengua hablada se usa a menudo <b>von + dativo</b>: <i>das Auto von meinem Vater</i>. Pero en textos escritos, en las noticias y en el examen B1 tienes que <b>reconocer y usar</b> el genitivo. La pregunta es <b>Wessen?</b> (¿de quién?): <i>Wessen Handy ist das?</i>"
        },
        {
          type: "table",
          title: "Artículos en genitivo",
          headers: ["Artículo", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["definido", "des Mann<b>es</b>", "der Frau", "des Kind<b>es</b>", "der Kinder"],
            ["indefinido", "eines Mann<b>es</b>", "einer Frau", "eines Kind<b>es</b>", "– (von + Dat.)"],
            ["posesivo", "meines Vater<b>s</b>", "meiner Mutter", "meines Auto<b>s</b>", "meiner Eltern"],
            ["negativo", "keines Freund<b>es</b>", "keiner Freundin", "keines Buch<b>es</b>", "keiner Bücher"]
          ],
          note: "Masculino y neutro: artículo en -es + sustantivo en -s/-es. Femenino y plural: artículo en -er y el sustantivo no cambia."
        },
        {
          type: "text",
          title: "¿-s o -es?",
          html: "Solo los sustantivos <b>masculinos y neutros</b> añaden una terminación:<br>• <b>-es</b>: casi siempre en palabras de <b>una sílaba</b> (des Mann<b>es</b>, des Kind<b>es</b>, des Tag<b>es</b>) y obligatoriamente en las que terminan en <b>-s, -ß, -x, -z, -sch</b> (des Haus<b>es</b>, des Fuß<b>es</b>, des Tisch<b>es</b>).<br>• <b>-s</b>: en palabras de <b>varias sílabas</b> (des Computer<b>s</b>, des Lehrer<b>s</b>, des Urlaub<b>s</b>, des Wetter<b>s</b>).<br>• Los masculinos de la <b>n-Deklination</b> llevan <b>-(e)n</b>: des Kolleg<b>en</b>, des Student<b>en</b>, des Herr<b>n</b>, des Mensch<b>en</b> (y des Name<b>ns</b>).<br><br>Con adjetivo, el adjetivo termina siempre en <b>-en</b> tras el artículo: <i>des neu<b>en</b> Autos, der jung<b>en</b> Frau, meiner best<b>en</b> Freundin</i>."
        },
        {
          type: "text",
          title: "Nombres propios",
          html: "Con nombres de persona, el genitivo va <b>delante</b> y se añade <b>-s sin apóstrofo</b>:<br><i><b>Annas</b> Bruder</i> (el hermano de Anna), <i><b>Peters</b> Auto</i>, <i><b>Deutschlands</b> Hauptstadt</i>.<br>Si el nombre termina en <b>-s, -ß, -x, -z</b>, se pone solo un apóstrofo: <i>Klaus' Auto</i>, <i>Max' Fahrrad</i>. Más fácil y muy frecuente: <i>das Auto <b>von Klaus</b></i>."
        },
        {
          type: "examples",
          title: "Ejemplos: el genitivo de posesión",
          items: [
            { de: "Das ist das Auto <b>meines Vaters</b>.", es: "Ese es el coche de mi padre." },
            { de: "Die Farbe <b>des Hauses</b> gefällt mir nicht.", es: "No me gusta el color de la casa.", note: "Haus termina en -s → des Hauses." },
            { de: "Der Name <b>der Lehrerin</b> ist Frau Weber.", es: "El nombre de la profesora es señora Weber.", note: "Femenino: der, sin -s." },
            { de: "Die Zimmer <b>der Kinder</b> sind oben.", es: "Las habitaciones de los niños están arriba." },
            { de: "Das Büro <b>meines Kollegen</b> ist im dritten Stock.", es: "El despacho de mi compañero está en el tercer piso.", note: "n-Deklination: des Kollegen." },
            { de: "<b>Annas</b> Bruder studiert in Leipzig.", es: "El hermano de Anna estudia en Leipzig." },
            { de: "Am Ende <b>des Tages</b> war ich total müde.", es: "Al final del día estaba muy cansado." },
            { de: "Das ist die Wohnung <b>einer guten Freundin</b>.", es: "Es el piso de una buena amiga.", note: "Adjetivo en genitivo → -en." },
            { de: "<b>Wessen</b> Schlüssel liegt hier?", es: "¿De quién es la llave que está aquí?" }
          ]
        },
        {
          type: "text",
          title: "Preposiciones con genitivo",
          html: "Algunas preposiciones, muy frecuentes en textos escritos, van seguidas de genitivo:<br>• <b>wegen</b> = por, a causa de (causa)<br>• <b>trotz</b> = a pesar de (causa contraria)<br>• <b>während</b> = durante<br>• <b>(an)statt</b> = en lugar de<br>• <b>innerhalb</b> = dentro de (tiempo o lugar)<br>• <b>außerhalb</b> = fuera de<br><br>En la lengua hablada oirás <i>wegen dem Wetter</i> o <i>trotz dem Regen</i> (con dativo). Se entiende, pero en un texto escrito usa el <b>genitivo</b>: <i>wegen des Wetters, trotz des Regens</i>."
        },
        {
          type: "table",
          title: "Preposiciones con genitivo",
          headers: ["Preposición", "Español", "Ejemplo"],
          rows: [
            ["wegen", "por, a causa de", "Wegen des Streiks fährt kein Zug."],
            ["trotz", "a pesar de", "Trotz des Regens gingen wir spazieren."],
            ["während", "durante", "Während des Urlaubs habe ich viel gelesen."],
            ["(an)statt", "en lugar de", "Statt eines Autos kaufte er ein E-Bike."],
            ["innerhalb", "dentro de", "Bitte zahlen Sie innerhalb einer Woche."],
            ["außerhalb", "fuera de", "Wir wohnen außerhalb der Stadt."]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos: preposiciones con genitivo",
          items: [
            { de: "<b>Wegen des</b> Regen<b>s</b> bleiben wir zu Hause.", es: "Por la lluvia nos quedamos en casa." },
            { de: "<b>Wegen der</b> Erkältung konnte ich nicht kommen.", es: "Por el resfriado no pude venir." },
            { de: "<b>Trotz des</b> schlechten Wetter<b>s</b> sind wir an den Strand gegangen.", es: "A pesar del mal tiempo fuimos a la playa." },
            { de: "<b>Trotz ihrer</b> Angst hielt sie die Rede.", es: "A pesar de su miedo dio el discurso." },
            { de: "<b>Während des</b> Film<b>s</b> darf man nicht telefonieren.", es: "Durante la película no se puede hablar por teléfono." },
            { de: "<b>Statt eines</b> Geschenk<b>s</b> hat sie mir einen Brief geschrieben.", es: "En lugar de un regalo, me escribió una carta." },
            { de: "Sie bekommen die Antwort <b>innerhalb einer</b> Woche.", es: "Recibirá la respuesta en el plazo de una semana." },
            { de: "<b>Außerhalb der</b> Öffnungszeiten ist das Büro geschlossen.", es: "Fuera del horario de apertura la oficina está cerrada." }
          ]
        },
        {
          type: "tip",
          title: "Recuerda",
          html: "<b>wegen</b> da la razón (<i>weil</i>), <b>trotz</b> da la razón contraria (<i>obwohl</i>). Puedes transformar: <i>Weil es regnet, bleiben wir zu Hause</i> → <i>Wegen des Regens bleiben wir zu Hause</i>. <i>Obwohl es regnet, gehen wir</i> → <i>Trotz des Regens gehen wir</i>. Es un recurso excelente para el examen escrito.<br><b>während</b> puede ser preposición (+ genitivo: <i>während des Essens</i>) o conjunción (+ verbo al final: <i>während wir essen</i>)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>das Auto von mein Vater</i> → ✅ <i>das Auto <b>von meinem</b> Vater</i> (von + dativo) o <i>das Auto <b>meines Vaters</b></i>.<br>• ❌ <i>Anna's Bruder</i> → ✅ <i><b>Annas</b> Bruder</i> (sin apóstrofo).<br>• ❌ <i>des Lehrer</i> → ✅ <i>des Lehrer<b>s</b></i>: no olvides la -s en masculino y neutro.<br>• ❌ <i>der Frau<b>s</b></i> → ✅ <i>der Frau</i>: el femenino nunca lleva -s.<br>• ❌ Poner el genitivo delante con sustantivos comunes como en inglés: <i>des Vaters Auto</i> suena antiguo → ✅ <i>das Auto des Vaters</i>."
        }
      ],
      vocab: [
        { de: "wegen + Gen.", es: "por, a causa de" },
        { de: "trotz + Gen.", es: "a pesar de" },
        { de: "während + Gen.", es: "durante" },
        { de: "(an)statt + Gen.", es: "en lugar de" },
        { de: "innerhalb + Gen.", es: "dentro de" },
        { de: "außerhalb + Gen.", es: "fuera de" },
        { de: "der Stau, -s", es: "el atasco" },
        { de: "der Streik, -s", es: "la huelga" },
        { de: "die Erkältung, -en", es: "el resfriado" },
        { de: "der Grund, ¨-e", es: "el motivo, la razón" },
        { de: "die Öffnungszeiten (Pl.)", es: "el horario de apertura" },
        { de: "die Umgebung", es: "los alrededores" },
        { de: "die Rechnung, -en", es: "la factura" },
        { de: "Wessen?", es: "¿De quién?" }
      ],
      exercises: [
        { type: "mc", q: "Das ist das Auto ___ Vaters.", options: ["mein", "meines", "meinem", "meinen"], answer: 1, explain: "Genitivo masculino: meines + sustantivo con -s (Vaters)." },
        { type: "fill", q: "Die Farbe ___ Hauses gefällt mir. (das)", answers: ["des"], explain: "Neutro en genitivo: des Hauses (Haus termina en -s → -es)." },
        { type: "fill", q: "Der Name ___ Lehrerin ist Frau Weber. (die)", answers: ["der"], explain: "Femenino en genitivo: der. El sustantivo femenino no cambia." },
        { type: "fill", q: "Wegen ___ Regens bleiben wir zu Hause. (der)", answers: ["des"], explain: "wegen + genitivo; der Regen es masculino → des Regens." },
        { type: "fill", q: "Trotz ___ Erkältung ging sie zur Arbeit. (ihre)", answers: ["ihrer"], explain: "trotz + genitivo; die Erkältung es femenino → ihrer Erkältung." },
        { type: "mc", q: "Während ___ Urlaubs habe ich viel gelesen.", options: ["der", "des", "dem", "den"], answer: 1, explain: "während (preposición) + genitivo; der Urlaub es masculino → des Urlaubs." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Das ist Peters Fahrrad.", "Das ist Peter's Fahrrad.", "Das ist der Peters Fahrrad.", "Das ist Fahrrad Peters."], answer: 0, explain: "Con nombres propios: nombre + s, delante del sustantivo y sin apóstrofo: Peters Fahrrad." },
        { type: "fill", q: "Das Büro meines ___ ist in München. (Kollege)", answers: ["Kollegen"], explain: "Kollege pertenece a la n-Deklination: en genitivo lleva -n → meines Kollegen." },
        { type: "fill", q: "Bitte bezahlen Sie die Rechnung ___ von zwei Wochen. (dentro de)", answers: ["innerhalb"], explain: "«Dentro de (un plazo)» = innerhalb. Con números se usa a menudo «innerhalb von + Dativ»." },
        { type: "match", q: "Relaciona cada preposición con su significado.", pairs: [["wegen", "a causa de"], ["trotz", "a pesar de"], ["während", "durante"], ["statt", "en lugar de"], ["innerhalb", "dentro de"], ["außerhalb", "fuera de"]] },
        { type: "order", q: "Ordena: «A causa de la huelga no circula el tren.»", words: ["Wegen", "des", "Streiks", "fährt", "der", "Zug", "nicht."], answers: ["Der Zug fährt wegen des Streiks nicht."], explain: "«Wegen des Streiks» ocupa la posición 1, así que el verbo (fährt) va justo después." },
        { type: "translate", q: "«La casa de mis padres es grande.»", answers: ["Das Haus meiner Eltern ist groß."], explain: "Plural en genitivo: meiner Eltern. El genitivo va detrás de das Haus." },
        { type: "translate", q: "«A pesar del mal tiempo fuimos a la playa.»", answers: ["Trotz des schlechten Wetters sind wir an den Strand gegangen.", "Trotz des schlechten Wetters gingen wir an den Strand.", "Trotz des schlechten Wetters sind wir zum Strand gegangen.", "Trotz des schlechten Wetters gingen wir zum Strand.", "Wir sind trotz des schlechten Wetters an den Strand gegangen.", "Wir gingen trotz des schlechten Wetters an den Strand."], explain: "trotz + genitivo: des schlechten Wetters (adjetivo en -en y sustantivo neutro con -s)." },
        { type: "tf", q: "Los sustantivos femeninos no añaden -s en genitivo.", answer: true, explain: "Correcto: der Frau, meiner Mutter. Solo masculinos y neutros añaden -(e)s." },
        { type: "tf", q: "En el habla coloquial se oye «wegen dem Wetter», pero en un texto escrito es mejor «wegen des Wetters».", answer: true, explain: "Correcto: el dativo tras wegen es coloquial; en la norma escrita se usa el genitivo." }
      ]
    },

    // ───────────────────────── GRAMMAR 7 ─────────────────────────
    {
      id: "b1-1-g07",
      section: "grammar",
      title: "Konjunktiv II: situaciones irreales, deseos y consejos",
      summary: "Habla de lo que harías si…, expresa deseos imposibles y da consejos con wäre, hätte, würde y könnte.",
      theory: [
        {
          type: "text",
          title: "De la cortesía a la irrealidad",
          html: "En A2 usaste el Konjunktiv II para ser <b>cortés</b>: <i>Könnten Sie mir helfen? Ich hätte gern einen Kaffee.</i><br>Ahora lo usamos para hablar de lo <b>irreal o hipotético</b>: cosas que no son verdad ahora, que son imposibles o poco probables.<br><i>Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich mehr Sport <b>machen</b>.</i> = Si tuviera más tiempo, haría más deporte. (Pero no tengo tiempo.)<br><br>Comparación con el español: donde el español usa el <b>condicional</b> (haría) y el <b>imperfecto de subjuntivo</b> (tuviera), el alemán usa en <b>las dos partes</b> el Konjunktiv II."
        },
        {
          type: "table",
          title: "Las formas más importantes",
          headers: ["Infinitivo", "Präteritum", "Konjunktiv II", "Español"],
          rows: [
            ["sein", "war", "wäre", "sería / fuera"],
            ["haben", "hatte", "hätte", "tendría / tuviera"],
            ["werden", "wurde", "würde", "(+ infinitivo) -ría"],
            ["können", "konnte", "könnte", "podría / pudiera"],
            ["müssen", "musste", "müsste", "tendría que"],
            ["dürfen", "durfte", "dürfte", "podría (permiso)"],
            ["sollen", "sollte", "sollte", "debería"],
            ["wollen", "wollte", "wollte", "querría"],
            ["wissen", "wusste", "wüsste", "sabría / supiera"]
          ],
          note: "Truco: Präteritum + Umlaut (a → ä, o → ö, u → ü). sollen y wollen no llevan Umlaut."
        },
        {
          type: "table",
          title: "Conjugación",
          headers: ["Persona", "sein", "haben", "werden", "können"],
          rows: [
            ["ich", "wäre", "hätte", "würde", "könnte"],
            ["du", "wär(e)st", "hättest", "würdest", "könntest"],
            ["er / sie / es", "wäre", "hätte", "würde", "könnte"],
            ["wir", "wären", "hätten", "würden", "könnten"],
            ["ihr", "wär(e)t", "hättet", "würdet", "könntet"],
            ["sie / Sie", "wären", "hätten", "würden", "könnten"]
          ]
        },
        {
          type: "text",
          title: "würde + infinitivo para casi todos los verbos",
          html: "Para la mayoría de los verbos se usa <b>würde + infinitivo</b> (al final): <i>Ich <b>würde</b> gern nach Japan <b>reisen</b>.</i> = Me gustaría viajar a Japón / Viajaría a Japón.<br><br>Con <b>sein, haben</b> y los <b>modales</b> se usa la forma propia (<i>wäre, hätte, könnte…</i>), no <i>würde sein / würde haben</i>.<br>Algunos verbos irregulares tienen formas propias que verás en textos escritos (<i>ginge, käme, gäbe, bliebe</i>); basta con reconocerlas. La única muy frecuente es <b>es gäbe</b> (habría)."
        },
        {
          type: "text",
          title: "Oraciones condicionales irreales: Wenn …, würde …",
          html: "Estructura: <b>Wenn + sujeto + … + verbo en K II (al final), verbo en K II + sujeto + …</b><br><i>Wenn ich reich <b>wäre</b>, <b>würde</b> ich um die Welt <b>reisen</b>.</i><br><i>Ich <b>würde</b> um die Welt <b>reisen</b>, wenn ich reich <b>wäre</b>.</i><br><br>Compara con la condición <b>real</b> (posible), que va en indicativo:<br>• Real: <i>Wenn ich Zeit <b>habe</b>, <b>komme</b> ich.</i> (Si tengo tiempo, vengo.)<br>• Irreal: <i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich <b>kommen</b>.</i> (Si tuviera tiempo, vendría.)<br><br>En textos escritos a veces se omite <i>wenn</i> y el verbo va primero: <i><b>Hätte</b> ich Zeit, würde ich kommen.</i>"
        },
        {
          type: "examples",
          title: "Ejemplos: hipótesis con Wenn …",
          items: [
            { de: "Wenn ich mehr Geld <b>hätte</b>, <b>würde</b> ich ein Haus am Meer <b>kaufen</b>.", es: "Si tuviera más dinero, me compraría una casa junto al mar." },
            { de: "Wenn ich du <b>wäre</b>, <b>würde</b> ich das Angebot <b>annehmen</b>.", es: "Si yo fuera tú, aceptaría la oferta." },
            { de: "Wenn das Wetter besser <b>wäre</b>, <b>könnten</b> wir grillen.", es: "Si hiciera mejor tiempo, podríamos hacer una barbacoa." },
            { de: "Wenn ich im Lotto <b>gewinnen würde</b>, <b>würde</b> ich sofort <b>kündigen</b>.", es: "Si me tocara la lotería, dejaría el trabajo inmediatamente.", note: "Con verbos normales también se acepta würde en la parte del wenn." },
            { de: "Ich <b>würde</b> mehr Sport <b>machen</b>, wenn ich nicht so viel arbeiten <b>müsste</b>.", es: "Haría más deporte si no tuviera que trabajar tanto." },
            { de: "Wenn ich seine Nummer <b>wüsste</b>, <b>würde</b> ich ihn <b>anrufen</b>.", es: "Si supiera su número, lo llamaría." },
            { de: "Was <b>würdest</b> du <b>machen</b>, wenn du eine Woche frei <b>hättest</b>?", es: "¿Qué harías si tuvieras una semana libre?" },
            { de: "Ohne dich <b>wäre</b> das Leben langweilig.", es: "Sin ti la vida sería aburrida." }
          ]
        },
        {
          type: "text",
          title: "Deseos irreales y consejos",
          html: "<b>Deseos irreales</b> («¡ojalá…!», «¡si al menos…!»):<br>• <i>Wenn ich doch / nur mehr Zeit <b>hätte</b>!</i> (verbo al final)<br>• <i><b>Hätte</b> ich doch mehr Zeit!</i> (verbo primero)<br>• <i>Ich <b>wünschte</b>, ich <b>wäre</b> am Strand.</i><br><br><b>Consejos</b>:<br>• <i>Du <b>solltest</b> mehr schlafen.</i> (deberías)<br>• <i>An deiner Stelle <b>würde</b> ich zum Arzt gehen.</i> (yo en tu lugar…)<br>• <i>Wenn ich du <b>wäre</b>, …</i><br>• <i>Es <b>wäre</b> besser, wenn du früher <b>losfahren würdest</b>.</i><br>• <i>Du <b>könntest</b> doch mal mit ihm reden.</i> (sugerencia)"
        },
        {
          type: "text",
          title: "als ob (introducción)",
          html: "<b>als ob</b> = «como si». Va con <b>Konjunktiv II</b> y el verbo al final:<br><i>Er tut so, <b>als ob</b> er alles <b>wüsste</b>.</i> = Hace como si lo supiera todo.<br><i>Sie sieht aus, <b>als ob</b> sie müde <b>wäre</b>.</i> = Parece que está cansada (como si estuviera cansada).<br>Expresiones típicas: <b>so tun, als ob</b> (hacer como si), <b>aussehen, als ob</b> (parecer), <b>sich anhören, als ob</b> (sonar como si)."
        },
        {
          type: "examples",
          title: "Ejemplos: deseos, consejos y als ob",
          items: [
            { de: "Wenn ich doch nur mehr Zeit <b>hätte</b>!", es: "¡Ojalá tuviera más tiempo!" },
            { de: "<b>Wäre</b> ich doch nur zu Hause geblieben!", es: "¡Ojalá me hubiera quedado en casa!", note: "Deseo sobre el pasado (Konjunktiv II de pasado, solo para reconocer)." },
            { de: "Ich <b>wünschte</b>, es <b>wäre</b> schon Freitag.", es: "Ojalá ya fuera viernes." },
            { de: "Du <b>solltest</b> weniger Kaffee trinken.", es: "Deberías beber menos café." },
            { de: "An deiner Stelle <b>würde</b> ich mit dem Chef <b>sprechen</b>.", es: "Yo en tu lugar hablaría con el jefe." },
            { de: "Es <b>wäre</b> gut, wenn du dich bald <b>entscheiden würdest</b>.", es: "Estaría bien que te decidieras pronto." },
            { de: "Ihr <b>könntet</b> am Wochenende nach Potsdam fahren.", es: "Podríais ir a Potsdam el fin de semana." },
            { de: "Er tut so, <b>als ob</b> er krank <b>wäre</b>.", es: "Hace como si estuviera enfermo." },
            { de: "Es sieht aus, <b>als ob</b> es gleich regnen <b>würde</b>.", es: "Parece que va a llover enseguida." }
          ]
        },
        {
          type: "tip",
          title: "¿Real o irreal?",
          html: "Pregúntate: ¿es posible o es imaginario?<br>• Posible → indicativo: <i>Wenn es morgen <b>regnet</b>, <b>bleiben</b> wir zu Hause.</i><br>• Imaginario / improbable → Konjunktiv II: <i>Wenn ich Flügel <b>hätte</b>, <b>würde</b> ich <b>fliegen</b>.</i><br>Y fíjate en los puntitos: <b>hatte</b> (tenía) ≠ <b>hätte</b> (tendría/tuviera); <b>wurde</b> (se convirtió) ≠ <b>würde</b> (-ría)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ❌ <i>Wenn ich würde reich sein…</i> → ✅ <i>Wenn ich reich <b>wäre</b>…</i> Con sein/haben/modales, usa la forma propia y el verbo al final.<br>• ❌ <i>Wenn ich Zeit hätte, ich würde kommen.</i> → ✅ <i>…, <b>würde ich</b> kommen.</i> Tras la subordinada, primero el verbo.<br>• ❌ <i>Wenn ich Zeit hatte, …</i> (sin Umlaut = pasado) → ✅ <i>Wenn ich Zeit <b>hätte</b>, …</i><br>• ❌ Usar indicativo en la parte del wenn como a veces en español coloquial: <i>Wenn ich reich bin, würde ich…</i> → ✅ <i>Wenn ich reich <b>wäre</b>, würde ich…</i><br>• ❌ <i>Ich würde gern zu reisen.</i> → ✅ <i>Ich würde gern <b>reisen</b>.</i> würde va sin zu."
        }
      ],
      vocab: [
        { de: "im Lotto gewinnen", es: "ganar la lotería" },
        { de: "die Weltreise, -n", es: "la vuelta al mundo" },
        { de: "an deiner Stelle", es: "yo en tu lugar" },
        { de: "der Rat / der Ratschlag, ¨-e", es: "el consejo" },
        { de: "raten (riet, geraten) + Dat.", es: "aconsejar" },
        { de: "der Wunsch, ¨-e", es: "el deseo" },
        { de: "sich wünschen", es: "desear" },
        { de: "reich", es: "rico" },
        { de: "kündigen", es: "dejar el trabajo, despedir(se)" },
        { de: "der Traum, ¨-e", es: "el sueño" },
        { de: "das Angebot, -e", es: "la oferta" },
        { de: "annehmen (nahm an, angenommen)", es: "aceptar" },
        { de: "sich entscheiden (entschied, entschieden)", es: "decidirse" },
        { de: "so tun, als ob", es: "hacer como si" }
      ],
      exercises: [
        { type: "mc", q: "Wenn ich mehr Geld ___, würde ich ein Haus kaufen.", options: ["habe", "hätte", "hatte", "würde"], answer: 1, explain: "Situación irreal → Konjunktiv II de haben: hätte (con Umlaut). «hatte» es Präteritum." },
        { type: "fill", q: "Wenn ich du ___, würde ich das nicht machen. (sein)", answers: ["wäre"], explain: "Konjunktiv II de sein: wäre. Con sein no se usa «würde sein»." },
        { type: "fill", q: "An deiner Stelle ___ ich mehr schlafen.", answers: ["würde"], explain: "Consejo con würde + infinitivo: An deiner Stelle würde ich… (verbo en 2ª posición)." },
        { type: "fill", q: "___ du mir bitte helfen? (können)", answers: ["Könntest"], explain: "Petición cortés con el Konjunktiv II de können, 2ª persona: könntest." },
        { type: "fill", q: "Wenn ich doch nur mehr Zeit ___!", answers: ["hätte"], explain: "Deseo irreal: Wenn ich doch nur… + Konjunktiv II al final: hätte." },
        { type: "mc", q: "Er tut so, als ob er krank ___.", options: ["ist", "wäre", "war", "würde"], answer: 1, explain: "als ob va con Konjunktiv II y el verbo al final: als ob er krank wäre." },
        { type: "mc", q: "¿Qué frase expresa una situación irreal?", options: ["Wenn es morgen regnet, bleiben wir zu Hause.", "Wenn ich Flügel hätte, würde ich fliegen.", "Wenn du Zeit hast, ruf mich an."], answer: 1, explain: "Tener alas es imposible → Konjunktiv II (hätte / würde fliegen). Las otras son condiciones reales en indicativo." },
        { type: "fill", q: "Es ___ besser, wenn du früher losfahren würdest. (sein)", answers: ["wäre"], explain: "«Sería mejor» = Es wäre besser." },
        { type: "order", q: "Ordena: «Si tuviera tiempo, aprendería a tocar la guitarra.»", words: ["Wenn", "ich", "Zeit", "hätte,", "würde", "ich", "Gitarre", "lernen."], answers: ["Ich würde Gitarre lernen, wenn ich Zeit hätte."], explain: "Wenn + verbo al final (hätte), coma, y la principal empieza por el verbo (würde) con el infinitivo al final." },
        { type: "order", q: "Ordena: «Deberías hablar con tu jefe.»", words: ["Du", "solltest", "mit", "deinem", "Chef", "sprechen."], explain: "solltest (Konjunktiv II de sollen) = deberías; el infinitivo va al final." },
        { type: "translate", q: "«Si fuera rico, viajaría por todo el mundo.»", answers: ["Wenn ich reich wäre, würde ich um die ganze Welt reisen.", "Wenn ich reich wäre, würde ich um die Welt reisen.", "Wenn ich reich wäre, würde ich durch die ganze Welt reisen.", "Wenn ich reich wäre, würde ich eine Weltreise machen.", "Ich würde um die ganze Welt reisen, wenn ich reich wäre.", "Ich würde um die Welt reisen, wenn ich reich wäre."], explain: "«fuera» → wäre; «viajaría» → würde … reisen. Después de la subordinada, el verbo va primero." },
        { type: "translate", q: "«Ojalá estuviera en la playa.»", answers: ["Wenn ich doch am Strand wäre!", "Wenn ich nur am Strand wäre!", "Wenn ich doch nur am Strand wäre!", "Ich wünschte, ich wäre am Strand.", "Wäre ich doch am Strand!", "Wäre ich doch nur am Strand!"], explain: "Deseo irreal: Wenn ich doch (nur)… wäre! o Ich wünschte, ich wäre…" },
        { type: "match", q: "Relaciona cada forma del Konjunktiv II con su infinitivo.", pairs: [["wäre", "sein"], ["hätte", "haben"], ["könnte", "können"], ["müsste", "müssen"], ["dürfte", "dürfen"], ["wüsste", "wissen"]] },
        { type: "tf", q: "«Wenn ich würde reich sein…» es una forma correcta y frecuente.", answer: false, explain: "Falso: con sein se usa wäre y el verbo va al final: Wenn ich reich wäre…" },
        { type: "tf", q: "«hätte» (con Umlaut) es Konjunktiv II; «hatte» (sin Umlaut) es Präteritum.", answer: true, explain: "Correcto: ich hatte = yo tenía / tuve; ich hätte = yo tendría / tuviera." }
      ]
    },

    // ───────────────────────── READING 1 ─────────────────────────
    {
      id: "b1-1-r01",
      section: "reading",
      title: "Una historia de vida: el blog de Lucía",
      summary: "Lee una biografía familiar escrita en Präteritum y entiende la secuencia de los hechos.",
      theory: [
        {
          type: "text",
          title: "Estrategia: leer una narración en pasado",
          html: "Las biografías y los relatos se escriben en <b>Präteritum</b>. Para entenderlos bien:<br>1. <b>Lectura global</b>: lee una vez rápido y responde a las preguntas ¿quién?, ¿dónde?, ¿cuándo?<br>2. <b>Marca las fechas y los conectores temporales</b> (als, nachdem, später, erst als, zwei Jahre später…): te dan el orden de los hechos.<br>3. Si no reconoces un verbo, <b>busca su infinitivo</b>: <i>stieg</i> → steigen, <i>lernte … kennen</i> → kennenlernen. ¡Fíjate en los prefijos separables al final de la frase!<br>4. Después, lee las preguntas y vuelve al texto para buscar los <b>detalles</b>."
        },
        {
          type: "reading",
          title: "Mein Opa Antonio – vom Dorf in Galicien nach Stuttgart",
          de: "Mein Großvater Antonio wurde 1942 in einem kleinen Dorf in Galicien geboren. Seine Familie war arm, und schon als Kind musste er auf den Feldern helfen. Als er 22 Jahre alt war, las er in der Zeitung, dass deutsche Firmen Arbeiter suchten. Er dachte nicht lange nach: Im Frühling 1964 stieg er in einen Zug und fuhr fast drei Tage lang nach Stuttgart.\nDie ersten Monate waren hart. Antonio sprach kein Wort Deutsch, das Wetter war kalt und grau, und er vermisste seine Familie sehr. Er wohnte mit fünf anderen Männern in einem kleinen Zimmer und arbeitete in einer Autofabrik. Abends besuchte er einen Deutschkurs, obwohl er nach der Schicht oft todmüde war.\nNachdem er zwei Jahre in Deutschland gelebt hatte, lernte er auf einem Stadtfest meine Oma Helga kennen. Sie arbeitete als Krankenschwester und sprach ein bisschen Spanisch, weil sie früher einmal in Madrid Urlaub gemacht hatte. Die beiden verliebten sich sofort. 1968 heirateten sie, und zwei Jahre später kam meine Mutter zur Welt.\nEigentlich wollte Antonio nur ein paar Jahre bleiben und dann nach Spanien zurückgehen. Aber es kam anders: Er blieb 35 Jahre in Stuttgart. Erst als er in Rente ging, kehrte er mit Helga nach Galicien zurück. Heute erzählt er mir oft von damals. „Es war nicht immer leicht“, sagt er, „aber ich habe nie bereut, dass ich gegangen bin.“",
          es: "Mi abuelo Antonio nació en 1942 en un pequeño pueblo de Galicia. Su familia era pobre y ya de niño tenía que ayudar en el campo. Cuando tenía 22 años, leyó en el periódico que empresas alemanas buscaban trabajadores. No se lo pensó mucho: en la primavera de 1964 subió a un tren y viajó casi tres días hasta Stuttgart.\nLos primeros meses fueron duros. Antonio no hablaba ni una palabra de alemán, el tiempo era frío y gris y echaba mucho de menos a su familia. Vivía con otros cinco hombres en una habitación pequeña y trabajaba en una fábrica de coches. Por las tardes iba a un curso de alemán, aunque después del turno a menudo estaba muerto de cansancio.\nDespués de haber vivido dos años en Alemania, conoció a mi abuela Helga en una fiesta de la ciudad. Ella trabajaba de enfermera y hablaba un poco de español, porque antes había pasado unas vacaciones en Madrid. Los dos se enamoraron enseguida. En 1968 se casaron y dos años después nació mi madre.\nEn realidad, Antonio solo quería quedarse unos años y luego volver a España. Pero las cosas salieron de otra manera: se quedó 35 años en Stuttgart. Solo cuando se jubiló volvió con Helga a Galicia. Hoy me cuenta a menudo cosas de aquella época. «No siempre fue fácil», dice, «pero nunca me he arrepentido de haberme ido»."
        },
        {
          type: "tip",
          title: "Fíjate",
          html: "En el texto aparecen casi todos los tiempos del pasado: <b>Präteritum</b> para narrar (<i>las, fuhr, wohnte</i>), <b>Plusquamperfekt</b> para lo anterior (<i>nachdem er … gelebt hatte; Urlaub gemacht hatte</i>) y <b>Perfekt</b> en la cita oral del abuelo (<i>ich habe nie bereut, dass ich gegangen bin</i>)."
        }
      ],
      vocab: [
        { de: "geboren werden (wurde geboren)", es: "nacer" },
        { de: "arm", es: "pobre" },
        { de: "das Feld, -er", es: "el campo (de cultivo)" },
        { de: "nachdenken (dachte nach)", es: "reflexionar, pensarse algo" },
        { de: "einsteigen / steigen in + Akk.", es: "subir (a un vehículo)" },
        { de: "hart", es: "duro" },
        { de: "vermissen", es: "echar de menos" },
        { de: "die Schicht, -en", es: "el turno (de trabajo)" },
        { de: "todmüde", es: "muerto de cansancio" },
        { de: "die Krankenschwester, -n", es: "la enfermera" },
        { de: "zur Welt kommen", es: "nacer" },
        { de: "zurückkehren", es: "regresar" },
        { de: "bereuen", es: "arrepentirse de" }
      ],
      exercises: [
        { type: "tf", q: "Antonio kam als Kind nach Deutschland.", answer: false, explain: "Falso: tenía 22 años cuando leyó el anuncio y se fue a Stuttgart en 1964." },
        { type: "tf", q: "In den ersten Monaten fühlte sich Antonio in Deutschland nicht sehr wohl.", answer: true, explain: "Correcto: «Die ersten Monate waren hart»: no hablaba alemán, hacía frío y echaba de menos a su familia." },
        { type: "mc", q: "Wie erfuhr Antonio von der Arbeit in Deutschland?", options: ["Durch einen Freund", "Aus der Zeitung", "Im Radio", "Von seiner Familie"], answer: 1, explain: "«…las er in der Zeitung, dass deutsche Firmen Arbeiter suchten»: lo leyó en el periódico." },
        { type: "mc", q: "Wo wohnte Antonio am Anfang?", options: ["Allein in einer Wohnung", "Bei Helgas Familie", "Mit anderen Männern in einem Zimmer", "In einem Hotel"], answer: 2, explain: "«Er wohnte mit fünf anderen Männern in einem kleinen Zimmer»." },
        { type: "tf", q: "Helga konnte schon etwas Spanisch, als sie Antonio kennenlernte.", answer: true, explain: "Correcto: hablaba un poco de español porque antes había estado de vacaciones en Madrid (Plusquamperfekt: Urlaub gemacht hatte)." },
        { type: "mc", q: "Was war Antonios ursprünglicher Plan?", options: ["Für immer in Deutschland bleiben", "Nur einige Jahre in Deutschland bleiben", "In Madrid arbeiten", "Krankenpfleger werden"], answer: 1, explain: "«Eigentlich wollte Antonio nur ein paar Jahre bleiben»: «eigentlich» indica que el plan inicial era otro." },
        { type: "tf", q: "Antonio ging gleich nach der Hochzeit zurück nach Spanien.", answer: false, explain: "Falso: se quedó 35 años en Stuttgart y solo volvió a Galicia al jubilarse («Erst als er in Rente ging…»)." },
        { type: "match", q: "Relaciona las formas del texto con su infinitivo.", pairs: [["las", "lesen"], ["stieg", "steigen"], ["fuhr", "fahren"], ["sprach", "sprechen"], ["blieb", "bleiben"], ["kam", "kommen"]] },
        { type: "mc", q: "Wie denkt Antonio heute über seine Entscheidung?", options: ["Er bereut sie.", "Er ist zufrieden damit.", "Er spricht nie darüber.", "Er möchte wieder nach Deutschland."], answer: 1, explain: "«…ich habe nie bereut, dass ich gegangen bin»: nunca se ha arrepentido, está contento con su decisión." }
      ]
    },

    // ───────────────────────── READING 2 ─────────────────────────
    {
      id: "b1-1-r02",
      section: "reading",
      title: "Artículo y comentarios: ¿prohibir el móvil en el colegio?",
      summary: "Lee un artículo de revista y las opiniones de los lectores, como en el Goethe B1 Lesen.",
      theory: [
        {
          type: "text",
          title: "Estrategia: textos de opinión (Goethe B1 Lesen, Teil 4)",
          html: "En el examen lees varias opiniones sobre un tema y tienes que decidir si cada persona está <b>a favor (Ja)</b> o <b>en contra (Nein)</b>, o qué afirmación corresponde a cada persona.<br>1. Lee primero el <b>título y la introducción</b>: ¿cuál es exactamente la pregunta?<br>2. En cada comentario, busca <b>palabras de opinión</b>: <i>Ich finde … richtig / falsch, Ich bin für / gegen…, Das nervt mich, Ich halte das für übertrieben…</i><br>3. ¡Cuidado con los <b>matices</b>! Algunas personas están a favor «en parte» (<i>Im Unterricht ja, in den Pausen nein</i>). Fíjate en <i>aber, dagegen, trotzdem, andererseits</i>.<br>4. No te dejes engañar por palabras iguales: la respuesta correcta suele usar <b>sinónimos</b>."
        },
        {
          type: "reading",
          title: "Handyverbot an Schulen – sinnvoll oder altmodisch?",
          de: "Immer mehr Schulen in Deutschland verbieten Smartphones während des Unterrichts und sogar in den Pausen. Die Gründe sind bekannt: Viele Lehrkräfte klagen, dass sich die Schülerinnen und Schüler schlechter konzentrieren und in den Pausen kaum noch miteinander sprechen. Außerdem gibt es immer wieder Probleme mit Mobbing in sozialen Netzwerken.\nEine Schule in Köln, die das Verbot vor einem Jahr eingeführt hat, berichtet von positiven Ergebnissen: Die Kinder spielen in den Pausen wieder mehr zusammen, und die Noten sind etwas besser geworden.\nKritiker meinen dagegen, dass ein Verbot das Problem nicht löst. Junge Menschen sollten lernen, verantwortungsvoll mit digitalen Medien umzugehen. Und das ist nur möglich, wenn man die Geräte auch im Unterricht sinnvoll nutzt. Wir haben unsere Leserinnen und Leser gefragt, was sie denken.",
          es: "Cada vez más colegios en Alemania prohíben los smartphones durante las clases e incluso en los recreos. Los motivos son conocidos: muchos docentes se quejan de que los alumnos y alumnas se concentran peor y en los recreos apenas hablan entre ellos. Además, hay una y otra vez problemas de acoso en las redes sociales.\nUn colegio de Colonia, que introdujo la prohibición hace un año, informa de resultados positivos: los niños vuelven a jugar más juntos en el recreo y las notas han mejorado un poco.\nLos críticos opinan, en cambio, que una prohibición no resuelve el problema. Los jóvenes deberían aprender a usar los medios digitales de forma responsable. Y eso solo es posible si los dispositivos se usan también en clase de forma razonable. Hemos preguntado a nuestros lectores y lectoras qué opinan."
        },
        {
          type: "reading",
          title: "Kommentare",
          de: "Markus, 45, Vater von zwei Kindern: Ich finde das Verbot richtig. Seit die Schule meiner Tochter Handys verboten hat, erzählt sie viel mehr von ihren Freundinnen. Früher saßen alle in der Pause nur da und starrten auf ihre Bildschirme. Das war wirklich traurig.\nLeonie, 17, Schülerin: Ehrlich gesagt nervt mich das total. Wir sind doch keine kleinen Kinder mehr! Ich benutze mein Handy auch zum Lernen, zum Beispiel für Vokabel-Apps. Statt alles zu verbieten, sollten die Lehrer uns lieber zeigen, wie man das Internet kritisch nutzt.\nSabine Yilmaz, 52, Lehrerin: Im Unterricht bin ich klar für ein Verbot, weil die Ablenkung einfach zu groß ist. In den Pausen sehe ich das aber anders: Da sollten die Jugendlichen selbst entscheiden dürfen. Ein totales Verbot halte ich für übertrieben.\nJonas, 29: Als ich zur Schule ging, gab es noch keine Smartphones, und wir haben trotzdem überlebt. Ich denke, ein paar Stunden ohne Handy tun jedem gut – nicht nur Kindern, sondern auch Erwachsenen.",
          es: "Markus, 45 años, padre de dos hijos: La prohibición me parece bien. Desde que el colegio de mi hija prohibió los móviles, cuenta muchas más cosas de sus amigas. Antes todos se sentaban en el recreo y solo miraban fijamente sus pantallas. Era realmente triste.\nLeonie, 17 años, alumna: Sinceramente, eso me molesta muchísimo. ¡Ya no somos niños pequeños! También uso el móvil para estudiar, por ejemplo, con apps de vocabulario. En lugar de prohibirlo todo, los profesores deberían enseñarnos a usar internet de forma crítica.\nSabine Yilmaz, 52 años, profesora: En clase estoy claramente a favor de la prohibición, porque la distracción es simplemente demasiado grande. Pero en los recreos lo veo de otra manera: ahí los jóvenes deberían poder decidir por sí mismos. Una prohibición total me parece exagerada.\nJonas, 29 años: Cuando yo iba al colegio, todavía no había smartphones, y aun así sobrevivimos. Creo que unas horas sin móvil le sientan bien a todo el mundo, no solo a los niños, sino también a los adultos."
        }
      ],
      vocab: [
        { de: "das Verbot, -e", es: "la prohibición" },
        { de: "der Unterricht", es: "las clases" },
        { de: "die Lehrkraft, ¨-e", es: "el/la docente" },
        { de: "klagen über + Akk.", es: "quejarse de" },
        { de: "sich konzentrieren", es: "concentrarse" },
        { de: "einführen", es: "introducir, implantar" },
        { de: "die Note, -n", es: "la nota" },
        { de: "umgehen mit + Dat.", es: "manejar, usar, tratar" },
        { de: "verantwortungsvoll", es: "de forma responsable" },
        { de: "das Gerät, -e", es: "el aparato, el dispositivo" },
        { de: "die Ablenkung, -en", es: "la distracción" },
        { de: "übertrieben", es: "exagerado" },
        { de: "nerven", es: "molestar, poner de los nervios" }
      ],
      exercises: [
        { type: "tf", q: "Laut Artikel hat die Kölner Schule gute Erfahrungen mit dem Verbot gemacht.", answer: true, explain: "Correcto: «…berichtet von positiven Ergebnissen»: los niños juegan más y las notas han mejorado." },
        { type: "tf", q: "Die Kritiker im Artikel meinen, dass Schüler den Umgang mit Medien auch in der Schule lernen sollten.", answer: true, explain: "Correcto: «Junge Menschen sollten lernen, verantwortungsvoll mit digitalen Medien umzugehen … im Unterricht sinnvoll nutzt»." },
        { type: "mc", q: "Welches Problem nennt der Artikel NICHT?", options: ["Konzentrationsprobleme", "Mobbing in sozialen Netzwerken", "Wenig Kommunikation in den Pausen", "Zu hohe Handykosten"], answer: 3, explain: "El artículo habla de concentración, acoso y poca comunicación en el recreo, pero no del precio de los móviles." },
        { type: "tf", q: "Ist Markus für ein Handyverbot? – Ja.", answer: true, explain: "Sí: «Ich finde das Verbot richtig». Su hija ahora habla más de sus amigas." },
        { type: "tf", q: "Ist Leonie für ein Handyverbot? – Ja.", answer: false, explain: "No: «Ehrlich gesagt nervt mich das total». Prefiere que les enseñen a usar internet de forma crítica." },
        { type: "mc", q: "Was denkt Frau Yilmaz?", options: ["Handys sollten überall in der Schule verboten sein.", "Handys sollten nur im Unterricht verboten sein.", "Handys stören im Unterricht nicht.", "Die Eltern sollten entscheiden."], answer: 1, explain: "Está a favor en clase («Im Unterricht bin ich klar für ein Verbot»), pero no en los recreos: una prohibición total le parece exagerada." },
        { type: "mc", q: "Wofür benutzt Leonie ihr Handy in der Schule?", options: ["Zum Spielen", "Zum Telefonieren mit den Eltern", "Zum Lernen von Vokabeln", "Für soziale Netzwerke"], answer: 2, explain: "«Ich benutze mein Handy auch zum Lernen, zum Beispiel für Vokabel-Apps»." },
        { type: "tf", q: "Jonas ist gegen ein Handyverbot.", answer: false, explain: "Falso: Jonas está a favor; piensa que unas horas sin móvil le sientan bien a todos («tun jedem gut»)." },
        { type: "match", q: "¿Quién dice qué? Relaciona cada persona con su opinión.", pairs: [["Markus", "Seine Tochter spricht jetzt mehr über ihre Freundinnen."], ["Leonie", "Die Schule sollte zeigen, wie man das Internet kritisch nutzt."], ["Frau Yilmaz", "Sie unterscheidet zwischen Unterricht und Pause."], ["Jonas", "Auch Erwachsenen tut eine Pause vom Handy gut."]] }
      ]
    },

    // ───────────────────────── LISTENING 1 ─────────────────────────
    {
      id: "b1-1-l01",
      section: "listening",
      title: "Radio: entrevista sobre un cambio de profesión y debate",
      summary: "Entiende una entrevista de radio sobre una trayectoria profesional y una breve discusión con opiniones.",
      theory: [
        {
          type: "text",
          title: "Estrategia: entrevistas y debates (Goethe B1 Hören, Teil 2 y 4)",
          html: "1. <b>Antes de escuchar</b>, lee las preguntas y subraya las palabras clave (¿por qué?, ¿qué fue difícil?, ¿qué recomienda?).<br>2. En una entrevista, las preguntas del moderador te dicen <b>de qué se va a hablar a continuación</b>: úsalas como guía.<br>3. En un debate, presta atención a <b>quién habla</b> y a las expresiones de acuerdo y desacuerdo: <i>Da haben Sie recht… / Ich sehe das kritischer… / Trotzdem…</i><br>4. No necesitas entender cada palabra. Si te pierdes, <b>sigue escuchando</b>: la respuesta puede venir un poco después.<br>5. Escucha primero sin leer la transcripción; después ábrela para comprobar."
        },
        {
          type: "audio",
          title: "Entrevista: „Lebenswege“ – Sabine Krüger",
          lines: [
            { s: "Moderatorin", de: "Herzlich willkommen zu „Lebenswege“. Heute ist Sabine Krüger bei uns im Studio. Frau Krüger, Sie haben vor fünf Jahren Ihren sicheren Job bei einer Bank gekündigt. Warum?" },
            { s: "Sabine", de: "Ich habe fast fünfzehn Jahre als Bankkauffrau gearbeitet. Das Geld war gut, aber ich saß den ganzen Tag am Computer und war immer unzufriedener. Irgendwann merkte ich: So möchte ich nicht weitermachen, bis ich in Rente gehe." },
            { s: "Moderatorin", de: "Und was haben Sie dann gemacht?" },
            { s: "Sabine", de: "Ich bin schon als Kind gern Fahrrad gefahren und habe immer selbst an meinen Rädern gebastelt. Deshalb habe ich mit 36 eine Ausbildung zur Zweiradmechanikerin angefangen." },
            { s: "Moderatorin", de: "Mit 36 noch einmal eine Ausbildung – war das nicht schwierig?" },
            { s: "Sabine", de: "Am Anfang schon. Die anderen Azubis waren fast zwanzig Jahre jünger als ich, und ich verdiente nur einen Bruchteil von meinem alten Gehalt. Aber nachdem ich die ersten Monate geschafft hatte, wusste ich, dass es die richtige Entscheidung war." },
            { s: "Moderatorin", de: "Heute haben Sie eine eigene Werkstatt." },
            { s: "Sabine", de: "Genau. Vor zwei Jahren habe ich in Leipzig meine kleine Werkstatt eröffnet. Inzwischen habe ich zwei Mitarbeiter, und wir reparieren vor allem Lastenräder und E-Bikes." },
            { s: "Moderatorin", de: "Was würden Sie Menschen raten, die auch über einen Berufswechsel nachdenken?" },
            { s: "Sabine", de: "Man sollte nicht zu lange warten. Wenn ich noch einmal entscheiden könnte, würde ich es früher machen. Aber man muss gut planen: Ich hatte zum Beispiel vorher zwei Jahre lang Geld gespart." },
            { s: "Moderatorin", de: "Vielen Dank, Frau Krüger, und weiterhin viel Erfolg!" }
          ],
          es: "Moderadora: Bienvenidos a «Trayectorias». Hoy está con nosotros en el estudio Sabine Krüger. Señora Krüger, hace cinco años dejó usted su trabajo seguro en un banco. ¿Por qué?\nSabine: Trabajé casi quince años como empleada de banca. El sueldo era bueno, pero me pasaba el día delante del ordenador y estaba cada vez más insatisfecha. En algún momento me di cuenta: no quiero seguir así hasta jubilarme.\nModeradora: ¿Y qué hizo entonces?\nSabine: Desde niña me gustaba ir en bici y siempre arreglaba yo misma mis bicicletas. Por eso, a los 36 años empecé una formación de mecánica de bicicletas.\nModeradora: Con 36 años, otra vez una formación: ¿no fue difícil?\nSabine: Al principio, sí. Los otros aprendices eran casi veinte años más jóvenes que yo y yo ganaba solo una fracción de mi antiguo sueldo. Pero después de superar los primeros meses, supe que era la decisión correcta.\nModeradora: Hoy tiene usted su propio taller.\nSabine: Exacto. Hace dos años abrí mi pequeño taller en Leipzig. Ahora tengo dos empleados y reparamos sobre todo bicicletas de carga y bicis eléctricas.\nModeradora: ¿Qué aconsejaría a las personas que también están pensando en cambiar de profesión?\nSabine: No hay que esperar demasiado. Si pudiera decidir otra vez, lo haría antes. Pero hay que planificarlo bien: yo, por ejemplo, había ahorrado dinero durante dos años antes.\nModeradora: Muchas gracias, señora Krüger, ¡y que siga teniendo mucho éxito!"
        },
        {
          type: "audio",
          title: "Debate: ¿Cambiar de profesión con más de 30 años?",
          lines: [
            { s: "Moderator", de: "Herr Brandt, Sie arbeiten als Personalberater. Ist ein Neuanfang mit über dreißig eine gute Idee?" },
            { s: "Herr Brandt", de: "Auf jeden Fall. Viele Firmen suchen heute Leute mit Lebenserfahrung. Wer schon in einem anderen Beruf gearbeitet hat, bringt oft wertvolle Kenntnisse mit." },
            { s: "Moderator", de: "Frau Aydin, Sie sehen das etwas kritischer, oder?" },
            { s: "Frau Aydin", de: "Ja. Ich habe selbst mit dreißig noch einmal angefangen, und es war finanziell sehr schwer. Ohne die Hilfe meiner Eltern hätte ich das nicht geschafft. Man darf das nicht romantisieren." },
            { s: "Herr Brandt", de: "Da haben Sie recht, das Geld ist oft das größte Problem. Deshalb empfehle ich, zuerst nach Weiterbildungen zu fragen, die der Staat oder der Arbeitgeber bezahlt." },
            { s: "Frau Aydin", de: "Trotzdem würde ich es wieder machen. Heute habe ich einen Beruf, der mir wirklich Spaß macht." }
          ],
          es: "Moderador: Señor Brandt, usted trabaja como consultor de recursos humanos. ¿Es buena idea empezar de nuevo con más de treinta años?\nSr. Brandt: Sin duda. Hoy muchas empresas buscan personas con experiencia vital. Quien ya ha trabajado en otra profesión suele aportar conocimientos valiosos.\nModerador: Señora Aydin, usted lo ve de forma algo más crítica, ¿verdad?\nSra. Aydin: Sí. Yo misma volví a empezar con treinta años y fue muy duro económicamente. Sin la ayuda de mis padres no lo habría conseguido. No hay que idealizarlo.\nSr. Brandt: En eso tiene razón; el dinero suele ser el mayor problema. Por eso recomiendo preguntar primero por cursos de formación que pague el Estado o la empresa.\nSra. Aydin: Aun así, lo volvería a hacer. Hoy tengo una profesión que de verdad me gusta."
        }
      ],
      vocab: [
        { de: "der Lebensweg, -e", es: "la trayectoria vital" },
        { de: "die Bankkauffrau, -en", es: "la empleada de banca" },
        { de: "unzufrieden", es: "insatisfecho" },
        { de: "basteln an + Dat.", es: "hacer manualidades, trastear con" },
        { de: "der/die Azubi, -s", es: "el/la aprendiz (formación profesional)" },
        { de: "verdienen", es: "ganar (dinero)" },
        { de: "das Gehalt, ¨-er", es: "el sueldo" },
        { de: "die Werkstatt, ¨-en", es: "el taller" },
        { de: "eröffnen", es: "inaugurar, abrir (un negocio)" },
        { de: "der Berufswechsel, -", es: "el cambio de profesión" },
        { de: "die Weiterbildung, -en", es: "la formación continua" },
        { de: "die Kenntnisse (Pl.)", es: "los conocimientos" },
        { de: "schaffen", es: "conseguir, lograr" }
      ],
      exercises: [
        { type: "mc", q: "Warum hat Frau Krüger bei der Bank gekündigt?", lines: [{ s: "Moderatorin", de: "Frau Krüger, Sie haben vor fünf Jahren Ihren sicheren Job bei einer Bank gekündigt. Warum?" }, { s: "Sabine", de: "Ich habe fast fünfzehn Jahre als Bankkauffrau gearbeitet. Das Geld war gut, aber ich saß den ganzen Tag am Computer und war immer unzufriedener." }], options: ["Sie verdiente zu wenig.", "Sie war mit ihrer Arbeit unzufrieden.", "Die Bank hat geschlossen.", "Sie wollte in Rente gehen."], answer: 1, explain: "Dice que el sueldo era bueno, pero que estaba «immer unzufriedener» (cada vez más insatisfecha)." },
        { type: "tf", q: "Frau Krüger hat sich schon als Kind für Fahrräder interessiert.", lines: [{ s: "Sabine", de: "Ich bin schon als Kind gern Fahrrad gefahren und habe immer selbst an meinen Rädern gebastelt. Deshalb habe ich mit 36 eine Ausbildung zur Zweiradmechanikerin angefangen." }], answer: true, explain: "Correcto: «schon als Kind gern Fahrrad gefahren» y arreglaba ella misma sus bicis." },
        { type: "mc", q: "Was war am Anfang der Ausbildung schwierig?", lines: [{ s: "Moderatorin", de: "Mit 36 noch einmal eine Ausbildung – war das nicht schwierig?" }, { s: "Sabine", de: "Am Anfang schon. Die anderen Azubis waren fast zwanzig Jahre jünger als ich, und ich verdiente nur einen Bruchteil von meinem alten Gehalt." }], options: ["Die Arbeit war körperlich zu schwer.", "Sie verdiente viel weniger als vorher.", "Sie verstand sich nicht mit dem Chef.", "Die Berufsschule war sehr weit weg."], answer: 1, explain: "«Ich verdiente nur einen Bruchteil von meinem alten Gehalt»: ganaba solo una pequeña parte de su sueldo anterior." },
        { type: "tf", q: "Frau Krüger arbeitet heute allein in ihrer Werkstatt.", lines: [{ s: "Sabine", de: "Vor zwei Jahren habe ich in Leipzig meine kleine Werkstatt eröffnet. Inzwischen habe ich zwei Mitarbeiter, und wir reparieren vor allem Lastenräder und E-Bikes." }], answer: false, explain: "Falso: «Inzwischen habe ich zwei Mitarbeiter» (tiene dos empleados)." },
        { type: "mc", q: "Was rät Frau Krüger?", lines: [{ s: "Sabine", de: "Man sollte nicht zu lange warten. Wenn ich noch einmal entscheiden könnte, würde ich es früher machen. Aber man muss gut planen: Ich hatte zum Beispiel vorher zwei Jahre lang Geld gespart." }], options: ["Man sollte nie den Job wechseln.", "Man sollte nicht zu lange warten und gut planen.", "Man sollte zuerst studieren.", "Man sollte einen Kredit aufnehmen."], answer: 1, explain: "Aconseja no esperar demasiado («nicht zu lange warten») pero planificar bien («gut planen»), por ejemplo, ahorrando." },
        { type: "dictation", audio: "Wenn ich noch einmal entscheiden könnte, würde ich es früher machen." },
        { type: "mc", q: "Wer sagt das? – „Firmen schätzen Bewerber mit Lebenserfahrung.“", lines: [{ s: "Herr Brandt", de: "Auf jeden Fall. Viele Firmen suchen heute Leute mit Lebenserfahrung. Wer schon in einem anderen Beruf gearbeitet hat, bringt oft wertvolle Kenntnisse mit." }, { s: "Frau Aydin", de: "Ich habe selbst mit dreißig noch einmal angefangen, und es war finanziell sehr schwer." }], options: ["Der Moderator", "Herr Brandt", "Frau Aydin"], answer: 1, explain: "Herr Brandt: «Viele Firmen suchen heute Leute mit Lebenserfahrung»." },
        { type: "tf", q: "Frau Aydin hatte bei ihrem Berufswechsel keine finanziellen Probleme.", lines: [{ s: "Frau Aydin", de: "Ich habe selbst mit dreißig noch einmal angefangen, und es war finanziell sehr schwer. Ohne die Hilfe meiner Eltern hätte ich das nicht geschafft." }], answer: false, explain: "Falso: «es war finanziell sehr schwer»; sin la ayuda de sus padres no lo habría conseguido." },
        { type: "mc", q: "Was empfiehlt Herr Brandt?", lines: [{ s: "Herr Brandt", de: "Da haben Sie recht, das Geld ist oft das größte Problem. Deshalb empfehle ich, zuerst nach Weiterbildungen zu fragen, die der Staat oder der Arbeitgeber bezahlt." }], options: ["Einen Kredit bei der Bank aufzunehmen", "Nach bezahlten Weiterbildungen zu fragen", "Bei den Eltern zu wohnen", "Den alten Job nicht zu kündigen"], answer: 1, explain: "Recomienda preguntar por cursos de formación pagados por el Estado o la empresa («die der Staat oder der Arbeitgeber bezahlt»)." }
      ]
    },

    // ───────────────────────── LISTENING 2 ─────────────────────────
    {
      id: "b1-1-l02",
      section: "listening",
      title: "Avisos y mensajes de teléfono (Goethe B1 Hören, Teil 1)",
      summary: "Entiende anuncios en la estación y el supermercado, el parte del tiempo y mensajes en el contestador.",
      theory: [
        {
          type: "text",
          title: "Estrategia: textos cortos de la vida diaria",
          html: "En el Teil 1 del examen oyes cinco textos cortos (avisos, mensajes en el contestador, radio) y respondes a dos preguntas sobre cada uno: una de <b>Richtig/Falsch</b> y una de <b>opción múltiple</b>.<br>• Lee las preguntas antes: ¿buscas una <b>hora</b>, un <b>lugar</b>, un <b>motivo</b>, una <b>acción</b> que hay que hacer?<br>• Atención a los <b>cambios</b>: <i>nicht um acht, sondern um halb acht</i>; <i>heute ausnahmsweise</i>; <i>leider</i>; <i>stattdessen</i>.<br>• En los mensajes, la información importante suele estar al final: <i>Ruf mich bitte zurück / Kannst du … mitbringen?</i><br>• Palabras típicas: <i>Verspätung, Gleis, Abfahrt, Angebot, Öffnungszeiten, Termin, absagen, verschieben, Bescheid sagen</i>."
        },
        {
          type: "audio",
          title: "Ejemplo 1: aviso en la estación",
          lines: [
            { s: "Ansage", de: "Achtung an Gleis 7: Der ICE 578 nach Hamburg, planmäßige Abfahrt 14:32 Uhr, hat heute circa 20 Minuten Verspätung. Grund dafür ist eine technische Störung. Bitte beachten Sie außerdem: Der Zug fährt heute ausnahmsweise von Gleis 9 ab. Wir bitten um Entschuldigung." }
          ],
          es: "Atención, vía 7: el ICE 578 con destino Hamburgo, salida prevista a las 14:32, tiene hoy unos 20 minutos de retraso. El motivo es una avería técnica. Tengan en cuenta además que hoy, excepcionalmente, el tren sale de la vía 9. Disculpen las molestias."
        },
        {
          type: "audio",
          title: "Ejemplo 2: mensaje en el contestador",
          lines: [
            { s: "Mia", de: "Hallo Lena, hier ist Mia. Du, wegen Samstag: Das Konzert fängt nicht um acht, sondern schon um halb acht an. Wollen wir uns vorher um sieben vor dem Eingang treffen? Und kannst du bitte die Karten mitbringen? Die liegen ja noch bei dir. Ruf mich kurz zurück, ja? Tschüss!" }
          ],
          es: "Hola, Lena, soy Mia. Oye, sobre el sábado: el concierto no empieza a las ocho, sino ya a las siete y media. ¿Quedamos antes a las siete delante de la entrada? ¿Y puedes traer las entradas, por favor? Todavía las tienes tú. Llámame un momento, ¿vale? ¡Adiós!"
        },
        {
          type: "tip",
          title: "La hora en alemán",
          html: "Recuerda: <b>halb acht</b> = 7:30 (media hora <i>antes</i> de las ocho), <b>Viertel nach sieben</b> = 7:15, <b>Viertel vor acht</b> = 7:45. Es una trampa muy frecuente en el examen."
        }
      ],
      vocab: [
        { de: "die Ansage, -n / die Durchsage, -n", es: "el aviso (por megafonía)" },
        { de: "das Gleis, -e", es: "la vía, el andén" },
        { de: "planmäßig", es: "según el horario previsto" },
        { de: "die Störung, -en", es: "la avería, la incidencia" },
        { de: "ausnahmsweise", es: "excepcionalmente" },
        { de: "der Anrufbeantworter, -", es: "el contestador automático" },
        { de: "zurückrufen", es: "devolver la llamada" },
        { de: "der Termin, -e", es: "la cita" },
        { de: "absagen / verschieben", es: "cancelar / aplazar" },
        { de: "Bescheid sagen + Dat.", es: "avisar a alguien" },
        { de: "das Angebot, -e", es: "la oferta" },
        { de: "das Gewitter, -", es: "la tormenta" },
        { de: "sich verletzen", es: "lesionarse, hacerse daño" }
      ],
      exercises: [
        { type: "tf", q: "Das Angebot für Obst und Gemüse gilt die ganze Woche.", audio: "Liebe Kundinnen und Kunden, nur heute bis 18 Uhr: Alle Obst- und Gemüsesorten aus der Region gibt es zum halben Preis. Außerdem möchten wir Sie darauf hinweisen, dass unser Markt ab nächster Woche von Montag bis Samstag bis 22 Uhr für Sie geöffnet ist. Vielen Dank für Ihren Einkauf.", answer: false, explain: "Falso: la oferta es «nur heute bis 18 Uhr» (solo hoy hasta las 18 h)." },
        { type: "mc", q: "Was ändert sich ab nächster Woche?", audio: "Liebe Kundinnen und Kunden, nur heute bis 18 Uhr: Alle Obst- und Gemüsesorten aus der Region gibt es zum halben Preis. Außerdem möchten wir Sie darauf hinweisen, dass unser Markt ab nächster Woche von Montag bis Samstag bis 22 Uhr für Sie geöffnet ist. Vielen Dank für Ihren Einkauf.", options: ["Der Markt ist auch sonntags geöffnet.", "Der Markt schließt später.", "Der Markt schließt früher.", "Es gibt neue Produkte aus der Region."], answer: 1, explain: "A partir de la semana que viene abre de lunes a sábado hasta las 22 h, es decir, cierra más tarde." },
        { type: "tf", q: "Der Termin am Donnerstag findet nicht statt.", audio: "Guten Tag, Herr Lindner, hier ist die Praxis Dr. Becker. Leider ist Frau Doktor Becker am Donnerstag auf einer Fortbildung, deshalb können wir Ihren Termin am Donnerstag um 9 Uhr nicht anbieten. Wir könnten Ihnen Freitag um 11 Uhr oder Montag um 8:30 Uhr geben. Bitte rufen Sie uns bis morgen Mittag zurück. Unsere Nummer ist 0341 55 67 89. Auf Wiederhören.", answer: true, explain: "Correcto: la doctora está en un curso el jueves, por eso la cita del jueves no puede mantenerse." },
        { type: "mc", q: "Was soll Herr Lindner tun?", audio: "Guten Tag, Herr Lindner, hier ist die Praxis Dr. Becker. Leider ist Frau Doktor Becker am Donnerstag auf einer Fortbildung, deshalb können wir Ihren Termin am Donnerstag um 9 Uhr nicht anbieten. Wir könnten Ihnen Freitag um 11 Uhr oder Montag um 8:30 Uhr geben. Bitte rufen Sie uns bis morgen Mittag zurück. Unsere Nummer ist 0341 55 67 89. Auf Wiederhören.", options: ["Am Freitag einfach vorbeikommen", "Die Praxis bis morgen Mittag anrufen", "Eine E-Mail schreiben", "Einen anderen Arzt suchen"], answer: 1, explain: "«Bitte rufen Sie uns bis morgen Mittag zurück»: tiene que llamar a la consulta." },
        { type: "tf", q: "Am Nachmittag kann es Gewitter geben.", audio: "Und nun das Wetter für Sachsen: Am Vormittag bleibt es noch trocken, ab Mittag ziehen von Westen Wolken auf, und am Nachmittag muss man mit kräftigen Gewittern rechnen. Die Temperaturen erreichen 24 bis 27 Grad. Morgen wird es dann deutlich kühler, bei nur noch 16 Grad.", answer: true, explain: "Correcto: «am Nachmittag muss man mit kräftigen Gewittern rechnen» (hay que contar con fuertes tormentas)." },
        { type: "mc", q: "Wie wird das Wetter morgen?", audio: "Und nun das Wetter für Sachsen: Am Vormittag bleibt es noch trocken, ab Mittag ziehen von Westen Wolken auf, und am Nachmittag muss man mit kräftigen Gewittern rechnen. Die Temperaturen erreichen 24 bis 27 Grad. Morgen wird es dann deutlich kühler, bei nur noch 16 Grad.", options: ["Heißer als heute", "Deutlich kühler als heute", "Genauso wie heute", "Es schneit."], answer: 1, explain: "«Morgen wird es dann deutlich kühler, bei nur noch 16 Grad»: mañana hará bastante más fresco." },
        { type: "mc", q: "Warum kann Jan nicht zum Training kommen?", lines: [{ s: "Jan", de: "Hi Paul, Jan hier. Ich wollte dir nur sagen, dass ich heute leider nicht zum Fußballtraining kommen kann. Ich habe mir gestern beim Joggen den Fuß verletzt. Nichts Schlimmes, aber der Arzt meint, ich soll eine Woche Pause machen. Kannst du bitte dem Trainer Bescheid sagen? Danke dir!" }], options: ["Er ist erkältet.", "Er hat sich verletzt.", "Er muss arbeiten.", "Er hat keine Lust."], answer: 1, explain: "«Ich habe mir gestern beim Joggen den Fuß verletzt»: se hizo daño en el pie corriendo." },
        { type: "tf", q: "Paul soll den Trainer informieren.", lines: [{ s: "Jan", de: "Hi Paul, Jan hier. Ich wollte dir nur sagen, dass ich heute leider nicht zum Fußballtraining kommen kann. Ich habe mir gestern beim Joggen den Fuß verletzt. Nichts Schlimmes, aber der Arzt meint, ich soll eine Woche Pause machen. Kannst du bitte dem Trainer Bescheid sagen? Danke dir!" }], answer: true, explain: "Correcto: «Kannst du bitte dem Trainer Bescheid sagen?» (¿puedes avisar al entrenador?)." },
        { type: "dictation", audio: "Der Zug fährt heute ausnahmsweise von Gleis neun ab." }
      ]
    },

    // ───────────────────────── WRITING 1 ─────────────────────────
    {
      id: "b1-1-w01",
      section: "writing",
      title: "Correo informal: contar una experiencia y hacer una propuesta",
      summary: "Escribe un correo de unas 80 palabras a un amigo, como en el Goethe B1 Schreiben, Teil 1.",
      theory: [
        {
          type: "text",
          title: "La tarea del examen (Schreiben, Teil 1)",
          html: "Recibes una situación y tres puntos que tienes que tratar en un correo a un amigo (unas <b>80 palabras</b>, 20 minutos). Normalmente:<br>1. <b>Beschreiben</b>: describir/contar qué pasó (→ pasado: Perfekt y Präteritum de sein/haben/modales).<br>2. <b>Begründen</b>: explicar por qué (→ weil, denn, deshalb).<br>3. <b>Vorschlagen</b>: hacer una propuesta (→ Konjunktiv II, preguntas).<br><br>Se evalúa que trates <b>los tres puntos</b>, que el texto esté bien <b>conectado</b> y que tenga <b>saludo y despedida</b>. Escribe un párrafo para cada punto."
        },
        {
          type: "table",
          title: "Estructura y expresiones útiles",
          headers: ["Parte", "Expresiones"],
          rows: [
            ["Saludo", "Liebe Anna, / Lieber Max, / Hallo Tom,"],
            ["Introducción", "wie geht es dir? Danke für deine Nachricht! / Ich muss dir unbedingt erzählen, was ich erlebt habe."],
            ["Contar (pasado)", "Letztes Wochenende war ich … · Zuerst … dann … danach … · Plötzlich … · Zum Glück … · Leider …"],
            ["Valorar / razonar", "Es war wirklich toll, weil … · Am besten hat mir … gefallen. · Deshalb …"],
            ["Proponer", "Hast du Lust, … zu …? · Wie wäre es, wenn wir …? · Wir könnten … · Wollen wir …?"],
            ["Cierre", "Schreib mir bald! · Ich freue mich auf deine Antwort. · Liebe Grüße / Viele Grüße, deine Lucía / dein Pablo"]
          ],
          note: "Tras la coma del saludo, la primera palabra se escribe en minúscula (salvo sustantivos): Liebe Anna, wie geht es dir?"
        },
        {
          type: "examples",
          title: "Frases modelo",
          items: [
            { de: "Ich muss dir <b>unbedingt</b> erzählen, was ich letzte Woche erlebt habe.", es: "Tengo que contarte sin falta lo que viví la semana pasada." },
            { de: "<b>Zuerst</b> sind wir ins Museum gegangen, <b>danach</b> haben wir am Fluss gepicknickt.", es: "Primero fuimos al museo y después hicimos un pícnic junto al río." },
            { de: "<b>Plötzlich</b> fing es an zu regnen, aber <b>zum Glück</b> hatten wir Schirme dabei.", es: "De repente empezó a llover, pero por suerte llevábamos paraguas." },
            { de: "<b>Am besten hat mir</b> das Konzert am Abend <b>gefallen</b>, <b>weil</b> die Stimmung super war.", es: "Lo que más me gustó fue el concierto por la noche, porque el ambiente era genial." },
            { de: "<b>Hast du Lust</b>, nächsten Monat mitzukommen?", es: "¿Tienes ganas de venir el mes que viene?" },
            { de: "<b>Wie wäre es, wenn</b> wir uns am Samstag im Café treffen <b>würden</b>?", es: "¿Qué tal si quedamos el sábado en la cafetería?" },
            { de: "<b>Wir könnten</b> auch zusammen kochen.", es: "También podríamos cocinar juntos." },
            { de: "<b>Ich freue mich auf</b> deine Antwort!", es: "¡Espero tu respuesta con ilusión!" }
          ]
        },
        {
          type: "tip",
          title: "Consejo para el examen",
          html: "Antes de escribir, apunta en dos minutos <b>una idea para cada punto</b>. Usa al menos <b>tres conectores distintos</b> (weil, deshalb, aber, danach…) y una estructura de B1 (un relativo, un Konjunktiv II, un infinitivo con zu). Al final, <b>cuenta los puntos de la tarea</b>: ¿has tratado los tres?"
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• ❌ <i>Querida Anna</i> traducido como <i>Teure Anna</i> → ✅ <i>Liebe Anna</i>.<br>• ❌ Mezclar <b>du</b> y <b>Sie</b> en un correo a un amigo: usa siempre <b>du / dir / dich / dein</b>.<br>• ❌ <i>Saludos</i> → <i>Grüße</i> solo es frío; mejor <i>Liebe Grüße</i> o <i>Viele Grüße</i>.<br>• ❌ Olvidar la inversión tras un conector: <i>Danach wir sind…</i> → ✅ <i>Danach <b>sind wir</b>…</i>"
        }
      ],
      vocab: [
        { de: "erleben", es: "vivir (una experiencia)" },
        { de: "unbedingt", es: "sin falta, a toda costa" },
        { de: "zum Glück", es: "por suerte" },
        { de: "leider", es: "por desgracia" },
        { de: "die Stimmung", es: "el ambiente" },
        { de: "vorschlagen (schlug vor, vorgeschlagen)", es: "proponer" },
        { de: "der Vorschlag, ¨-e", es: "la propuesta" },
        { de: "mitkommen", es: "venir (con alguien)" },
        { de: "sich freuen auf + Akk.", es: "tener ganas de (algo futuro)" },
        { de: "die Einweihungsparty, -s", es: "la fiesta de inauguración de casa" }
      ],
      exercises: [
        { type: "mc", q: "¿Cuál es el saludo adecuado para un correo a tu amiga Julia?", options: ["Sehr geehrte Julia,", "Liebe Julia,", "Lieber Julia,", "Teure Julia,"], answer: 1, explain: "A una amiga: «Liebe Julia,». «Lieber» es para un hombre y «Sehr geehrte» es formal." },
        { type: "mc", q: "¿Qué frase sirve para hacer una propuesta?", options: ["Am besten hat mir das Essen gefallen.", "Wie wäre es, wenn wir zusammen ins Kino gehen würden?", "Leider hatte ich keine Zeit.", "Zuerst sind wir an den Strand gefahren."], answer: 1, explain: "«Wie wäre es, wenn…?» (¿Qué tal si…?) es una propuesta típica con Konjunktiv II." },
        { type: "fill", q: "Danach ___ wir in ein tolles Restaurant gegangen. (sein)", answers: ["sind"], explain: "Tras «Danach» (posición 1), el verbo va en 2ª posición; gehen forma el Perfekt con sein: sind … gegangen." },
        { type: "order", q: "Ordena: «¿Tienes ganas de venir el sábado?»", words: ["Hast", "du", "Lust,", "am", "Samstag", "mitzukommen?"], explain: "Lust haben + zu + infinitivo; con el separable mitkommen, zu va en medio: mitzukommen." },
        { type: "match", q: "Relaciona cada expresión con su función en el correo.", pairs: [["Liebe Grüße", "despedida"], ["Ich muss dir unbedingt erzählen, …", "introducir la historia"], ["Wir könnten …", "proponer"], ["…, weil die Stimmung super war.", "justificar"], ["Lieber Max,", "saludo"]] },
        {
          type: "write",
          prompt: "El fin de semana pasado estuviste en un festival de música. Escribe un correo a tu amigo Max (unas 80 palabras):\n• Describe cómo fue el festival.\n• Explica qué te gustó especialmente y por qué.\n• Haz una propuesta para quedar juntos.",
          minWords: 70,
          checklist: [
            { label: "Saludo informal (Lieber Max / Hallo Max)", keywords: ["lieber max", "hallo max", "hi max", "lieber"] },
            { label: "Cuentas el festival en pasado", keywords: ["war", "habe", "bin", "hatte", "gab"] },
            { label: "Mencionas el festival / la música", keywords: ["festival", "konzert", "musik", "band"] },
            { label: "Justificas con weil / denn / deshalb", keywords: ["weil", "denn", "deshalb", "darum"] },
            { label: "Haces una propuesta", keywords: ["lust", "wie wäre", "wollen wir", "könnten", "treffen"] },
            { label: "Despedida (Liebe Grüße…)", keywords: ["grüße", "grüsse", "bis bald", "tschüss", "schreib mir"] }
          ],
          model: "Lieber Max,\nwie geht es dir? Ich muss dir unbedingt erzählen, was ich am Wochenende erlebt habe: Ich war auf dem Sommerfestival in Leipzig! Zuerst hat es leider geregnet, aber danach war das Wetter super. Es gab über zwanzig Bands und tolles Essen.\nAm besten hat mir das Konzert am Samstagabend gefallen, weil die Stimmung einfach fantastisch war. Alle haben getanzt und mitgesungen.\nHast du Lust, dir nächste Woche meine Fotos anzusehen? Wie wäre es, wenn wir uns am Freitag im Café treffen würden?\nLiebe Grüße\ndeine Lucía"
        },
        {
          type: "write",
          prompt: "Hace poco te mudaste a un piso nuevo. Escribe un correo a tu amiga Lara (unas 80 palabras):\n• Describe cómo fue la mudanza.\n• Explica por qué te gusta (o no) el piso nuevo.\n• Invita a Lara a tu fiesta de inauguración y propón una fecha.",
          minWords: 70,
          checklist: [
            { label: "Saludo informal (Liebe Lara / Hallo Lara)", keywords: ["liebe lara", "hallo lara", "hi lara", "liebe"] },
            { label: "Describes la mudanza en pasado", keywords: ["umzug", "umgezogen", "war", "hatte", "musste"] },
            { label: "Hablas de la nueva vivienda", keywords: ["wohnung", "zimmer", "balkon", "küche", "hell"] },
            { label: "Justificas (weil / denn / deshalb)", keywords: ["weil", "denn", "deshalb", "darum"] },
            { label: "Invitas a la fiesta y propones una fecha", keywords: ["party", "einladen", "lust", "samstag", "freitag", "sonntag", "kommst du"] },
            { label: "Despedida", keywords: ["grüße", "grüsse", "bis bald", "tschüss", "freue mich"] }
          ],
          model: "Liebe Lara,\nendlich habe ich Zeit, dir zu schreiben! Seit zwei Wochen wohne ich in meiner neuen Wohnung. Der Umzug war ziemlich anstrengend, weil es im Haus keinen Aufzug gibt und wir alles in den vierten Stock tragen mussten. Zum Glück haben mir drei Freunde geholfen.\nDie Wohnung gefällt mir sehr gut, denn sie ist hell und hat einen großen Balkon, auf dem ich jetzt frühstücke.\nAm Samstag, den 14., mache ich eine kleine Einweihungsparty. Hast du Lust zu kommen? Wir könnten vorher zusammen einkaufen.\nIch freue mich auf deine Antwort!\nViele Grüße\ndein Pablo"
        }
      ]
    },

    // ───────────────────────── WRITING 2 ─────────────────────────
    {
      id: "b1-1-w02",
      section: "writing",
      title: "Comentario de opinión en un foro",
      summary: "Da tu opinión sobre un tema de actualidad en unas 80 palabras, con argumentos y conectores (Goethe B1 Schreiben, Teil 2).",
      theory: [
        {
          type: "text",
          title: "La tarea del examen (Schreiben, Teil 2)",
          html: "Has visto un programa o leído un artículo sobre un tema (teletrabajo, coches en el centro, comida vegetariana…). En el foro o el libro de visitas online hay una opinión. Tienes que escribir <b>tu opinión</b> (unas <b>80 palabras</b>, 25 minutos).<br><br>Estructura recomendada:<br>1. <b>Introducción</b>: menciona el tema o reacciona a la opinión del foro.<br>2. <b>Tu opinión</b> clara.<br>3. <b>Dos argumentos</b> con un ejemplo o experiencia personal.<br>4. (Opcional) un <b>contraargumento</b>.<br>5. <b>Conclusión</b> breve."
        },
        {
          type: "table",
          title: "Expresiones para opinar y argumentar",
          headers: ["Función", "Expresiones"],
          rows: [
            ["Introducir el tema", "Ich habe den Beitrag von … gelesen. · Das Thema … ist sehr aktuell."],
            ["Dar la opinión", "Meiner Meinung nach … · Ich bin der Meinung / Ansicht, dass … · Ich finde / denke / glaube, dass …"],
            ["Estar de acuerdo / en desacuerdo", "Ich stimme … zu. · Da hat … recht. · Das sehe ich anders. · Ich bin dafür / dagegen, dass …"],
            ["Argumentar", "Ein Vorteil / Nachteil ist, dass … · Einerseits …, andererseits … · Außerdem … · Zum Beispiel …"],
            ["Contraargumento", "Natürlich …, aber … · Trotzdem … · Obwohl …, …"],
            ["Conclusión", "Zusammenfassend kann man sagen, dass … · Deshalb bin ich der Meinung, dass … · Für mich ist klar: …"]
          ]
        },
        {
          type: "table",
          title: "Conectores y orden de las palabras",
          headers: ["Tipo", "Conectores", "Ejemplo"],
          rows: [
            ["Posición 0 (orden normal)", "und, aber, oder, denn, sondern", "Ich arbeite gern zu Hause, denn ich spare Zeit."],
            ["Adverbio (verbo detrás)", "deshalb, trotzdem, außerdem, dann, einerseits, andererseits", "Ich spare Zeit. Deshalb arbeite ich gern zu Hause."],
            ["Subordinante (verbo al final)", "weil, obwohl, dass, wenn, da", "Ich arbeite gern zu Hause, weil ich Zeit spare."]
          ]
        },
        {
          type: "examples",
          title: "Frases modelo",
          items: [
            { de: "<b>Meiner Meinung nach</b> hat das Homeoffice mehr Vorteile als Nachteile.", es: "En mi opinión, el teletrabajo tiene más ventajas que inconvenientes.", note: "Meiner Meinung nach + verbo (inversión)." },
            { de: "<b>Ich bin der Ansicht, dass</b> Autos in der Innenstadt verboten werden <b>sollten</b>.", es: "Opino que los coches deberían prohibirse en el centro." },
            { de: "<b>Ein großer Vorteil ist, dass</b> man keine Zeit im Stau verliert.", es: "Una gran ventaja es que no se pierde tiempo en los atascos." },
            { de: "<b>Einerseits</b> ist es praktisch, <b>andererseits</b> fehlt der Kontakt zu den Kollegen.", es: "Por un lado es práctico; por otro, falta el contacto con los compañeros." },
            { de: "<b>Außerdem</b> kann man sich die Zeit besser einteilen.", es: "Además, uno puede organizarse mejor el tiempo." },
            { de: "<b>Obwohl</b> ich gern Fleisch esse, finde ich vegetarische Tage in der Kantine gut.", es: "Aunque me gusta comer carne, me parecen bien los días vegetarianos en el comedor." },
            { de: "Die Busse sind oft voll. <b>Trotzdem</b> fahre ich lieber mit dem Bus als mit dem Auto.", es: "Los autobuses suelen ir llenos. Aun así, prefiero ir en autobús que en coche." },
            { de: "<b>Zusammenfassend kann man sagen, dass</b> beide Seiten gute Argumente haben.", es: "En resumen, se puede decir que ambas partes tienen buenos argumentos." }
          ]
        },
        {
          type: "tip",
          title: "Consejo",
          html: "Un buen argumento B1 tiene <b>idea + explicación + ejemplo</b>: <i>Ein Vorteil ist, dass man Zeit spart. Ich brauche zum Beispiel jeden Tag eine Stunde ins Büro.</i> Y recuerda transformar causas con el genitivo: <i>wegen des Verkehrs</i>, <i>trotz der Nachteile</i>."
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• ❌ <i>En mi opinión</i> → <i>In meiner Meinung</i> → ✅ <i><b>Meiner Meinung nach</b></i>.<br>• ❌ <i>Ich bin einverstanden mit…</i> en exceso: también <i>Ich stimme dir/Ihnen zu</i>.<br>• ❌ <i>Trotzdem ich…</i> → ✅ <i>Trotzdem <b>fahre ich</b>…</i> (inversión). Y no confundas <b>trotzdem</b> (adverbio) con <b>obwohl</b> (verbo al final).<br>• ❌ Escribir solo «Ich finde gut» → ✅ <i>Ich finde <b>es</b> gut, dass…</i>"
        }
      ],
      vocab: [
        { de: "die Meinung, -en", es: "la opinión" },
        { de: "die Ansicht, -en", es: "el punto de vista" },
        { de: "der Vorteil, -e", es: "la ventaja" },
        { de: "der Nachteil, -e", es: "el inconveniente" },
        { de: "zustimmen + Dat.", es: "estar de acuerdo con" },
        { de: "einerseits … andererseits", es: "por un lado … por otro" },
        { de: "außerdem", es: "además" },
        { de: "obwohl", es: "aunque" },
        { de: "trotzdem", es: "aun así" },
        { de: "das Homeoffice", es: "el teletrabajo" },
        { de: "der Beitrag, ¨-e", es: "la aportación, el comentario (en un foro)" },
        { de: "zusammenfassend", es: "en resumen" }
      ],
      exercises: [
        { type: "mc", q: "Ich spare viel Zeit. ___ arbeite ich gern im Homeoffice.", options: ["Weil", "Deshalb", "Obwohl", "Denn"], answer: 1, explain: "Hace falta un adverbio de consecuencia con inversión (verbo detrás): Deshalb arbeite ich…" },
        { type: "fill", q: "___ das Wetter schlecht ist, fahre ich mit dem Fahrrad zur Arbeit. (aunque)", answers: ["Obwohl"], explain: "«Aunque» = obwohl, conjunción subordinante: verbo al final (ist) y luego la principal empieza por el verbo (fahre)." },
        { type: "fill", q: "Das Wetter ist schlecht. ___ fahre ich mit dem Fahrrad zur Arbeit. (aun así)", answers: ["Trotzdem"], explain: "«Aun así» = trotzdem, adverbio: el verbo va justo detrás (fahre ich)." },
        { type: "order", q: "Ordena: «En mi opinión, el transporte público debería ser gratis.»", words: ["Meiner", "Meinung", "nach", "sollte", "der", "öffentliche", "Verkehr", "kostenlos", "sein."], answers: ["Der öffentliche Verkehr sollte meiner Meinung nach kostenlos sein."], explain: "«Meiner Meinung nach» ocupa la posición 1, así que el verbo (sollte) va en 2ª posición; el infinitivo (sein) al final." },
        { type: "match", q: "Relaciona cada expresión con su función.", pairs: [["Meiner Meinung nach …", "dar la opinión"], ["Ein Nachteil ist, dass …", "argumento en contra"], ["Zusammenfassend kann man sagen …", "conclusión"], ["Das sehe ich anders.", "mostrar desacuerdo"], ["Zum Beispiel …", "dar un ejemplo"]] },
        {
          type: "write",
          prompt: "Has escuchado en la radio un programa sobre el tema «Homeoffice – Zukunft oder Problem?». En el libro de visitas online del programa, Thomas escribe: „Ich arbeite seit zwei Jahren zu Hause. Ich spare Zeit, aber ich fühle mich oft allein.“\nEscribe tu opinión (unas 80 palabras) con argumentos, un ejemplo y una conclusión.",
          minWords: 70,
          checklist: [
            { label: "Mencionas el tema o la opinión de Thomas", keywords: ["thomas", "homeoffice", "zu hause", "thema", "beitrag"] },
            { label: "Das tu opinión con una expresión de opinión", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "ansicht"] },
            { label: "Das al menos un argumento (Vorteil / Nachteil)", keywords: ["vorteil", "nachteil", "einerseits", "andererseits"] },
            { label: "Usas conectores (weil, deshalb, außerdem, obwohl, trotzdem)", keywords: ["weil", "deshalb", "außerdem", "ausserdem", "obwohl", "trotzdem", "denn"] },
            { label: "Das un ejemplo o una experiencia", keywords: ["zum beispiel", "ich arbeite", "bei mir", "meine erfahrung", "z. b."] },
            { label: "Conclusión", keywords: ["zusammenfassend", "deshalb", "für mich", "insgesamt", "am ende"] }
          ],
          model: "Ich habe den Beitrag von Thomas gelesen und kann ihn gut verstehen. Meiner Meinung nach hat das Homeoffice viele Vorteile. Ein großer Vorteil ist, dass man keine Zeit im Stau verliert. Ich brauche zum Beispiel mit dem Auto jeden Tag eine Stunde ins Büro. Außerdem kann man sich die Arbeit besser einteilen.\nAndererseits fehlt der Kontakt zu den Kollegen, und das ist auf Dauer nicht gut. Deshalb finde ich eine Mischung ideal: zwei oder drei Tage zu Hause und die anderen Tage im Büro."
        },
        {
          type: "write",
          prompt: "En un foro online se debate el tema „Sollten Autos in der Innenstadt verboten werden?“. Escribe tu opinión (unas 80 palabras): menciona ventajas e inconvenientes y da un ejemplo de tu ciudad.",
          minWords: 70,
          checklist: [
            { label: "Introduces el tema (Autos / Innenstadt)", keywords: ["auto", "innenstadt", "zentrum", "verkehr"] },
            { label: "Das tu opinión", keywords: ["meiner meinung", "ich finde", "ich bin dafür", "ich bin dagegen", "ansicht", "ich denke"] },
            { label: "Mencionas una ventaja", keywords: ["vorteil", "besser", "sauberer", "ruhiger", "weniger lärm"] },
            { label: "Mencionas un inconveniente", keywords: ["nachteil", "problem", "schwierig", "andererseits", "aber"] },
            { label: "Das un ejemplo de tu ciudad", keywords: ["zum beispiel", "in meiner stadt", "bei uns", "in madrid", "in sevilla", "in valencia"] },
            { label: "Usas conectores variados", keywords: ["weil", "deshalb", "außerdem", "ausserdem", "obwohl", "trotzdem"] }
          ],
          model: "Ich bin der Meinung, dass man Autos in der Innenstadt verbieten sollte. Ein Vorteil ist, dass die Luft sauberer wird und es weniger Lärm gibt. In meiner Stadt, Pontevedra, gibt es zum Beispiel seit vielen Jahren fast keine Autos im Zentrum. Heute spielen dort Kinder auf der Straße, und die Geschäfte haben mehr Kunden.\nNatürlich gibt es auch Nachteile: Ältere Menschen oder Handwerker brauchen manchmal ein Auto. Deshalb sollte es Ausnahmen und gute Busse geben. Trotzdem überwiegen für mich die Vorteile."
        }
      ]
    },

    // ───────────────────────── SPEAKING 1 ─────────────────────────
    {
      id: "b1-1-s01",
      section: "speaking",
      title: "Planificar algo juntos (Goethe B1 Sprechen, Teil 1)",
      summary: "Propón, acepta, rechaza con cortesía y llega a un acuerdo para organizar algo con tu compañero.",
      theory: [
        {
          type: "text",
          title: "La tarea del examen",
          html: "En el Teil 1 del examen oral planificas algo con tu pareja de examen durante unos 3 minutos: una fiesta de despedida, una visita, una excursión, un regalo… Recibes una hoja con puntos (<i>Wann? Wo? Essen? Wer macht was?</i>).<br>Se evalúa sobre todo la <b>interacción</b>: que propongas, reacciones a lo que dice el otro, des razones y lleguéis a un <b>acuerdo</b>. No hace falta tratar todos los puntos con detalle, pero sí <b>colaborar</b>. Usa mucho el <b>Konjunktiv II</b> (<i>Wir könnten…, Wie wäre es…?</i>): suena natural y amable."
        },
        {
          type: "examples",
          title: "Proponer",
          items: [
            { de: "<b>Wie wäre es, wenn</b> wir die Party am Freitagabend <b>machen würden</b>?", es: "¿Qué tal si hacemos la fiesta el viernes por la noche?" },
            { de: "<b>Wir könnten</b> doch ein Picknick im Park machen.", es: "Podríamos hacer un pícnic en el parque." },
            { de: "<b>Ich schlage vor, dass</b> wir uns um zehn am Bahnhof treffen.", es: "Propongo que quedemos a las diez en la estación." },
            { de: "<b>Was hältst du davon, wenn</b> jeder etwas zu essen mitbringt?", es: "¿Qué te parece si cada uno trae algo de comer?" },
            { de: "<b>Hast du Lust</b>, zusammen ein Geschenk zu kaufen?", es: "¿Te apetece que compremos un regalo juntos?" }
          ]
        },
        {
          type: "examples",
          title: "Aceptar, rechazar con cortesía y contraproponer",
          items: [
            { de: "<b>Gute Idee!</b> Das machen wir so.", es: "¡Buena idea! Lo hacemos así." },
            { de: "<b>Einverstanden.</b> Das passt mir gut.", es: "De acuerdo. Me viene bien." },
            { de: "<b>Das klingt gut</b>, aber wer kümmert sich um die Getränke?", es: "Suena bien, pero ¿quién se ocupa de las bebidas?" },
            { de: "<b>Ich weiß nicht so recht.</b> Am Freitag habe ich leider keine Zeit.", es: "No sé muy bien. El viernes, por desgracia, no tengo tiempo." },
            { de: "<b>Das finde ich nicht so gut, weil</b> das Restaurant sehr teuer ist.", es: "Eso no me parece tan buena idea, porque el restaurante es muy caro." },
            { de: "<b>Wollen wir nicht lieber</b> am Samstag grillen?", es: "¿No preferimos hacer una barbacoa el sábado?" },
            { de: "<b>Ich hätte noch einen anderen Vorschlag:</b> …", es: "Yo tendría otra propuesta: …" }
          ]
        },
        {
          type: "examples",
          title: "Organizar y llegar a un acuerdo",
          items: [
            { de: "<b>Wer</b> kümmert sich um die Einladungen?", es: "¿Quién se encarga de las invitaciones?" },
            { de: "<b>Ich kann</b> den Kuchen backen, <b>und du</b> kaufst die Getränke, <b>okay</b>?", es: "Yo puedo hacer el pastel y tú compras las bebidas, ¿vale?" },
            { de: "<b>Also, dann machen wir es so:</b> Freitag um sieben bei mir.", es: "Bueno, pues lo hacemos así: el viernes a las siete en mi casa." },
            { de: "<b>Dann sind wir uns einig.</b>", es: "Entonces estamos de acuerdo." }
          ]
        },
        {
          type: "dialogue",
          title: "Ejemplo: una fiesta de despedida para la compañera Frau Klein",
          lines: [
            { s: "Anna", de: "Frau Klein geht ja nächsten Monat in Rente. Wir sollten eine kleine Abschiedsfeier organisieren, oder?", es: "La señora Klein se jubila el mes que viene. Deberíamos organizar una pequeña fiesta de despedida, ¿no?" },
            { s: "Ben", de: "Unbedingt! Wie wäre es mit Freitag, dem 28., nach der Arbeit?", es: "¡Sin duda! ¿Qué tal el viernes 28, después del trabajo?" },
            { s: "Anna", de: "Freitag ist gut. Wir könnten im Besprechungsraum feiern, der ist groß genug.", es: "El viernes está bien. Podríamos celebrarlo en la sala de reuniones, es suficientemente grande." },
            { s: "Ben", de: "Hm, ich weiß nicht. Der Raum ist ziemlich ungemütlich. Wollen wir nicht lieber ins Café gegenüber gehen?", es: "Mmm, no sé. La sala es bastante poco acogedora. ¿No preferimos ir a la cafetería de enfrente?" },
            { s: "Anna", de: "Stimmt, das ist schöner. Und als Geschenk? Sie fotografiert doch so gern.", es: "Es verdad, es más bonito. ¿Y de regalo? Le encanta hacer fotos." },
            { s: "Ben", de: "Dann schenken wir ihr einen Gutschein für einen Fotokurs. Ich sammle das Geld, und du reservierst im Café, okay?", es: "Entonces le regalamos un vale para un curso de fotografía. Yo recojo el dinero y tú reservas en la cafetería, ¿vale?" },
            { s: "Anna", de: "Einverstanden. Dann machen wir es so!", es: "De acuerdo. ¡Pues lo hacemos así!" }
          ]
        },
        {
          type: "tip",
          title: "Consejo",
          html: "No hables solo tú: <b>haz preguntas</b> a tu compañero (<i>Was meinst du? Passt dir das?</i>) y <b>reacciona</b> a lo que dice antes de proponer otra cosa. Si no estás de acuerdo, da siempre una <b>razón</b> con <i>weil</i> o <i>denn</i>."
        }
      ],
      vocab: [
        { de: "die Abschiedsfeier, -n", es: "la fiesta de despedida" },
        { de: "sich kümmern um + Akk.", es: "ocuparse de" },
        { de: "einverstanden", es: "de acuerdo" },
        { de: "passen + Dat.", es: "venir bien (a alguien)" },
        { de: "der Gutschein, -e", es: "el vale regalo" },
        { de: "reservieren", es: "reservar" },
        { de: "sammeln", es: "recoger, reunir (dinero)" },
        { de: "ungemütlich", es: "poco acogedor" },
        { de: "sich einig sein", es: "estar de acuerdo" },
        { de: "der Ausflug, ¨-e", es: "la excursión" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué expresión usas para rechazar una propuesta con cortesía?", options: ["Nein, das ist dumm.", "Ich weiß nicht so recht, denn das ist ziemlich teuer.", "Das machen wir so.", "Gute Idee!"], answer: 1, explain: "«Ich weiß nicht so recht» + una razón (denn…) es una forma educada de mostrar dudas." },
        { type: "mc", q: "Tu compañero dice: „Wollen wir am Sonntag zusammen grillen?“ Estás de acuerdo. ¿Qué respondes?", options: ["Das finde ich nicht so gut.", "Wollen wir nicht lieber ins Kino gehen?", "Gute Idee! Ich kann Salat mitbringen.", "Ich hätte noch einen anderen Vorschlag."], answer: 2, explain: "Aceptas («Gute Idee!») y además colaboras ofreciendo algo: eso es una buena interacción." },
        { type: "mc", q: "¿Qué frase sirve para cerrar el acuerdo al final?", options: ["Was hältst du davon?", "Also, dann machen wir es so: Samstag um drei im Park.", "Ich weiß nicht so recht.", "Wie wäre es, wenn …?"], answer: 1, explain: "«Also, dann machen wir es so: …» resume lo acordado y cierra la conversación." },
        { type: "speak", prompt: "Lee en voz alta esta propuesta.", target: "Wie wäre es, wenn wir am Samstag zusammen kochen würden?" },
        { type: "speak", prompt: "Lee en voz alta: aceptas a medias y haces una contrapropuesta.", target: "Das ist eine gute Idee, aber ich hätte noch einen anderen Vorschlag." },
        { type: "speak", prompt: "Lee en voz alta esta pregunta para proponer un lugar y una hora.", target: "Was hältst du davon, wenn wir uns um zehn Uhr am Bahnhof treffen?" },
        {
          type: "speak",
          prompt: "Una amiga de tu curso de alemán se va a vivir a otra ciudad. Planifica con tu compañero/a una fiesta sorpresa. Di (en alemán) tus propuestas sobre estos puntos y reacciona a una propuesta imaginaria: ¿Cuándo? ¿Dónde? ¿Comida y bebida? ¿Regalo? ¿Quién hace qué?",
          checklist: [
            { label: "Propones una fecha y una hora", keywords: ["samstag", "freitag", "sonntag", "uhr", "abend"] },
            { label: "Propones un lugar", keywords: ["bei mir", "im park", "im café", "restaurant", "in der schule", "raum"] },
            { label: "Usas Konjunktiv II para proponer (könnten, wäre)", keywords: ["könnten", "wie wäre", "würde"] },
            { label: "Hablas de la comida, las bebidas o el regalo", keywords: ["essen", "getränke", "kuchen", "geschenk", "gutschein"] },
            { label: "Repartes las tareas", keywords: ["ich kann", "du kannst", "kümmert", "kümmere", "übernehme"] },
            { label: "Cierras con un acuerdo", keywords: ["einverstanden", "dann machen wir", "gute idee", "einig"] }
          ],
          model: "Wie wäre es, wenn wir die Party am Freitagabend um sieben machen würden? Am Wochenende sind viele nicht da. Wir könnten bei mir feiern, meine Wohnung ist groß genug. Jeder könnte etwas zu essen mitbringen, dann ist es nicht so teuer. Als Geschenk finde ich ein Fotoalbum mit Bildern vom Kurs schön. Ich kann mich um die Fotos kümmern, und du schreibst den anderen eine Einladung, okay? – Du möchtest lieber ins Restaurant gehen? Hm, das finde ich nicht so gut, weil es teuer ist. Also, dann machen wir es so: Freitag um sieben bei mir!"
        },
        {
          type: "speak",
          prompt: "Un amigo de España viene a visitarte un sábado a la ciudad alemana donde vives. Planifica el día con tu compañero/a de piso: ¿qué visitáis?, ¿dónde coméis?, ¿qué hacéis por la noche?, ¿qué pasa si llueve? Habla un minuto en alemán.",
          checklist: [
            { label: "Propones una visita o actividad", keywords: ["museum", "altstadt", "stadtführung", "besichtigen", "zeigen"] },
            { label: "Propones dónde comer", keywords: ["essen", "restaurant", "mittag", "café"] },
            { label: "Planificas la noche", keywords: ["abend", "kneipe", "konzert", "kino", "bar"] },
            { label: "Piensas en una alternativa si llueve (wenn)", keywords: ["wenn es regnet", "falls", "regen", "regnet"] },
            { label: "Usas expresiones para proponer", keywords: ["wir könnten", "wie wäre", "was hältst du", "ich schlage vor", "lust"] }
          ],
          model: "Ich schlage vor, dass wir am Vormittag eine Stadtführung durch die Altstadt machen. Dann sieht Carlos gleich die wichtigsten Sehenswürdigkeiten. Zum Mittagessen könnten wir in das kleine Restaurant am Markt gehen, dort gibt es typisch deutsches Essen. Wenn es regnet, gehen wir stattdessen ins Stadtmuseum. Was hältst du davon, wenn wir am Abend in die Kneipe an der Ecke gehen? Dort gibt es samstags Livemusik. Ich kann ihn vom Bahnhof abholen, und du reservierst einen Tisch, okay?"
        }
      ]
    },

    // ───────────────────────── SPEAKING 2 ─────────────────────────
    {
      id: "b1-1-s02",
      section: "speaking",
      title: "Opinar, contar experiencias e imaginar situaciones",
      summary: "Habla de tus experiencias en pasado, da tu opinión con argumentos y plantea hipótesis con el Konjunktiv II.",
      theory: [
        {
          type: "text",
          title: "Tres habilidades clave del B1 oral",
          html: "En el Teil 2 del examen presentas un tema (unos 3 minutos) y en el Teil 3 respondes a preguntas y comentas la presentación de tu compañero. Siempre necesitas:<br>1. <b>Contar experiencias</b>: Perfekt (y Präteritum de sein/haben/modales), con <i>als</i> para momentos concretos.<br>2. <b>Dar opiniones con argumentos</b>: <i>Meiner Meinung nach…, weil…</i><br>3. <b>Imaginar</b>: <i>Wenn ich … könnte, würde ich …</i><br>También se valora comparar con la <b>situación en tu país</b>: <i>In Spanien ist es so, dass…</i>"
        },
        {
          type: "examples",
          title: "Contar experiencias",
          items: [
            { de: "<b>Ich habe die Erfahrung gemacht, dass</b> man im Ausland schnell Freunde findet.", es: "He comprobado por experiencia que en el extranjero se hacen amigos rápido." },
            { de: "<b>Als</b> ich zum ersten Mal in Deutschland <b>war</b>, <b>habe</b> ich kaum etwas <b>verstanden</b>.", es: "Cuando estuve en Alemania por primera vez, apenas entendía nada." },
            { de: "<b>Vor drei Jahren</b> habe ich ein Praktikum in München gemacht.", es: "Hace tres años hice unas prácticas en Múnich." },
            { de: "<b>Am Anfang</b> war es schwer, aber <b>mit der Zeit</b> wurde es besser.", es: "Al principio fue difícil, pero con el tiempo mejoró." },
            { de: "<b>In meinem Heimatland ist es so, dass</b> man sehr spät zu Abend isst.", es: "En mi país es así: se cena muy tarde." }
          ]
        },
        {
          type: "examples",
          title: "Opinar y reaccionar",
          items: [
            { de: "<b>Meiner Meinung nach</b> sollte man mindestens zwei Fremdsprachen lernen.", es: "En mi opinión, habría que aprender al menos dos lenguas extranjeras." },
            { de: "<b>Ich bin davon überzeugt, dass</b> Sport gut für die Psyche ist.", es: "Estoy convencido de que el deporte es bueno para la salud mental." },
            { de: "<b>Für mich ist</b> es <b>wichtig</b>, Zeit mit der Familie zu verbringen.", es: "Para mí es importante pasar tiempo con la familia." },
            { de: "<b>Da hast du recht</b>, aber man muss auch an die Kosten denken.", es: "Ahí tienes razón, pero también hay que pensar en los costes." },
            { de: "<b>Das sehe ich ein bisschen anders.</b>", es: "Yo lo veo un poco distinto." }
          ]
        },
        {
          type: "examples",
          title: "Imaginar situaciones (Konjunktiv II)",
          items: [
            { de: "<b>Wenn ich</b> mehr Zeit <b>hätte</b>, <b>würde</b> ich ein Instrument <b>lernen</b>.", es: "Si tuviera más tiempo, aprendería a tocar un instrumento." },
            { de: "<b>Wenn ich</b> irgendwo anders leben <b>könnte</b>, <b>würde</b> ich nach Wien <b>ziehen</b>.", es: "Si pudiera vivir en otro sitio, me mudaría a Viena." },
            { de: "<b>An deiner Stelle würde ich</b> das Angebot annehmen.", es: "Yo en tu lugar aceptaría la oferta." },
            { de: "<b>Es wäre toll, wenn</b> es in meiner Stadt mehr Radwege <b>gäbe</b>.", es: "Sería genial que hubiera más carriles bici en mi ciudad.", note: "gäbe = Konjunktiv II de es gibt." }
          ]
        },
        {
          type: "tip",
          title: "Gana tiempo con naturalidad",
          html: "Si necesitas pensar, usa frases de relleno en alemán en lugar de «ehh…» o «pues…»: <i>Das ist eine gute Frage. · Moment, lass mich kurz überlegen. · Wie soll ich sagen… · Also, ich denke…</i>"
        }
      ],
      vocab: [
        { de: "die Erfahrung, -en", es: "la experiencia" },
        { de: "das Heimatland, ¨-er", es: "el país de origen" },
        { de: "das Praktikum, Praktika", es: "las prácticas" },
        { de: "überzeugt sein von + Dat.", es: "estar convencido de" },
        { de: "recht haben", es: "tener razón" },
        { de: "überlegen", es: "pensar, reflexionar" },
        { de: "der Radweg, -e", es: "el carril bici" },
        { de: "mit der Zeit", es: "con el tiempo" },
        { de: "die Psyche", es: "la salud mental, la psique" },
        { de: "die Kosten (Pl.)", es: "los costes" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué frase sirve para introducir una experiencia personal?", options: ["Ich habe die Erfahrung gemacht, dass …", "Wie wäre es, wenn …?", "Einverstanden.", "Wollen wir nicht lieber …?"], answer: 0, explain: "«Ich habe die Erfahrung gemacht, dass…» introduce algo que has vivido. Las demás sirven para proponer o aceptar." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Wenn ich reich wäre, ich würde ein Haus kaufen.", "Wenn ich reich wäre, würde ich ein Haus kaufen.", "Wenn ich würde reich sein, kaufe ich ein Haus.", "Wenn ich reich bin, würde ich ein Haus kaufen."], answer: 1, explain: "Wenn + Konjunktiv II al final (wäre), coma, verbo (würde) + sujeto + infinitivo al final." },
        { type: "speak", prompt: "Lee en voz alta esta opinión.", target: "Meiner Meinung nach sollte man mehr Fremdsprachen lernen." },
        { type: "speak", prompt: "Lee en voz alta esta experiencia.", target: "Als ich in Deutschland war, habe ich viele nette Leute kennengelernt." },
        { type: "speak", prompt: "Lee en voz alta esta hipótesis.", target: "Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen." },
        {
          type: "speak",
          prompt: "Responde en alemán (1 minuto): «Was würdest du machen, wenn du im Lotto eine Million Euro gewinnen würdest?» Menciona al menos tres cosas y explica por qué.",
          checklist: [
            { label: "Usas Wenn + Konjunktiv II", keywords: ["wenn ich", "gewinnen würde", "hätte"] },
            { label: "Usas würde + infinitivo", keywords: ["würde"] },
            { label: "Mencionas al menos tres planes", keywords: ["kaufen", "reisen", "spenden", "helfen", "sparen", "kündigen"] },
            { label: "Das razones (weil / denn)", keywords: ["weil", "denn", "deshalb"] },
            { label: "Usas otra forma de K II (könnte, wäre, müsste)", keywords: ["könnte", "wäre", "müsste"] }
          ],
          model: "Wenn ich eine Million Euro gewinnen würde, würde ich zuerst meinen Eltern helfen, weil sie immer viel für mich getan haben. Sie könnten dann endlich ihre Wohnung renovieren. Danach würde ich eine lange Reise machen: Ich würde gern drei Monate durch Südamerika reisen, denn das ist schon lange mein Traum. Einen Teil des Geldes würde ich einer Organisation spenden, die Kindern hilft. Kündigen würde ich aber nicht, weil mir meine Arbeit Spaß macht. Ehrlich gesagt wäre ich ohne Arbeit wahrscheinlich ziemlich gelangweilt."
        },
        {
          type: "speak",
          prompt: "Cuenta en alemán (1–2 minutos) un viaje o una experiencia importante: ¿cuándo fue?, ¿qué pasó?, ¿qué fue difícil o bonito?, ¿lo volverías a hacer?",
          checklist: [
            { label: "Sitúas la experiencia en el tiempo", keywords: ["vor", "letztes jahr", "letzten sommer", "als ich", "damals"] },
            { label: "Usas el pasado (Perfekt / Präteritum)", keywords: ["habe", "bin", "war", "hatte", "musste"] },
            { label: "Usas als para un momento concreto", keywords: ["als ich", "als wir"] },
            { label: "Valoras la experiencia", keywords: ["schön", "schwierig", "toll", "anstrengend", "gefallen"] },
            { label: "Usas Konjunktiv II (würde / wäre)", keywords: ["würde", "wäre", "hätte"] }
          ],
          model: "Vor zwei Jahren habe ich ein Auslandssemester in Freiburg gemacht. Als ich ankam, war ich ziemlich nervös, weil ich fast niemanden kannte und mein Deutsch noch nicht so gut war. Am Anfang war es schwierig, zum Beispiel bei der Wohnungssuche. Aber mit der Zeit habe ich viele Leute kennengelernt, vor allem in einem Sportverein. Am besten hat mir die Natur gefallen: Am Wochenende sind wir oft im Schwarzwald gewandert. Wenn ich noch einmal die Möglichkeit hätte, würde ich sofort wieder ins Ausland gehen."
        },
        {
          type: "speak",
          prompt: "Tu compañero/a de examen te pregunta: „Lebst du lieber in der Stadt oder auf dem Land?“ Da tu opinión en alemán con dos argumentos, compara con la situación en tu país y di dónde vivirías si pudieras elegir.",
          checklist: [
            { label: "Das tu opinión", keywords: ["meiner meinung", "ich finde", "ich lebe lieber", "für mich"] },
            { label: "Das dos argumentos", keywords: ["vorteil", "außerdem", "ausserdem", "weil", "denn"] },
            { label: "Comparas con tu país", keywords: ["in spanien", "in meinem heimatland", "bei uns"] },
            { label: "Imaginas con Konjunktiv II", keywords: ["wenn ich", "könnte", "würde"] }
          ],
          model: "Ich lebe lieber in der Stadt. Meiner Meinung nach ist das Leben dort einfach praktischer, weil man alles zu Fuß oder mit dem Bus erreichen kann. Außerdem gibt es viele kulturelle Angebote, zum Beispiel Theater und Konzerte. In Spanien ist es so, dass viele junge Leute das Land verlassen, weil es dort wenig Arbeit gibt. Natürlich ist das Land ruhiger und die Luft ist besser. Wenn ich aber wählen könnte, würde ich in einer mittelgroßen Stadt am Meer wohnen, zum Beispiel in San Sebastián."
        }
      ]
    },

    // ───────────────────────── MEDIATION 1 ─────────────────────────
    {
      id: "b1-1-m01",
      section: "mediation",
      title: "Resumir y parafrasear textos entre español y alemán",
      summary: "Aprende a extraer lo esencial de un texto y a transmitirlo en el otro idioma con tus propias palabras.",
      theory: [
        {
          type: "text",
          title: "¿Qué es mediar?",
          html: "Mediar no es traducir palabra por palabra: es <b>transmitir lo importante</b> a alguien que no entiende el idioma original, <b>adaptado a sus necesidades</b>. En B1 tienes que poder resumir avisos, correos y artículos sencillos.<br><br><b>Estrategia en 4 pasos:</b><br>1. <b>Lee</b> el texto entero y pregúntate: ¿qué necesita saber mi destinatario?<br>2. <b>Subraya</b> la información clave: quién, qué, cuándo, dónde, por qué, qué hay que hacer.<br>3. <b>Elimina</b> detalles, ejemplos repetidos y adornos.<br>4. <b>Reformula</b> con frases sencillas que domines. Si no sabes una palabra, explícala con otras (<i>parafrasear</i>)."
        },
        {
          type: "table",
          title: "Expresiones para resumir en alemán",
          headers: ["Función", "Expresiones"],
          rows: [
            ["Presentar la fuente", "In dem Artikel / In der E-Mail geht es um … · Der Text handelt von … · Meine Kollegin schreibt, dass …"],
            ["Ideas principales", "Das Wichtigste ist, dass … · Der Autor meint, dass … · Laut dem Text …"],
            ["Información práctica", "Man muss / soll … · Wichtig ist, dass man … · Bis zum … muss man …"],
            ["Cerrar", "Kurz gesagt: … · Zusammengefasst kann man sagen, dass …"]
          ]
        },
        {
          type: "examples",
          title: "Parafrasear: decirlo con otras palabras",
          items: [
            { de: "<b>Das ist eine Art</b> Kuchen, <b>den man</b> zu Weihnachten <b>isst</b>.", es: "Es un tipo de pastel que se come en Navidad.", note: "Cuando no sabes el nombre exacto de algo (p. ej., el roscón)." },
            { de: "<b>Das ist ein Ort, wo</b> man Bücher ausleihen kann.", es: "Es un sitio donde se pueden tomar libros prestados (= una biblioteca)." },
            { de: "<b>Das ist jemand, der</b> Häuser plant.", es: "Es alguien que diseña casas (= un arquitecto)." },
            { de: "<b>Damit meint sie, dass</b> wir pünktlich sein sollen.", es: "Con eso quiere decir que tenemos que ser puntuales." },
            { de: "<b>In der E-Mail geht es um</b> die Besprechung am Montag.", es: "El correo trata de la reunión del lunes." },
            { de: "<b>Laut dem Artikel</b> schlafen die Spanier weniger als die Deutschen.", es: "Según el artículo, los españoles duermen menos que los alemanes." }
          ]
        },
        {
          type: "tip",
          title: "Consejo",
          html: "Las <b>oraciones de relativo</b> son tu mejor herramienta para parafrasear: <i>Das ist etwas, was… / ein Ort, wo… / jemand, der…</i>. Y para transmitir lo que alguien dice, usa <b>dass</b>: <i>Sie schreibt, dass sie später kommt.</i>"
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• Traducir <b>todo</b> palabra por palabra: el resumen acaba siendo más largo que el original.<br>• Olvidar la <b>información práctica</b> (fechas, horas, plazos, qué hay que hacer).<br>• Copiar estructuras españolas: <i>Es importante de llegar</i> → ✅ <i>Es ist wichtig, pünktlich <b>zu</b> kommen.</i><br>• Añadir tu opinión cuando solo se pide resumir."
        }
      ],
      vocab: [
        { de: "zusammenfassen", es: "resumir" },
        { de: "die Zusammenfassung, -en", es: "el resumen" },
        { de: "es geht um + Akk.", es: "se trata de" },
        { de: "handeln von + Dat.", es: "tratar de" },
        { de: "laut + Dat.", es: "según" },
        { de: "das Wichtigste", es: "lo más importante" },
        { de: "erklären", es: "explicar" },
        { de: "die Besprechung, -en", es: "la reunión" },
        { de: "die Frist, -en", es: "el plazo" },
        { de: "weiterleiten", es: "reenviar, transmitir" }
      ],
      exercises: [
        { type: "mc", q: "Tienes que resumir en alemán un correo largo de tu compañera española para tu jefe alemán. ¿Qué haces?", options: ["Lo traduzco frase por frase.", "Transmito solo la información que mi jefe necesita: qué pasa, cuándo y qué hay que hacer.", "Añado mi opinión sobre el problema.", "Copio el texto en español y lo envío."], answer: 1, explain: "Mediar es seleccionar y adaptar: el destinatario necesita la información clave, no una traducción literal." },
        { type: "mc", q: "No sabes cómo se dice «churrería» en alemán. ¿Qué paráfrasis es mejor?", options: ["Das ist ein Churrería.", "Das ist ein Geschäft, wo man frittiertes Gebäck mit Schokolade kauft.", "Das ist eine Bäckerei für Brot.", "Das ist ein Restaurant, das Paella hat."], answer: 1, explain: "Una oración de relativo con «wo» describe el lugar de forma clara: «una tienda donde se compran dulces fritos con chocolate»." },
        {
          type: "write",
          prompt: "Tu compañera española Marta te ha escrito este correo. Tu jefe, Herr Schulz, no habla español. Escríbele un correo breve en alemán (unas 60 palabras) con la información importante.",
          source: "Hola, ¿qué tal? Te escribo porque esta mañana he tenido que ir al médico: tengo fiebre y el médico me ha dicho que me quede en casa hasta el jueves. Por eso no podré presentar el proyecto en la reunión del martes con los clientes de Hamburgo. La presentación está casi terminada; la he guardado en la carpeta compartida «Proyecto Norte». ¿Podrías preguntarle a Herr Schulz si puede presentarla él o si prefiere cambiar la reunión a la semana que viene? Muchas gracias y perdona las molestias. Un abrazo, Marta",
          minWords: 45,
          checklist: [
            { label: "Saludo formal (Sehr geehrter Herr Schulz / Lieber Herr Schulz)", keywords: ["sehr geehrter", "lieber herr", "guten tag"] },
            { label: "Marta está enferma / en casa hasta el jueves", keywords: ["krank", "fieber", "donnerstag", "zu hause"] },
            { label: "No puede presentar el martes", keywords: ["dienstag", "präsentation", "praesentation", "besprechung", "termin"] },
            { label: "Dónde está la presentación", keywords: ["ordner", "projekt nord", "gespeichert", "gemeinsamen"] },
            { label: "Pregunta: presentar él o cambiar la fecha", keywords: ["verschieben", "nächste woche", "naechste woche", "selbst präsentieren", "präsentieren"] },
            { label: "Despedida formal", keywords: ["freundlichen grüßen", "freundlichen gruessen", "viele grüße", "beste grüße"] }
          ],
          model: "Sehr geehrter Herr Schulz,\nmeine Kollegin Marta hat mir geschrieben, dass sie krank ist. Sie hat Fieber und muss bis Donnerstag zu Hause bleiben. Deshalb kann sie das Projekt am Dienstag bei der Besprechung mit den Kunden aus Hamburg nicht präsentieren. Die Präsentation ist fast fertig und liegt im gemeinsamen Ordner „Projekt Nord“. Sie fragt, ob Sie die Präsentation selbst halten können oder ob Sie den Termin lieber auf nächste Woche verschieben möchten.\nMit freundlichen Grüßen\nPablo García"
        },
        {
          type: "write",
          text: "Liebe Mieterinnen und Mieter,\nam Mittwoch, dem 12. März, wird von 8 bis 14 Uhr im ganzen Haus das Wasser abgestellt, weil die Leitungen im Keller repariert werden müssen. Bitte füllen Sie vorher genug Wasser in Flaschen ab. Außerdem bitten wir Sie, bis Dienstagabend alle Fahrräder und Kisten aus dem Keller zu entfernen, damit die Handwerker Platz haben. Gegenstände, die am Mittwoch noch im Keller stehen, werden entsorgt.\nVielen Dank für Ihr Verständnis!\nIhre Hausverwaltung",
          prompt: "Tu madre va a pasar unos días en tu piso en Alemania y no habla alemán. Resume en español (unas 50 palabras) este aviso que han colgado en el portal.",
          minWords: 35,
          checklist: [
            { label: "Fecha y horario del corte de agua", keywords: ["miércoles", "miercoles", "12", "marzo", "8", "14"] },
            { label: "Motivo (reparación de tuberías)", keywords: ["tuberías", "tuberias", "reparar", "reparación", "reparacion", "obras"] },
            { label: "Guardar agua en botellas", keywords: ["botellas", "guardar agua", "llenar"] },
            { label: "Sacar bicis y cajas del sótano antes del martes", keywords: ["sótano", "sotano", "bicis", "bicicletas", "cajas", "martes"] },
            { label: "Consecuencia: lo que quede se tirará", keywords: ["tirar", "tirarán", "tiraran", "basura", "retirarán", "retiraran"] }
          ],
          model: "Mamá, el aviso dice que el miércoles 12 de marzo no habrá agua en todo el edificio de 8 a 14 h, porque van a reparar las tuberías del sótano. Conviene llenar antes algunas botellas de agua. Además, hay que sacar las bicicletas y las cajas del sótano antes del martes por la noche; lo que siga allí el miércoles lo tirarán."
        },
        {
          type: "write",
          prompt: "Tu amigo alemán Jonas está preparando un viaje a España y te pregunta por los horarios. Lee este fragmento de un artículo español y explícale en alemán lo esencial (unas 60 palabras) en un mensaje informal.",
          source: "Los horarios en España sorprenden a muchos visitantes extranjeros. La mayoría de la gente come entre las dos y las tres y media de la tarde, y la cena raramente empieza antes de las nueve de la noche. Muchas tiendas pequeñas cierran a mediodía, aproximadamente de dos a cinco, aunque los grandes supermercados y centros comerciales abren todo el día. Los domingos, en muchas ciudades, la mayoría de los comercios permanece cerrada. Sin embargo, la vida en la calle continúa hasta muy tarde, sobre todo en verano.",
          minWords: 45,
          checklist: [
            { label: "Saludo informal", keywords: ["hallo jonas", "hi jonas", "lieber jonas"] },
            { label: "Hora de la comida y la cena", keywords: ["mittagessen", "zu mittag", "abendessen", "zu abend", "neun", "21"] },
            { label: "Tiendas pequeñas cerradas a mediodía", keywords: ["geschäfte", "laden", "läden", "mittags", "geschlossen", "zu"] },
            { label: "Supermercados abiertos todo el día", keywords: ["supermarkt", "supermärkte", "einkaufszentrum", "ganzen tag"] },
            { label: "Domingos: casi todo cerrado", keywords: ["sonntag", "sonntags"] },
            { label: "La vida en la calle dura hasta tarde", keywords: ["spät", "nachts", "abends", "draußen", "auf der straße"] }
          ],
          model: "Hallo Jonas,\nich habe einen Artikel über die Uhrzeiten in Spanien gelesen. Das Wichtigste: Man isst sehr spät zu Mittag, meistens zwischen zwei und halb vier, und zu Abend erst ab neun Uhr. Viele kleine Geschäfte sind mittags von zwei bis fünf geschlossen, aber große Supermärkte und Einkaufszentren sind den ganzen Tag geöffnet. Sonntags ist fast alles zu. Dafür sind die Leute abends lange draußen, besonders im Sommer.\nLiebe Grüße!"
        },
        { type: "mc", q: "¿Qué frase sirve para presentar el tema de un texto al resumirlo?", options: ["Ich bin dagegen, dass …", "In dem Artikel geht es um …", "Wie wäre es, wenn …?", "Liebe Grüße"], answer: 1, explain: "«In dem Artikel geht es um…» (el artículo trata de…) es la forma típica de empezar un resumen." }
      ]
    },

    // ───────────────────────── MEDIATION 2 ─────────────────────────
    {
      id: "b1-1-m02",
      section: "mediation",
      title: "Mediación oral y cambio de registro",
      summary: "Transmite oralmente información a un alemán y adapta el registro de un mensaje (informal ↔ formal).",
      theory: [
        {
          type: "text",
          title: "Mediación oral",
          html: "A menudo tendrás que hacer de puente en situaciones reales: explicar a un amigo alemán un cartel en español, contar a tu compañero de piso lo que ha dicho alguien por teléfono… La clave:<br>• <b>Empieza situando</b>: <i>Auf dem Schild steht, dass… / Carmen hat angerufen und gesagt, dass…</i><br>• Usa <b>dass</b>, <b>ob</b> y palabras interrogativas para el estilo indirecto: <i>Sie fragt, ob du Zeit hast. Er will wissen, wann wir kommen.</i><br>• Cambia los <b>pronombres</b>: lo que alguien dice en 1ª persona («yo llego tarde») pasa a 3ª persona (<i>sie kommt später</i>).<br>• Sé breve y comprueba que te han entendido: <i>Alles klar?</i>"
        },
        {
          type: "text",
          title: "Adaptar el registro",
          html: "No escribimos igual a un amigo que a una empresa. En alemán la diferencia es muy marcada:<br>• <b>Informal</b>: <i>du</i>, saludo <i>Hallo / Liebe…</i>, frases cortas, palabras coloquiales (<i>super, klar, echt</i>), despedida <i>LG / Liebe Grüße</i>.<br>• <b>Formal</b>: <i>Sie</i> (con mayúscula también en <i>Ihnen, Ihr</i>), saludo <i>Sehr geehrte Damen und Herren / Sehr geehrte Frau…</i>, Konjunktiv II de cortesía (<i>Könnten Sie…? Ich würde gern…</i>), despedida <i>Mit freundlichen Grüßen</i>."
        },
        {
          type: "table",
          title: "Informal → formal",
          headers: ["Informal", "Formal"],
          rows: [
            ["Hallo Leute!", "Sehr geehrte Damen und Herren,"],
            ["Kannst du mir sagen, …?", "Könnten Sie mir bitte mitteilen, …?"],
            ["Ich will …", "Ich würde gern … / Ich möchte …"],
            ["Das geht leider nicht.", "Leider ist mir das nicht möglich."],
            ["Sorry!", "Ich bitte um Entschuldigung."],
            ["Schreib mir bald!", "Ich freue mich auf Ihre Antwort."],
            ["LG / Liebe Grüße", "Mit freundlichen Grüßen"]
          ]
        },
        {
          type: "examples",
          title: "Ejemplos de mediación oral",
          items: [
            { de: "<b>Auf dem Schild steht, dass</b> das Museum montags geschlossen ist.", es: "En el cartel pone que el museo cierra los lunes." },
            { de: "Carmen hat angerufen. <b>Sie sagt, dass</b> sie eine halbe Stunde später kommt.", es: "Ha llamado Carmen. Dice que viene media hora más tarde.", note: "«llego» (1ª persona) → «sie kommt» (3ª)." },
            { de: "<b>Sie fragt, ob</b> du sie vom Bahnhof abholen kannst.", es: "Pregunta si puedes recogerla en la estación." },
            { de: "<b>Er will wissen, wann</b> die Party anfängt.", es: "Quiere saber cuándo empieza la fiesta." },
            { de: "<b>Der Kellner meint, dass</b> das Tagesmenü 14 Euro kostet.", es: "El camarero dice que el menú del día cuesta 14 euros." },
            { de: "<b>Könnten Sie mir bitte mitteilen, ob</b> noch Plätze frei sind?", es: "¿Podría comunicarme, por favor, si aún quedan plazas libres?", note: "Registro formal." }
          ]
        },
        {
          type: "tip",
          title: "Recuerda",
          html: "En estilo indirecto, la pregunta <b>sí/no</b> se transmite con <b>ob</b> y la pregunta con palabra interrogativa con esa <b>misma palabra</b> (wann, wo, wie…). En ambos casos, ¡verbo al final!"
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• ❌ <i>Sie fragt, wenn du Zeit hast.</i> → ✅ <i>Sie fragt, <b>ob</b> du Zeit hast.</i> («si» en pregunta indirecta = ob).<br>• ❌ Mezclar <i>du</i> y <i>Sie</i> en el mismo texto formal.<br>• ❌ Escribir <i>sie</i> en minúscula cuando significa «usted» → ✅ <i>Sie, Ihnen, Ihr</i>."
        }
      ],
      vocab: [
        { de: "das Schild, -er", es: "el cartel, el letrero" },
        { de: "mitteilen", es: "comunicar, informar" },
        { de: "ausrichten", es: "transmitir (un recado)" },
        { de: "abholen", es: "recoger (a alguien)" },
        { de: "der Eintritt", es: "la entrada (precio)" },
        { de: "ermäßigt", es: "reducido (precio)" },
        { de: "die Anmeldung, -en", es: "la inscripción" },
        { de: "sich anmelden", es: "inscribirse, apuntarse" },
        { de: "die Entschuldigung, -en", es: "la disculpa" },
        { de: "der Platz, ¨-e", es: "la plaza, el sitio" }
      ],
      exercises: [
        { type: "mc", q: "Tu amiga española pregunta: «¿Puedes venir a buscarme?». ¿Cómo se lo transmites a tu compañero alemán?", options: ["Sie fragt, wenn du sie abholen kannst.", "Sie fragt, ob du sie abholen kannst.", "Sie fragt, dass du sie abholen kannst.", "Sie fragt, ob kannst du sie abholen."], answer: 1, explain: "Pregunta de sí/no en estilo indirecto → ob + verbo al final: ob du sie abholen kannst." },
        { type: "mc", q: "¿Qué frase es adecuada en un correo formal a una academia de idiomas?", options: ["Hallo, kannst du mir sagen, wann der Kurs anfängt?", "Könnten Sie mir bitte mitteilen, wann der Kurs beginnt?", "Hey, wann fängt der Kurs an?", "Sag mir bitte, wann der Kurs anfängt!"], answer: 1, explain: "Registro formal: Sie + Konjunktiv II de cortesía (Könnten Sie…) + «mitteilen»." },
        { type: "match", q: "Relaciona cada expresión informal con su equivalente formal.", pairs: [["Hallo Leute!", "Sehr geehrte Damen und Herren,"], ["Sorry!", "Ich bitte um Entschuldigung."], ["Ich will …", "Ich würde gern …"], ["Schreib mir bald!", "Ich freue mich auf Ihre Antwort."], ["LG", "Mit freundlichen Grüßen"]] },
        {
          type: "speak",
          prompt: "Estás en un museo de Sevilla con tu amiga alemana Laura, que no entiende español. Explícale oralmente en alemán lo que dice el cartel de la entrada.",
          source: "Horario: de martes a sábado, de 10:00 a 20:00; domingos y festivos, de 10:00 a 15:00. Lunes cerrado. Entrada general: 8 €. Estudiantes y mayores de 65 años: 4 €. Entrada gratuita los domingos por la tarde para ciudadanos de la UE. No se permite hacer fotos con flash. Las mochilas grandes deben dejarse en la consigna.",
          checklist: [
            { label: "Horario y día de cierre", keywords: ["dienstag", "montag", "geschlossen", "geöffnet", "uhr"] },
            { label: "Precio normal y reducido", keywords: ["euro", "eintritt", "ermäßigt", "studenten", "studierende"] },
            { label: "Entrada gratis el domingo (UE)", keywords: ["sonntag", "kostenlos", "gratis", "eu"] },
            { label: "Prohibido el flash", keywords: ["blitz", "fotos", "fotografieren"] },
            { label: "Mochilas a la consigna", keywords: ["rucksack", "rucksäcke", "garderobe", "schließfach", "abgeben"] },
            { label: "Usas «Auf dem Schild steht, dass…»", keywords: ["auf dem schild", "da steht", "steht, dass"] }
          ],
          model: "Also, auf dem Schild steht, dass das Museum von Dienstag bis Samstag von 10 bis 20 Uhr geöffnet ist. Sonntags und an Feiertagen ist es nur bis 15 Uhr offen, und montags ist es geschlossen. Der Eintritt kostet normalerweise 8 Euro, für Studenten und Leute über 65 nur 4 Euro. Für EU-Bürger ist der Eintritt am Sonntagnachmittag sogar kostenlos. Fotos mit Blitz sind verboten. Und deinen großen Rucksack musst du an der Garderobe abgeben."
        },
        {
          type: "speak",
          prompt: "Tu amigo español Diego te ha dejado este audio de WhatsApp. Cuéntale en alemán a tu compañera de piso Hanna lo importante (Diego va a dormir en vuestro piso).",
          source: "¡Hola! Oye, al final mi vuelo llega más tarde, a las once y cuarto de la noche en vez de a las nueve, porque han cambiado el horario. No hace falta que vengáis al aeropuerto, cojo un taxi. ¿Me podéis dejar la llave en el buzón o en casa de la vecina? Ah, y dile a Hanna que le traigo el turrón que le gustó tanto. ¡Hasta luego!",
          checklist: [
            { label: "El vuelo llega más tarde (23:15)", keywords: ["später", "elf", "23", "viertel nach elf", "flug"] },
            { label: "No hay que ir al aeropuerto: coge un taxi", keywords: ["taxi", "flughafen", "nicht abholen"] },
            { label: "Pregunta por la llave (buzón / vecina)", keywords: ["schlüssel", "briefkasten", "nachbarin"] },
            { label: "Le trae turrón a Hanna", keywords: ["turrón", "turron", "süßigkeit", "mandel", "mitbringen", "bringt"] },
            { label: "Usas estilo indirecto (dass / ob / fragt)", keywords: ["dass", "ob", "fragt", "sagt"] }
          ],
          model: "Hanna, Diego hat mir eine Nachricht geschickt. Er sagt, dass sein Flug später ankommt, nicht um neun, sondern erst um Viertel nach elf, weil sie den Flugplan geändert haben. Wir müssen ihn nicht vom Flughafen abholen, er nimmt ein Taxi. Er fragt, ob wir den Schlüssel in den Briefkasten legen oder bei der Nachbarin abgeben können. Und er bringt dir den Turrón mit, diese spanische Mandelsüßigkeit, die dir so gut geschmeckt hat!"
        },
        {
          type: "write",
          text: "Hey! Ich hab gesehen, dass ihr im Sommer einen Deutschkurs am Abend macht. Wie viel kostet der? Und gibt's noch Plätze? Ich kann nur nach 18 Uhr. Schreibt mir schnell zurück, danke! LG Alex",
          prompt: "Tu amigo Alex ha escrito este mensaje muy informal y quiere enviarlo a una academia de idiomas. Reescríbelo en alemán como un correo formal (unas 50 palabras).",
          minWords: 35,
          checklist: [
            { label: "Saludo formal", keywords: ["sehr geehrte"] },
            { label: "Mencionas el curso de verano por la tarde", keywords: ["sommer", "abendkurs", "am abend", "deutschkurs"] },
            { label: "Preguntas por el precio con cortesía", keywords: ["kosten", "preis", "gebühr"] },
            { label: "Preguntas si quedan plazas", keywords: ["plätze", "plaetze", "frei"] },
            { label: "Indicas que solo puedes después de las 18 h", keywords: ["18", "nach 18"] },
            { label: "Fórmulas formales (Könnten Sie / Ihre Antwort / Mit freundlichen Grüßen)", keywords: ["könnten sie", "koennten sie", "ihre antwort", "freundlichen grüßen", "freundlichen gruessen"] }
          ],
          model: "Sehr geehrte Damen und Herren,\nauf Ihrer Internetseite habe ich gelesen, dass Sie im Sommer einen Deutschkurs am Abend anbieten. Könnten Sie mir bitte mitteilen, wie viel der Kurs kostet und ob noch Plätze frei sind? Ich habe nur nach 18 Uhr Zeit.\nIch freue mich auf Ihre Antwort.\nMit freundlichen Grüßen\nAlex Romero"
        }
      ]
    }
  ]
});
