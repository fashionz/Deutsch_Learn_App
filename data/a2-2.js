window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "a2-2",
  code: "A2.2",
  cefr: "A2",
  order: 4,
  title: "Opinar y planificar",
  description: "Completas el nivel A2: aprendes a describir personas y cosas con adjetivos bien declinados, a comparar, a hablar de tus intereses con verbos reflexivos y verbos con preposición, a hacer planes y predicciones, y a pedir cosas con cortesía. Al final podrás dar tu opinión, negociar planes y preparar el examen Goethe A2.",
  goals: [
    "Declinar el adjetivo después de der, ein/kein/posesivos y sin artículo",
    "Comparar personas, cosas y lugares (größer als, so groß wie, am größten)",
    "Usar verbos reflexivos con pronombre en acusativo y en dativo",
    "Usar verbos con preposición fija y preguntar con wo(r)- / responder con da(r)-",
    "Hablar del futuro con werden y ser cortés con würde, hätte, wäre, könnte, sollte",
    "Formular preguntas indirectas (ob, wo, wann…) y distinguir wenn / als",
    "Leer anuncios y opiniones, entender avisos de radio y conversaciones de compras",
    "Escribir mensajes formales con tres puntos y dar tu opinión por escrito y oralmente"
  ],
  lessons: [
    // ───────────────────────── GRAMMAR ─────────────────────────
    {
      id: "a2-2-g01",
      section: "grammar",
      title: "Declinación del adjetivo I: después de der, dieser, welcher",
      summary: "El adjetivo delante del sustantivo lleva terminación: der neue Tisch, den neuen Tisch, mit dem neuen Tisch.",
      theory: [
        {
          type: "text",
          title: "Paso 1: ¿predicativo o atributivo?",
          html: "En español el adjetivo siempre concuerda: <i>la casa blanca, las casas blancas</i>. En alemán depende de su <b>posición</b>:<br><br>• <b>Adjetivo predicativo</b>: va detrás de <i>sein, werden, bleiben, finden</i>… y <b>NO cambia nunca</b>: <i>Der Tisch ist <b>neu</b>. Die Tische sind <b>neu</b>. Ich finde die Stadt <b>schön</b>.</i><br>• <b>Adjetivo atributivo</b>: va <b>delante del sustantivo</b> y <b>SIEMPRE lleva terminación</b>: <i>der <b>neue</b> Tisch, die <b>neuen</b> Tische</i>.<br><br>Así que la primera pregunta es siempre: ¿el adjetivo está delante de un sustantivo? Si no, no se toca."
        },
        {
          type: "text",
          title: "Paso 2: después de der/die/das solo hay -e o -en",
          html: "Cuando delante va el <b>artículo determinado</b> (der, die, das, den, dem…) el artículo ya muestra claramente el género y el caso. Por eso el adjetivo tiene un trabajo fácil: solo usa <b>-e</b> o <b>-en</b>.<br><br>La terminación es <b>-e</b> solo en <b>5 casillas</b>:<br>• nominativo singular de los tres géneros: <i>der neu<b>e</b>, die neu<b>e</b>, das neu<b>e</b></i><br>• acusativo femenino y neutro (que son iguales al nominativo): <i>die neu<b>e</b>, das neu<b>e</b></i><br><br>En <b>todas las demás</b> casillas la terminación es <b>-en</b>: acusativo masculino, todo el dativo y todo el plural."
        },
        {
          type: "table",
          title: "Tabla: artículo determinado + adjetivo",
          headers: ["Caso", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["Nominativo", "der neu<b>e</b> Tisch", "die neu<b>e</b> Lampe", "das neu<b>e</b> Buch", "die neu<b>en</b> Bücher"],
            ["Acusativo", "den neu<b>en</b> Tisch", "die neu<b>e</b> Lampe", "das neu<b>e</b> Buch", "die neu<b>en</b> Bücher"],
            ["Dativo", "dem neu<b>en</b> Tisch", "der neu<b>en</b> Lampe", "dem neu<b>en</b> Buch", "den neu<b>en</b> Büchern"]
          ],
          note: "Fíjate en la forma de «L» que forman las -e (nominativo singular + acusativo femenino y neutro). Todo lo demás: -en. En el dativo plural el sustantivo también añade -n: den Büchern, den Kindern."
        },
        {
          type: "text",
          title: "Paso 3: dieser, welcher, jeder funcionan igual",
          html: "Las palabras que se declinan como <i>der/die/das</i> provocan las mismas terminaciones en el adjetivo:<br>• <b>dieser, diese, dieses</b> (este/esta): <i>dies<b>er</b> neu<b>e</b> Film, mit dies<b>em</b> neu<b>en</b> Film</i><br>• <b>welcher, welche, welches</b> (¿qué…? / ¿cuál…?): <i>Welch<b>en</b> neu<b>en</b> Film siehst du?</i><br>• <b>jeder, jede, jedes</b> (cada): <i>jed<b>er</b> neu<b>e</b> Schüler</i><br>• <b>alle</b> (todos, plural): <i>alle neu<b>en</b> Schüler</i><br><br>Idea clave: si la palabra de delante «ya dice» der/den/dem…, el adjetivo se relaja y pone -e o -en."
        },
        {
          type: "examples",
          title: "Predicativo frente a atributivo",
          items: [
            { de: "Der Kaffee ist <b>heiß</b>.", es: "El café está caliente.", note: "Predicativo (detrás de sein): sin terminación." },
            { de: "Der <b>heiße</b> Kaffee steht auf dem Tisch.", es: "El café caliente está en la mesa.", note: "Atributivo, nominativo masculino: -e." },
            { de: "Die Stadt ist sehr <b>schön</b>.", es: "La ciudad es muy bonita." },
            { de: "Die <b>schöne</b> Stadt hat viele Touristen.", es: "La bonita ciudad tiene muchos turistas." },
            { de: "Die Kinder sind <b>müde</b>.", es: "Los niños están cansados.", note: "Predicativo: tampoco cambia en plural." },
            { de: "Die <b>müden</b> Kinder schlafen schon.", es: "Los niños cansados ya duermen.", note: "Plural: siempre -en después de die." }
          ]
        },
        {
          type: "examples",
          title: "Nominativo, acusativo y dativo",
          items: [
            { de: "Der <b>alte</b> Mann wohnt im Erdgeschoss.", es: "El hombre mayor vive en la planta baja." },
            { de: "Die <b>neue</b> Kollegin heißt Laura.", es: "La nueva compañera se llama Laura." },
            { de: "Das <b>kleine</b> Restaurant ist sehr gut.", es: "El pequeño restaurante es muy bueno." },
            { de: "Ich nehme den <b>blauen</b> Pullover.", es: "Me llevo el jersey azul.", note: "Acusativo masculino: den + -en." },
            { de: "Siehst du die <b>rote</b> Tasche dort?", es: "¿Ves el bolso rojo de allí?", note: "Acusativo femenino = nominativo: -e." },
            { de: "Wir besuchen das <b>historische</b> Zentrum.", es: "Visitamos el centro histórico." },
            { de: "Wir fahren mit dem <b>neuen</b> Auto in den Urlaub.", es: "Nos vamos de vacaciones con el coche nuevo.", note: "Dativo: siempre -en." },
            { de: "Sie wohnt in der <b>großen</b> Wohnung im dritten Stock.", es: "Vive en el piso grande de la tercera planta." },
            { de: "Ich gebe den <b>kleinen</b> Kindern Schokolade.", es: "Doy chocolate a los niños pequeños.", note: "Dativo plural: adjetivo -en y sustantivo -n." },
            { de: "Dieser <b>grüne</b> Tee ist sehr gesund.", es: "Este té verde es muy sano." },
            { de: "Welchen <b>neuen</b> Film möchtest du sehen?", es: "¿Qué película nueva quieres ver?" }
          ]
        },
        {
          type: "tip",
          title: "Truco: la regla de las cinco -e",
          html: "Memoriza solo las <b>cinco casillas con -e</b>: <i>der/die/das</i> en nominativo y <i>die/das</i> en acusativo. Si no estás en una de ellas, pon <b>-en</b> y acertarás.<br><br>Ojo con algunos adjetivos que pierden letras al declinarse: <i>teuer → das teu<b>re</b> Kleid</i>, <i>dunkel → die dunk<b>le</b> Jacke</i>, <i>hoch → der ho<b>he</b> Berg</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Das Auto ist <b>rotes</b>.</i> → ✓ <i>Das Auto ist <b>rot</b>.</i> (detrás de <i>sein</i> no hay terminación)<br>✗ <i>die <b>neue</b> Bücher</i> → ✓ <i>die <b>neuen</b> Bücher</i> (plural: siempre -en)<br>✗ <i>Ich kaufe den <b>neue</b> Mantel.</i> → ✓ <i>den <b>neuen</b> Mantel</i> (acusativo masculino: -en)<br>✗ <i>der Tisch neue</i> → ✓ <i>der neue Tisch</i>: el adjetivo atributivo va <b>siempre delante</b> del sustantivo, nunca detrás como en español."
        }
      ],
      vocab: [
        { de: "neu", es: "nuevo" },
        { de: "alt", es: "viejo, antiguo; mayor (persona)" },
        { de: "jung", es: "joven" },
        { de: "groß", es: "grande; alto (persona)" },
        { de: "klein", es: "pequeño; bajo (persona)" },
        { de: "schön", es: "bonito" },
        { de: "hässlich", es: "feo" },
        { de: "teuer", es: "caro" },
        { de: "billig", es: "barato" },
        { de: "freundlich", es: "amable" },
        { de: "der Pullover", es: "el jersey" },
        { de: "die Tasche", es: "el bolso, la bolsa" },
        { de: "das Kleid", es: "el vestido" },
        { de: "die Farbe", es: "el color" }
      ],
      exercises: [
        { type: "mc", q: "Der ___ Mantel ist sehr teuer.", options: ["neue", "neuen", "neuer"], answer: 0, explain: "Nominativo masculino después de <i>der</i>: es una de las cinco casillas con <b>-e</b>." },
        { type: "fill", q: "Ich kaufe den ___ Pullover. (schwarz)", answers: ["schwarzen"], explain: "Acusativo masculino (<i>den</i>): el adjetivo termina en <b>-en</b>." },
        { type: "fill", q: "Wir wohnen in dem ___ Haus dort. (alt)", answers: ["alten"], explain: "<i>in</i> + dativo (¿dónde?): <i>dem</i> → el adjetivo lleva <b>-en</b>." },
        { type: "fill", q: "Die ___ Lehrerin hilft dem ___ Schüler. (nett / neu)", blanks: [["nette"], ["neuen"]], explain: "<i>Die nette Lehrerin</i>: nominativo femenino → -e. <i>dem neuen Schüler</i>: dativo (helfen + dativo) → -en." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Das Auto ist rotes.", "Das Auto ist rot.", "Das rot Auto ist schnell."], answer: 1, explain: "Detrás de <i>sein</i> el adjetivo es predicativo y no lleva terminación. Delante del sustantivo sí: <i>das rote Auto</i>." },
        { type: "order", q: "Ordena: «La chica simpática vive aquí.»", words: ["Das", "nette", "Mädchen", "wohnt", "hier."], explain: "<i>Mädchen</i> es neutro: <i>das nette Mädchen</i> (nominativo neutro → -e). El verbo va en segunda posición." },
        { type: "match", q: "Relaciona cada grupo con su caso.", pairs: [["mit dem großen Hund", "dativo masculino"], ["die kleine Katze", "nominativo/acusativo femenino"], ["den alten Mann", "acusativo masculino"], ["das kleine Kind", "nominativo/acusativo neutro"], ["mit den neuen Freunden", "dativo plural"]] },
        { type: "translate", q: "Me gusta el vestido rojo.", answers: ["Mir gefällt das rote Kleid.", "Das rote Kleid gefällt mir.", "Ich mag das rote Kleid.", "Das rote Kleid mag ich."], explain: "<i>das Kleid</i> es neutro; como sujeto (nominativo) → <i>das rote Kleid</i>. <i>gefallen</i> lleva dativo: <i>mir</i>." },
        { type: "tf", q: "Después de «die» en plural, el adjetivo atributivo siempre termina en -en.", answer: true, explain: "Correcto: <i>die neuen Bücher, die jungen Leute</i>. En plural siempre -en después del artículo determinado." },
        { type: "fill", q: "Kennst du diesen ___ Film? (neu)", answers: ["neuen"], explain: "<i>diesen</i> = acusativo masculino (como <i>den</i>) → <b>-en</b>." },
        { type: "mc", q: "Ich spreche mit der ___ Verkäuferin.", options: ["freundliche", "freundlichen", "freundlicher"], answer: 1, explain: "<i>mit</i> siempre rige dativo; dativo femenino <i>der</i> → el adjetivo termina en <b>-en</b>." },
        { type: "fill", q: "Das Buch ist sehr ___. (interessant)", answers: ["interessant"], explain: "Detrás de <i>sein</i> el adjetivo es predicativo: sin terminación." },
        { type: "translate", q: "El hombre alto es mi profesor.", answers: ["Der große Mann ist mein Lehrer.", "Der große Mann ist mein Professor."], explain: "Para personas, «alto» = <i>groß</i>. Nominativo masculino: <i>der große Mann</i>." },
        { type: "order", q: "Ordena: «Damos el regalo al niño pequeño.»", words: ["Wir", "geben", "dem", "kleinen", "Kind", "das", "Geschenk."], answers: ["Wir geben das Geschenk dem kleinen Kind."], explain: "Dativo neutro: <i>dem kleinen Kind</i> (-en). Normalmente el dativo va antes que el acusativo cuando ambos son sustantivos." }
      ]
    },
    {
      id: "a2-2-g02",
      section: "grammar",
      title: "Declinación del adjetivo II: después de ein/kein/posesivo y sin artículo",
      summary: "ein neuer Tisch, ein neues Buch, frischer Kaffee: cuando el artículo no muestra el género, lo muestra el adjetivo.",
      theory: [
        {
          type: "text",
          title: "Paso 1: el artículo indeterminado «no habla» en tres casillas",
          html: "Con <i>ein, kein</i> y los posesivos (<i>mein, dein, sein, ihr, unser, euer, Ihr</i>) hay un problema: en tres casillas el artículo <b>no tiene terminación</b> y no sabemos el género:<br>• nominativo masculino: <i>ein</i> Tisch<br>• nominativo neutro: <i>ein</i> Buch<br>• acusativo neutro: <i>ein</i> Buch<br><br>En esas casillas el adjetivo hace el trabajo y toma la letra del artículo determinado que «falta»:<br>• <i>der</i> Tisch → ein neu<b>er</b> Tisch<br>• <i>das</i> Buch → ein neu<b>es</b> Buch<br><br>En el resto de casillas todo es igual que en la lección anterior: <b>-e</b> en nominativo/acusativo femenino y <b>-en</b> en todo lo demás."
        },
        {
          type: "table",
          title: "Tabla: ein / kein / mein + adjetivo",
          headers: ["Caso", "Masculino", "Femenino", "Neutro", "Plural (kein/mein)"],
          rows: [
            ["Nominativo", "ein neu<b>er</b> Tisch", "eine neu<b>e</b> Lampe", "ein neu<b>es</b> Buch", "keine neu<b>en</b> Bücher"],
            ["Acusativo", "einen neu<b>en</b> Tisch", "eine neu<b>e</b> Lampe", "ein neu<b>es</b> Buch", "keine neu<b>en</b> Bücher"],
            ["Dativo", "einem neu<b>en</b> Tisch", "einer neu<b>en</b> Lampe", "einem neu<b>en</b> Buch", "keinen neu<b>en</b> Büchern"]
          ],
          note: "<i>ein</i> no tiene plural; en plural usamos <i>kein</i> o un posesivo: <i>meine neuen Bücher</i>. Plural sin artículo → ver tabla siguiente."
        },
        {
          type: "text",
          title: "Paso 2: sin artículo, el adjetivo hace todo el trabajo",
          html: "A veces no hay ningún artículo: con sustantivos incontables (<i>Kaffee, Wasser, Milch, Brot</i>), con plurales sin artículo, después de números (<i>zwei, drei</i>) y de <i>viele, einige, wenige</i>, y en fórmulas como <i>Liebe Grüße</i>.<br><br>Entonces el adjetivo toma la <b>terminación del artículo determinado</b>:<br>• (der) Kaffee → gut<b>er</b> Kaffee<br>• (den) Kaffee → gut<b>en</b> Kaffee<br>• (dem) Kaffee → mit gut<b>em</b> Kaffee<br>• (das) Wasser → kalt<b>es</b> Wasser<br>• (der) Milch (dativo femenino) → mit frisch<b>er</b> Milch<br>• (die) Brötchen → frisch<b>e</b> Brötchen<br><br>Es como si el artículo se «pegara» al final del adjetivo."
        },
        {
          type: "table",
          title: "Tabla: adjetivo sin artículo",
          headers: ["Caso", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["Nominativo", "gut<b>er</b> Kaffee", "frisch<b>e</b> Milch", "kalt<b>es</b> Wasser", "frisch<b>e</b> Brötchen"],
            ["Acusativo", "gut<b>en</b> Kaffee", "frisch<b>e</b> Milch", "kalt<b>es</b> Wasser", "frisch<b>e</b> Brötchen"],
            ["Dativo", "gut<b>em</b> Kaffee", "frisch<b>er</b> Milch", "kalt<b>em</b> Wasser", "frisch<b>en</b> Brötchen"]
          ]
        },
        {
          type: "table",
          title: "Tabla resumen completa (Nom. / Acus. / Dat.)",
          headers: ["Delante del adjetivo", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["der / dieser / welcher / jeder", "-e / -en / -en", "-e / -e / -en", "-e / -e / -en", "-en / -en / -en"],
            ["ein / kein / mein…", "-er / -en / -en", "-e / -e / -en", "-es / -es / -en", "-en / -en / -en"],
            ["sin artículo", "-er / -en / -em", "-e / -e / -er", "-es / -es / -em", "-e / -e / -en"]
          ],
          note: "Lee cada casilla así: nominativo / acusativo / dativo. Por ejemplo, masculino con ein: ein neuer (Nom.) / einen neuen (Acus.) / einem neuen (Dat.)."
        },
        {
          type: "examples",
          title: "Con ein, kein y posesivos",
          items: [
            { de: "Das ist ein <b>guter</b> Film.", es: "Es una buena película.", note: "Nominativo masculino con ein: -er (como der)." },
            { de: "Ich habe einen <b>neuen</b> Job.", es: "Tengo un trabajo nuevo." },
            { de: "Sie trägt eine <b>elegante</b> Bluse.", es: "Lleva una blusa elegante." },
            { de: "Wir haben ein <b>großes</b> Problem.", es: "Tenemos un gran problema.", note: "Acusativo neutro con ein: -es (como das)." },
            { de: "Mein <b>bester</b> Freund wohnt in Hamburg.", es: "Mi mejor amigo vive en Hamburgo." },
            { de: "Er wohnt mit seiner <b>kleinen</b> Schwester zusammen.", es: "Vive con su hermana pequeña." },
            { de: "Wir haben leider keine <b>freien</b> Zimmer mehr.", es: "Lo siento, ya no tenemos habitaciones libres." },
            { de: "Ich schreibe meinem <b>alten</b> Lehrer eine E-Mail.", es: "Escribo un correo a mi antiguo profesor." },
            { de: "Das ist kein <b>schlechtes</b> Angebot.", es: "No es una mala oferta." }
          ]
        },
        {
          type: "examples",
          title: "Sin artículo",
          items: [
            { de: "<b>Frischer</b> Fisch ist hier sehr teuer.", es: "El pescado fresco es muy caro aquí." },
            { de: "Ich trinke gern <b>schwarzen</b> Kaffee.", es: "Me gusta beber café solo.", note: "Acusativo masculino sin artículo: -en." },
            { de: "<b>Kaltes</b> Wasser, bitte!", es: "¡Agua fría, por favor!" },
            { de: "Wir kochen mit <b>frischem</b> Gemüse.", es: "Cocinamos con verdura fresca.", note: "Dativo neutro sin artículo: -em (como dem)." },
            { de: "Ich esse Brot mit <b>frischer</b> Butter.", es: "Como pan con mantequilla fresca.", note: "Dativo femenino sin artículo: -er (como der)." },
            { de: "In der Stadt gibt es viele <b>interessante</b> Museen.", es: "En la ciudad hay muchos museos interesantes." },
            { de: "Zwei <b>große</b> Pizzen, bitte.", es: "Dos pizzas grandes, por favor." },
            { de: "<b>Liebe</b> Grüße aus Berlin!", es: "¡Muchos saludos desde Berlín!", note: "Fórmula fija al final de mensajes informales." },
            { de: "<b>Lieber</b> Thomas, <b>liebe</b> Anna, …", es: "Querido Thomas, querida Anna…", note: "Saludo: Lieber + hombre, Liebe + mujer." }
          ]
        },
        {
          type: "tip",
          title: "Tres trucos para no perderte",
          html: "1. <b>«Si el artículo no habla, habla el adjetivo»</b>: <i>ein</i> sin terminación → el adjetivo pone -er (masc.) o -es (neutro).<br>2. <b>El acusativo masculino siempre termina en -en</b>: <i>den neuen, einen neuen, guten Kaffee</i>.<br>3. <b>En dativo casi siempre -en</b>. Solo sin artículo verás -em / -er: <i>mit frischem Gemüse, mit frischer Milch</i>.<br><br>Si hay dos adjetivos, ambos llevan la misma terminación: <i>ein großer schwarzer Hund</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Ich habe ein <b>neue</b> Handy.</i> → ✓ <i>ein <b>neues</b> Handy</i><br>✗ <i>Mein <b>beste</b> Freund heißt Leo.</i> → ✓ <i>Mein <b>bester</b> Freund</i><br>✗ <i>Ich trinke <b>kalte</b> Wasser.</i> → ✓ <i><b>kaltes</b> Wasser</i> (sin artículo, neutro: -es)<br>✗ <i>Sehr <b>geehrte</b> Herr Braun</i> → ✓ <i>Sehr <b>geehrter</b> Herr Braun</i> (pero <i>Sehr geehrte Frau Braun</i>)."
        }
      ],
      vocab: [
        { de: "frisch", es: "fresco" },
        { de: "kalt", es: "frío" },
        { de: "warm", es: "caliente, templado" },
        { de: "schwarz", es: "negro" },
        { de: "elegant", es: "elegante" },
        { de: "gemütlich", es: "acogedor, cómodo" },
        { de: "das Angebot", es: "la oferta" },
        { de: "die Bluse", es: "la blusa" },
        { de: "das Gemüse", es: "la verdura" },
        { de: "die Butter", es: "la mantequilla" },
        { de: "das Problem", es: "el problema" },
        { de: "frei", es: "libre" }
      ],
      exercises: [
        { type: "mc", q: "Das ist ein ___ Auto.", options: ["neue", "neuer", "neues"], answer: 2, explain: "<i>das Auto</i> es neutro. Con <i>ein</i> el adjetivo toma la señal de <i>das</i>: <b>-es</b>." },
        { type: "fill", q: "Ich suche einen ___ Job. (gut)", answers: ["guten"], explain: "Acusativo masculino (<i>einen</i>): siempre <b>-en</b>." },
        { type: "fill", q: "Mein ___ Bruder heißt Paul. (klein)", answers: ["kleiner"], explain: "Nominativo masculino con posesivo: <i>mein</i> no muestra el género, así que el adjetivo pone <b>-er</b>." },
        { type: "fill", q: "Wir trinken jeden Tag ___ Tee. (grün)", answers: ["grünen"], explain: "Sin artículo, acusativo masculino (<i>den</i> Tee) → <b>grünen</b> Tee." },
        { type: "fill", q: "Sie hat eine ___ Wohnung mit einem ___ Balkon. (schön / groß)", blanks: [["schöne"], ["großen"]], explain: "<i>eine schöne Wohnung</i>: acusativo femenino → -e. <i>mit einem großen Balkon</i>: dativo → -en." },
        { type: "mc", q: "Ich wohne in einer ___ Stadt.", options: ["kleine", "kleinen", "kleiner"], answer: 1, explain: "<i>in einer</i> = dativo femenino (¿dónde?). Con artículo, en dativo siempre <b>-en</b>." },
        { type: "match", q: "Completa con la forma correcta del adjetivo.", pairs: [["ein ___ Tag (schön)", "schöner"], ["eine ___ Idee (gut)", "gute"], ["ein ___ Haus (alt)", "altes"], ["mit ___ Wein (rot)", "rotem"], ["keine ___ Probleme (groß)", "großen"]] },
        { type: "tf", q: "En «mit frischem Gemüse» el adjetivo termina en -em porque no hay artículo y Gemüse es neutro en dativo.", answer: true, explain: "Correcto: sin artículo el adjetivo toma la terminación de <i>dem</i> → <i>frisch<b>em</b></i>." },
        { type: "order", q: "Ordena: «Tengo un perro negro grande.»", words: ["Ich", "habe", "einen", "großen", "schwarzen", "Hund."], answers: ["Ich habe einen schwarzen großen Hund."], explain: "Acusativo masculino: los dos adjetivos llevan <b>-en</b>. En alemán ambos van delante del sustantivo." },
        { type: "translate", q: "Es un buen libro.", answers: ["Das ist ein gutes Buch.", "Es ist ein gutes Buch."], explain: "<i>das Buch</i> es neutro → <i>ein gut<b>es</b> Buch</i>." },
        { type: "translate", q: "Bebo café caliente.", answers: ["Ich trinke heißen Kaffee.", "Ich trinke warmen Kaffee."], explain: "Sin artículo y en acusativo masculino: <i>heiß<b>en</b> Kaffee</i>." },
        { type: "mc", q: "¿Cómo empiezas un correo formal a un señor?", options: ["Sehr geehrte Herr Müller,", "Sehr geehrter Herr Müller,", "Sehr geehrten Herr Müller,"], answer: 1, explain: "Sin artículo, nominativo masculino → <b>-er</b>: <i>Sehr geehrter Herr</i>. Para una mujer: <i>Sehr geehrte Frau</i>." },
        { type: "fill", q: "Das ist kein ___ Wetter für einen Ausflug. (gut)", answers: ["gutes"], explain: "<i>das Wetter</i> es neutro; <i>kein</i> no muestra el género → <i>kein gut<b>es</b> Wetter</i>." },
        { type: "fill", q: "Ich gebe meiner ___ Freundin ein Buch. (neu)", answers: ["neuen"], explain: "<i>meiner</i> = dativo femenino. Con artículo/posesivo, en dativo siempre <b>-en</b>." }
      ]
    },
    {
      id: "a2-2-g03",
      section: "grammar",
      title: "Comparativo y superlativo",
      summary: "schnell – schneller – am schnellsten; größer als, so groß wie; der höchste Berg.",
      theory: [
        {
          type: "text",
          title: "Paso 1: el comparativo se forma con -er",
          html: "En español decimos <i>más rápido que</i>. En alemán <b>no se usa «mehr»</b> con adjetivos: se añade <b>-er</b> al adjetivo y se usa <b>als</b> (= que):<br><br>• <i>schnell → schnell<b>er</b>: Der Zug ist schneller <b>als</b> der Bus.</i><br>• <i>billig → billig<b>er</b>: Das Fahrrad ist billiger <b>als</b> das Auto.</i><br><br>Muchos adjetivos cortos con <b>a, o, u</b> ponen Umlaut: <i>alt → <b>ä</b>lter, jung → j<b>ü</b>nger, groß → gr<b>ö</b>ßer, warm → w<b>ä</b>rmer, kalt → k<b>ä</b>lter, kurz → k<b>ü</b>rzer, lang → l<b>ä</b>nger, oft → <b>ö</b>fter</i>.<br>Los acabados en <i>-er / -el</i> pierden la <i>e</i>: <i>teuer → teu<b>rer</b>, dunkel → dunk<b>ler</b></i>."
        },
        {
          type: "text",
          title: "Paso 2: el superlativo con am …-sten",
          html: "Para decir <i>lo más…</i> (detrás del verbo o como adverbio) se usa <b>am + adjetivo + -sten</b>:<br>• <i>Der Zug ist schnell, das Flugzeug ist <b>am schnellsten</b>.</i><br>• <i>Ich schwimme <b>am liebsten</b> im Meer.</i><br><br>Si el adjetivo termina en <b>-d, -t, -s, -ß, -z, -sch</b> se añade una <b>e</b>: <i>alt → am ält<b>esten</b>, kurz → am kürz<b>esten</b>, heiß → am heiß<b>esten</b></i>. Excepción: <i>groß → am größten</i>."
        },
        {
          type: "table",
          title: "Formas regulares e irregulares",
          headers: ["Positivo", "Comparativo", "Superlativo", "Español"],
          rows: [
            ["klein", "kleiner", "am kleinsten", "pequeño"],
            ["schnell", "schneller", "am schnellsten", "rápido"],
            ["alt", "älter", "am ältesten", "viejo"],
            ["jung", "jünger", "am jüngsten", "joven"],
            ["groß", "größer", "am größten", "grande"],
            ["warm", "wärmer", "am wärmsten", "cálido"],
            ["teuer", "teurer", "am teuersten", "caro"],
            ["<b>gut</b>", "<b>besser</b>", "<b>am besten</b>", "bueno / bien"],
            ["<b>viel</b>", "<b>mehr</b>", "<b>am meisten</b>", "mucho"],
            ["<b>gern</b>", "<b>lieber</b>", "<b>am liebsten</b>", "con gusto"],
            ["<b>hoch</b>", "<b>höher</b>", "<b>am höchsten</b>", "alto"],
            ["<b>nah</b>", "<b>näher</b>", "<b>am nächsten</b>", "cerca"]
          ],
          note: "Las cinco formas en negrita son irregulares: apréndelas de memoria. <i>mehr</i> no cambia nunca: <i>mehr Zeit, mehr Geld, mehr Leute</i>."
        },
        {
          type: "text",
          title: "Paso 3: als, so … wie, genauso … wie",
          html: "• Desigualdad: comparativo + <b>als</b>: <i>Ich bin älter <b>als</b> du.</i><br>• Igualdad: <b>so</b> + adjetivo + <b>wie</b> o <b>genauso</b> + adjetivo + <b>wie</b>: <i>Anna ist <b>genauso</b> groß <b>wie</b> ihre Mutter.</i><br>• Igualdad negada: <b>nicht so</b> … <b>wie</b>: <i>Das Dorf ist <b>nicht so</b> laut <b>wie</b> die Stadt.</i><br><br>Truco: <b>als</b> va con <b>comparativo</b> (-er); <b>wie</b> va con el <b>adjetivo normal</b>."
        },
        {
          type: "text",
          title: "Paso 4: comparativo y superlativo delante del sustantivo",
          html: "Si el comparativo o el superlativo van delante del sustantivo, <b>se declinan como cualquier adjetivo</b> (lecciones anteriores) y el superlativo pierde el <i>am</i>:<br>• <i>Wir suchen eine größer<b>e</b> Wohnung.</i> (una casa más grande)<br>• <i>Haben Sie einen billiger<b>en</b> Laptop?</i><br>• <i>Das ist <b>der</b> höchst<b>e</b> Berg in Deutschland.</i><br>• <i>Mein best<b>er</b> Freund heißt Jan.</i><br><br>Construcción útil: <b>immer + comparativo</b> = cada vez más: <i>Es wird immer kälter.</i> (Hace cada vez más frío.)"
        },
        {
          type: "examples",
          title: "Comparar: als y wie",
          items: [
            { de: "Mein Bruder ist <b>älter als</b> ich.", es: "Mi hermano es mayor que yo." },
            { de: "Der Zug ist <b>schneller als</b> der Bus.", es: "El tren es más rápido que el autobús." },
            { de: "Im Sommer ist es in Sevilla <b>wärmer als</b> in Hamburg.", es: "En verano hace más calor en Sevilla que en Hamburgo." },
            { de: "Ich trinke <b>lieber</b> Tee <b>als</b> Kaffee.", es: "Prefiero el té al café.", note: "gern → lieber: para expresar preferencias." },
            { de: "Heute habe ich <b>mehr</b> Zeit <b>als</b> gestern.", es: "Hoy tengo más tiempo que ayer." },
            { de: "Anna ist <b>genauso groß wie</b> ihre Mutter.", es: "Anna es igual de alta que su madre." },
            { de: "Das Dorf ist <b>nicht so laut wie</b> die Stadt.", es: "El pueblo no es tan ruidoso como la ciudad." },
            { de: "Die neue Wohnung ist <b>teurer als</b> die alte.", es: "El piso nuevo es más caro que el antiguo." }
          ]
        },
        {
          type: "examples",
          title: "Superlativo y formas atributivas",
          items: [
            { de: "Im Januar ist es hier <b>am kältesten</b>.", es: "En enero es cuando más frío hace aquí." },
            { de: "Wer läuft <b>am schnellsten</b>?", es: "¿Quién corre más rápido?" },
            { de: "Ich esse <b>am liebsten</b> Pizza.", es: "Lo que más me gusta comer es pizza." },
            { de: "Die Zugspitze ist <b>der höchste</b> Berg in Deutschland.", es: "La Zugspitze es la montaña más alta de Alemania." },
            { de: "Das ist <b>die beste</b> Idee!", es: "¡Es la mejor idea!" },
            { de: "Berlin ist <b>die größte</b> Stadt in Deutschland.", es: "Berlín es la ciudad más grande de Alemania." },
            { de: "Wir suchen eine <b>größere</b> Wohnung.", es: "Buscamos un piso más grande." },
            { de: "Haben Sie auch einen <b>billigeren</b> Laptop?", es: "¿Tiene también un portátil más barato?" },
            { de: "Mein <b>jüngerer</b> Bruder studiert in Köln.", es: "Mi hermano menor estudia en Colonia." },
            { de: "Das Wetter wird <b>immer besser</b>.", es: "El tiempo es cada vez mejor." }
          ]
        },
        {
          type: "tip",
          title: "gern, lieber, am liebsten: tus preferencias",
          html: "Para hablar de gustos y preferencias este trío es oro:<br><i>Ich trinke <b>gern</b> Tee, <b>lieber</b> Kaffee und <b>am liebsten</b> Kakao.</i><br>(Me gusta el té, prefiero el café y lo que más me gusta es el cacao.)<br><br>Y para el examen: <i>Was machst du am liebsten?</i> es una pregunta típica."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Madrid ist <b>mehr groß</b> als Bilbao.</i> → ✓ <i>Madrid ist <b>größer</b> als Bilbao.</i><br>✗ <i>Ich bin größer <b>wie</b> du.</i> (coloquial, incorrecto en el examen) → ✓ <i>größer <b>als</b> du</i><br>✗ <i>Er ist <b>der mehr gut</b>.</i> → ✓ <i>Er ist <b>der beste</b>.</i> / <i>Er ist <b>am besten</b>.</i><br>✗ <i>der <b>am höchsten</b> Berg</i> → ✓ <i>der <b>höchste</b> Berg</i> (delante del sustantivo, sin <i>am</i>)."
        }
      ],
      vocab: [
        { de: "schnell", es: "rápido" },
        { de: "langsam", es: "lento" },
        { de: "laut", es: "ruidoso, alto (volumen)" },
        { de: "leise", es: "silencioso, bajo (volumen)" },
        { de: "bequem", es: "cómodo" },
        { de: "praktisch", es: "práctico" },
        { de: "hoch", es: "alto (cosas)" },
        { de: "nah", es: "cerca" },
        { de: "weit", es: "lejos" },
        { de: "als", es: "que (en comparaciones)" },
        { de: "genauso … wie", es: "igual de … que" },
        { de: "immer besser", es: "cada vez mejor" }
      ],
      exercises: [
        { type: "mc", q: "Ein Fahrrad ist ___ als ein Auto.", options: ["billiger", "billig", "mehr billig"], answer: 0, explain: "Comparativo = adjetivo + <b>-er</b> + <i>als</i>. Nunca <i>mehr</i> + adjetivo." },
        { type: "fill", q: "Mein Vater ist ___ als meine Mutter. (alt)", answers: ["älter"], explain: "<i>alt</i> es corto con <i>a</i>: lleva Umlaut → <b>älter</b>." },
        { type: "fill", q: "Im Juli ist es ___ als im April. (warm)", answers: ["wärmer"], explain: "<i>warm → wärmer</i> (con Umlaut)." },
        { type: "mc", q: "Ich finde Hamburg genauso schön ___ Berlin.", options: ["als", "wie", "dann"], answer: 1, explain: "Igualdad: <i>genauso / so</i> + adjetivo + <b>wie</b>. <i>als</i> solo con comparativo." },
        { type: "fill", q: "Ich trinke gern Wasser, aber am ___ trinke ich Saft. (gern)", answers: ["liebsten"], explain: "<i>gern – lieber – am liebsten</i> es irregular." },
        { type: "match", q: "Relaciona cada adjetivo con su comparativo y superlativo.", pairs: [["gut", "besser – am besten"], ["viel", "mehr – am meisten"], ["hoch", "höher – am höchsten"], ["nah", "näher – am nächsten"], ["gern", "lieber – am liebsten"]] },
        { type: "tf", q: "«Mehr schön» es la forma correcta del comparativo de «schön».", answer: false, explain: "Falso. El comparativo es <i>schöner</i>. <i>mehr</i> se usa con sustantivos: <i>mehr Zeit</i>." },
        { type: "order", q: "Ordena: «Mi hermana es más joven que yo.»", words: ["Meine", "Schwester", "ist", "jünger", "als", "ich."], explain: "<i>jung → jünger</i> + <i>als</i>. Después de <i>als</i> va el nominativo: <i>als ich</i>." },
        { type: "translate", q: "Madrid es más grande que Sevilla.", answers: ["Madrid ist größer als Sevilla."], explain: "<i>groß → größer</i> + <i>als</i>." },
        { type: "translate", q: "Mi piso no es tan grande como tu piso.", answers: ["Meine Wohnung ist nicht so groß wie deine Wohnung.", "Meine Wohnung ist nicht so groß wie deine."], explain: "Igualdad negada: <i>nicht so</i> + adjetivo + <i>wie</i>." },
        { type: "fill", q: "Der Großglockner ist der ___ Berg in Österreich. (hoch)", answers: ["höchste"], explain: "Superlativo atributivo: sin <i>am</i> y con terminación. Nominativo masculino con <i>der</i> → <b>höchste</b>." },
        { type: "fill", q: "Das Hotel ist zu teuer. Wir suchen ein ___ Hotel. (billig, en comparativo)", answers: ["billigeres"], explain: "Comparativo delante del sustantivo: <i>billiger</i> + terminación. Acusativo neutro con <i>ein</i> → <b>billigeres</b>." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Paul ist der größer Schüler.", "Paul ist der größte Schüler.", "Paul ist am größte Schüler."], answer: 1, explain: "Delante del sustantivo: <i>der größte Schüler</i> (sin <i>am</i>). También se puede decir <i>Paul ist am größten.</i>" },
        { type: "fill", q: "Von allen Städten gefällt mir Wien am ___. (gut)", answers: ["besten"], explain: "<i>gut – besser – am besten</i>." }
      ]
    },
    {
      id: "a2-2-g04",
      section: "grammar",
      title: "Verbos reflexivos: mich/mir, dich/dir, sich",
      summary: "Ich wasche mich, pero Ich wasche mir die Hände: el pronombre reflexivo en acusativo y en dativo.",
      theory: [
        {
          type: "text",
          title: "Paso 1: ¿qué es un verbo reflexivo?",
          html: "Igual que en español (<i>me lavo, te alegras, se sienta</i>), un verbo reflexivo lleva un pronombre que se refiere al <b>mismo sujeto</b>: <i>Ich wasche <b>mich</b>.</i> (Me lavo.)<br><br>Los pronombres reflexivos son casi iguales a los pronombres personales en acusativo y dativo que ya conoces. La única forma nueva es <b>sich</b>, que se usa para <b>er, sie, es, sie (plural) y Sie (usted)</b>."
        },
        {
          type: "table",
          title: "Pronombres reflexivos",
          headers: ["Sujeto", "Acusativo", "Dativo", "Ejemplo"],
          rows: [
            ["ich", "mich", "mir", "Ich freue <b>mich</b>. / Ich wasche <b>mir</b> die Hände."],
            ["du", "dich", "dir", "Du freust <b>dich</b>. / Du wäschst <b>dir</b> die Hände."],
            ["er / sie / es", "sich", "sich", "Er freut <b>sich</b>. / Sie wäscht <b>sich</b> die Hände."],
            ["wir", "uns", "uns", "Wir freuen <b>uns</b>."],
            ["ihr", "euch", "euch", "Ihr freut <b>euch</b>."],
            ["sie / Sie", "sich", "sich", "Sie freuen <b>sich</b>."]
          ],
          note: "Solo ich y du tienen formas distintas en acusativo y dativo. ¡Ojo! sich se escribe siempre en minúscula, también con Sie (usted)."
        },
        {
          type: "text",
          title: "Paso 2: ¿acusativo (mich) o dativo (mir)?",
          html: "La regla es sencilla:<br>• Si en la frase <b>no hay otro objeto</b> en acusativo → pronombre en <b>acusativo</b>: <i>Ich wasche <b>mich</b>. Ich ziehe <b>mich</b> an.</i><br>• Si <b>ya hay un objeto en acusativo</b> (una parte del cuerpo, una prenda, <i>etwas</i>…) → pronombre en <b>dativo</b>: <i>Ich wasche <b>mir</b> die Hände. Ich ziehe <b>mir</b> eine Jacke an.</i><br><br>Compara con el español: <i>me lavo</i> / <i>me lavo las manos</i>. En español el pronombre no cambia; en alemán sí (en ich y du)."
        },
        {
          type: "table",
          title: "Verbos reflexivos frecuentes",
          headers: ["Verbo", "Español", "Ejemplo"],
          rows: [
            ["sich freuen (auf/über)", "alegrarse", "Ich freue mich auf das Wochenende."],
            ["sich interessieren (für)", "interesarse", "Interessierst du dich für Musik?"],
            ["sich treffen (mit)", "quedar, verse", "Wir treffen uns um acht."],
            ["sich beeilen", "darse prisa", "Beeil dich!"],
            ["sich erholen", "descansar, recuperarse", "Im Urlaub erhole ich mich."],
            ["sich erkälten", "resfriarse", "Ich habe mich erkältet."],
            ["sich fühlen", "sentirse", "Wie fühlst du dich?"],
            ["sich setzen", "sentarse", "Setzen Sie sich bitte!"],
            ["sich ärgern (über)", "enfadarse", "Er ärgert sich über den Stau."],
            ["sich anziehen / ausziehen", "vestirse / desvestirse", "Ich ziehe mich an."],
            ["sich (D) etwas wünschen", "desear algo", "Ich wünsche mir ein Fahrrad."],
            ["sich (D) die Zähne putzen", "lavarse los dientes", "Ich putze mir die Zähne."]
          ]
        },
        {
          type: "text",
          title: "Paso 3: la posición del pronombre",
          html: "• El pronombre va <b>justo detrás del verbo conjugado</b>: <i>Ich freue <b>mich</b> sehr.</i><br>• Con inversión, si el sujeto es un pronombre, va detrás del sujeto: <i>Morgen treffen <b>wir uns</b>.</i><br>• Si el sujeto es un sustantivo, el reflexivo suele ir antes: <i>Heute freut <b>sich</b> meine Mutter.</i><br>• Con verbos modales y en Perfekt el infinitivo/participio va al final: <i>Ich muss <b>mich</b> beeilen. Ich habe <b>mich</b> erkältet.</i> (Perfekt siempre con <b>haben</b>).<br>• En imperativo: <i>Beeil <b>dich</b>! Beeilt <b>euch</b>! Beeilen Sie <b>sich</b>!</i>"
        },
        {
          type: "examples",
          title: "Pronombre en acusativo",
          items: [
            { de: "Ich wasche <b>mich</b> jeden Morgen.", es: "Me lavo todas las mañanas." },
            { de: "Freust du <b>dich</b> auf die Ferien?", es: "¿Te alegras de que lleguen las vacaciones?" },
            { de: "Wir treffen <b>uns</b> um acht vor dem Kino.", es: "Quedamos a las ocho delante del cine.", note: "Aquí sich treffen es recíproco: «nos vemos el uno al otro»." },
            { de: "Interessiert ihr <b>euch</b> für Musik?", es: "¿Os interesa la música?" },
            { de: "Mein Opa fühlt <b>sich</b> heute nicht gut.", es: "Mi abuelo no se siente bien hoy." },
            { de: "Beeil <b>dich</b>, der Bus kommt!", es: "¡Date prisa, que viene el autobús!" },
            { de: "Setzen Sie <b>sich</b> bitte!", es: "¡Siéntese, por favor!" },
            { de: "Ich habe <b>mich</b> erkältet.", es: "Me he resfriado.", note: "Perfekt de los reflexivos: siempre con haben." },
            { de: "Im Urlaub haben wir <b>uns</b> gut erholt.", es: "En vacaciones descansamos mucho." }
          ]
        },
        {
          type: "examples",
          title: "Pronombre en dativo (hay otro objeto)",
          items: [
            { de: "Ich wasche <b>mir</b> die Hände.", es: "Me lavo las manos.", note: "die Hände es el objeto en acusativo → mir." },
            { de: "Putzt du <b>dir</b> die Zähne?", es: "¿Te lavas los dientes?" },
            { de: "Ich ziehe <b>mich</b> an. – Ich ziehe <b>mir</b> eine Jacke an.", es: "Me visto. – Me pongo una chaqueta." },
            { de: "Was wünschst du <b>dir</b> zum Geburtstag?", es: "¿Qué quieres para tu cumpleaños?" },
            { de: "Ich kaufe <b>mir</b> ein neues Fahrrad.", es: "Me compro una bici nueva.", note: "Aquí el reflexivo es opcional, como en español." },
            { de: "Kannst du <b>dir</b> das vorstellen?", es: "¿Te lo puedes imaginar?", note: "sich (D) etwas vorstellen = imaginarse algo." },
            { de: "Wir sehen <b>uns</b> heute Abend einen Film an.", es: "Esta noche vemos una película.", note: "uns es dativo (el acusativo es einen Film), pero la forma es igual." },
            { de: "Sie kämmt <b>sich</b> die Haare.", es: "Se peina el pelo." }
          ]
        },
        {
          type: "tip",
          title: "Truco: solo cambian ich y du",
          html: "Para saber si es <i>mich</i> o <i>mir</i>, pregúntate: <b>¿hay otra cosa que lavo, me pongo, me compro…?</b><br>• No → <i>mich / dich</i>.<br>• Sí → <i>mir / dir</i>.<br>Con todas las demás personas (sich, uns, euch) la forma es la misma, así que no puedes equivocarte."
        },
        {
          type: "warning",
          title: "Reflexivo en español, ¡pero no en alemán! (y al revés)",
          html: "Muchos verbos que en español son reflexivos <b>no lo son</b> en alemán:<br>• levantarse → <i>aufstehen</i>: ✗ <i>Ich stehe mich auf.</i> ✓ <i>Ich stehe um 7 auf.</i><br>• llamarse → <i>heißen</i>: ✗ <i>Ich heiße mich…</i> ✓ <i>Ich heiße Ana.</i><br>• quedarse → <i>bleiben</i>; irse → <i>(weg)gehen</i>; dormirse → <i>einschlafen</i>.<br><br>Y algunos son reflexivos en alemán pero no en español: <i>sich beeilen</i> (darse prisa), <i>sich erholen</i> (descansar), <i>sich bedanken</i> (dar las gracias)."
        }
      ],
      vocab: [
        { de: "sich freuen", es: "alegrarse" },
        { de: "sich interessieren für", es: "interesarse por" },
        { de: "sich treffen", es: "quedar, encontrarse" },
        { de: "sich waschen", es: "lavarse" },
        { de: "sich anziehen", es: "vestirse" },
        { de: "sich beeilen", es: "darse prisa" },
        { de: "sich erholen", es: "descansar, recuperarse" },
        { de: "sich erkälten", es: "resfriarse" },
        { de: "sich fühlen", es: "sentirse" },
        { de: "sich setzen", es: "sentarse" },
        { de: "sich ärgern", es: "enfadarse" },
        { de: "sich die Zähne putzen", es: "lavarse los dientes" },
        { de: "sich etwas wünschen", es: "desear algo" },
        { de: "aufstehen", es: "levantarse (¡no reflexivo!)" }
      ],
      exercises: [
        { type: "mc", q: "Ich freue ___ auf das Wochenende.", options: ["mich", "mir", "sich"], answer: 0, explain: "No hay otro objeto en acusativo → pronombre en acusativo: <b>mich</b>." },
        { type: "fill", q: "Wir treffen ___ heute Abend im Café.", answers: ["uns"], explain: "Con <i>wir</i> el reflexivo es <b>uns</b> (igual en acusativo y dativo)." },
        { type: "fill", q: "Ich putze ___ die Zähne.", answers: ["mir"], explain: "Ya hay un objeto en acusativo (<i>die Zähne</i>) → reflexivo en dativo: <b>mir</b>." },
        { type: "mc", q: "Du wäschst ___ die Haare.", options: ["dich", "dir", "sich"], answer: 1, explain: "<i>die Haare</i> es el objeto en acusativo → dativo: <b>dir</b>." },
        { type: "fill", q: "Interessiert ihr ___ für Fußball?", answers: ["euch"], explain: "Con <i>ihr</i> el reflexivo es <b>euch</b>." },
        { type: "fill", q: "Peter fühlt ___ heute nicht gut.", answers: ["sich"], explain: "Tercera persona (er/sie/es) → <b>sich</b>." },
        { type: "order", q: "Ordena: «Mañana nos vemos en la estación.»", words: ["Morgen", "treffen", "wir", "uns", "am", "Bahnhof."], answers: ["Wir treffen uns morgen am Bahnhof."], explain: "Con inversión (<i>Morgen</i> en primera posición) el sujeto va tras el verbo y el reflexivo detrás: <i>treffen wir uns</i>." },
        { type: "tf", q: "«Levantarse» se traduce con un verbo reflexivo en alemán.", answer: false, explain: "Falso: «levantarse» = <i>aufstehen</i>, sin pronombre: <i>Ich stehe um sieben Uhr auf.</i>" },
        { type: "translate", q: "Me pongo el abrigo.", answers: ["Ich ziehe mir den Mantel an."], explain: "Hay objeto en acusativo (<i>den Mantel</i>) → <i>mir</i>. <i>anziehen</i> es separable: <i>an</i> va al final." },
        { type: "translate", q: "¿Te interesa el arte?", answers: ["Interessierst du dich für Kunst?"], explain: "<i>sich interessieren für</i> + acusativo. Con du: <i>dich</i>." },
        { type: "match", q: "Relaciona el verbo español con su equivalente alemán.", pairs: [["levantarse", "aufstehen"], ["llamarse", "heißen"], ["quedarse", "bleiben"], ["alegrarse", "sich freuen"], ["darse prisa", "sich beeilen"], ["resfriarse", "sich erkälten"]] },
        { type: "fill", q: "Setzen Sie ___ bitte!", answers: ["sich"], explain: "Con <i>Sie</i> (usted) el reflexivo es <b>sich</b>, en minúscula." },
        { type: "mc", q: "Gestern ___ ich mich erkältet.", options: ["habe", "bin", "werde"], answer: 0, explain: "Los verbos reflexivos forman el Perfekt siempre con <b>haben</b>." },
        { type: "fill", q: "Ich wünsche ___ ein neues Handy zum Geburtstag.", answers: ["mir"], explain: "<i>sich etwas wünschen</i>: el objeto es <i>ein neues Handy</i> (acusativo) → <b>mir</b>." }
      ]
    },
    {
      id: "a2-2-g05",
      section: "grammar",
      title: "Verbos con preposición, wo(r)- y da(r)-",
      summary: "warten auf, denken an, sich interessieren für… y cómo preguntar (Worauf?) y responder (darauf).",
      theory: [
        {
          type: "text",
          title: "Paso 1: verbo + preposición = un bloque",
          html: "Muchos verbos alemanes van con una <b>preposición fija</b>, que muchas veces no coincide con la española:<br>• esperar <b>a</b> alguien → warten <b>auf</b> + acusativo<br>• pensar <b>en</b> algo → denken <b>an</b> + acusativo<br>• interesarse <b>por</b> algo → sich interessieren <b>für</b> + acusativo<br><br>No intentes traducir la preposición: aprende siempre el <b>verbo + preposición + caso</b> como una unidad, igual que aprendes el artículo de cada sustantivo."
        },
        {
          type: "table",
          title: "Los verbos con preposición más importantes del A2",
          headers: ["Verbo", "Prep. + caso", "Español", "Ejemplo"],
          rows: [
            ["warten", "auf + A", "esperar a", "Ich warte auf den Bus."],
            ["sich freuen", "auf + A", "tener ganas de (futuro)", "Ich freue mich auf den Urlaub."],
            ["sich freuen", "über + A", "alegrarse de (presente/pasado)", "Ich freue mich über das Geschenk."],
            ["denken", "an + A", "pensar en", "Ich denke an dich."],
            ["sich erinnern", "an + A", "acordarse de", "Erinnerst du dich an Paul?"],
            ["sich interessieren", "für + A", "interesarse por", "Sie interessiert sich für Kunst."],
            ["sprechen / reden", "über + A", "hablar de/sobre", "Wir sprechen über das Wetter."],
            ["sprechen", "mit + D", "hablar con", "Ich spreche mit dem Chef."],
            ["sich ärgern", "über + A", "enfadarse por", "Er ärgert sich über den Lärm."],
            ["Angst haben", "vor + D", "tener miedo de", "Sie hat Angst vor Hunden."],
            ["sich kümmern", "um + A", "ocuparse de", "Ich kümmere mich um die Kinder."],
            ["träumen", "von + D", "soñar con", "Er träumt von einem Haus am Meer."],
            ["teilnehmen", "an + D", "participar en", "Ich nehme am Kurs teil."],
            ["Lust haben", "auf + A", "tener ganas de", "Hast du Lust auf ein Eis?"],
            ["bitten", "um + A", "pedir algo", "Ich bitte Sie um Hilfe."]
          ],
          note: "Con auf y über el caso es casi siempre acusativo en estos verbos. Con mit, von, vor (en estos verbos) y an en teilnehmen: dativo."
        },
        {
          type: "text",
          title: "Paso 2: sich freuen auf o über",
          html: "• <b>sich freuen auf</b> + A: algo que <b>todavía no ha llegado</b> (tener ganas de algo): <i>Ich freue mich auf die Ferien.</i> (Las vacaciones son en julio.)<br>• <b>sich freuen über</b> + A: algo que <b>ya ha pasado o ya tienes</b>: <i>Ich freue mich über deinen Brief.</i> (Ya he recibido la carta.)"
        },
        {
          type: "text",
          title: "Paso 3: preguntar – ¿cosa o persona?",
          html: "• Si preguntas por una <b>cosa</b>: <b>wo + preposición</b>. Si la preposición empieza por vocal, se añade una <b>r</b>: <i>wo + auf → <b>worauf</b>, wo + an → <b>woran</b>, wo + über → <b>worüber</b></i>; pero <i>wo + für → <b>wofür</b>, wo + mit → <b>womit</b>, wo + von → <b>wovon</b></i>.<br>  <i><b>Worauf</b> wartest du? – Auf den Bus.</i><br>• Si preguntas por una <b>persona</b>: <b>preposición + wen</b> (acusativo) o <b>wem</b> (dativo):<br>  <i><b>Auf wen</b> wartest du? – Auf meine Schwester.</i> / <i><b>Mit wem</b> sprichst du? – Mit Paul.</i>"
        },
        {
          type: "text",
          title: "Paso 4: responder sin repetir – da(r)-",
          html: "Para no repetir una <b>cosa</b> ya mencionada usamos <b>da + preposición</b> (con <b>r</b> delante de vocal): <i>darauf, daran, darüber, dafür, damit, davon, davor, darum</i>.<br>• <i>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</i><br>• <i>Hast du Angst vor der Prüfung? – Nein, ich habe keine Angst <b>davor</b>.</i><br><br>Para una <b>persona</b> usamos <b>preposición + pronombre personal</b>:<br>• <i>Wartest du auf Paul? – Ja, ich warte <b>auf ihn</b>.</i><br>• <i>Sprichst du mit Lisa? – Ja, ich spreche <b>mit ihr</b>.</i>"
        },
        {
          type: "table",
          title: "Preguntas y respuestas",
          headers: ["Prep.", "Pregunta (cosa)", "Pregunta (persona)", "Respuesta (cosa)", "Respuesta (persona)"],
          rows: [
            ["auf", "Worauf?", "Auf wen?", "darauf", "auf ihn / auf sie"],
            ["an", "Woran?", "An wen?", "daran", "an ihn / an sie"],
            ["über", "Worüber?", "Über wen?", "darüber", "über ihn / über sie"],
            ["für", "Wofür?", "Für wen?", "dafür", "für ihn / für sie"],
            ["um", "Worum?", "Um wen?", "darum", "um ihn / um sie"],
            ["mit", "Womit?", "Mit wem?", "damit", "mit ihm / mit ihr"],
            ["von", "Wovon?", "Von wem?", "davon", "von ihm / von ihr"],
            ["vor", "Wovor?", "Vor wem?", "davor", "vor ihm / vor ihr"]
          ]
        },
        {
          type: "examples",
          title: "Verbos con preposición en contexto",
          items: [
            { de: "Ich <b>warte auf</b> den Bus.", es: "Espero el autobús." },
            { de: "Wir <b>freuen uns auf</b> den Urlaub.", es: "Tenemos ganas de que lleguen las vacaciones.", note: "auf: algo futuro." },
            { de: "Sie <b>freut sich über</b> das Geschenk.", es: "Se alegra del regalo.", note: "über: algo que ya ha recibido." },
            { de: "Ich <b>denke</b> oft <b>an</b> meine Familie.", es: "Pienso a menudo en mi familia." },
            { de: "Er <b>interessiert sich für</b> Politik.", es: "Le interesa la política." },
            { de: "Wir <b>sprechen über</b> das Wetter.", es: "Hablamos del tiempo." },
            { de: "Ich <b>spreche</b> morgen <b>mit</b> meinem Chef.", es: "Mañana hablo con mi jefe." },
            { de: "Mein Sohn <b>hat Angst vor</b> Hunden.", es: "Mi hijo tiene miedo de los perros.", note: "vor + dativo plural: Hunden." },
            { de: "Ich <b>ärgere mich über</b> den Lärm.", es: "Me molesta el ruido." },
            { de: "Kannst du dich <b>um</b> die Katze <b>kümmern</b>?", es: "¿Puedes ocuparte del gato?" },
            { de: "Sie <b>träumt von</b> einer Reise nach Japan.", es: "Sueña con un viaje a Japón." },
            { de: "Nimmst du <b>am</b> Deutschkurs <b>teil</b>?", es: "¿Participas en el curso de alemán?", note: "am = an dem (dativo)." }
          ]
        },
        {
          type: "examples",
          title: "Preguntar con wo(r)- y responder con da(r)-",
          items: [
            { de: "<b>Worauf</b> wartest du? – Auf den Zug.", es: "¿Qué estás esperando? – El tren." },
            { de: "<b>Auf wen</b> wartest du? – Auf meine Schwester.", es: "¿A quién esperas? – A mi hermana." },
            { de: "<b>Woran</b> denkst du? – An die Prüfung. Ich denke immer <b>daran</b>.", es: "¿En qué piensas? – En el examen. Pienso siempre en él." },
            { de: "<b>Wofür</b> interessierst du dich? – Für Fotografie.", es: "¿Qué te interesa? – La fotografía." },
            { de: "<b>Mit wem</b> sprichst du? – Mit dem Lehrer.", es: "¿Con quién hablas? – Con el profesor." },
            { de: "Freust du dich auf die Party? – Ja, ich freue mich sehr <b>darauf</b>.", es: "¿Tienes ganas de la fiesta? – Sí, muchas." },
            { de: "Hast du Angst vor dem Test? – Nein, ich habe keine Angst <b>davor</b>.", es: "¿Te da miedo el examen? – No, no me da miedo." },
            { de: "Denkst du an Oma? – Ja, ich denke oft <b>an sie</b>.", es: "¿Piensas en la abuela? – Sí, pienso a menudo en ella.", note: "Persona → an sie (no daran)." },
            { de: "<b>Worüber</b> habt ihr gesprochen? – Über den Film.", es: "¿De qué habéis hablado? – De la película." }
          ]
        },
        {
          type: "tip",
          title: "Truco: la «r» puente",
          html: "La <b>r</b> aparece solo para unir dos vocales: <i>wo-<b>r</b>-auf, da-<b>r</b>-an, da-<b>r</b>-über</i>. Si la preposición empieza por consonante no hace falta: <i>wofür, damit, davon, wovor</i>.<br><br>Y recuerda: <b>wo-/da- = cosas</b>; <b>preposición + wen/wem/ihn/ihr = personas</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Ich warte den Bus.</i> → ✓ <i>Ich warte <b>auf</b> den Bus.</i> (en español «espero el autobús» no lleva preposición)<br>✗ <i>Ich denke <b>in</b> dich.</i> → ✓ <i>Ich denke <b>an</b> dich.</i><br>✗ <i>Ich interessiere mich <b>über</b> Kunst.</i> → ✓ <i>… <b>für</b> Kunst.</i><br>✗ <i>Auf was wartest du?</i> (coloquial) → ✓ <i><b>Worauf</b> wartest du?</i><br>✗ <i>Ich denke daran</i> hablando de tu madre → ✓ <i>Ich denke <b>an sie</b>.</i>"
        }
      ],
      vocab: [
        { de: "warten auf + A", es: "esperar a" },
        { de: "sich freuen auf + A", es: "tener ganas de (algo futuro)" },
        { de: "sich freuen über + A", es: "alegrarse de" },
        { de: "denken an + A", es: "pensar en" },
        { de: "sich erinnern an + A", es: "acordarse de" },
        { de: "sich interessieren für + A", es: "interesarse por" },
        { de: "sprechen über + A", es: "hablar de" },
        { de: "sprechen mit + D", es: "hablar con" },
        { de: "Angst haben vor + D", es: "tener miedo de" },
        { de: "sich ärgern über + A", es: "enfadarse por" },
        { de: "sich kümmern um + A", es: "ocuparse de, cuidar" },
        { de: "träumen von + D", es: "soñar con" },
        { de: "teilnehmen an + D", es: "participar en" },
        { de: "Lust haben auf + A", es: "tener ganas de" }
      ],
      exercises: [
        { type: "mc", q: "Ich warte ___ meinen Freund.", options: ["auf", "an", "für"], answer: 0, explain: "<i>warten <b>auf</b></i> + acusativo." },
        { type: "mc", q: "Wir freuen uns ___ die Ferien im nächsten Monat.", options: ["auf", "über", "an"], answer: 0, explain: "Las vacaciones todavía no han llegado → <i>sich freuen <b>auf</b></i>." },
        { type: "fill", q: "Er interessiert sich ___ Fußball.", answers: ["für"], explain: "<i>sich interessieren <b>für</b></i> + acusativo." },
        { type: "fill", q: "Meine Tochter hat Angst ___ Spinnen.", answers: ["vor"], explain: "<i>Angst haben <b>vor</b></i> + dativo." },
        { type: "fill", q: "Ich denke oft ___ meine Großeltern.", answers: ["an"], explain: "<i>denken <b>an</b></i> + acusativo (no «in» como en español)." },
        { type: "mc", q: "___ wartest du? – Auf den Bus.", options: ["Worauf", "Auf wen", "Wofür"], answer: 0, explain: "El bus es una <b>cosa</b> → <i>wo(r) + auf = worauf</i>." },
        { type: "mc", q: "___ sprichst du? – Mit meiner Mutter.", options: ["Womit", "Mit wem", "Mit was"], answer: 1, explain: "Preguntamos por una <b>persona</b> → preposición + <i>wem</i> (mit rige dativo)." },
        { type: "fill", q: "Freust du dich auf das Konzert? – Ja, ich freue mich sehr ___.", answers: ["darauf"], explain: "Cosa ya mencionada → <i>da(r) + auf = <b>darauf</b></i>." },
        { type: "fill", q: "Interessierst du dich für Kunst? – Nein, ich interessiere mich nicht ___.", answers: ["dafür"], explain: "<i>da + für = <b>dafür</b></i> (sin r, porque für empieza por consonante)." },
        { type: "match", q: "Relaciona cada verbo con su preposición.", pairs: [["warten", "auf + Akkusativ"], ["denken", "an + Akkusativ"], ["Angst haben", "vor + Dativ"], ["sich interessieren", "für + Akkusativ"], ["träumen", "von + Dativ"], ["sich kümmern", "um + Akkusativ"]] },
        { type: "tf", q: "«Ich freue mich über das Geschenk» significa que el regalo todavía no ha llegado.", answer: false, explain: "Falso. <i>über</i> = algo que ya tienes o ya ha pasado. Para algo futuro se usa <i>auf</i>." },
        { type: "order", q: "Ordena: «Pienso a menudo en mis vacaciones.»", words: ["Ich", "denke", "oft", "an", "meinen", "Urlaub."], answers: ["Oft denke ich an meinen Urlaub."], explain: "<i>denken an</i> + acusativo: <i>an meinen Urlaub</i>." },
        { type: "translate", q: "Espero a mi hermana.", answers: ["Ich warte auf meine Schwester."], explain: "<i>warten auf</i> + acusativo: <i>auf meine Schwester</i>." },
        { type: "translate", q: "Nos alegramos mucho del regalo.", answers: ["Wir freuen uns sehr über das Geschenk.", "Über das Geschenk freuen wir uns sehr."], explain: "Algo ya recibido → <i>sich freuen über</i> + acusativo." },
        { type: "fill", q: "Wartest du auf Paul? – Ja, ich warte auf ___.", answers: ["ihn"], explain: "Paul es una <b>persona</b> → preposición + pronombre: <i>auf ihn</i> (no «darauf»)." }
      ]
    },
    {
      id: "a2-2-g06",
      section: "grammar",
      title: "Futuro con werden y Konjunktiv II de cortesía",
      summary: "Morgen wird es regnen. – Könnten Sie mir helfen? Ich hätte gern… Du solltest…",
      theory: [
        {
          type: "text",
          title: "Paso 1: el futuro I = werden + infinitivo al final",
          html: "El futuro se forma con el verbo <b>werden</b> conjugado en <b>2ª posición</b> y el <b>infinitivo al final</b> (como con los modales):<br><i>Morgen <b>wird</b> es <b>regnen</b>.</i> (Mañana lloverá.)<br><br>Se usa sobre todo para:<br>• <b>predicciones</b>: <i>In zehn Jahren werden alle Autos elektrisch fahren.</i><br>• <b>promesas e intenciones firmes</b>: <i>Ich werde dir helfen.</i><br>• <b>suposiciones sobre el presente</b> (con <i>wohl, wahrscheinlich</i>): <i>Er wird wohl krank sein.</i> (Estará enfermo.)<br><br>Importante: para <b>planes</b> con una expresión de tiempo, el alemán prefiere el <b>presente</b>: <i>Nächste Woche fahre ich nach Berlin.</i>"
        },
        {
          type: "table",
          title: "Conjugación de werden",
          headers: ["Persona", "werden", "Ejemplo"],
          rows: [
            ["ich", "werde", "Ich <b>werde</b> dich anrufen."],
            ["du", "wirst", "Du <b>wirst</b> das schaffen."],
            ["er / sie / es", "wird", "Es <b>wird</b> morgen schneien."],
            ["wir", "werden", "Wir <b>werden</b> pünktlich sein."],
            ["ihr", "werdet", "Ihr <b>werdet</b> viel Spaß haben."],
            ["sie / Sie", "werden", "Sie <b>werden</b> bald heiraten."]
          ],
          note: "Irregular: du wirst, er wird (sin -d- en du y con -d al final en er)."
        },
        {
          type: "text",
          title: "Paso 2: el Konjunktiv II – el «condicional» alemán",
          html: "Para ser <b>cortés</b>, expresar <b>deseos</b> o dar <b>consejos</b> el alemán usa el Konjunktiv II, que corresponde a nuestro condicional (<i>podría, me gustaría, debería</i>):<br>• La mayoría de verbos: <b>würde + infinitivo</b> al final: <i>Ich <b>würde</b> gern reisen.</i><br>• <i>haben, sein</i> y los modales tienen forma propia: <b>hätte, wäre, könnte, sollte</b> (también <i>müsste, dürfte</i>).<br><br>Las formas se parecen al Präteritum, pero con Umlaut: <i>hatte → <b>hätte</b>, war → <b>wäre</b>, konnte → <b>könnte</b>, wurde → <b>würde</b></i>. ¡Ojo! <i>sollte</i> no lleva Umlaut."
        },
        {
          type: "table",
          title: "Formas del Konjunktiv II",
          headers: ["Persona", "würde", "hätte", "wäre", "könnte", "sollte"],
          rows: [
            ["ich", "würde", "hätte", "wäre", "könnte", "sollte"],
            ["du", "würdest", "hättest", "wärst", "könntest", "solltest"],
            ["er / sie / es", "würde", "hätte", "wäre", "könnte", "sollte"],
            ["wir", "würden", "hätten", "wären", "könnten", "sollten"],
            ["ihr", "würdet", "hättet", "wärt", "könntet", "solltet"],
            ["sie / Sie", "würden", "hätten", "wären", "könnten", "sollten"]
          ],
          note: "Como en los modales, ich y er/sie/es son iguales y no llevan -t."
        },
        {
          type: "text",
          title: "Paso 3: para qué se usa",
          html: "• <b>Peticiones corteses</b>: <i><b>Könnten</b> Sie mir helfen? <b>Würden</b> Sie bitte das Fenster schließen? <b>Wäre</b> es möglich, …?</i><br>• <b>Pedir en tiendas y restaurantes</b>: <i>Ich <b>hätte</b> gern ein Kilo Tomaten.</i><br>• <b>Deseos</b>: <i>Ich <b>würde</b> gern in Berlin wohnen. Ich <b>wäre</b> jetzt gern am Strand. Ich <b>hätte</b> gern mehr Zeit.</i><br>• <b>Consejos</b>: <i>Du <b>solltest</b> zum Arzt gehen. An deiner Stelle <b>würde</b> ich das nicht kaufen.</i>"
        },
        {
          type: "examples",
          title: "Futuro I",
          items: [
            { de: "Morgen <b>wird</b> es <b>regnen</b>.", es: "Mañana lloverá." },
            { de: "Ich <b>werde</b> dich nie <b>vergessen</b>.", es: "Nunca te olvidaré." },
            { de: "Nächstes Jahr <b>werden</b> wir nach Kanada <b>fliegen</b>.", es: "El año que viene volaremos a Canadá." },
            { de: "Er ist nicht da. Er <b>wird</b> wohl krank <b>sein</b>.", es: "No está. Estará enfermo.", note: "Suposición sobre el presente, igual que en español «estará»." },
            { de: "<b>Wirst</b> du mir <b>helfen</b>?", es: "¿Me ayudarás?" },
            { de: "In zehn Jahren <b>werden</b> viele Autos elektrisch <b>fahren</b>.", es: "Dentro de diez años muchos coches serán eléctricos." },
            { de: "Keine Sorge, ich <b>werde</b> pünktlich <b>sein</b>.", es: "No te preocupes, seré puntual." }
          ]
        },
        {
          type: "examples",
          title: "Konjunktiv II: cortesía, deseos y consejos",
          items: [
            { de: "<b>Könnten</b> Sie mir bitte helfen?", es: "¿Podría ayudarme, por favor?" },
            { de: "<b>Würden</b> Sie bitte das Fenster <b>schließen</b>?", es: "¿Le importaría cerrar la ventana?" },
            { de: "Ich <b>hätte</b> gern einen Kaffee.", es: "Querría un café." },
            { de: "Ich <b>würde</b> gern Japanisch <b>lernen</b>.", es: "Me gustaría aprender japonés." },
            { de: "Ich <b>wäre</b> jetzt gern am Strand.", es: "Ahora me gustaría estar en la playa." },
            { de: "Du <b>solltest</b> mehr schlafen.", es: "Deberías dormir más." },
            { de: "An deiner Stelle <b>würde</b> ich den Arzt <b>anrufen</b>.", es: "Yo en tu lugar llamaría al médico." },
            { de: "<b>Wäre</b> es möglich, den Termin zu verschieben?", es: "¿Sería posible cambiar la cita?", note: "Fórmula muy útil para correos formales." },
            { de: "<b>Hätten</b> Sie morgen Zeit?", es: "¿Tendría usted tiempo mañana?" },
            { de: "Wenn ich mehr Geld <b>hätte</b>, <b>würde</b> ich mehr reisen.", es: "Si tuviera más dinero, viajaría más.", note: "Avance del B1: condicional irreal." }
          ]
        },
        {
          type: "tip",
          title: "Equivalencias rápidas con el español",
          html: "• <i>podría</i> → <b>könnte</b> &nbsp;• <i>debería</i> → <b>sollte</b> &nbsp;• <i>sería / estaría</i> → <b>wäre</b> &nbsp;• <i>tendría</i> → <b>hätte</b> &nbsp;• <i>me gustaría</i> → <b>ich würde gern…</b> / <b>ich möchte…</b><br><br>En una tienda, <i>Ich hätte gern…</i> suena aún más amable que <i>Ich möchte…</i>, y mucho más que <i>Ich will…</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Ich <b>will</b> morgen kommen</i> para decir «vendré» → <i>will</i> significa <b>quiero</b>. Futuro: <i>Ich <b>werde</b> morgen kommen.</i><br>✗ <i>Ich werde kommen morgen.</i> → ✓ <i>Ich werde morgen <b>kommen</b>.</i> (infinitivo al final)<br>✗ <i>Ich würde gern <b>haben</b> einen Kaffee.</i> → ✓ <i>Ich <b>hätte</b> gern einen Kaffee.</i><br>Ojo: <i>werden</i> solo (sin infinitivo) significa <b>llegar a ser / ponerse</b>: <i>Ich werde Ärztin.</i> (Voy a ser médica.) <i>Es wird kalt.</i> (Empieza a hacer frío.)"
        }
      ],
      vocab: [
        { de: "die Zukunft", es: "el futuro" },
        { de: "der Plan, die Pläne", es: "el plan" },
        { de: "der Wunsch, die Wünsche", es: "el deseo" },
        { de: "der Rat / der Ratschlag", es: "el consejo" },
        { de: "die Bitte", es: "la petición" },
        { de: "höflich", es: "educado, cortés" },
        { de: "wahrscheinlich", es: "probablemente" },
        { de: "wohl", es: "seguramente (suposición)" },
        { de: "bestimmt", es: "seguro, seguramente" },
        { de: "an deiner Stelle", es: "en tu lugar" },
        { de: "verschieben", es: "aplazar, cambiar (una cita)" },
        { de: "pünktlich", es: "puntual" },
        { de: "möglich", es: "posible" }
      ],
      exercises: [
        { type: "mc", q: "Morgen ___ es schneien.", options: ["wird", "will", "werde"], answer: 0, explain: "Futuro: <i>werden</i> conjugado. Con <i>es</i> → <b>wird</b>. <i>will</i> = quiere." },
        { type: "fill", q: "Wir ___ im Sommer nach Italien fahren.", answers: ["werden"], explain: "<i>wir <b>werden</b></i> + infinitivo al final (<i>fahren</i>)." },
        { type: "order", q: "Ordena: «Mañana te ayudaré.»", words: ["Ich", "werde", "dir", "morgen", "helfen."], answers: ["Morgen werde ich dir helfen."], explain: "<i>werde</i> en 2ª posición y el infinitivo <i>helfen</i> al final." },
        { type: "tf", q: "«Ich will nach Berlin fahren» es futuro y significa «iré a Berlín».", answer: false, explain: "Falso: <i>Ich will</i> = quiero. «Iré» = <i>Ich werde nach Berlin fahren</i> (o simplemente <i>Ich fahre nach Berlin</i>)." },
        { type: "mc", q: "Er antwortet nicht. Er ___ wohl schlafen.", options: ["wird", "würde", "hat"], answer: 0, explain: "Suposición sobre el presente: <i>werden + wohl</i> + infinitivo = «estará durmiendo»." },
        { type: "fill", q: "___ Sie mir bitte das Salz geben? (können, Konjunktiv II)", answers: ["Könnten"], explain: "Petición cortés: <b>Könnten</b> Sie…? = ¿Podría usted…?" },
        { type: "fill", q: "Ich ___ gern ein Glas Wasser. (haben, Konjunktiv II)", answers: ["hätte"], explain: "<i>Ich <b>hätte</b> gern…</i> = forma muy educada de pedir." },
        { type: "fill", q: "Du ___ mehr Sport machen. (sollen, Konjunktiv II)", answers: ["solltest"], explain: "Consejo: <i>du <b>solltest</b></i> = deberías. Sin Umlaut." },
        { type: "mc", q: "Ich ___ jetzt gern im Urlaub.", options: ["wäre", "würde", "hätte"], answer: 0, explain: "«Me gustaría <b>estar</b>» → <i>sein</i> en Konjunktiv II: <b>wäre</b>." },
        { type: "match", q: "Relaciona cada intención con la frase adecuada.", pairs: [["Pedir algo con cortesía", "Könnten Sie mir helfen?"], ["Expresar un deseo", "Ich würde gern reisen."], ["Dar un consejo", "Du solltest zum Arzt gehen."], ["Hacer una predicción", "Morgen wird es regnen."], ["Pedir en una tienda", "Ich hätte gern ein Kilo Äpfel."]] },
        { type: "translate", q: "Deberías dormir más.", answers: ["Du solltest mehr schlafen."], explain: "<i>sollen</i> en Konjunktiv II = <i>solltest</i>; el infinitivo va al final." },
        { type: "translate", q: "Me gustaría aprender alemán.", answers: ["Ich würde gern Deutsch lernen.", "Ich würde gerne Deutsch lernen.", "Ich möchte Deutsch lernen.", "Ich möchte gern Deutsch lernen."], explain: "Deseo: <i>Ich würde gern</i> + infinitivo al final (o <i>Ich möchte…</i>)." },
        { type: "fill", q: "An deiner Stelle ___ ich weniger arbeiten.", answers: ["würde"], explain: "<i>An deiner Stelle <b>würde</b> ich…</i> = Yo en tu lugar… Inversión: el verbo va justo después de la expresión inicial." },
        { type: "order", q: "Ordena: «¿Podría repetirlo, por favor?»", words: ["Könnten", "Sie", "das", "bitte", "wiederholen?"], explain: "Pregunta cortés: <i>Könnten</i> en 1ª posición y el infinitivo al final." },
        { type: "fill", q: "___ es möglich, morgen um zehn zu kommen? (sein, Konjunktiv II)", answers: ["Wäre"], explain: "<b>Wäre</b> es möglich, …? = ¿Sería posible…? Ideal para correos formales." }
      ]
    },
    {
      id: "a2-2-g07",
      section: "grammar",
      title: "Preguntas indirectas, wenn / als y dies-, welch-, jed-",
      summary: "Können Sie mir sagen, wo der Bahnhof ist? – Wissen Sie, ob…? – Als ich klein war… – Welcher? Dieser!",
      theory: [
        {
          type: "text",
          title: "Paso 1: ¿qué es una pregunta indirecta?",
          html: "Una pregunta indirecta es una pregunta «metida» dentro de otra frase. Es <b>más educada</b> que la pregunta directa y se usa muchísimo con desconocidos:<br>• Directa: <i>Wo ist der Bahnhof?</i><br>• Indirecta: <i>Können Sie mir sagen, wo der Bahnhof <b>ist</b>?</i><br><br>Frases típicas para introducirla: <i>Können Sie mir sagen, …? / Wissen Sie, …? / Weißt du, …? / Ich möchte wissen, … / Ich weiß nicht, … / Darf ich fragen, …?</i><br><br>Es una <b>oración subordinada</b>: como con <i>weil</i> y <i>dass</i>, el <b>verbo conjugado va al final</b>, y delante va una coma."
        },
        {
          type: "text",
          title: "Paso 2: con palabra interrogativa o con ob",
          html: "• Si la pregunta directa empieza por una <b>palabra W</b> (<i>wo, wann, wie, was, warum, wie viel…</i>), esa palabra se mantiene: <i>Wann kommt der Zug? → Wissen Sie, <b>wann</b> der Zug <b>kommt</b>?</i><br>• Si es una pregunta de <b>sí/no</b> (empieza por el verbo), se introduce con <b>ob</b> (= si): <i>Kommt der Zug pünktlich? → Wissen Sie, <b>ob</b> der Zug pünktlich <b>kommt</b>?</i><br><br>Los verbos separables se vuelven a unir al final: <i>Wann fährt der Bus ab? → …, wann der Bus <b>abfährt</b>.</i>"
        },
        {
          type: "table",
          title: "De pregunta directa a indirecta",
          headers: ["Pregunta directa", "Pregunta indirecta"],
          rows: [
            ["Wo ist die Toilette?", "Können Sie mir sagen, <b>wo</b> die Toilette <b>ist</b>?"],
            ["Wann beginnt der Kurs?", "Wissen Sie, <b>wann</b> der Kurs <b>beginnt</b>?"],
            ["Wie viel kostet das Ticket?", "Ich möchte wissen, <b>wie viel</b> das Ticket <b>kostet</b>."],
            ["Wann fährt der Zug ab?", "Wissen Sie, <b>wann</b> der Zug <b>abfährt</b>?"],
            ["Hat das Museum heute geöffnet?", "Wissen Sie, <b>ob</b> das Museum heute geöffnet <b>hat</b>?"],
            ["Kommt Maria morgen?", "Ich weiß nicht, <b>ob</b> Maria morgen <b>kommt</b>."]
          ],
          note: "Termina con «?» si la frase principal es una pregunta (Können Sie…?, Wissen Sie…?) y con «.» si es una afirmación (Ich weiß nicht…, Ich möchte wissen…)."
        },
        {
          type: "text",
          title: "Paso 3: wenn y als (avance)",
          html: "Las dos significan <i>cuando</i>, pero se usan distinto:<br>• <b>als</b>: una <b>sola vez en el pasado</b> o un periodo del pasado: <i><b>Als</b> ich ein Kind war, hatte ich einen Hund.</i><br>• <b>wenn</b>: en <b>presente o futuro</b> (cuando / si = condición) y para acciones <b>repetidas en el pasado</b> (siempre que): <i><b>Wenn</b> es regnet, bleiben wir zu Hause. (Immer) <b>wenn</b> ich in Berlin war, habe ich meine Tante besucht.</i><br><br>Ambas son subordinantes: <b>verbo al final</b>. Si la subordinada va primero, la principal empieza por el <b>verbo</b>: <i>Wenn ich Zeit habe, <b>rufe</b> ich dich an.</i>"
        },
        {
          type: "table",
          title: "wenn, als, ob",
          headers: ["Palabra", "Uso", "Ejemplo"],
          rows: [
            ["wenn", "condición (si) o cuando en presente/futuro", "Wenn das Wetter schön ist, gehen wir schwimmen."],
            ["wenn", "siempre que (repetido, también en pasado)", "Immer wenn ich Zeit hatte, war ich im Park."],
            ["als", "cuando: una vez / un periodo en el pasado", "Als ich 18 war, hatte ich ein Motorrad."],
            ["ob", "si (pregunta indirecta de sí/no)", "Ich weiß nicht, ob er kommt."]
          ]
        },
        {
          type: "text",
          title: "Paso 4: dieser, welcher, jeder",
          html: "Estas palabras se declinan <b>exactamente como der/die/das</b> (fíjate en la última letra del artículo):<br>• <b>dieser</b> = este/esta: <i>Dies<b>er</b> Pullover ist schön.</i><br>• <b>welcher</b> = ¿qué…? / ¿cuál…? (para elegir entre varios): <i>Welch<b>en</b> Pullover nimmst du?</i><br>• <b>jeder</b> = cada (solo singular; en plural se usa <i>alle</i>): <i>Jed<b>en</b> Tag lerne ich Deutsch.</i><br><br>Pueden ir solos, sin sustantivo: <i>Welche Jacke nimmst du? – <b>Diese</b>.</i>"
        },
        {
          type: "table",
          title: "Declinación de dies- (igual welch- y jed-)",
          headers: ["Caso", "Masculino (der)", "Femenino (die)", "Neutro (das)", "Plural (die)"],
          rows: [
            ["Nominativo", "dies<b>er</b>", "dies<b>e</b>", "dies<b>es</b>", "dies<b>e</b>"],
            ["Acusativo", "dies<b>en</b>", "dies<b>e</b>", "dies<b>es</b>", "dies<b>e</b>"],
            ["Dativo", "dies<b>em</b>", "dies<b>er</b>", "dies<b>em</b>", "dies<b>en</b>"]
          ],
          note: "Igual: welcher, welche, welches… / jeder, jede, jedes (sin plural). El adjetivo después de ellos se declina como tras der: dieser neue Film, mit jedem neuen Schüler."
        },
        {
          type: "examples",
          title: "Preguntas indirectas",
          items: [
            { de: "Können Sie mir sagen, <b>wo</b> der Bahnhof <b>ist</b>?", es: "¿Puede decirme dónde está la estación?" },
            { de: "Wissen Sie, <b>wann</b> der Zug <b>abfährt</b>?", es: "¿Sabe cuándo sale el tren?", note: "Separable: ab + fährt se unen al final." },
            { de: "Ich möchte wissen, <b>wie viel</b> das Ticket <b>kostet</b>.", es: "Quisiera saber cuánto cuesta el billete." },
            { de: "Weißt du, <b>ob</b> Maria heute <b>kommt</b>?", es: "¿Sabes si María viene hoy?" },
            { de: "Ich weiß nicht, <b>ob</b> ich morgen Zeit <b>habe</b>.", es: "No sé si mañana tengo tiempo." },
            { de: "Können Sie mir sagen, <b>wie</b> ich zum Museum <b>komme</b>?", es: "¿Puede decirme cómo llego al museo?" },
            { de: "Darf ich fragen, <b>woher</b> Sie <b>kommen</b>?", es: "¿Puedo preguntarle de dónde es?" },
            { de: "Ich frage mich, <b>warum</b> er nicht <b>anruft</b>.", es: "Me pregunto por qué no llama." }
          ]
        },
        {
          type: "examples",
          title: "wenn / als y dies-, welch-, jed-",
          items: [
            { de: "<b>Wenn</b> das Wetter schön <b>ist</b>, gehen wir schwimmen.", es: "Si hace buen tiempo, vamos a nadar." },
            { de: "<b>Wenn</b> ich Zeit <b>habe</b>, rufe ich dich an.", es: "Cuando tenga tiempo, te llamo." },
            { de: "Immer <b>wenn</b> ich in Berlin <b>war</b>, habe ich meine Tante besucht.", es: "Siempre que estaba en Berlín, visitaba a mi tía." },
            { de: "<b>Als</b> ich ein Kind <b>war</b>, hatte ich einen Hund.", es: "Cuando era niño, tenía un perro." },
            { de: "<b>Als</b> wir in Wien <b>waren</b>, hat es viel geregnet.", es: "Cuando estuvimos en Viena, llovió mucho." },
            { de: "<b>Welcher</b> Pullover gefällt dir? – <b>Dieser</b> blaue hier.", es: "¿Qué jersey te gusta? – Este azul de aquí." },
            { de: "<b>Welche</b> Bluse nehmen Sie? – Ich nehme <b>diese</b>.", es: "¿Qué blusa se lleva? – Me llevo esta." },
            { de: "<b>Jeden</b> Morgen trinke ich Tee.", es: "Cada mañana bebo té.", note: "Acusativo masculino de tiempo: jeden Morgen, jeden Tag." },
            { de: "In <b>welchem</b> Hotel wohnt ihr?", es: "¿En qué hotel os alojáis?" },
            { de: "<b>Jedes</b> Kind bekommt ein Eis.", es: "Cada niño recibe un helado." }
          ]
        },
        {
          type: "tip",
          title: "Truco: el «si» español tiene dos traducciones",
          html: "• «si» de <b>condición</b> → <b>wenn</b>: <i>Si llueve, me quedo en casa.</i> → <i><b>Wenn</b> es regnet, bleibe ich zu Hause.</i><br>• «si» de <b>pregunta indirecta</b> (= ¿sí o no?) → <b>ob</b>: <i>No sé si llueve.</i> → <i>Ich weiß nicht, <b>ob</b> es regnet.</i><br><br>Prueba: si puedes contestar «sí» o «no» a lo que hay detrás del «si», es <b>ob</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Können Sie mir sagen, wo <b>ist</b> der Bahnhof?</i> → ✓ <i>…, wo der Bahnhof <b>ist</b>?</i> (verbo al final)<br>✗ <i>Ich weiß nicht, <b>wenn</b> er kommt.</i> → ✓ <i>…, <b>ob</b> er kommt.</i><br>✗ <i><b>Wenn</b> ich klein war, …</i> (una época concreta del pasado) → ✓ <i><b>Als</b> ich klein war, …</i><br>✗ <i>Wann ich Zeit habe, …</i> → <i>wann</i> solo es pregunta (¿cuándo?). Para «cuando» en frase: <b>wenn</b> / <b>als</b>."
        }
      ],
      vocab: [
        { de: "fragen", es: "preguntar" },
        { de: "wissen (weiß)", es: "saber" },
        { de: "die Auskunft", es: "la información" },
        { de: "ob", es: "si (pregunta indirecta)" },
        { de: "als", es: "cuando (una vez en el pasado)" },
        { de: "wenn", es: "si (condición); cuando" },
        { de: "abfahren", es: "salir (un tren, bus…)" },
        { de: "ankommen", es: "llegar" },
        { de: "die Haltestelle", es: "la parada" },
        { de: "das Gleis", es: "la vía, el andén" },
        { de: "geöffnet", es: "abierto" },
        { de: "dieser, diese, dieses", es: "este, esta, esto" },
        { de: "welcher, welche, welches", es: "¿qué…? / ¿cuál…?" },
        { de: "jeder, jede, jedes", es: "cada" }
      ],
      exercises: [
        { type: "mc", q: "Können Sie mir sagen, wo ___?", options: ["ist die Post", "die Post ist", "die Post sein"], answer: 1, explain: "Pregunta indirecta = subordinada: el verbo conjugado va al <b>final</b>." },
        { type: "fill", q: "Wissen Sie, ___ der Zug pünktlich ist?", answers: ["ob"], explain: "Pregunta de sí/no («¿Es puntual el tren?») → indirecta con <b>ob</b>." },
        { type: "order", q: "Ordena: «¿Sabe usted cuándo empieza la película?»", words: ["Wissen", "Sie,", "wann", "der", "Film", "beginnt?"], explain: "<i>wann</i> introduce la subordinada y <i>beginnt</i> va al final." },
        { type: "translate", q: "No sé si tengo tiempo.", answers: ["Ich weiß nicht, ob ich Zeit habe."], explain: "«si» de pregunta indirecta → <i>ob</i>; verbo <i>habe</i> al final." },
        { type: "tf", q: "En «Weißt du, ob er heute kommt?» el verbo conjugado de la subordinada va al final.", answer: true, explain: "Correcto: <i>ob</i> es subordinante y manda el verbo (<i>kommt</i>) al final." },
        { type: "mc", q: "___ ich klein war, habe ich in Madrid gewohnt.", options: ["Als", "Wenn", "Ob"], answer: 0, explain: "Periodo concreto del pasado (la infancia) → <b>als</b>." },
        { type: "mc", q: "___ es morgen regnet, bleiben wir zu Hause.", options: ["Als", "Wenn", "Ob"], answer: 1, explain: "Condición en futuro → <b>wenn</b>. Fíjate: la principal empieza por el verbo (<i>bleiben</i>)." },
        { type: "fill", q: "Immer ___ ich Kopfschmerzen habe, nehme ich eine Tablette.", answers: ["wenn"], explain: "Acción repetida (siempre que) → <b>wenn</b>." },
        { type: "fill", q: "Ich habe keine Ahnung, ___ er heute so müde ist. (por qué)", answers: ["warum", "wieso", "weshalb"], explain: "Pregunta indirecta con palabra W: <i>warum</i> + verbo al final (<i>ist</i>)." },
        { type: "order", q: "Convierte en pregunta indirecta: «Wie spät ist es?»", words: ["Können", "Sie", "mir", "sagen,", "wie", "spät", "es", "ist?"], explain: "<i>wie spät</i> se mantiene y <i>ist</i> pasa al final." },
        { type: "fill", q: "___ Bus fährt zum Bahnhof? (welch-)", answers: ["Welcher"], explain: "<i>der Bus</i>, nominativo masculino → <b>welcher</b> (como <i>der</i>)." },
        { type: "fill", q: "Ich gehe ___ Tag zur Arbeit. (jed-)", answers: ["jeden"], explain: "Expresión de tiempo en acusativo masculino: <b>jeden</b> Tag (como <i>den</i>)." },
        { type: "mc", q: "Mit ___ Zug fahren wir? – Mit diesem hier.", options: ["welchem", "welchen", "welcher"], answer: 0, explain: "<i>mit</i> + dativo; <i>der Zug</i> masculino → <b>welchem</b> (como <i>dem</i>)." },
        { type: "match", q: "Relaciona la pregunta directa con su forma indirecta («Weißt du, …»).", pairs: [["Wo wohnst du?", "…, wo du wohnst?"], ["Wohnst du hier?", "…, ob du hier wohnst?"], ["Wann kommst du?", "…, wann du kommst?"], ["Kommst du mit?", "…, ob du mitkommst?"], ["Was kostet das?", "…, was das kostet?"]] },
        { type: "translate", q: "Cuando tenía diez años, tenía un perro.", answers: ["Als ich zehn Jahre alt war, hatte ich einen Hund.", "Als ich zehn war, hatte ich einen Hund.", "Als ich zehn Jahre alt war, habe ich einen Hund gehabt."], explain: "Periodo del pasado → <i>als</i>; tras la subordinada, la principal empieza por el verbo (<i>hatte</i>)." }
      ]
    },
    // ───────────────────────── READING ─────────────────────────
    {
      id: "a2-2-r01",
      section: "reading",
      title: "Opiniones: ¿vivir en la ciudad o en el campo?",
      summary: "Lees un foro de una revista con cuatro opiniones y aprendes a identificar quién piensa qué.",
      theory: [
        {
          type: "text",
          title: "Estrategia: textos de opinión",
          html: "En los textos con varias opiniones (foros, cartas de lectores) no necesitas entender cada palabra. Sigue estos pasos:<br>1. Lee primero <b>las preguntas</b>: así sabes qué información buscas.<br>2. Busca en cada texto <b>palabras de opinión</b>: <i>ich finde, ich glaube, meiner Meinung nach, leider, zum Glück, das stört mich, das ist mir egal</i>.<br>3. Fíjate en las <b>comparaciones</b> (<i>größer als, nicht so teuer wie, lieber</i>) y en los <b>conectores</b> (<i>aber, denn, weil</i>): ahí suelen estar los argumentos.<br>4. Cuidado con las trampas: una palabra del texto puede aparecer en una opción falsa."
        },
        {
          type: "reading",
          title: "Forum: Stadt oder Land – wo lebt man besser?",
          de: "Die Zeitschrift „Wohnen heute“ hat ihre Leserinnen und Leser gefragt: Wo lebt ihr lieber – in der Stadt oder auf dem Land? Hier sind einige Antworten.\n\nJonas, 24, Köln:\nIch wohne seit drei Jahren in Köln und finde das Leben in der Stadt super. Hier gibt es viele Kneipen, Kinos und Konzerte. Ich brauche kein Auto, weil die Busse und Bahnen sehr gut sind. Natürlich sind die Wohnungen teurer als auf dem Land, aber das ist mir egal. Auf dem Land wäre es mir zu langweilig.\n\nBirgit, 41, Dorf bei Freiburg:\nWir sind vor fünf Jahren mit unseren zwei Kindern aufs Land gezogen. Unser Haus ist größer und billiger als unsere alte Wohnung in Freiburg. Die Kinder können im Garten spielen, und die Luft ist viel besser. Leider brauchen wir zwei Autos, denn der Bus fährt nur dreimal am Tag.\n\nMehmet, 67, Hamburg:\nFrüher habe ich auf dem Land gelebt, aber jetzt wohne ich lieber in der Stadt. Der Arzt, die Apotheke und der Supermarkt sind ganz in der Nähe. Für ältere Menschen ist das sehr wichtig. Nur der Lärm stört mich manchmal, besonders am Wochenende.\n\nLena, 30, Leipzig:\nIch finde, beides hat Vor- und Nachteile. Unter der Woche arbeite ich in der Stadt, und das ist praktisch. Aber am Wochenende fahre ich so oft wie möglich zu meinen Eltern aufs Dorf. Dort ist es ruhiger als in Leipzig, und ich kann mich am besten erholen.",
          es: "La revista «Wohnen heute» ha preguntado a sus lectoras y lectores: ¿dónde preferís vivir, en la ciudad o en el campo? Aquí tenéis algunas respuestas.\n\nJonas, 24, Colonia: Vivo en Colonia desde hace tres años y la vida en la ciudad me parece genial. Aquí hay muchos bares, cines y conciertos. No necesito coche porque los autobuses y trenes son muy buenos. Claro que los pisos son más caros que en el campo, pero me da igual. En el campo me aburriría demasiado.\n\nBirgit, 41, pueblo cerca de Friburgo: Hace cinco años nos mudamos al campo con nuestros dos hijos. Nuestra casa es más grande y más barata que nuestro antiguo piso en Friburgo. Los niños pueden jugar en el jardín y el aire es mucho mejor. Por desgracia necesitamos dos coches, porque el autobús solo pasa tres veces al día.\n\nMehmet, 67, Hamburgo: Antes vivía en el campo, pero ahora prefiero vivir en la ciudad. El médico, la farmacia y el supermercado están muy cerca. Para las personas mayores eso es muy importante. Solo el ruido me molesta a veces, sobre todo el fin de semana.\n\nLena, 30, Leipzig: Creo que las dos cosas tienen ventajas e inconvenientes. Entre semana trabajo en la ciudad, y eso es práctico. Pero el fin de semana voy siempre que puedo al pueblo de mis padres. Allí hay más tranquilidad que en Leipzig y es donde mejor descanso."
        }
      ],
      vocab: [
        { de: "die Stadt, die Städte", es: "la ciudad" },
        { de: "das Land (auf dem Land)", es: "el campo (en el campo)" },
        { de: "das Dorf, die Dörfer", es: "el pueblo" },
        { de: "die Kneipe", es: "el bar" },
        { de: "langweilig", es: "aburrido" },
        { de: "ziehen (ist gezogen)", es: "mudarse" },
        { de: "die Luft", es: "el aire" },
        { de: "in der Nähe", es: "cerca" },
        { de: "der Lärm", es: "el ruido" },
        { de: "stören", es: "molestar" },
        { de: "ruhig", es: "tranquilo" },
        { de: "der Vorteil / der Nachteil", es: "la ventaja / el inconveniente" },
        { de: "Das ist mir egal.", es: "Me da igual." }
      ],
      exercises: [
        { type: "tf", q: "Jonas hat ein Auto.", answer: false, explain: "Falso: Jonas dice <i>Ich brauche kein Auto</i>, porque el transporte público es muy bueno." },
        { type: "tf", q: "Für Jonas sind die hohen Mieten in der Stadt kein großes Problem.", answer: true, explain: "Correcto: <i>Die Wohnungen sind teurer …, aber das ist mir egal.</i>" },
        { type: "tf", q: "Birgits Familie wohnt jetzt in einer kleineren Wohnung.", answer: false, explain: "Falso: <i>Unser Haus ist größer und billiger als unsere alte Wohnung.</i> Ahora viven en una casa más grande." },
        { type: "mc", q: "Warum braucht Birgits Familie zwei Autos?", options: ["Weil sie in der Stadt arbeiten.", "Weil der Bus nur selten fährt.", "Weil die Kinder weit weg in die Schule gehen."], answer: 1, explain: "<i>…denn der Bus fährt nur dreimal am Tag.</i> «Nur dreimal am Tag» = selten (pocas veces)." },
        { type: "mc", q: "Was findet Mehmet in der Stadt gut?", options: ["Die vielen Konzerte.", "Die ruhigen Wochenenden.", "Dass Arzt und Geschäfte nah sind."], answer: 2, explain: "<i>Der Arzt, die Apotheke und der Supermarkt sind ganz in der Nähe.</i> Los fines de semana, en cambio, le molesta el ruido." },
        { type: "tf", q: "Mehmet findet die Stadt manchmal zu laut.", answer: true, explain: "Correcto: <i>Nur der Lärm stört mich manchmal.</i>" },
        { type: "mc", q: "Was macht Lena am Wochenende?", options: ["Sie arbeitet in Leipzig.", "Sie besucht oft ihre Eltern auf dem Dorf.", "Sie geht in Leipzig in Kneipen."], answer: 1, explain: "<i>Am Wochenende fahre ich so oft wie möglich zu meinen Eltern aufs Dorf.</i>" },
        { type: "match", q: "¿Quién dice qué? Relaciona cada persona con su opinión.", pairs: [["Jonas", "Auf dem Land ist es zu langweilig."], ["Birgit", "Für Kinder ist das Land besser."], ["Mehmet", "Für ältere Leute ist die Stadt praktisch."], ["Lena", "Stadt und Land haben beide Vorteile."]] },
        { type: "mc", q: "¿Qué significa «beides hat Vor- und Nachteile»?", options: ["Las dos cosas tienen ventajas e inconvenientes.", "Las dos cosas son igual de caras.", "Prefiere la ciudad al campo."], answer: 0, explain: "<i>beides</i> = las dos cosas; <i>der Vorteil</i> = la ventaja; <i>der Nachteil</i> = el inconveniente." }
      ]
    },
    {
      id: "a2-2-r02",
      section: "reading",
      title: "Anuncios: cursos y ofertas de viaje",
      summary: "Relacionas situaciones con anuncios de cursos y de viajes, como en el Goethe A2 Lesen.",
      theory: [
        {
          type: "text",
          title: "Estrategia: relacionar situaciones con anuncios",
          html: "En el examen Goethe A2 (Lesen) tienes que relacionar personas que buscan algo con anuncios. Cómo hacerlo:<br>1. Lee cada <b>situación</b> y subraya lo más importante: <b>¿qué busca?</b> y <b>¿qué condición tiene?</b> (horario, precio, edad, lugar…).<br>2. Busca en los anuncios <b>sinónimos</b>, no las mismas palabras: <i>vor der Arbeit</i> ≈ <i>am Morgen, um 7 Uhr</i>; <i>von zu Hause</i> ≈ <i>online</i>; <i>nicht viel bezahlen</i> ≈ <i>günstig, billig</i>.<br>3. Comprueba <b>todas</b> las condiciones: a menudo dos anuncios parecen correctos, pero solo uno cumple todo.<br>4. Palabras típicas de anuncios: <i>inklusive / inkl.</i> (incluido), <i>gegen Aufpreis</i> (pagando un suplemento), <i>ab</i> + precio (desde), <i>Anfänger / Fortgeschrittene</i> (principiantes / avanzados), <i>Anmeldung</i> (inscripción)."
        },
        {
          type: "reading",
          title: "Volkshochschule Mainz – Kursprogramm Frühling",
          de: "A) Spanisch für Anfänger\nSie möchten im Urlaub Tapas bestellen und nach dem Weg fragen? In diesem Kurs lernen Sie die wichtigsten Sätze. Dienstags, 18:30–20:00 Uhr, 10 Termine, 89 €.\n\nB) Fit am Morgen\nRückengymnastik für alle Altersgruppen. Montags und mittwochs, 7:00–8:00 Uhr. Bitte bequeme Kleidung und ein großes Handtuch mitbringen. 65 €.\n\nC) Kochen wie in Italien\nFrische Pasta selbst machen! Samstag, 14. März, 10–15 Uhr. Die Lebensmittel kosten extra (15 €). Maximal 12 Personen.\n\nD) Computer-Grundkurs für Senioren\nSie haben einen neuen Laptop und wissen nicht, wie man E-Mails schreibt oder Fotos verschickt? Wir erklären alles langsam und geduldig. Donnerstags, 10–12 Uhr, 49 €.\n\nE) Fotografieren mit dem Handy\nBessere Fotos ohne teure Kamera! Online-Kurs an 4 Abenden, jeweils 19–21 Uhr. Sie brauchen nur ein Smartphone und Internet. 39 €.\n\nAnmeldung: online unter www.vhs-mainz.de oder persönlich im Büro (Mo–Fr 9–13 Uhr).",
          es: "A) Español para principiantes: ¿Quiere pedir tapas y preguntar por el camino en vacaciones? En este curso aprende las frases más importantes. Martes, 18:30–20:00, 10 sesiones, 89 €.\n\nB) En forma por la mañana: gimnasia para la espalda para todas las edades. Lunes y miércoles, 7:00–8:00. Por favor, traiga ropa cómoda y una toalla grande. 65 €.\n\nC) Cocinar como en Italia: ¡haga usted mismo pasta fresca! Sábado 14 de marzo, 10–15 h. Los alimentos se pagan aparte (15 €). Máximo 12 personas.\n\nD) Curso básico de ordenador para mayores: ¿tiene un portátil nuevo y no sabe cómo escribir correos o enviar fotos? Lo explicamos todo despacio y con paciencia. Jueves, 10–12 h, 49 €.\n\nE) Fotografiar con el móvil: ¡mejores fotos sin una cámara cara! Curso online en 4 tardes, de 19 a 21 h. Solo necesita un smartphone e internet. 39 €.\n\nInscripción: online en www.vhs-mainz.de o en persona en la oficina (lu–vi 9–13 h)."
        },
        {
          type: "reading",
          title: "Reisebüro Sonnenschein – unsere Angebote",
          de: "F) Wochenende in Wien\n2 Nächte im 3-Sterne-Hotel mit Frühstück, Bahnfahrt ab München inklusive. Ab 199 € pro Person.\n\nG) Radtour am Bodensee\n5 Tage, 250 km durch drei Länder. Gepäcktransport inklusive, Leihfahrräder gegen Aufpreis. Für sportliche Familien mit Kindern ab 12 Jahren.\n\nH) Last Minute: Eine Woche Mallorca\nFlug und Hotel direkt am Strand, alles inklusive. Nur noch wenige Plätze frei! 549 €.\n\nI) Wandern in den Alpen\nFür Anfänger und Fortgeschrittene. Übernachtung in einfachen Berghütten. Unser Wanderführer spricht Deutsch und Englisch. 7 Tage, 420 €.",
          es: "F) Fin de semana en Viena: 2 noches en un hotel de 3 estrellas con desayuno, viaje en tren desde Múnich incluido. Desde 199 € por persona.\n\nG) Ruta en bici por el lago de Constanza: 5 días, 250 km por tres países. Transporte de equipaje incluido, bicicletas de alquiler con suplemento. Para familias deportistas con hijos a partir de 12 años.\n\nH) Última hora: una semana en Mallorca. Vuelo y hotel en primera línea de playa, todo incluido. ¡Solo quedan pocas plazas! 549 €.\n\nI) Senderismo en los Alpes: para principiantes y avanzados. Alojamiento en refugios de montaña sencillos. Nuestro guía habla alemán e inglés. 7 días, 420 €."
        }
      ],
      vocab: [
        { de: "die Volkshochschule (VHS)", es: "escuela pública de adultos" },
        { de: "der Anfänger / die Anfängerin", es: "el/la principiante" },
        { de: "Fortgeschrittene", es: "avanzados" },
        { de: "der Termin", es: "la sesión, la cita" },
        { de: "mitbringen", es: "traer (consigo)" },
        { de: "die Lebensmittel (Pl.)", es: "los alimentos" },
        { de: "geduldig", es: "paciente" },
        { de: "die Anmeldung", es: "la inscripción" },
        { de: "inklusive", es: "incluido" },
        { de: "gegen Aufpreis", es: "con suplemento" },
        { de: "das Gepäck", es: "el equipaje" },
        { de: "die Übernachtung", es: "la noche (de alojamiento)" },
        { de: "wandern", es: "hacer senderismo" }
      ],
      exercises: [
        { type: "match", q: "Cursos: ¿qué anuncio (A–E) es el adecuado para cada persona?", pairs: [["Frau Berger (72) möchte lernen, wie man Fotos per E-Mail schickt.", "D"], ["Tim fährt im Sommer nach Spanien und möchte ein bisschen die Sprache lernen.", "A"], ["Sandra hat oft Rückenschmerzen und möchte vor der Arbeit Sport machen.", "B"], ["Paul kocht gern, hat aber nur am Wochenende Zeit.", "C"], ["Jana möchte von zu Hause aus lernen, wie sie schönere Bilder macht.", "E"]] },
        { type: "match", q: "Viajes: ¿qué anuncio (F–I) es el adecuado para cada persona?", pairs: [["Familie Koch sucht einen aktiven Urlaub mit dem Fahrrad.", "G"], ["Herr und Frau Schulz möchten ein kurzes Wochenende in einer Großstadt verbringen.", "F"], ["Moritz möchte eine Woche am Meer faulenzen und sich um nichts kümmern.", "H"], ["Clara möchte in den Bergen laufen und einfach übernachten.", "I"]] },
        { type: "tf", q: "Im Kochkurs sind die Lebensmittel im Preis inklusive.", answer: false, explain: "Falso: <i>Die Lebensmittel kosten extra (15 €).</i> «extra» = aparte." },
        { type: "tf", q: "Für den Fotokurs muss man nicht in die Volkshochschule fahren.", answer: true, explain: "Correcto: es un <i>Online-Kurs</i>; solo se necesita un smartphone e internet." },
        { type: "mc", q: "Was muss man zur Rückengymnastik mitbringen?", options: ["Eine Kamera.", "Bequeme Kleidung und ein Handtuch.", "Ein Fahrrad."], answer: 1, explain: "<i>Bitte bequeme Kleidung und ein großes Handtuch mitbringen.</i>" },
        { type: "mc", q: "Was ist bei der Radtour am Bodensee inklusive?", options: ["Die Leihfahrräder.", "Der Transport vom Gepäck.", "Der Flug."], answer: 1, explain: "<i>Gepäcktransport inklusive</i>. Las bicis de alquiler cuestan un suplemento (<i>gegen Aufpreis</i>)." },
        { type: "tf", q: "Bei der Reise nach Wien muss man die Zugfahrt extra bezahlen.", answer: false, explain: "Falso: <i>Bahnfahrt ab München inklusive</i>: el tren está incluido." },
        { type: "mc", q: "Wie kann man sich für die VHS-Kurse anmelden?", options: ["Nur telefonisch.", "Online oder persönlich im Büro.", "Nur am Samstag."], answer: 1, explain: "<i>Anmeldung: online … oder persönlich im Büro.</i>" }
      ]
    },
    // ───────────────────────── LISTENING ─────────────────────────
    {
      id: "a2-2-l01",
      section: "listening",
      title: "En la radio y en la estación: tiempo, tráfico y avisos",
      summary: "Entiendes el parte meteorológico, las noticias de tráfico, los avisos de megafonía y los anuncios de radio.",
      theory: [
        {
          type: "text",
          title: "Estrategia: escuchar avisos",
          html: "Los avisos de radio y megafonía son rápidos, pero muy previsibles. Antes de escuchar, lee la pregunta y piensa <b>qué tipo de dato</b> buscas: ¿una hora? ¿un número de vía? ¿un lugar? ¿el tiempo?<br>• <b>Tiempo</b>: <i>die Sonne scheint, es regnet, es schneit, bewölkt, windig, das Gewitter, Grad</i>. Atento a los comparativos: <i>wärmer, kühler</i>.<br>• <b>Tráfico</b>: <i>der Stau, der Unfall, die Baustelle, gesperrt, die Umleitung</i>.<br>• <b>Estación</b>: <i>das Gleis, die Abfahrt, die Verspätung, fällt aus</i>.<br>Escucha cada audio dos veces: la primera para la idea general, la segunda para el detalle."
        },
        {
          type: "audio",
          title: "1. Der Wetterbericht",
          text: "Und jetzt das Wetter für morgen, Samstag: Im Norden wird es bewölkt und windig, mit Temperaturen bis 14 Grad. Im Süden scheint meistens die Sonne. Dort wird es mit 22 Grad deutlich wärmer. Am Nachmittag kann es in den Alpen Gewitter geben. Am Sonntag wird es überall etwas kühler, und es regnet oft.",
          es: "Y ahora el tiempo para mañana, sábado: en el norte estará nublado y hará viento, con temperaturas de hasta 14 grados. En el sur lucirá el sol casi todo el día. Allí hará bastante más calor, con 22 grados. Por la tarde puede haber tormentas en los Alpes. El domingo refrescará un poco en todas partes y lloverá a menudo."
        },
        {
          type: "audio",
          title: "2. Die Verkehrsmeldungen",
          text: "Hier sind die Verkehrsmeldungen. Auf der A3 zwischen Frankfurt und Würzburg gibt es nach einem Unfall fünf Kilometer Stau. Bitte fahren Sie vorsichtig. Die A5 bei Karlsruhe ist wegen Bauarbeiten bis Montag gesperrt. Nehmen Sie bitte die Umleitung über die B3.",
          es: "Estas son las noticias de tráfico. En la A3 entre Fráncfort y Wurzburgo hay cinco kilómetros de atasco tras un accidente. Por favor, conduzcan con precaución. La A5 a la altura de Karlsruhe está cortada por obras hasta el lunes. Por favor, tomen el desvío por la B3."
        },
        {
          type: "audio",
          title: "3. Durchsage am Bahnhof",
          text: "Achtung an Gleis 7: Der ICE 578 nach Hamburg, planmäßige Abfahrt 14:20 Uhr, hat heute etwa 20 Minuten Verspätung. Wir bitten um Entschuldigung. Reisende nach Hannover können auch den Regionalexpress um 14:25 Uhr von Gleis 9 nehmen.",
          es: "Atención en la vía 7: el ICE 578 con destino Hamburgo, con salida prevista a las 14:20, lleva hoy unos 20 minutos de retraso. Les pedimos disculpas. Los viajeros con destino Hannover pueden tomar también el Regionalexpress de las 14:25 en la vía 9."
        },
        {
          type: "audio",
          title: "4. Radiowerbung",
          text: "Sie möchten endlich fit werden? Dann kommen Sie ins Sportstudio „Aktiv“! Diesen Monat ist der erste Monat für alle neuen Mitglieder kostenlos. Wir haben jeden Tag von 6 bis 23 Uhr geöffnet. Rufen Sie uns an: 0761 22 33 44.",
          es: "¿Quiere ponerse en forma por fin? ¡Entonces venga al gimnasio «Aktiv»! Este mes, el primer mes es gratis para todos los nuevos socios. Abrimos todos los días de 6 a 23 h. Llámenos: 0761 22 33 44."
        }
      ],
      vocab: [
        { de: "der Wetterbericht", es: "el parte meteorológico" },
        { de: "bewölkt", es: "nublado" },
        { de: "windig", es: "ventoso" },
        { de: "das Gewitter", es: "la tormenta" },
        { de: "kühl", es: "fresco" },
        { de: "der Stau", es: "el atasco" },
        { de: "der Unfall", es: "el accidente" },
        { de: "gesperrt", es: "cortado (carretera)" },
        { de: "die Umleitung", es: "el desvío" },
        { de: "die Durchsage", es: "el aviso por megafonía" },
        { de: "die Verspätung", es: "el retraso" },
        { de: "kostenlos", es: "gratis" },
        { de: "das Mitglied", es: "el socio, el miembro" }
      ],
      exercises: [
        { type: "mc", audio: "Und jetzt das Wetter für morgen, Samstag: Im Norden wird es bewölkt und windig, mit Temperaturen bis 14 Grad. Im Süden scheint meistens die Sonne. Dort wird es mit 22 Grad deutlich wärmer. Am Nachmittag kann es in den Alpen Gewitter geben. Am Sonntag wird es überall etwas kühler, und es regnet oft.", q: "Wie wird das Wetter am Samstag im Süden?", options: ["Bewölkt und windig.", "Sonnig und warm.", "Es regnet den ganzen Tag."], answer: 1, explain: "<i>Im Süden scheint meistens die Sonne … 22 Grad, deutlich wärmer.</i> Bewölkt y windig es en el norte." },
        { type: "tf", audio: "Und jetzt das Wetter für morgen, Samstag: Im Norden wird es bewölkt und windig, mit Temperaturen bis 14 Grad. Im Süden scheint meistens die Sonne. Dort wird es mit 22 Grad deutlich wärmer. Am Nachmittag kann es in den Alpen Gewitter geben. Am Sonntag wird es überall etwas kühler, und es regnet oft.", q: "Am Sonntag wird es wärmer.", answer: false, explain: "Falso: <i>Am Sonntag wird es überall etwas kühler</i> (más fresco)." },
        { type: "mc", audio: "Hier sind die Verkehrsmeldungen. Auf der A3 zwischen Frankfurt und Würzburg gibt es nach einem Unfall fünf Kilometer Stau. Bitte fahren Sie vorsichtig. Die A5 bei Karlsruhe ist wegen Bauarbeiten bis Montag gesperrt. Nehmen Sie bitte die Umleitung über die B3.", q: "Warum gibt es auf der A3 Stau?", options: ["Wegen eines Unfalls.", "Wegen Bauarbeiten.", "Wegen Schnee."], answer: 0, explain: "<i>…nach einem Unfall fünf Kilometer Stau.</i> Las obras (<i>Bauarbeiten</i>) son en la A5." },
        { type: "tf", audio: "Hier sind die Verkehrsmeldungen. Auf der A3 zwischen Frankfurt und Würzburg gibt es nach einem Unfall fünf Kilometer Stau. Bitte fahren Sie vorsichtig. Die A5 bei Karlsruhe ist wegen Bauarbeiten bis Montag gesperrt. Nehmen Sie bitte die Umleitung über die B3.", q: "Man kann die A5 bei Karlsruhe bis Montag nicht benutzen.", answer: true, explain: "Correcto: <i>Die A5 … ist bis Montag gesperrt.</i> <i>gesperrt</i> = cortada." },
        { type: "mc", audio: "Achtung an Gleis 7: Der ICE 578 nach Hamburg, planmäßige Abfahrt 14:20 Uhr, hat heute etwa 20 Minuten Verspätung. Wir bitten um Entschuldigung. Reisende nach Hannover können auch den Regionalexpress um 14:25 Uhr von Gleis 9 nehmen.", q: "Wann fährt der ICE nach Hamburg heute ungefähr ab?", options: ["Um 14:20 Uhr.", "Um 14:25 Uhr.", "Um 14:40 Uhr."], answer: 2, explain: "Salida prevista 14:20 + 20 minutos de retraso = hacia las <b>14:40</b>. 14:25 es el Regionalexpress." },
        { type: "mc", audio: "Achtung an Gleis 7: Der ICE 578 nach Hamburg, planmäßige Abfahrt 14:20 Uhr, hat heute etwa 20 Minuten Verspätung. Wir bitten um Entschuldigung. Reisende nach Hannover können auch den Regionalexpress um 14:25 Uhr von Gleis 9 nehmen.", q: "Sie möchten nach Hannover. Von welchem Gleis fährt der Regionalexpress?", options: ["Gleis 7.", "Gleis 9.", "Gleis 14."], answer: 1, explain: "<i>…den Regionalexpress um 14:25 Uhr von Gleis 9.</i>" },
        { type: "tf", audio: "Sie möchten endlich fit werden? Dann kommen Sie ins Sportstudio „Aktiv“! Diesen Monat ist der erste Monat für alle neuen Mitglieder kostenlos. Wir haben jeden Tag von 6 bis 23 Uhr geöffnet. Rufen Sie uns an: 0761 22 33 44.", q: "Neue Mitglieder bezahlen im ersten Monat nichts.", answer: true, explain: "Correcto: <i>der erste Monat … kostenlos</i> (gratis)." },
        { type: "dictation", audio: "Morgen wird es im Süden wärmer als im Norden." },
        { type: "dictation", audio: "Der Zug hat heute zwanzig Minuten Verspätung.", answers: ["Der Zug hat heute zwanzig Minuten Verspätung.", "Der Zug hat heute 20 Minuten Verspätung."] }
      ]
    },
    {
      id: "a2-2-l02",
      section: "listening",
      title: "Conversaciones: planear una fiesta, un viaje y comprar ropa",
      summary: "Escuchas conversaciones cotidianas con propuestas, comparaciones y adjetivos.",
      theory: [
        {
          type: "text",
          title: "Estrategia: conversaciones con decisiones",
          html: "En estas conversaciones las personas <b>proponen</b>, <b>comparan</b> y al final <b>deciden</b>. Las preguntas del examen suelen preguntar por la <b>decisión final</b>, no por la primera idea.<br>• Propuestas: <i>Sollen wir…? Wie wäre es mit…? Ich würde gern…</i><br>• Rechazo: <i>Ich weiß nicht… Das ist zu teuer / zu lang. Lieber…</i><br>• Decisión: <i>Dann nehme ich… Okay, so machen wir es. Perfekt!</i><br>Presta atención a los comparativos (<i>größer, kürzer, teurer, besser</i>): suelen ser la clave."
        },
        {
          type: "audio",
          title: "1. Eine Überraschungsparty",
          lines: [
            { s: "Lisa", de: "Du, Tom, nächsten Samstag hat Anna Geburtstag. Sollen wir eine Überraschungsparty machen?" },
            { s: "Tom", de: "Gute Idee! Wo wollen wir feiern? Bei dir oder bei mir?" },
            { s: "Lisa", de: "Deine Wohnung ist größer als meine. Wäre es möglich, bei dir zu feiern?" },
            { s: "Tom", de: "Ja, klar. Wie viele Leute möchtest du einladen?" },
            { s: "Lisa", de: "Ich denke, so fünfzehn Personen. Ich kümmere mich um die Einladungen." },
            { s: "Tom", de: "Super. Dann kaufe ich die Getränke. Was meinst du, sollen wir selbst kochen oder Pizza bestellen?" },
            { s: "Lisa", de: "Pizza ist einfacher. Aber ein selbst gemachter Kuchen wäre schön. Ich backe einen Schokoladenkuchen, den mag Anna am liebsten." },
            { s: "Tom", de: "Perfekt. Dann treffen wir uns am Samstag um fünf bei mir, okay?" },
            { s: "Lisa", de: "Okay, bis Samstag!" }
          ],
          es: "Lisa: Oye, Tom, el sábado que viene es el cumpleaños de Anna. ¿Hacemos una fiesta sorpresa? – Tom: ¡Buena idea! ¿Dónde lo celebramos? ¿En tu casa o en la mía? – Lisa: Tu piso es más grande que el mío. ¿Sería posible celebrarlo en tu casa? – Tom: Sí, claro. ¿Cuánta gente quieres invitar? – Lisa: Creo que unas quince personas. Yo me ocupo de las invitaciones. – Tom: Genial. Entonces yo compro las bebidas. ¿Qué te parece, cocinamos nosotros o pedimos pizza? – Lisa: La pizza es más fácil. Pero un pastel casero estaría bien. Hago una tarta de chocolate, es la que más le gusta a Anna. – Tom: Perfecto. Entonces quedamos el sábado a las cinco en mi casa, ¿vale? – Lisa: Vale, ¡hasta el sábado!"
        },
        {
          type: "audio",
          title: "2. Wohin in den Herbstferien?",
          lines: [
            { s: "Jan", de: "Wohin fahren wir in den Herbstferien? Ich würde gern ans Meer fahren." },
            { s: "Mia", de: "Ans Meer? Im Oktober ist es dort schon ziemlich kalt. Ich wäre lieber in den Bergen." },
            { s: "Jan", de: "Hm, gut. Und wie fahren wir? Mit dem Zug oder mit dem Auto?" },
            { s: "Mia", de: "Mit dem Zug. Das ist zwar teurer, aber bequemer und besser für die Umwelt." },
            { s: "Jan", de: "Na gut. Dann suche ich heute Abend ein Hotel in Österreich." },
            { s: "Mia", de: "Super! Ich freue mich schon darauf." }
          ],
          es: "Jan: ¿Adónde vamos en las vacaciones de otoño? Me gustaría ir al mar. – Mia: ¿Al mar? En octubre allí ya hace bastante frío. Preferiría estar en la montaña. – Jan: Mmm, vale. ¿Y cómo vamos? ¿En tren o en coche? – Mia: En tren. Es más caro, pero más cómodo y mejor para el medio ambiente. – Jan: Bueno. Entonces esta noche busco un hotel en Austria. – Mia: ¡Genial! Ya tengo ganas."
        },
        {
          type: "audio",
          title: "3. Im Bekleidungsgeschäft",
          lines: [
            { s: "Verkäuferin", de: "Guten Tag, kann ich Ihnen helfen?" },
            { s: "Herr Wolf", de: "Ja, ich suche eine warme Jacke für den Winter." },
            { s: "Verkäuferin", de: "Wie gefällt Ihnen diese graue Jacke hier? Sie ist sehr warm und wasserdicht." },
            { s: "Herr Wolf", de: "Die ist schön, aber ein bisschen zu lang. Haben Sie auch eine kürzere?" },
            { s: "Verkäuferin", de: "Ja, diese schwarze hier ist kürzer. Welche Größe brauchen Sie?" },
            { s: "Herr Wolf", de: "Größe 52, glaube ich. Kann ich sie anprobieren?" },
            { s: "Verkäuferin", de: "Natürlich, die Umkleidekabine ist dort hinten." },
            { s: "Herr Wolf", de: "So, die schwarze passt besser als die graue. Was kostet sie?" },
            { s: "Verkäuferin", de: "129 Euro. Die graue ist teurer, sie kostet 159 Euro." },
            { s: "Herr Wolf", de: "Gut, dann nehme ich die schwarze. Kann ich mit Karte bezahlen?" },
            { s: "Verkäuferin", de: "Ja, gern." }
          ],
          es: "Dependienta: Buenos días, ¿puedo ayudarle? – Sr. Wolf: Sí, busco una chaqueta de abrigo para el invierno. – Dependienta: ¿Qué le parece esta chaqueta gris? Abriga mucho y es impermeable. – Sr. Wolf: Es bonita, pero un poco demasiado larga. ¿Tiene también una más corta? – Dependienta: Sí, esta negra es más corta. ¿Qué talla necesita? – Sr. Wolf: La 52, creo. ¿Puedo probármela? – Dependienta: Claro, el probador está allí al fondo. – Sr. Wolf: Bueno, la negra me queda mejor que la gris. ¿Cuánto cuesta? – Dependienta: 129 euros. La gris es más cara, cuesta 159 euros. – Sr. Wolf: Bien, entonces me llevo la negra. ¿Puedo pagar con tarjeta? – Dependienta: Sí, claro."
        }
      ],
      vocab: [
        { de: "die Überraschungsparty", es: "la fiesta sorpresa" },
        { de: "feiern", es: "celebrar" },
        { de: "einladen", es: "invitar" },
        { de: "die Einladung", es: "la invitación" },
        { de: "die Getränke (Pl.)", es: "las bebidas" },
        { de: "backen", es: "hornear" },
        { de: "die Umwelt", es: "el medio ambiente" },
        { de: "die Jacke", es: "la chaqueta" },
        { de: "wasserdicht", es: "impermeable" },
        { de: "die Größe", es: "la talla" },
        { de: "anprobieren", es: "probarse (ropa)" },
        { de: "die Umkleidekabine", es: "el probador" },
        { de: "passen", es: "quedar bien (de talla)" }
      ],
      exercises: [
        {
          type: "mc",
          lines: [
            { s: "Tom", de: "Gute Idee! Wo wollen wir feiern? Bei dir oder bei mir?" },
            { s: "Lisa", de: "Deine Wohnung ist größer als meine. Wäre es möglich, bei dir zu feiern?" },
            { s: "Tom", de: "Ja, klar. Wie viele Leute möchtest du einladen?" }
          ],
          q: "Warum feiern sie bei Tom?",
          options: ["Weil Tom Geburtstag hat.", "Weil Toms Wohnung größer ist.", "Weil Lisa keine Zeit hat."],
          answer: 1,
          explain: "<i>Deine Wohnung ist größer als meine.</i> El cumpleaños es de Anna, no de Tom."
        },
        {
          type: "tf",
          lines: [
            { s: "Lisa", de: "Ich denke, so fünfzehn Personen. Ich kümmere mich um die Einladungen." },
            { s: "Tom", de: "Super. Dann kaufe ich die Getränke." }
          ],
          q: "Lisa schreibt die Einladungen.",
          answer: true,
          explain: "Correcto: <i>Ich kümmere mich um die Einladungen</i> = yo me ocupo de las invitaciones."
        },
        {
          type: "tf",
          lines: [
            { s: "Tom", de: "Was meinst du, sollen wir selbst kochen oder Pizza bestellen?" },
            { s: "Lisa", de: "Pizza ist einfacher. Aber ein selbst gemachter Kuchen wäre schön. Ich backe einen Schokoladenkuchen, den mag Anna am liebsten." }
          ],
          q: "Sie wollen das ganze Essen selbst kochen.",
          answer: false,
          explain: "Falso: piden pizza (<i>Pizza ist einfacher</i>); solo la tarta será casera."
        },
        {
          type: "mc",
          lines: [
            { s: "Tom", de: "Perfekt. Dann treffen wir uns am Samstag um fünf bei mir, okay?" },
            { s: "Lisa", de: "Okay, bis Samstag!" }
          ],
          q: "Wann treffen sich Lisa und Tom?",
          options: ["Am Samstag um 15 Uhr.", "Am Samstag um 17 Uhr.", "Am Sonntag um 5 Uhr."],
          answer: 1,
          explain: "<i>am Samstag um fünf</i> = a las cinco de la tarde, es decir, a las 17 h."
        },
        {
          type: "mc",
          lines: [
            { s: "Jan", de: "Wohin fahren wir in den Herbstferien? Ich würde gern ans Meer fahren." },
            { s: "Mia", de: "Ans Meer? Im Oktober ist es dort schon ziemlich kalt. Ich wäre lieber in den Bergen." },
            { s: "Jan", de: "Hm, gut. Und wie fahren wir? Mit dem Zug oder mit dem Auto?" },
            { s: "Mia", de: "Mit dem Zug. Das ist zwar teurer, aber bequemer und besser für die Umwelt." },
            { s: "Jan", de: "Na gut. Dann suche ich heute Abend ein Hotel in Österreich." }
          ],
          q: "Wohin und wie fahren Jan und Mia?",
          options: ["Ans Meer, mit dem Auto.", "In die Berge, mit dem Zug.", "In die Berge, mit dem Auto."],
          answer: 1,
          explain: "Jan quería ir al mar, pero al final van a la montaña (un hotel en Austria) y en tren. Fíjate en la decisión final."
        },
        {
          type: "mc",
          lines: [
            { s: "Verkäuferin", de: "Wie gefällt Ihnen diese graue Jacke hier? Sie ist sehr warm und wasserdicht." },
            { s: "Herr Wolf", de: "Die ist schön, aber ein bisschen zu lang. Haben Sie auch eine kürzere?" }
          ],
          q: "Was gefällt Herrn Wolf an der grauen Jacke nicht?",
          options: ["Sie ist zu lang.", "Sie ist nicht warm genug.", "Die Farbe ist hässlich."],
          answer: 0,
          explain: "<i>…aber ein bisschen zu lang. Haben Sie auch eine kürzere?</i>"
        },
        {
          type: "mc",
          lines: [
            { s: "Herr Wolf", de: "So, die schwarze passt besser als die graue. Was kostet sie?" },
            { s: "Verkäuferin", de: "129 Euro. Die graue ist teurer, sie kostet 159 Euro." },
            { s: "Herr Wolf", de: "Gut, dann nehme ich die schwarze. Kann ich mit Karte bezahlen?" }
          ],
          q: "Wie viel bezahlt Herr Wolf?",
          options: ["159 Euro.", "129 Euro.", "52 Euro."],
          answer: 1,
          explain: "Se lleva la negra, que cuesta 129 €. 159 € es el precio de la gris y 52 es su talla."
        },
        {
          type: "tf",
          lines: [
            { s: "Herr Wolf", de: "So, die schwarze passt besser als die graue. Was kostet sie?" },
            { s: "Verkäuferin", de: "129 Euro. Die graue ist teurer, sie kostet 159 Euro." }
          ],
          q: "Die schwarze Jacke ist teurer als die graue.",
          answer: false,
          explain: "Falso: <i>Die graue ist teurer.</i> La negra es más barata."
        },
        { type: "dictation", audio: "Die schwarze Jacke passt besser als die graue." }
      ]
    },
    // ───────────────────────── WRITING ─────────────────────────
    {
      id: "a2-2-w01",
      section: "writing",
      title: "Correo semiformal: pedir información y hacer una petición",
      summary: "Escribes mensajes formales con Sie, tres puntos y fórmulas de cortesía con Konjunktiv II.",
      theory: [
        {
          type: "text",
          title: "La tarea del examen (Goethe A2, Schreiben Teil 2)",
          html: "Recibes una situación y <b>tres puntos (Leitpunkte)</b> que debes tratar en un mensaje <b>formal</b> de unas <b>40 palabras</b> a una persona o institución que no conoces bien (una escuela, un hotel, tu profesora, el casero…).<br><br>Claves para aprobar:<br>• Trata <b>los tres puntos</b>, cada uno con 1–2 frases.<br>• Usa siempre <b>Sie</b> (y <i>Ihnen, Ihr</i>) con mayúscula.<br>• Incluye <b>saludo</b>, una frase de <b>introducción</b>, los puntos, un <b>cierre</b> y la <b>despedida</b> con tu nombre.<br>• Para pedir algo, el Konjunktiv II es tu mejor amigo: <i>Könnten Sie…? Ich würde gern wissen, … Wäre es möglich, …?</i>"
        },
        {
          type: "table",
          title: "Estructura y fórmulas útiles",
          headers: ["Parte", "Fórmulas", "Español"],
          rows: [
            ["Asunto (Betreff)", "Anfrage Deutschkurs / Zimmerreservierung", "Consulta curso de alemán / Reserva de habitación"],
            ["Saludo", "Sehr geehrte Damen und Herren, / Sehr geehrte Frau Weber, / Sehr geehrter Herr Braun,", "Estimados señores: / Estimada Sra. Weber: / Estimado Sr. Braun:"],
            ["Introducción", "ich habe Ihre Anzeige im Internet gelesen. / ich schreibe Ihnen, weil …", "he leído su anuncio en internet. / le escribo porque…"],
            ["Preguntas y peticiones", "Könnten Sie mir bitte sagen, …? / Ich würde gern wissen, ob … / Wäre es möglich, …? / Ich hätte noch eine Frage: …", "¿Podría decirme…? / Me gustaría saber si… / ¿Sería posible…? / Tengo otra pregunta: …"],
            ["Cierre", "Vielen Dank im Voraus. / Ich freue mich auf Ihre Antwort.", "Gracias de antemano. / Quedo a la espera de su respuesta."],
            ["Despedida", "Mit freundlichen Grüßen + nombre", "Atentamente + nombre"]
          ],
          note: "Después de la coma del saludo, la primera palabra se escribe en minúscula (ich habe…), salvo que sea un sustantivo o Sie."
        },
        {
          type: "examples",
          title: "Frases útiles con Konjunktiv II y preguntas indirectas",
          items: [
            { de: "<b>Könnten</b> Sie mir bitte mehr Informationen schicken?", es: "¿Podría enviarme más información, por favor?" },
            { de: "Ich <b>würde</b> gern wissen, wie viel der Kurs <b>kostet</b>.", es: "Me gustaría saber cuánto cuesta el curso." },
            { de: "Ich <b>würde</b> gern wissen, <b>ob</b> das Frühstück inklusive <b>ist</b>.", es: "Me gustaría saber si el desayuno está incluido." },
            { de: "<b>Wäre</b> es möglich, den Termin auf Freitag zu verschieben?", es: "¿Sería posible cambiar la cita al viernes?" },
            { de: "<b>Könnten</b> Sie mir sagen, wann der nächste Kurs <b>beginnt</b>?", es: "¿Podría decirme cuándo empieza el próximo curso?" },
            { de: "Ich <b>hätte</b> noch eine Frage: Gibt es einen Parkplatz?", es: "Tengo otra pregunta: ¿hay aparcamiento?" },
            { de: "Leider kann ich am Montag nicht kommen, <b>weil</b> ich arbeiten muss.", es: "Lamentablemente no puedo ir el lunes porque tengo que trabajar." },
            { de: "Ich interessiere mich <b>für</b> Ihren Kochkurs.", es: "Me interesa su curso de cocina." },
            { de: "Ich freue mich <b>auf</b> Ihre Antwort.", es: "Quedo a la espera de su respuesta." },
            { de: "Vielen Dank im Voraus.", es: "Muchas gracias de antemano." }
          ]
        },
        {
          type: "reading",
          title: "Modelo: consulta a una escuela de idiomas",
          de: "Betreff: Anfrage Deutschkurs A2\n\nSehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige im Internet gelesen und interessiere mich für den Deutschkurs A2. Könnten Sie mir bitte sagen, wann der nächste Kurs beginnt? Ich würde auch gern wissen, wie viel der Kurs kostet. Wäre es möglich, vorher eine Probestunde zu machen?\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAna Martín",
          es: "Asunto: Consulta curso de alemán A2\n\nEstimados señores:\n\nHe leído su anuncio en internet y me interesa el curso de alemán A2. ¿Podrían decirme cuándo empieza el próximo curso? También me gustaría saber cuánto cuesta. ¿Sería posible hacer antes una clase de prueba?\n\nGracias de antemano.\n\nAtentamente,\nAna Martín"
        },
        {
          type: "tip",
          title: "Truco: un punto, una frase con un conector",
          html: "Para cada Leitpunkt escribe una frase y, si puedes, añade una razón con <b>weil</b> o <b>denn</b>: <i>Gibt es auch einen Kurs am Abend? Ich arbeite nämlich bis 17 Uhr.</i> / <i>…, denn ich arbeite bis 17 Uhr.</i><br>Así demuestras más gramática sin escribir textos largos. Al final, revisa: ¿3 puntos? ¿Sie con mayúscula? ¿verbo en 2ª posición / al final en subordinadas?"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Hallo Herr Braun</i> en un mensaje formal → ✓ <i>Sehr geehrter Herr Braun,</i><br>✗ <i>Sehr geehrte Herr…</i> → ✓ <i>Sehr geehrt<b>er</b> Herr / Sehr geehrt<b>e</b> Frau</i><br>✗ <i>Können Sie mir sagen, wann <b>beginnt</b> der Kurs?</i> → ✓ <i>…, wann der Kurs <b>beginnt</b>?</i><br>✗ <i>sie / ihnen</i> en minúscula cuando hablas de «usted» → ✓ <i><b>Sie / Ihnen / Ihr</b></i><br>✗ <i>Saludos</i> → ✓ <i>Mit freundlichen Grüßen</i> (formal) / <i>Viele Grüße</i> (semiformal)."
        }
      ],
      vocab: [
        { de: "die Anfrage", es: "la consulta, la solicitud de información" },
        { de: "die Anzeige", es: "el anuncio" },
        { de: "die Information, die Informationen", es: "la información" },
        { de: "die Reservierung", es: "la reserva" },
        { de: "das Doppelzimmer / das Einzelzimmer", es: "la habitación doble / individual" },
        { de: "die Probestunde", es: "la clase de prueba" },
        { de: "im Voraus", es: "de antemano" },
        { de: "die Antwort", es: "la respuesta" },
        { de: "verschieben", es: "aplazar, cambiar de fecha" },
        { de: "Mit freundlichen Grüßen", es: "Atentamente" }
      ],
      exercises: [
        { type: "mc", q: "Escribes a una escuela y no sabes el nombre de la persona. ¿Cómo empiezas?", options: ["Liebe Damen und Herren,", "Sehr geehrte Damen und Herren,", "Hallo Damen und Herren,"], answer: 1, explain: "Fórmula estándar formal cuando no conoces el nombre: <i>Sehr geehrte Damen und Herren,</i>" },
        { type: "fill", q: "Ich ___ gern wissen, wie viel der Kurs kostet.", answers: ["würde"], explain: "<i>Ich <b>würde</b> gern wissen, …</i> = Me gustaría saber… (Konjunktiv II de cortesía)." },
        { type: "order", q: "Ordena: «¿Podría enviarme más información, por favor?»", words: ["Könnten", "Sie", "mir", "bitte", "mehr", "Informationen", "schicken?"], explain: "<i>Könnten</i> al principio (pregunta) y el infinitivo <i>schicken</i> al final." },
        { type: "mc", q: "¿Qué despedida es adecuada para un correo formal?", options: ["Mit freundlichen Grüßen", "Tschüss und bis bald!", "Liebe Grüße und Küsse"], answer: 0, explain: "<i>Mit freundlichen Grüßen</i> es la despedida formal estándar. Las otras son para amigos." },
        { type: "fill", q: "Vielen Dank im Voraus. Ich freue mich ___ Ihre Antwort.", answers: ["auf"], explain: "La respuesta todavía no ha llegado → <i>sich freuen <b>auf</b></i> + acusativo." },
        {
          type: "write",
          prompt: "Has visto un anuncio de una escuela de idiomas en Múnich. Escribe un correo formal (unas 40–50 palabras) a la escuela:<br>• Pregunta cuánto cuesta el curso A2.<br>• Pregunta cuándo empieza el próximo curso.<br>• Pregunta si hay también un curso por la tarde-noche (trabajas hasta las 17 h).",
          minWords: 35,
          checklist: [
            { label: "Saludo formal (Sehr geehrte…)", keywords: ["geehrt"] },
            { label: "Pregunta por el precio", keywords: ["kost", "preis", "gebühr"] },
            { label: "Pregunta por el inicio del curso", keywords: ["beginn", "anfang", "start"] },
            { label: "Pregunta por un curso de tarde-noche", keywords: ["abend", "nachmittag"] },
            { label: "Usas Konjunktiv II de cortesía", keywords: ["könnt", "würd", "wär", "hätt"] },
            { label: "Despedida formal", keywords: ["freundlich"] }
          ],
          model: "Sehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige gelesen und interessiere mich für den Deutschkurs A2. Könnten Sie mir bitte sagen, wie viel der Kurs kostet? Ich würde auch gern wissen, wann der nächste Kurs beginnt. Gibt es auch einen Kurs am Abend? Ich arbeite nämlich bis 17 Uhr.\n\nMit freundlichen Grüßen\nCarmen López"
        },
        {
          type: "write",
          prompt: "Quieres reservar una habitación en el «Hotel Seeblick». Escribe al hotel (unas 40–50 palabras):<br>• Quieres una habitación doble del 12 al 14 de mayo: ¿está libre?<br>• Pregunta si el desayuno está incluido.<br>• Llegas muy tarde (a las 23 h): pregunta si es posible.",
          minWords: 35,
          checklist: [
            { label: "Saludo formal", keywords: ["geehrt"] },
            { label: "Habitación doble y fechas", keywords: ["doppelzimmer", "zimmer"] },
            { label: "Pregunta por el desayuno", keywords: ["frühstück"] },
            { label: "Llegada tarde (23 Uhr)", keywords: ["23", "spät", "abend", "nacht"] },
            { label: "Petición cortés (Konjunktiv II o pregunta indirecta)", keywords: ["könnt", "würd", "wär", "hätt", "ob"] },
            { label: "Despedida formal", keywords: ["freundlich"] }
          ],
          model: "Sehr geehrte Damen und Herren,\n\nich möchte vom 12. bis 14. Mai ein Doppelzimmer in Ihrem Hotel reservieren. Ist in dieser Zeit noch ein Zimmer frei? Ich würde auch gern wissen, ob das Frühstück im Preis inklusive ist. Wir kommen leider erst um 23 Uhr an. Wäre das möglich?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nJavier Ruiz"
        }
      ]
    },
    {
      id: "a2-2-w02",
      section: "writing",
      title: "Describir personas y objetos y dar tu opinión",
      summary: "Usas adjetivos declinados y comparaciones para describir y opinar por escrito.",
      theory: [
        {
          type: "text",
          title: "Describir a una persona",
          html: "Para describir a alguien habla de su <b>aspecto</b> (Aussehen) y de su <b>carácter</b> (Charakter):<br>• Con <b>sein</b> + adjetivo sin terminación: <i>Sie ist <b>groß</b> und <b>schlank</b>. Er ist sehr <b>lustig</b>.</i><br>• Con <b>haben</b> / <b>tragen</b> + acusativo con adjetivo declinado: <i>Er hat <b>kurze, dunkle</b> Haare. Sie hat <b>blaue</b> Augen. Er trägt eine <b>schwarze</b> Brille.</i><br>• Comparando: <i>Mein Bruder ist <b>größer als</b> ich, aber <b>nicht so sportlich wie</b> meine Schwester.</i>"
        },
        {
          type: "text",
          title: "Describir un objeto",
          html: "Para un objeto (por ejemplo, algo que has perdido) di: <b>tamaño</b> (<i>groß, klein</i>), <b>color</b> (<i>rot, dunkelblau</i>), <b>material</b> con <b>aus</b> + dativo (<i>aus Leder, aus Holz, aus Metall</i>), <b>forma</b> (<i>rund, eckig</i>) y <b>qué tiene dentro / cómo es</b>: <i>Es ist eine <b>kleine, braune</b> Tasche <b>aus Leder</b> mit einem <b>langen</b> Gurt.</i>"
        },
        {
          type: "table",
          title: "Adjetivos útiles",
          headers: ["Aspecto", "Carácter", "Objetos"],
          rows: [
            ["groß / klein", "nett / freundlich", "neu / alt"],
            ["schlank / dick", "lustig / ernst", "leicht / schwer"],
            ["jung / alt", "ruhig / laut", "bequem / unbequem"],
            ["blond / dunkel (Haare)", "hilfsbereit", "praktisch / unpraktisch"],
            ["lang / kurz (Haare)", "ehrlich", "modern / altmodisch"],
            ["hübsch / attraktiv", "fleißig / faul", "billig / teuer"],
            ["sportlich", "schüchtern", "rund / eckig"]
          ]
        },
        {
          type: "text",
          title: "Dar tu opinión",
          html: "Estructuras para opinar:<br>• <b>Ich finde, …</b> + frase normal: <i>Ich finde, das Leben in der Stadt <b>ist</b> teuer.</i><br>• <b>Ich glaube / denke, dass …</b> + verbo al final: <i>Ich glaube, dass das Land ruhiger <b>ist</b>.</i><br>• <b>Meiner Meinung nach</b> + verbo inmediatamente: <i>Meiner Meinung nach <b>ist</b> der Zug bequemer.</i><br>• <b>Für mich ist … wichtiger als …</b>: <i>Für mich ist Ruhe wichtiger als Geld.</i><br>• <b>Der Vorteil / Nachteil ist, dass …</b><br><br>Estructura de un texto de opinión corto: <b>opinión → razón (weil/denn) → comparación → conclusión</b>."
        },
        {
          type: "examples",
          title: "Ejemplos",
          items: [
            { de: "Meine beste Freundin heißt Clara. Sie ist <b>groß</b> und hat <b>lange, blonde</b> Haare.", es: "Mi mejor amiga se llama Clara. Es alta y tiene el pelo largo y rubio." },
            { de: "Sie ist sehr <b>hilfsbereit</b> und <b>lustiger als</b> ich.", es: "Es muy servicial y más divertida que yo." },
            { de: "Mein Opa trägt immer einen <b>alten, grauen</b> Hut.", es: "Mi abuelo siempre lleva un sombrero viejo y gris." },
            { de: "Er hat einen <b>kurzen</b> Bart und <b>grüne</b> Augen.", es: "Tiene barba corta y ojos verdes." },
            { de: "Ich suche einen <b>schwarzen</b> Rucksack <b>aus Stoff</b>.", es: "Busco una mochila negra de tela." },
            { de: "Es ist ein <b>kleines, rundes</b> Handy mit einer <b>roten</b> Hülle.", es: "Es un móvil pequeño y redondeado con una funda roja." },
            { de: "<b>Ich finde</b>, Fahrräder sind <b>praktischer als</b> Autos.", es: "Creo que las bicis son más prácticas que los coches." },
            { de: "<b>Meiner Meinung nach ist</b> das Leben auf dem Land <b>gesünder</b>.", es: "En mi opinión, la vida en el campo es más sana." },
            { de: "<b>Ich glaube, dass</b> die Stadt für junge Leute interessanter <b>ist</b>.", es: "Creo que la ciudad es más interesante para los jóvenes." },
            { de: "<b>Für mich ist</b> eine ruhige Wohnung <b>wichtiger als</b> ein großer Balkon.", es: "Para mí es más importante un piso tranquilo que un balcón grande." },
            { de: "<b>Der Vorteil ist, dass</b> alles in der Nähe <b>ist</b>.", es: "La ventaja es que todo está cerca." },
            { de: "<b>Ein Nachteil ist</b> der Lärm.", es: "Un inconveniente es el ruido." }
          ]
        },
        {
          type: "tip",
          title: "Truco: varios adjetivos seguidos",
          html: "Si pones dos adjetivos delante del mismo sustantivo, <b>los dos llevan la misma terminación</b> y se separan con coma: <i>ein klein<b>er</b>, rot<b>er</b> Koffer / mit einem lang<b>en</b>, schwarz<b>en</b> Mantel / lang<b>e</b>, blond<b>e</b> Haare</i>.<br>Y para no repetir siempre <i>sehr</i>, usa: <i>ziemlich</i> (bastante), <i>total</i> (coloquial: totalmente), <i>ein bisschen</i> (un poco), <i>zu</i> (demasiado)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "✗ <i>Meiner Meinung nach das Leben ist…</i> → ✓ <i>Meiner Meinung nach <b>ist</b> das Leben…</i> (verbo en 2ª posición)<br>✗ <i>Ich glaube, dass das Land <b>ist</b> ruhiger.</i> → ✓ <i>…, dass das Land ruhiger <b>ist</b>.</i><br>✗ <i>Sie hat el pelo largo</i> → «el pelo» en alemán suele ir en plural y sin artículo: ✓ <i>Sie hat lang<b>e</b> Haare.</i><br>✗ <i>Er ist alto</i> → ✓ <i>Er ist <b>groß</b>.</i> (<i>hoch</i> es solo para cosas: <i>ein hoher Berg</i>)."
        }
      ],
      vocab: [
        { de: "das Aussehen", es: "el aspecto" },
        { de: "der Charakter", es: "el carácter" },
        { de: "die Haare (Pl.)", es: "el pelo" },
        { de: "die Augen (Pl.)", es: "los ojos" },
        { de: "die Brille", es: "las gafas" },
        { de: "der Bart", es: "la barba" },
        { de: "schlank", es: "delgado" },
        { de: "hilfsbereit", es: "servicial, dispuesto a ayudar" },
        { de: "ehrlich", es: "sincero" },
        { de: "schüchtern", es: "tímido" },
        { de: "aus Leder / aus Holz", es: "de cuero / de madera" },
        { de: "meiner Meinung nach", es: "en mi opinión" },
        { de: "gesund", es: "sano" }
      ],
      exercises: [
        { type: "fill", q: "Meine Schwester hat ___ , ___ Haare. (lang / blond)", blanks: [["lange"], ["blonde"]], explain: "<i>Haare</i> es plural sin artículo y en acusativo → los dos adjetivos en <b>-e</b>." },
        { type: "mc", q: "Meiner Meinung nach ___ interessanter als auf dem Land.", options: ["das Leben in der Stadt ist", "ist das Leben in der Stadt", "das Leben in der Stadt sein"], answer: 1, explain: "<i>Meiner Meinung nach</i> ocupa la 1ª posición → el verbo (<i>ist</i>) va justo después." },
        { type: "order", q: "Ordena: «Creo que el tren es más cómodo que el coche.»", words: ["Ich", "glaube,", "dass", "der", "Zug", "bequemer", "als", "das", "Auto", "ist."], answers: ["Ich glaube, dass der Zug bequemer ist als das Auto."], explain: "Tras <i>dass</i> el verbo va al final. La comparación con <i>als</i> puede ir antes o después del verbo." },
        { type: "translate", q: "Mi mejor amigo es alto y muy simpático.", answers: ["Mein bester Freund ist groß und sehr nett.", "Mein bester Freund ist groß und sehr sympathisch."], explain: "<i>mein bester Freund</i>: nominativo masculino con posesivo → -er. Detrás de <i>ist</i>, los adjetivos sin terminación." },
        { type: "mc", q: "Er trägt immer eine ___ Brille.", options: ["schwarze", "schwarzen", "schwarzes"], answer: 0, explain: "<i>die Brille</i>, acusativo femenino con <i>eine</i> → <b>-e</b>." },
        {
          type: "write",
          prompt: "Ayer olvidaste tu bolso en el tren de Colonia a Bonn. Escribe a la oficina de objetos perdidos (Fundbüro) un mensaje formal (unas 40–50 palabras):<br>• Di cuándo y dónde lo perdiste.<br>• Describe el bolso (tamaño, color, material…).<br>• Di qué hay dentro y pide que te llamen.",
          minWords: 35,
          checklist: [
            { label: "Saludo formal", keywords: ["geehrt"] },
            { label: "Cuándo y dónde (tren, ayer)", keywords: ["zug", "gestern", "bahn"] },
            { label: "Descripción con adjetivos (color, tamaño)", keywords: ["klein", "groß", "braun", "schwarz", "rot", "blau", "grau", "grün", "weiß"] },
            { label: "Material o detalle (aus…, mit…)", keywords: ["aus", "leder", "stoff", "mit"] },
            { label: "Qué hay dentro", keywords: ["darin", "in der tasche", "drin", "portemonnaie", "geldbeutel", "schlüssel", "handy"] },
            { label: "Petición cortés", keywords: ["könnt", "würd", "wär", "bitte"] },
            { label: "Despedida formal", keywords: ["freundlich"] }
          ],
          model: "Sehr geehrte Damen und Herren,\n\nich habe gestern Abend im Zug von Köln nach Bonn meine Tasche vergessen. Sie ist klein, aus braunem Leder und hat einen langen Gurt. In der Tasche sind mein Geldbeutel, ein blauer Schal und meine Schlüssel. Könnten Sie mich bitte anrufen, wenn Sie die Tasche finden?\n\nMit freundlichen Grüßen\nLucía Gómez"
        },
        {
          type: "write",
          prompt: "En un foro alemán preguntan: «Stadt oder Land – wo lebst du lieber?». Escribe tu opinión (unas 40–60 palabras):<br>• Dónde y cómo vives tú.<br>• Tu opinión con una razón (weil / denn).<br>• Una comparación entre la ciudad y el campo (ventaja o inconveniente).",
          minWords: 40,
          checklist: [
            { label: "Dónde vives", keywords: ["wohne", "lebe"] },
            { label: "Expresión de opinión", keywords: ["meinung", "finde", "glaube", "denke"] },
            { label: "Razón con weil / denn", keywords: ["weil", "denn"] },
            { label: "Comparación (…er als / so … wie / lieber)", keywords: ["als", "wie", "lieber", "besser", "am liebsten"] },
            { label: "Ventaja o inconveniente", keywords: ["vorteil", "nachteil", "aber", "leider"] }
          ],
          model: "Ich wohne in Madrid, in einer kleinen Wohnung im Zentrum. Meiner Meinung nach ist das Leben in der Stadt interessanter als auf dem Land, denn es gibt mehr Kinos, Museen und Restaurants. Ein Nachteil ist, dass die Mieten sehr hoch sind. Auf dem Land ist es ruhiger und billiger, aber für mich ist es dort zu langweilig."
        }
      ]
    },
    // ───────────────────────── SPEAKING ─────────────────────────
    {
      id: "a2-2-s01",
      section: "speaking",
      title: "Opinar, estar de acuerdo y negociar un plan",
      summary: "Das sehe ich auch so – Wie wäre es mit…? – Lieber am Sonntag: frases para el Goethe A2 Sprechen Teil 3.",
      theory: [
        {
          type: "text",
          title: "La tarea: etwas gemeinsam planen (Sprechen Teil 3)",
          html: "En la tercera parte del examen oral planificas algo con tu compañero/a (una visita, un regalo, una fiesta). Cada uno tiene una agenda distinta y tenéis que <b>proponer</b>, <b>reaccionar</b> y <b>poneros de acuerdo</b>.<br><br>Lo que el examinador quiere oír:<br>• propuestas: <i>Wollen wir…? Wie wäre es mit…? Wir könnten…</i><br>• reacciones positivas y negativas con razón: <i>Gute Idee! / Da kann ich leider nicht, weil…</i><br>• comparaciones para elegir: <i>Das ist billiger / praktischer als…</i><br>• un acuerdo final: <i>Okay, dann machen wir das so.</i>"
        },
        {
          type: "examples",
          title: "Dar tu opinión",
          items: [
            { de: "<b>Ich finde</b>, das ist eine gute Idee.", es: "Me parece una buena idea." },
            { de: "<b>Meiner Meinung nach</b> ist das zu teuer.", es: "En mi opinión es demasiado caro." },
            { de: "<b>Ich glaube, dass</b> Anna Blumen lieber mag.", es: "Creo que a Anna le gustan más las flores." },
            { de: "<b>Was meinst du?</b> / <b>Was denkst du?</b>", es: "¿Qué opinas? / ¿Qué piensas?" },
            { de: "<b>Für mich ist</b> das nicht so wichtig.", es: "Para mí eso no es tan importante." }
          ]
        },
        {
          type: "examples",
          title: "Estar de acuerdo o no",
          items: [
            { de: "<b>Da hast du recht.</b>", es: "Tienes razón." },
            { de: "<b>Das sehe ich auch so.</b>", es: "Yo también lo veo así." },
            { de: "<b>Einverstanden!</b> / <b>Okay, machen wir das so.</b>", es: "¡De acuerdo! / Vale, lo hacemos así." },
            { de: "<b>Ich bin nicht sicher.</b> Ist das nicht zu teuer?", es: "No estoy seguro/a. ¿No es demasiado caro?" },
            { de: "<b>Das finde ich nicht so gut</b>, weil es zu lange dauert.", es: "Eso no me parece tan bien porque dura demasiado." },
            { de: "<b>Ich sehe das anders.</b>", es: "Yo lo veo de otra manera." }
          ]
        },
        {
          type: "examples",
          title: "Proponer, rechazar con cortesía y comparar",
          items: [
            { de: "<b>Wollen wir</b> am Samstag ins Kino gehen?", es: "¿Vamos al cine el sábado?" },
            { de: "<b>Wie wäre es mit</b> einem Picknick im Park?", es: "¿Qué tal un pícnic en el parque?", note: "mit + dativo: mit einem Picknick." },
            { de: "<b>Wie wäre es, wenn</b> wir am Sonntag Fahrrad fahren?", es: "¿Qué te parece si el domingo montamos en bici?" },
            { de: "<b>Wir könnten</b> auch ein Buch kaufen.", es: "También podríamos comprar un libro." },
            { de: "Am Samstag <b>kann ich leider nicht</b>. Da muss ich arbeiten.", es: "El sábado no puedo, lo siento. Tengo que trabajar." },
            { de: "<b>Lieber</b> am Sonntag, da habe ich mehr Zeit.", es: "Mejor el domingo, tengo más tiempo." },
            { de: "Ein Gutschein ist <b>praktischer als</b> Blumen.", es: "Un vale regalo es más práctico que unas flores." },
            { de: "Das Restaurant ist <b>nicht so teuer wie</b> das Hotel.", es: "El restaurante no es tan caro como el hotel." }
          ]
        },
        {
          type: "tip",
          title: "Truco: nunca digas solo «Nein»",
          html: "Si rechazas una propuesta, sigue la fórmula <b>lástima + razón + nueva propuesta</b>:<br><i>Am Freitag kann ich <b>leider</b> nicht, <b>weil</b> ich einen Termin beim Arzt habe. <b>Wie wäre es mit</b> Samstag?</i><br>Así la conversación sigue y demuestras más gramática."
        }
      ],
      vocab: [
        { de: "die Meinung", es: "la opinión" },
        { de: "recht haben", es: "tener razón" },
        { de: "einverstanden", es: "de acuerdo" },
        { de: "der Vorschlag", es: "la propuesta" },
        { de: "vorschlagen", es: "proponer" },
        { de: "der Gutschein", es: "el vale regalo" },
        { de: "das Picknick", es: "el pícnic" },
        { de: "Zeit haben", es: "tener tiempo" },
        { de: "leider", es: "lamentablemente" },
        { de: "sicher", es: "seguro" }
      ],
      exercises: [
        { type: "speak", prompt: "Repite para dar tu opinión:", target: "Ich finde, das ist eine gute Idee." },
        { type: "speak", prompt: "Repite esta opinión con comparación:", target: "Meiner Meinung nach ist der Zug bequemer als das Auto." },
        { type: "mc", q: "Tu compañero dice: «Wollen wir am Samstag ins Kino gehen?» El sábado no puedes. ¿Cuál es la mejor respuesta?", options: ["Am Samstag kann ich leider nicht. Wie wäre es mit Sonntag?", "Nein.", "Ich gehe nicht ins Kino, das ist langweilig, tschüss."], answer: 0, explain: "Rechazo cortés + nueva propuesta: así se negocia en el examen (y en la vida real)." },
        { type: "mc", q: "Wie wäre es mit ___ Picknick im Park?", options: ["einem", "ein", "einen"], answer: 0, explain: "<i>mit</i> rige dativo; <i>das Picknick</i> es neutro → <i>mit <b>einem</b> Picknick</i>." },
        { type: "speak", prompt: "Haz una propuesta. Repite:", target: "Wie wäre es, wenn wir am Sonntag ein Picknick machen?" },
        {
          type: "speak",
          prompt: "Situación: una compañera de clase, Frau Keller, se jubila. Con tu compañero tenéis que elegir un regalo: flores, un libro o un vale para un restaurante. Habla durante 1 minuto: propón, compara las opciones, da tu opinión y llega a un acuerdo.",
          checklist: [
            { label: "Haces una propuesta (Wie wäre es mit… / Wir könnten…)", keywords: ["wie wäre", "könnten", "wollen wir", "sollen wir"] },
            { label: "Comparas dos opciones (…er als / nicht so … wie)", keywords: ["als", "wie", "lieber", "besser"] },
            { label: "Das tu opinión (Ich finde / Meiner Meinung nach)", keywords: ["finde", "meinung", "glaube"] },
            { label: "Das una razón (weil / denn)", keywords: ["weil", "denn"] },
            { label: "Cierras con un acuerdo", keywords: ["einverstanden", "machen wir", "okay", "gute idee"] }
          ],
          model: "Wir könnten Frau Keller Blumen schenken. Aber Blumen sind nicht so lange schön, oder? Wie wäre es mit einem Buch? Ich glaube, sie liest gern. Hm, aber ein Gutschein für ein Restaurant ist besser als ein Buch, denn dann kann sie mit ihrem Mann essen gehen. Meiner Meinung nach ist das die schönste Idee. Einverstanden? Gut, dann machen wir das so."
        },
        {
          type: "speak",
          prompt: "Te preguntan: «Wo lebt man besser – in der Stadt oder auf dem Land?» Responde durante unos 40 segundos: tu opinión, dos razones y una comparación.",
          checklist: [
            { label: "Expresas tu opinión", keywords: ["finde", "meinung", "glaube", "denke"] },
            { label: "Das al menos una razón con weil / denn", keywords: ["weil", "denn"] },
            { label: "Usas un comparativo (ruhiger, teurer, besser…)", keywords: ["er als", "lieber", "besser", "mehr"] },
            { label: "Mencionas una ventaja o un inconveniente", keywords: ["vorteil", "nachteil", "aber", "leider"] }
          ],
          model: "Ich finde, man lebt in der Stadt besser, weil es dort mehr Arbeit und mehr Freizeitangebote gibt. Die Busse und Bahnen sind auch besser als auf dem Land. Aber die Wohnungen sind teurer, und es ist lauter. Für Familien mit Kindern ist das Land vielleicht besser, denn die Luft ist sauberer."
        },
        { type: "mc", q: "¿Qué significa «Da hast du recht»?", options: ["Tienes razón.", "Ahí tienes derecho.", "Ahí está tu derecha."], answer: 0, explain: "<i>recht haben</i> = tener razón. Sirve para mostrar acuerdo." }
      ]
    },
    {
      id: "a2-2-s02",
      section: "speaking",
      title: "Preguntas corteses e indirectas; hablar de ti",
      summary: "Könnten Sie mir sagen, …? Wissen Sie, ob …? y las tarjetas del Goethe A2 Sprechen Teil 1 y 2.",
      theory: [
        {
          type: "text",
          title: "Teil 1: preguntar con tarjetas (Themenkarten)",
          html: "En la primera parte del examen oral recibes tarjetas con un tema y una palabra, por ejemplo <i>Freizeit – Sport?</i>. Con esa palabra tienes que <b>hacer una pregunta</b> a tu compañero/a y luego <b>responder</b> a la suya.<br>• Usa preguntas W o de sí/no: <i>Welchen Sport machst du? / Machst du gern Sport?</i><br>• Responde con frases completas y añade un detalle: <i>Ich spiele zweimal pro Woche Fußball, denn das macht mir Spaß.</i>"
        },
        {
          type: "text",
          title: "Teil 2: hablar de ti",
          html: "En la segunda parte recibes una tarjeta con una pregunta (por ejemplo <i>Was machen Sie in Ihrer Freizeit?</i>) y cuatro aspectos. Hablas un minuto. Para que tu monólogo sea rico:<br>• usa <b>conectores</b>: <i>und, aber, denn, weil, außerdem, dann</i><br>• usa <b>comparativos y superlativos</b>: <i>am liebsten, lieber als</i><br>• usa el <b>Perfekt</b> para contar algo pasado y <b>würde gern</b> para un deseo."
        },
        {
          type: "examples",
          title: "Preguntas corteses e indirectas",
          items: [
            { de: "Entschuldigung, <b>können Sie mir sagen, wo</b> die Toilette <b>ist</b>?", es: "Perdone, ¿puede decirme dónde está el baño?" },
            { de: "<b>Wissen Sie, ob</b> dieser Bus zum Bahnhof <b>fährt</b>?", es: "¿Sabe si este autobús va a la estación?" },
            { de: "<b>Darf ich fragen, woher</b> Sie <b>kommen</b>?", es: "¿Puedo preguntarle de dónde es?" },
            { de: "<b>Könnten</b> Sie das bitte noch einmal wiederholen?", es: "¿Podría repetirlo otra vez, por favor?" },
            { de: "<b>Könnten</b> Sie bitte etwas langsamer sprechen?", es: "¿Podría hablar un poco más despacio, por favor?" },
            { de: "<b>Ich hätte eine Frage:</b> Wann öffnet das Museum?", es: "Tengo una pregunta: ¿cuándo abre el museo?" }
          ]
        },
        {
          type: "examples",
          title: "Tarjetas: palabra → pregunta → respuesta",
          items: [
            { de: "Wohnen? → <b>Wo und wie wohnst du?</b> – Ich wohne in einer kleinen Wohnung in Valencia.", es: "¿Vivienda? → ¿Dónde y cómo vives? – Vivo en un piso pequeño en Valencia." },
            { de: "Sprachen? → <b>Welche Sprachen sprichst du?</b> – Spanisch, Englisch und ein bisschen Deutsch.", es: "¿Idiomas? → ¿Qué idiomas hablas? – Español, inglés y un poco de alemán." },
            { de: "Lieblingsessen? → <b>Was isst du am liebsten?</b> – Am liebsten esse ich Paella.", es: "¿Comida favorita? → ¿Qué es lo que más te gusta comer? – Lo que más me gusta es la paella." },
            { de: "Urlaub? → <b>Wohin bist du im letzten Urlaub gefahren?</b> – Ich bin nach Portugal gefahren.", es: "¿Vacaciones? → ¿Adónde fuiste en tus últimas vacaciones? – Fui a Portugal." },
            { de: "Wochenende? → <b>Was machst du am Wochenende?</b> – Ich treffe mich oft mit Freunden.", es: "¿Fin de semana? → ¿Qué haces el fin de semana? – A menudo quedo con amigos." },
            { de: "Beruf? → <b>Was bist du von Beruf?</b> – Ich bin Krankenpfleger.", es: "¿Profesión? → ¿A qué te dedicas? – Soy enfermero." },
            { de: "Interessen? → <b>Wofür interessierst du dich?</b> – Ich interessiere mich für Musik.", es: "¿Intereses? → ¿Qué te interesa? – Me interesa la música." },
            { de: "Zukunft? → <b>Was würdest du gern einmal machen?</b> – Ich würde gern einmal nach Japan reisen.", es: "¿Futuro? → ¿Qué te gustaría hacer algún día? – Me gustaría viajar algún día a Japón." }
          ]
        },
        {
          type: "tip",
          title: "Truco: si no entiendes, pregunta con cortesía",
          html: "En el examen (y en la vida) está permitido pedir ayuda: <i>Wie bitte? / Könnten Sie das bitte wiederholen? / Was bedeutet …?</i> Es mucho mejor que quedarte en silencio.<br>Y en Teil 1, con tu compañero/a usa <b>du</b>; con el examinador, <b>Sie</b>."
        }
      ],
      vocab: [
        { de: "die Frage, die Fragen", es: "la pregunta" },
        { de: "wiederholen", es: "repetir" },
        { de: "langsam", es: "despacio" },
        { de: "der Beruf", es: "la profesión" },
        { de: "das Lieblingsessen", es: "la comida favorita" },
        { de: "die Freizeit", es: "el tiempo libre" },
        { de: "die Sprache, die Sprachen", es: "el idioma" },
        { de: "das Interesse", es: "el interés" },
        { de: "öffnen", es: "abrir" },
        { de: "einmal", es: "una vez; algún día" }
      ],
      exercises: [
        { type: "speak", prompt: "Pregunta con cortesía dónde está el baño. Repite:", target: "Entschuldigung, können Sie mir sagen, wo die Toilette ist?" },
        { type: "speak", prompt: "Pregunta si este autobús va a la estación. Repite:", target: "Wissen Sie, ob dieser Bus zum Bahnhof fährt?" },
        { type: "mc", q: "Tarjeta: «Wohnen?». ¿Qué pregunta es correcta?", options: ["Wo wohnst du?", "Wohnen du wo?", "Wo du wohnst?"], answer: 0, explain: "Pregunta W directa: palabra W + verbo + sujeto. <i>Wo du wohnst</i> sería solo una subordinada." },
        { type: "mc", q: "Tarjeta: «Sport?». ¿Qué pregunta es correcta?", options: ["Machst du gern Sport?", "Du gern Sport machst?", "Sport machst gern du?"], answer: 0, explain: "Pregunta de sí/no: el verbo conjugado va en primera posición." },
        { type: "mc", q: "¿Qué pregunta indirecta es correcta?", options: ["Könnten Sie mir sagen, wann beginnt der Kurs?", "Könnten Sie mir sagen, wann der Kurs beginnt?", "Könnten Sie mir sagen, ob wann der Kurs beginnt?"], answer: 1, explain: "En la pregunta indirecta el verbo conjugado va al final: <i>…, wann der Kurs <b>beginnt</b>?</i>" },
        {
          type: "speak",
          prompt: "Teil 1 – Themenkarten. Formula una pregunta para cada tarjeta y respóndela tú mismo: «Beruf?», «Urlaub?», «Wochenende?», «Lieblingsessen?».",
          checklist: [
            { label: "Pregunta sobre la profesión", keywords: ["beruf", "arbeitest"] },
            { label: "Pregunta sobre las vacaciones", keywords: ["urlaub"] },
            { label: "Pregunta sobre el fin de semana", keywords: ["wochenende"] },
            { label: "Pregunta sobre la comida favorita", keywords: ["isst", "essen", "lieblingsessen"] },
            { label: "Respuestas con frases completas", keywords: ["ich"] }
          ],
          model: "Was bist du von Beruf? – Ich bin Lehrerin, ich arbeite in einer Grundschule. Wohin fährst du im Urlaub am liebsten? – Am liebsten fahre ich ans Meer. Was machst du am Wochenende? – Ich treffe mich mit Freunden oder ich gehe wandern. Was ist dein Lieblingsessen? – Mein Lieblingsessen ist Tortilla."
        },
        {
          type: "speak",
          prompt: "Teil 2 – Habla un minuto sobre el tema «Freizeit: Was machen Sie in Ihrer Freizeit?». Aspectos: Hobbys – mit wem? – am Wochenende – ein Wunsch für die Zukunft.",
          checklist: [
            { label: "Hablas de tus hobbys", keywords: ["gern", "hobby", "spiele", "lese", "mache"] },
            { label: "Dices con quién", keywords: ["mit"] },
            { label: "Hablas del fin de semana", keywords: ["wochenende", "samstag", "sonntag"] },
            { label: "Expresas un deseo (würde gern / möchte)", keywords: ["würde", "möchte", "hätte", "wäre"] },
            { label: "Usas conectores (denn, weil, aber, außerdem)", keywords: ["denn", "weil", "aber", "außerdem"] }
          ],
          model: "In meiner Freizeit lese ich gern und ich spiele Tennis. Am liebsten spiele ich mit meiner Schwester, denn sie spielt besser als ich. Am Wochenende treffe ich mich oft mit Freunden, wir gehen ins Kino oder essen zusammen. Außerdem koche ich gern. In Zukunft würde ich gern Gitarre spielen lernen, aber ich habe leider nicht so viel Zeit."
        },
        { type: "speak", prompt: "Pregunta con cortesía de dónde es la otra persona. Repite:", target: "Darf ich fragen, woher Sie kommen?" }
      ]
    },
    // ───────────────────────── MEDIATION ─────────────────────────
    {
      id: "a2-2-m01",
      section: "mediation",
      title: "Mediar: resumir, explicar y ayudar a otros",
      summary: "Pasas información del español al alemán y del alemán al español, por escrito y de palabra.",
      theory: [
        {
          type: "text",
          title: "¿Qué es mediar?",
          html: "Mediar no es traducir palabra por palabra: es <b>transmitir lo importante</b> a otra persona que no entiende el idioma. Estrategias:<br>1. <b>Selecciona</b>: ¿qué necesita saber la otra persona? (fechas, horas, precios, peticiones). Deja fuera los detalles.<br>2. <b>Simplifica</b>: frases cortas, vocabulario que dominas.<br>3. <b>Parafrasea</b> si no sabes una palabra: <i>billete de ida y vuelta</i> → <i>eine Fahrkarte nach München und wieder zurück</i>.<br>4. <b>Usa estructuras de mediación</b>: <i>Sie fragt, ob… / Er möchte wissen, wann… / Sie sagt, dass… / Er bittet dich, …</i>"
        },
        {
          type: "examples",
          title: "Frases útiles para mediar",
          items: [
            { de: "Meine Freundin <b>möchte wissen, ob</b> es eine Ermäßigung für Studenten <b>gibt</b>.", es: "Mi amiga quiere saber si hay descuento para estudiantes." },
            { de: "<b>Sie fragt, wann</b> der nächste Zug nach München <b>fährt</b>.", es: "Pregunta cuándo sale el próximo tren a Múnich." },
            { de: "<b>Er sagt, dass</b> er erst um 20 Uhr <b>ankommt</b>.", es: "Dice que no llega hasta las 20 h." },
            { de: "<b>Sie bittet dich</b>, sie vom Bahnhof abzuholen.", es: "Te pide que la recojas en la estación." },
            { de: "<b>Das bedeutet</b>, dass man nachts leise sein muss.", es: "Eso significa que por la noche hay que hacer silencio." },
            { de: "<b>Wie sagt man auf Deutsch …?</b> / <b>Das ist so etwas wie …</b>", es: "¿Cómo se dice en alemán…? / Es algo así como…" }
          ]
        },
        {
          type: "tip",
          title: "Truco: las preguntas indirectas son tu herramienta",
          html: "Al mediar casi siempre transmites preguntas de otra persona. Usa lo que has aprendido en la lección de preguntas indirectas: <b>ob</b> para preguntas de sí/no y <b>W-Wort</b> para las demás, ¡con el verbo al final!"
        }
      ],
      vocab: [
        { de: "die Fahrkarte", es: "el billete" },
        { de: "hin und zurück", es: "ida y vuelta" },
        { de: "die Ermäßigung", es: "el descuento" },
        { de: "abholen", es: "recoger (a alguien)" },
        { de: "die Hausverwaltung", es: "la administración de la finca" },
        { de: "der Müll / die Mülltonne", es: "la basura / el cubo de basura" },
        { de: "das Treppenhaus", es: "la escalera (del edificio)" },
        { de: "der Keller", es: "el sótano" },
        { de: "die Nachtruhe", es: "el horario de silencio nocturno" },
        { de: "der Tintenfisch / der Krake", es: "el pulpo, el calamar" }
      ],
      exercises: [
        {
          type: "write",
          source: "¡Hola! Al final llego a Berlín el viernes a las 18:30 en tren, a la estación central (Hauptbahnhof). ¿Crees que tu compañero de piso Felix podría recogerme? Llevo una maleta muy grande… Ah, por cierto, soy vegetariana, por si cocináis algo. El sábado me encantaría visitar el Reichstag. ¡Besos! Marta",
          prompt: "Tu amiga española Marta te ha enviado este mensaje. Escribe a tu compañero de piso alemán Felix un mensaje en alemán (unas 40 palabras) con lo más importante: cuándo y dónde llega, qué le pide y qué debe saber.",
          minWords: 30,
          checklist: [
            { label: "Día y hora de llegada", keywords: ["freitag", "18:30", "18.30", "halb sieben"] },
            { label: "Lugar (Hauptbahnhof)", keywords: ["hauptbahnhof", "bahnhof"] },
            { label: "La petición de recogerla", keywords: ["abhol"] },
            { label: "La maleta grande", keywords: ["koffer"] },
            { label: "Es vegetariana", keywords: ["vegetarisch", "vegetarierin", "kein fleisch"] },
            { label: "Plan del sábado", keywords: ["reichstag", "samstag"] }
          ],
          model: "Hallo Felix, Marta kommt am Freitag um 18:30 Uhr mit dem Zug am Hauptbahnhof an. Sie fragt, ob du sie abholen könntest, denn sie hat einen sehr großen Koffer. Sie ist übrigens Vegetarierin und isst kein Fleisch. Am Samstag möchte sie gern den Reichstag besuchen. Danke! Viele Grüße"
        },
        {
          type: "write",
          text: "Liebe Mieterinnen und Mieter,\nab dem 1. Juni wird der Müll nur noch dienstags abgeholt. Bitte stellen Sie die Mülltonnen schon am Montagabend an die Straße.\nFahrräder dürfen nicht mehr im Treppenhaus stehen. Bitte benutzen Sie den Fahrradkeller.\nVon 22 bis 6 Uhr ist Nachtruhe.\nIhre Hausverwaltung",
          prompt: "Tu tía española vive en este edificio y no entiende el aviso. Explícale en español (unas 40 palabras) qué cambia y qué tiene que hacer.",
          minWords: 30,
          checklist: [
            { label: "La basura se recoge solo los martes", keywords: ["martes"] },
            { label: "Sacar los cubos el lunes por la noche", keywords: ["lunes"] },
            { label: "Las bicis no pueden estar en la escalera", keywords: ["bici", "bicicleta"] },
            { label: "Usar el sótano para bicis", keywords: ["sótano", "sotano"] },
            { label: "Silencio de 22 a 6 h", keywords: ["22", "silencio", "ruido"] }
          ],
          model: "Tía, es un aviso de la administración del edificio. Desde el 1 de junio la basura solo se recoge los martes, así que tienes que sacar los cubos a la calle el lunes por la noche. Las bicicletas ya no pueden estar en la escalera: hay que dejarlas en el sótano para bicis. Y de 22 a 6 h hay que guardar silencio."
        },
        {
          type: "speak",
          source: "Turista española (a ti): «Por favor, ¿me ayudas? Quiero un billete de ida y vuelta a Múnich para mañana por la mañana, temprano. Soy estudiante, ¿hay descuento? Y pregúntale también de qué andén sale el tren.»",
          prompt: "Estás en la taquilla (Fahrkartenschalter) de la estación de Stuttgart con una turista española que no habla alemán. Habla con el empleado en alemán y transmite todo lo que ella quiere.",
          checklist: [
            { label: "Saludas y explicas que ayudas a la turista", keywords: ["guten tag", "freundin", "touristin", "sie spricht"] },
            { label: "Billete de ida y vuelta a Múnich", keywords: ["hin und zurück", "münchen"] },
            { label: "Para mañana por la mañana temprano", keywords: ["morgen früh", "morgen", "früh"] },
            { label: "Preguntas por el descuento para estudiantes", keywords: ["ermäßigung", "rabatt", "student"] },
            { label: "Preguntas por el andén (Gleis)", keywords: ["gleis"] },
            { label: "Usas una pregunta cortés o indirecta", keywords: ["könnten", "ob", "möchte wissen", "würde"] }
          ],
          model: "Guten Tag! Ich helfe dieser Touristin, sie spricht leider kein Deutsch. Sie möchte eine Fahrkarte nach München, hin und zurück, für morgen früh. Sie ist Studentin. Sie möchte wissen, ob es eine Ermäßigung für Studenten gibt. Und könnten Sie uns bitte sagen, von welchem Gleis der Zug abfährt? Vielen Dank!"
        },
        { type: "mc", q: "Quieres decir «abono mensual» pero no sabes la palabra alemana (Monatskarte). ¿Qué es lo mejor al mediar?", options: ["Quedarte callado.", "Parafrasear: «eine Fahrkarte für einen ganzen Monat».", "Decirlo en español más alto."], answer: 1, explain: "Parafrasear con palabras que conoces es una estrategia clave de mediación: el mensaje llega igual." },
        {
          type: "mc",
          source: "Mi hermano llega el sábado a las nueve de la noche y pregunta si puede dormir en tu sofá.",
          q: "¿Cuál es el mejor resumen en alemán para tu amiga alemana?",
          options: [
            "Mein Bruder kommt am Samstag um 21 Uhr an. Er fragt, ob er auf deinem Sofa schlafen kann.",
            "Mein Bruder kommt am Samstag. Er fragt, kann er schlafen auf deinem Sofa.",
            "Mein Bruder schläft am Samstag um 9 Uhr auf dem Sofa."
          ],
          answer: 0,
          explain: "La primera transmite toda la información (día, hora correcta = 21 h) y usa bien la pregunta indirecta con <i>ob</i> y el verbo al final."
        },
        {
          type: "speak",
          prompt: "En un restaurante español en Hamburgo, tu compañero alemán pregunta qué es el «pulpo a la gallega». Explícaselo en alemán con frases sencillas (qué es, con qué se sirve, si te gusta).",
          checklist: [
            { label: "Dices que es un plato típico (de Galicia)", keywords: ["typisch", "galicien", "spanien", "gericht"] },
            { label: "Explicas el ingrediente principal", keywords: ["tintenfisch", "krake", "oktopus"] },
            { label: "Mencionas acompañamientos (patata, aceite, pimentón)", keywords: ["kartoffel", "öl", "paprika"] },
            { label: "Das tu opinión o una recomendación", keywords: ["finde", "lecker", "solltest", "am liebsten", "empfehle"] }
          ],
          model: "Das ist ein typisches Gericht aus Galicien, im Nordwesten von Spanien. Es ist Oktopus, also ein Tintenfisch, mit Kartoffeln, Olivenöl, Salz und Paprikapulver. Man isst es oft warm, auf einem Holzteller. Ich finde es sehr lecker. Du solltest es probieren!"
        }
      ]
    }
  ]
});
