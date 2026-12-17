window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "a1-2",
  code: "A1.2",
  cefr: "A1",
  order: 2,
  title: "La vida cotidiana",
  description: "Segunda parte del nivel A1: hablas de tu día a día, haces la compra, pides en un restaurante, quedas con amigos y cuentas lo que hiciste. La gramática da un gran salto: acusativo, verbos irregulares y separables, modales, posesivos, imperativo, preposiciones de tiempo y el pasado (Perfekt).",
  goals: [
    "Usar el acusativo con artículos y pronombres (den, einen, keinen, mich, ihn…)",
    "Conjugar los verbos irregulares más frecuentes en presente (sprechen, essen, fahren, lesen…) y «wissen»",
    "Construir frases con verbos separables y no separables",
    "Expresar capacidad, obligación, permiso y deseos con los verbos modales",
    "Hablar de la familia y de tus cosas con los posesivos (mein, dein, sein, ihr…)",
    "Dar instrucciones y pedir cosas con el imperativo",
    "Decir cuándo pasa algo: días, meses, partes del día y la hora coloquial",
    "Contar lo que hiciste con el Perfekt (haben/sein + participio)",
    "Comprar, pedir en un restaurante, concertar citas y escribir mensajes cortos"
  ],
  lessons: [
    // ───────────────────────── GRAMÁTICA ─────────────────────────
    {
      id: "a1-2-g01",
      section: "grammar",
      title: "El acusativo: artículos, verbos y pronombres",
      summary: "Aprende a marcar el complemento directo: der → den, ein → einen, er → ihn.",
      theory: [
        {
          type: "text",
          title: "¿Qué es el acusativo?",
          html: "En la frase <i>«Compro <u>el pan</u>»</i>, <u>el pan</u> es el <b>complemento directo</b>: la cosa (o persona) que recibe la acción. En alemán, el complemento directo va en un «caso» especial llamado <b>acusativo</b>.<br><br>En español no cambiamos el artículo (<i>el pan</i> es igual como sujeto o como complemento), pero en alemán <b>el artículo sí cambia</b>… aunque, buena noticia, <b>solo en masculino singular</b>.<br><br>Para encontrar el acusativo pregunta al verbo: <b>Wen?</b> (¿a quién?) o <b>Was?</b> (¿qué?). <i>Ich kaufe den Apfel. → Was kaufe ich? → den Apfel.</i>"
        },
        {
          type: "table",
          title: "Artículos: nominativo y acusativo",
          headers: ["", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["Nominativo (sujeto)", "der / ein / kein", "die / eine / keine", "das / ein / kein", "die / – / keine"],
            ["Acusativo (CD)", "<b>den / einen / keinen</b>", "die / eine / keine", "das / ein / kein", "die / – / keine"]
          ],
          note: "Solo cambia la columna del masculino. Femenino, neutro y plural son iguales en nominativo y en acusativo."
        },
        {
          type: "text",
          title: "Verbos que llevan acusativo",
          html: "La mayoría de los verbos con complemento directo llevan acusativo. Los más frecuentes en A1 son:<br><b>haben</b> (tener), <b>brauchen</b> (necesitar), <b>kaufen</b> (comprar), <b>essen</b> (comer), <b>trinken</b> (beber), <b>sehen</b> (ver), <b>möchten</b> (querer, quisiera), <b>nehmen</b> (tomar, coger), <b>suchen</b> (buscar), <b>finden</b> (encontrar / opinar), <b>lesen</b> (leer), <b>kennen</b> (conocer), <b>besuchen</b> (visitar), <b>bestellen</b> (pedir en un bar) y la expresión <b>es gibt</b> (hay)."
        },
        {
          type: "examples",
          title: "Artículos en acusativo",
          items: [
            { de: "Ich habe <b>einen</b> Bruder.", es: "Tengo un hermano.", note: "der Bruder → einen Bruder" },
            { de: "Wir brauchen <b>einen</b> Tisch.", es: "Necesitamos una mesa.", note: "der Tisch es masculino en alemán, aunque en español sea femenino." },
            { de: "Ich kaufe <b>den</b> Kuchen.", es: "Compro el pastel." },
            { de: "Sie trinkt <b>einen</b> Kaffee.", es: "Ella se toma un café." },
            { de: "Er isst <b>eine</b> Banane.", es: "Él se come un plátano.", note: "die Banane: el femenino no cambia." },
            { de: "Ich sehe <b>das</b> Auto.", es: "Veo el coche.", note: "das Auto: el neutro no cambia." },
            { de: "Ich möchte <b>ein</b> Wasser, bitte.", es: "Quisiera un agua, por favor." },
            { de: "Wir haben <b>keinen</b> Hund.", es: "No tenemos perro." },
            { de: "Sie hat <b>keine</b> Zeit.", es: "Ella no tiene tiempo." },
            { de: "Hier gibt es <b>einen</b> Supermarkt.", es: "Aquí hay un supermercado.", note: "«es gibt» siempre va con acusativo." }
          ]
        },
        {
          type: "text",
          title: "El artículo te dice quién hace qué",
          html: "Como el acusativo está marcado, el orden de la frase puede cambiar sin cambiar el significado:<br><b>Der</b> Mann kauft <b>den</b> Apfel. = <b>Den</b> Apfel kauft <b>der</b> Mann. (El hombre compra la manzana.)<br><br>El verbo sigue en <b>posición 2</b>; lo que cambia es qué va en la posición 1. El <b>sujeto</b> siempre va en nominativo (<i>der</i>), el <b>complemento directo</b> en acusativo (<i>den</i>)."
        },
        {
          type: "table",
          title: "Pronombres personales en acusativo",
          headers: ["Nominativo", "Acusativo", "Español"],
          rows: [
            ["ich", "<b>mich</b>", "me"],
            ["du", "<b>dich</b>", "te"],
            ["er", "<b>ihn</b>", "lo (a él / cosa masculina)"],
            ["sie", "sie", "la (a ella / cosa femenina)"],
            ["es", "es", "lo (cosa neutra)"],
            ["wir", "<b>uns</b>", "nos"],
            ["ihr", "<b>euch</b>", "os"],
            ["sie / Sie", "sie / Sie", "los, las / le, la (usted)"]
          ],
          note: "Los pronombres sustituyen al nombre según su género gramatical alemán: der Kaffee → ihn, die Suppe → sie, das Buch → es."
        },
        {
          type: "examples",
          title: "Pronombres en acusativo",
          items: [
            { de: "Siehst du <b>mich</b>?", es: "¿Me ves?" },
            { de: "Ich liebe <b>dich</b>.", es: "Te quiero." },
            { de: "Der Kaffee? Ich trinke <b>ihn</b> ohne Zucker.", es: "¿El café? Lo tomo sin azúcar.", note: "der Kaffee → ihn" },
            { de: "Die Suppe? Ich esse <b>sie</b> gern.", es: "¿La sopa? Me gusta (comerla).", note: "die Suppe → sie" },
            { de: "Das Buch? Ich kaufe <b>es</b>.", es: "¿El libro? Lo compro.", note: "das Buch → es" },
            { de: "Besuchst du <b>uns</b> am Sonntag?", es: "¿Nos visitas el domingo?" },
            { de: "Ich sehe <b>euch</b> morgen.", es: "Os veo mañana." },
            { de: "Kennen Sie <b>ihn</b>?", es: "¿Lo conoce usted?" },
            { de: "Den Film finde ich toll.", es: "La película me parece genial.", note: "der Film; «finden» = opinar. El CD va delante y el verbo sigue en posición 2." }
          ]
        },
        {
          type: "tip",
          title: "La regla de la «n»",
          html: "Solo el <b>masculino</b> cambia, y casi siempre aparece una <b>-n</b>: der → de<b>n</b>, ein → ein<b>en</b>, kein → kein<b>en</b>, er → ih<b>n</b>. Cuando aprendas un sustantivo, apréndelo con su artículo: si es <b>der</b>, piensa en la «n» del acusativo."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Ich habe ein Bruder.</i> → ✅ Ich habe <b>einen</b> Bruder.<br>❌ <i>Der Kaffee? Ich trinke es.</i> → ✅ Ich trinke <b>ihn</b>. (El pronombre sigue el género alemán, no el español.)<br>❌ <i>Ich besuche zu meine Oma.</i> → ✅ Ich besuche meine Oma. (En español decimos «visitar <b>a</b> alguien», pero en alemán no hay preposición.)<br>❌ <i>Es gibt ein Supermarkt.</i> → ✅ Es gibt <b>einen</b> Supermarkt."
        }
      ],
      vocab: [
        { de: "der Apfel", es: "la manzana" },
        { de: "der Kuchen", es: "el pastel" },
        { de: "der Tisch", es: "la mesa" },
        { de: "der Hund", es: "el perro" },
        { de: "der Saft", es: "el zumo" },
        { de: "der Salat", es: "la ensalada" },
        { de: "der Zucker", es: "el azúcar" },
        { de: "die Milch", es: "la leche" },
        { de: "brauchen", es: "necesitar" },
        { de: "kaufen", es: "comprar" },
        { de: "suchen", es: "buscar" },
        { de: "finden", es: "encontrar; opinar" },
        { de: "kennen", es: "conocer" },
        { de: "besuchen", es: "visitar" },
        { de: "es gibt", es: "hay" }
      ],
      exercises: [
        { type: "mc", q: "Ich habe ___ Bruder.", options: ["ein", "einen", "eine", "einem"], answer: 1, explain: "«der Bruder» es masculino y es complemento directo de «haben»: ein → <b>einen</b>." },
        { type: "fill", q: "Wir kaufen ___ Tisch. (der)", answers: ["den"], explain: "Masculino en acusativo: der → <b>den</b>." },
        { type: "fill", q: "Er trinkt ___ Saft. (ein)", answers: ["einen"], explain: "«der Saft» es masculino: ein → <b>einen</b>." },
        { type: "fill", q: "Sie hat ___ Hund. (kein)", answers: ["keinen"], explain: "«der Hund», masculino en acusativo: kein → <b>keinen</b>." },
        { type: "mc", q: "Die Banane? Ich esse ___.", options: ["ihn", "sie", "es", "ihr"], answer: 1, explain: "«die Banane» es femenino; el pronombre femenino en acusativo es <b>sie</b>." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Ich sehe der Mann.", "Ich sehe den Mann.", "Ich sehe dem Mann.", "Ich sehe die Mann."], answer: 1, explain: "«der Mann» es el complemento directo de «sehen», por tanto va en acusativo: <b>den</b> Mann." },
        { type: "fill", q: "Der Salat? Ich nehme ___.", answers: ["ihn"], explain: "«der Salat» es masculino: el pronombre en acusativo es <b>ihn</b>." },
        { type: "tf", q: "En «Ich kaufe das Buch» el artículo cambia a «den» porque es acusativo.", answer: false, explain: "Falso. «das Buch» es neutro y el neutro no cambia en acusativo: Ich kaufe <b>das</b> Buch." },
        { type: "order", q: "Mañana compramos un regalo.", words: ["Morgen", "kaufen", "wir", "ein", "Geschenk."], answers: ["Wir kaufen morgen ein Geschenk."], explain: "«das Geschenk» es neutro: <b>ein</b> Geschenk. Si empiezas con «Morgen», el verbo va en posición 2 y el sujeto detrás." },
        { type: "match", q: "Une cada pronombre con su forma en acusativo.", pairs: [["ich", "mich"], ["du", "dich"], ["er", "ihn"], ["wir", "uns"], ["ihr", "euch"]] },
        { type: "translate", q: "Tengo un perro.", answers: ["Ich habe einen Hund."], explain: "«der Hund» → <b>einen</b> Hund (acusativo masculino)." },
        { type: "translate", q: "¿Me ves? (tú)", answers: ["Siehst du mich?"], explain: "sehen → du <b>siehst</b>; «me» en acusativo es <b>mich</b>." },
        { type: "fill", q: "___ Mann kauft ___ Apfel. (der / der)", blanks: [["der"], ["den"]], explain: "El sujeto va en nominativo (<b>der</b> Mann) y el complemento directo en acusativo (<b>den</b> Apfel)." },
        { type: "mc", q: "Hier gibt es ___ Supermarkt.", options: ["kein", "keine", "keinen", "keiner"], answer: 2, explain: "«es gibt» lleva acusativo y «der Supermarkt» es masculino: <b>keinen</b>." }
      ]
    },
    {
      id: "a1-2-g02",
      section: "grammar",
      title: "Verbos irregulares en presente y «wissen»",
      summary: "Algunos verbos cambian la vocal en du y er/sie/es: sprechen → du sprichst, fahren → er fährt.",
      theory: [
        {
          type: "text",
          title: "Un cambio solo en dos personas",
          html: "En A1.1 aprendiste los verbos regulares (<i>wohnen: ich wohne, du wohnst…</i>). Muchos verbos muy frecuentes son <b>irregulares</b>: cambian la vocal de la raíz.<br><br>En español pasa algo parecido (<i>pedir → pido, dormir → duermo</i>), pero en alemán es más fácil: <b>el cambio solo ocurre con du y con er/sie/es</b>. Las demás personas (ich, wir, ihr, sie/Sie) son regulares. Las terminaciones (-e, -st, -t, -en…) no cambian."
        },
        {
          type: "table",
          title: "Cuatro tipos de cambio vocálico",
          headers: ["Persona", "sprechen (e→i)", "lesen (e→ie)", "fahren (a→ä)", "laufen (au→äu)"],
          rows: [
            ["ich", "spreche", "lese", "fahre", "laufe"],
            ["du", "<b>sprichst</b>", "<b>liest</b>", "<b>fährst</b>", "<b>läufst</b>"],
            ["er / sie / es", "<b>spricht</b>", "<b>liest</b>", "<b>fährt</b>", "<b>läuft</b>"],
            ["wir", "sprechen", "lesen", "fahren", "laufen"],
            ["ihr", "sprecht", "lest", "fahrt", "lauft"],
            ["sie / Sie", "sprechen", "lesen", "fahren", "laufen"]
          ],
          note: "Fíjate: «du liest» (no «du lesst»): la -s de la raíz y la -st de la terminación se juntan."
        },
        {
          type: "table",
          title: "Verbos frecuentes de cada grupo",
          headers: ["Tipo", "Infinitivo", "du", "er / sie / es"],
          rows: [
            ["e → i", "sprechen (hablar)", "sprichst", "spricht"],
            ["e → i", "essen (comer)", "isst", "isst"],
            ["e → i", "nehmen (tomar)", "nimmst", "nimmt"],
            ["e → i", "helfen (ayudar)", "hilfst", "hilft"],
            ["e → i", "treffen (quedar con)", "triffst", "trifft"],
            ["e → ie", "lesen (leer)", "liest", "liest"],
            ["e → ie", "sehen (ver)", "siehst", "sieht"],
            ["a → ä", "fahren (ir en vehículo)", "fährst", "fährt"],
            ["a → ä", "schlafen (dormir)", "schläfst", "schläft"],
            ["a → ä", "tragen (llevar)", "trägst", "trägt"],
            ["au → äu", "laufen (correr, andar)", "läufst", "läuft"]
          ],
          note: "Ojo a «nehmen»: también cambia la consonante (du ni<b>mm</b>st, er ni<b>mm</b>t). Y a «essen»: du isst = er isst."
        },
        {
          type: "examples",
          title: "Ejemplos con du y er/sie/es",
          items: [
            { de: "Du <b>sprichst</b> sehr gut Deutsch.", es: "Hablas muy bien alemán." },
            { de: "Er <b>spricht</b> Spanisch und Englisch.", es: "Él habla español e inglés." },
            { de: "Was <b>isst</b> du zum Frühstück?", es: "¿Qué desayunas?", note: "Literalmente: ¿qué comes para el desayuno?" },
            { de: "Sie <b>nimmt</b> den Bus.", es: "Ella coge el autobús." },
            { de: "<b>Liest</b> du gern?", es: "¿Te gusta leer?", note: "«gern» + verbo = gustar hacer algo." },
            { de: "Er <b>sieht</b> einen Film.", es: "Él ve una película." },
            { de: "Wohin <b>fährst</b> du im Sommer?", es: "¿Adónde vas en verano?", note: "«fahren» = ir en un vehículo (coche, tren, bici…)." },
            { de: "Das Baby <b>schläft</b> schon.", es: "El bebé ya duerme." },
            { de: "Anna <b>läuft</b> jeden Morgen fünf Kilometer.", es: "Anna corre cinco kilómetros cada mañana." },
            { de: "Er <b>trifft</b> heute Freunde.", es: "Hoy queda con amigos." }
          ]
        },
        {
          type: "text",
          title: "El verbo «wissen» (saber)",
          html: "<b>wissen</b> es especial: en singular cambia a <b>weiß</b> y <b>ich</b> y <b>er</b> no tienen terminación (como los modales que verás pronto). Significa <b>saber un dato o una información</b>.<br><br>No lo confundas con <b>kennen</b> (conocer a una persona, un lugar, una cosa): <i>Ich <b>kenne</b> Berlin.</i> (Conozco Berlín.) / <i>Ich <b>weiß</b> die Adresse.</i> (Sé la dirección.)"
        },
        {
          type: "table",
          title: "Conjugación de wissen",
          headers: ["Persona", "wissen"],
          rows: [
            ["ich", "<b>weiß</b>"],
            ["du", "<b>weißt</b>"],
            ["er / sie / es", "<b>weiß</b>"],
            ["wir", "wissen"],
            ["ihr", "wisst"],
            ["sie / Sie", "wissen"]
          ]
        },
        {
          type: "examples",
          title: "Personas sin cambio y «wissen»",
          items: [
            { de: "Wir <b>sprechen</b> Deutsch.", es: "Hablamos alemán.", note: "wir: sin cambio vocálico." },
            { de: "Ich <b>fahre</b> nach Berlin.", es: "Voy a Berlín.", note: "ich: sin cambio vocálico." },
            { de: "Ihr <b>esst</b> zu viel Schokolade.", es: "Coméis demasiado chocolate." },
            { de: "Ich <b>weiß</b> es nicht.", es: "No lo sé." },
            { de: "<b>Weißt</b> du die Adresse?", es: "¿Sabes la dirección?" },
            { de: "Er <b>weiß</b> alles.", es: "Él lo sabe todo." },
            { de: "<b>Kennst</b> du Frau Müller?", es: "¿Conoces a la señora Müller?", note: "Persona → kennen, no wissen." }
          ]
        },
        {
          type: "tip",
          title: "Apréndelos con la forma «er»",
          html: "Cuando aprendas un verbo nuevo, memoriza tres formas: <b>fahren – er fährt</b>, <b>lesen – er liest</b>, <b>nehmen – er nimmt</b>. Si sabes la forma de <i>er</i>, la de <i>du</i> es la misma raíz + <b>-st</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Ich spriche Deutsch.</i> → ✅ Ich <b>spreche</b> Deutsch. (ich nunca cambia).<br>❌ <i>Wir fähren nach Köln.</i> → ✅ Wir <b>fahren</b>. (wir nunca cambia).<br>❌ <i>Ich weiße / er weißt</i> → ✅ ich <b>weiß</b>, er <b>weiß</b>.<br>❌ <i>Ich weiß Berlin.</i> → ✅ Ich <b>kenne</b> Berlin. (En español usamos «saber» y «conocer» igual que en alemán: ¡aprovéchalo!)"
        }
      ],
      vocab: [
        { de: "sprechen (spricht)", es: "hablar" },
        { de: "essen (isst)", es: "comer" },
        { de: "nehmen (nimmt)", es: "tomar, coger" },
        { de: "helfen (hilft)", es: "ayudar" },
        { de: "treffen (trifft)", es: "quedar con, encontrarse con" },
        { de: "lesen (liest)", es: "leer" },
        { de: "sehen (sieht)", es: "ver" },
        { de: "fahren (fährt)", es: "ir (en vehículo), conducir" },
        { de: "schlafen (schläft)", es: "dormir" },
        { de: "tragen (trägt)", es: "llevar (ropa, peso)" },
        { de: "laufen (läuft)", es: "correr, andar" },
        { de: "wissen (weiß)", es: "saber" },
        { de: "das Frühstück", es: "el desayuno" },
        { de: "die Zeitung", es: "el periódico" }
      ],
      exercises: [
        { type: "mc", q: "Du ___ Deutsch.", options: ["sprechst", "sprichst", "spricht", "sprecht"], answer: 1, explain: "sprechen cambia e → i en du: du <b>sprichst</b>." },
        { type: "fill", q: "Er ___ die Zeitung. (lesen)", answers: ["liest"], explain: "lesen: e → ie en er/sie/es → er <b>liest</b>." },
        { type: "fill", q: "___ du morgen nach Hamburg? (fahren)", answers: ["fährst"], explain: "fahren: a → ä en du → <b>fährst</b>. En la pregunta sí/no, el verbo va en posición 1." },
        { type: "fill", q: "Das Kind ___ noch. (schlafen)", answers: ["schläft"], explain: "schlafen: a → ä en er/sie/es → das Kind <b>schläft</b>." },
        { type: "fill", q: "Was ___ du gern? (essen)", answers: ["isst"], explain: "essen: e → i. La forma de du es <b>isst</b> (no «issst»)." },
        { type: "fill", q: "Sie ___ den Zug. (nehmen)", answers: ["nimmt"], explain: "nehmen es muy irregular: er/sie <b>nimmt</b> (cambia la vocal y la consonante)." },
        { type: "mc", q: "Ich ___ es nicht. (wissen)", options: ["weiß", "weiße", "weißt", "wisse"], answer: 0, explain: "Con ich, wissen no lleva terminación: ich <b>weiß</b>." },
        { type: "tf", q: "En «wir fahren» no hay cambio vocálico.", answer: true, explain: "Correcto. El cambio solo afecta a du y er/sie/es; wir fahren es regular." },
        { type: "tf", q: "El verbo «laufen» es «er leuft» en la 3.ª persona.", answer: false, explain: "Falso. El cambio es au → äu: er <b>läuft</b>." },
        { type: "match", q: "Une cada infinitivo con su forma de er/sie/es.", pairs: [["sprechen", "spricht"], ["lesen", "liest"], ["fahren", "fährt"], ["laufen", "läuft"], ["nehmen", "nimmt"], ["sehen", "sieht"]] },
        { type: "order", q: "¿Ves la película esta noche?", words: ["Siehst", "du", "heute", "Abend", "den", "Film?"], answers: ["Siehst du den Film heute Abend?"], explain: "Pregunta de sí/no: el verbo conjugado (<b>siehst</b>) va al principio. «heute Abend» = esta noche." },
        { type: "translate", q: "Él habla un poco de alemán.", answers: ["Er spricht ein bisschen Deutsch.", "Er spricht ein wenig Deutsch.", "Er spricht etwas Deutsch."], explain: "sprechen → er <b>spricht</b>. «un poco» = ein bisschen / ein wenig / etwas." },
        { type: "translate", q: "¿Sabes la respuesta? (tú)", answers: ["Weißt du die Antwort?"], explain: "«saber» un dato = wissen → du <b>weißt</b>. die Antwort = la respuesta." },
        { type: "mc", q: "___ du Herrn Müller?", options: ["Weißt", "Kennst", "Wisst", "Kennt"], answer: 1, explain: "A una persona se la <b>conoce</b>: kennen → du <b>kennst</b>. «wissen» es para datos o información." }
      ]
    },
    {
      id: "a1-2-g03",
      section: "grammar",
      title: "Verbos separables y no separables",
      summary: "aufstehen → Ich stehe um 7 Uhr auf. besuchen → Ich besuche meine Oma.",
      theory: [
        {
          type: "text",
          title: "Verbos con prefijo",
          html: "Muchos verbos alemanes tienen un <b>prefijo</b> delante: <b>auf</b>stehen (levantarse), <b>ein</b>kaufen (hacer la compra), <b>an</b>rufen (llamar por teléfono). El prefijo cambia el significado del verbo base: <i>stehen</i> = estar de pie, <i>aufstehen</i> = levantarse.<br><br>Con los <b>verbos separables</b>, en presente el prefijo <b>se separa</b> y se va <b>al final de la frase</b>. El verbo conjugado sigue en la posición 2. El resultado es una especie de «pinza» o paréntesis (en alemán, <i>Satzklammer</i>):<br><b>Ich stehe</b> jeden Tag um sieben Uhr <b>auf</b>."
        },
        {
          type: "table",
          title: "Dónde va cada parte",
          headers: ["Posición 1", "Verbo (posición 2)", "Centro de la frase", "Final"],
          rows: [
            ["Ich", "<b>stehe</b>", "um sieben Uhr", "<b>auf</b>."],
            ["Wir", "<b>kaufen</b>", "am Samstag", "<b>ein</b>."],
            ["Wann", "<b>rufst</b>", "du mich", "<b>an</b>?"],
            ["Er", "<b>sieht</b>", "jeden Abend", "<b>fern</b>."],
            ["—", "<b>Kommst</b>", "du ins Kino", "<b>mit</b>?"]
          ],
          note: "En la pregunta de sí/no, el verbo va en la posición 1, pero el prefijo sigue al final."
        },
        {
          type: "table",
          title: "Prefijos separables frecuentes",
          headers: ["Prefijo", "Ejemplo", "Significado"],
          rows: [
            ["an-", "anrufen / anfangen", "llamar por teléfono / empezar"],
            ["auf-", "aufstehen / aufmachen", "levantarse / abrir"],
            ["aus-", "aussehen / aussteigen", "parecer, tener aspecto / bajarse"],
            ["ein-", "einkaufen / einsteigen", "hacer la compra / subirse"],
            ["mit-", "mitkommen / mitbringen", "venir (con alguien) / traer"],
            ["fern-", "fernsehen", "ver la tele"],
            ["zu-", "zumachen", "cerrar"],
            ["ab-", "abfahren", "salir (un tren, un bus)"],
            ["zurück-", "zurückkommen", "volver"]
          ]
        },
        {
          type: "examples",
          title: "Verbos separables",
          items: [
            { de: "Ich <b>stehe</b> um sechs Uhr <b>auf</b>.", es: "Me levanto a las seis." },
            { de: "Wir <b>kaufen</b> im Supermarkt <b>ein</b>.", es: "Hacemos la compra en el supermercado." },
            { de: "<b>Rufst</b> du mich heute <b>an</b>?", es: "¿Me llamas hoy?", note: "mich = acusativo de ich." },
            { de: "Er <b>sieht</b> am Abend <b>fern</b>.", es: "Él ve la tele por la noche.", note: "sehen es irregular: er sieht." },
            { de: "<b>Kommst</b> du ins Kino <b>mit</b>?", es: "¿Vienes al cine (con nosotros)?" },
            { de: "Der Zug <b>fährt</b> um acht Uhr <b>ab</b>.", es: "El tren sale a las ocho." },
            { de: "Der Film <b>fängt</b> um 20 Uhr <b>an</b>.", es: "La película empieza a las 20 h.", note: "anfangen es irregular: er fängt an (a → ä)." },
            { de: "Am Wochenende <b>räume</b> ich die Wohnung <b>auf</b>.", es: "El fin de semana ordeno el piso." },
            { de: "Wann <b>kommst</b> du <b>zurück</b>?", es: "¿Cuándo vuelves?" },
            { de: "Sie <b>macht</b> das Fenster <b>auf</b>.", es: "Ella abre la ventana." }
          ]
        },
        {
          type: "text",
          title: "Verbos no separables",
          html: "Hay prefijos que <b>nunca se separan</b>: <b>be-, ver-, er-, ent-, emp-, ge-, zer-, miss-</b>. Estos verbos se conjugan como un verbo normal y todo se queda junto en la posición 2:<br><i>Ich <b>besuche</b> meine Oma.</i> / <i>Ich <b>verstehe</b> das nicht.</i><br><br>Una pista para la pronunciación: en los separables el acento va en el prefijo (<b>AUF</b>stehen, <b>EIN</b>kaufen); en los no separables, en la raíz (be<b>SU</b>chen, ver<b>STE</b>hen)."
        },
        {
          type: "table",
          title: "Separable o no separable",
          headers: ["Separables (se dividen)", "No separables (no se dividen)"],
          rows: [
            ["aufstehen – ich stehe auf", "besuchen – ich besuche"],
            ["einkaufen – ich kaufe ein", "bezahlen – ich bezahle"],
            ["anrufen – ich rufe an", "verstehen – ich verstehe"],
            ["fernsehen – ich sehe fern", "vergessen – ich vergesse"],
            ["mitkommen – ich komme mit", "erklären – ich erkläre"],
            ["anfangen – ich fange an", "beginnen – ich beginne"],
            ["zumachen – ich mache zu", "bekommen – ich bekomme"]
          ]
        },
        {
          type: "examples",
          title: "Verbos no separables",
          items: [
            { de: "Ich <b>besuche</b> morgen meine Oma.", es: "Mañana visito a mi abuela." },
            { de: "Wir <b>verstehen</b> die Frage nicht.", es: "No entendemos la pregunta." },
            { de: "Er <b>bezahlt</b> die Rechnung.", es: "Él paga la cuenta." },
            { de: "Ich <b>vergesse</b> immer meinen Schlüssel.", es: "Siempre me olvido la llave." },
            { de: "Die Lehrerin <b>erklärt</b> die Grammatik.", es: "La profesora explica la gramática." },
            { de: "Der Unterricht <b>beginnt</b> um neun.", es: "La clase empieza a las nueve." },
            { de: "Was <b>bekommen</b> Sie?", es: "¿Qué le pongo? / ¿Qué desea?", note: "Frase típica de camareros y dependientes." }
          ]
        },
        {
          type: "tip",
          title: "¿Cómo sé si se separa?",
          html: "Si el prefijo es una palabra que existe sola (<b>auf, an, aus, ein, mit, zu, ab, zurück</b>…), el verbo casi siempre es <b>separable</b>. Si el prefijo no tiene significado propio (<b>be-, ver-, er-, ent-, emp-</b>), <b>no se separa</b>. En los diccionarios, los separables aparecen a menudo con una barra: <i>auf|stehen</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Ich stehe um 7 Uhr.</i> → ✅ Ich stehe um 7 Uhr <b>auf</b>. ¡Sin el prefijo la frase significa «estoy de pie a las 7»!<br>❌ <i>Ich aufstehe um 7 Uhr.</i> → ✅ Ich <b>stehe</b> um 7 Uhr <b>auf</b>.<br>❌ <i>Ich suche meine Oma be.</i> → ✅ Ich <b>besuche</b> meine Oma. (be- no se separa).<br>⚠️ Falso amigo: <b>bekommen</b> significa <b>recibir</b>, no «convertirse» (como el inglés <i>become</i>)."
        }
      ],
      vocab: [
        { de: "aufstehen", es: "levantarse" },
        { de: "einkaufen", es: "hacer la compra" },
        { de: "anrufen", es: "llamar por teléfono" },
        { de: "fernsehen", es: "ver la televisión" },
        { de: "mitkommen", es: "venir (con alguien)" },
        { de: "anfangen", es: "empezar" },
        { de: "aufmachen", es: "abrir" },
        { de: "zumachen", es: "cerrar" },
        { de: "abfahren", es: "salir (un medio de transporte)" },
        { de: "besuchen", es: "visitar" },
        { de: "bezahlen", es: "pagar" },
        { de: "verstehen", es: "entender" },
        { de: "vergessen", es: "olvidar" },
        { de: "bekommen", es: "recibir" },
        { de: "erklären", es: "explicar" }
      ],
      exercises: [
        { type: "order", q: "Me levanto a las siete.", words: ["Ich", "stehe", "um", "sieben", "Uhr", "auf."], answers: ["Um sieben Uhr stehe ich auf."], explain: "aufstehen es separable: el verbo conjugado <b>stehe</b> en posición 2 y el prefijo <b>auf</b> al final." },
        { type: "order", q: "¿Vienes tú también?", words: ["Kommst", "du", "auch", "mit?"], explain: "mitkommen: en la pregunta de sí/no el verbo va primero y <b>mit</b> al final." },
        { type: "fill", q: "Wir ___ am Samstag ___. (einkaufen)", blanks: [["kaufen"], ["ein"]], explain: "einkaufen se separa: wir <b>kaufen</b> … <b>ein</b>." },
        { type: "fill", q: "Wann ___ der Film ___? (anfangen)", blanks: [["fängt"], ["an"]], explain: "anfangen se separa y además cambia a → ä: der Film <b>fängt</b> … <b>an</b>." },
        { type: "fill", q: "___ du mich morgen ___? (anrufen)", blanks: [["rufst"], ["an"]], explain: "anrufen: <b>Rufst</b> du mich morgen <b>an</b>?" },
        { type: "fill", q: "Der Zug ___ um 10 Uhr ___. (abfahren)", blanks: [["fährt"], ["ab"]], explain: "abfahren es separable e irregular (a → ä): der Zug <b>fährt</b> … <b>ab</b>." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Ich besuche morgen meine Oma.", "Ich suche morgen meine Oma be.", "Ich morgen besuche meine Oma.", "Ich besuchen morgen meine Oma."], answer: 0, explain: "be- es un prefijo no separable: <b>besuche</b> va junto y en posición 2." },
        { type: "mc", q: "¿Qué verbo es separable?", options: ["verstehen", "bezahlen", "aufmachen", "vergessen"], answer: 2, explain: "<b>auf-</b> es separable (ich mache auf). ver- y be- no se separan." },
        { type: "tf", q: "«bekommen» significa «convertirse en».", answer: false, explain: "Falso. Es un falso amigo: <b>bekommen</b> = recibir. Ich bekomme eine E-Mail = Recibo un correo." },
        { type: "tf", q: "En «Ich verstehe das nicht», el prefijo ver- no se separa.", answer: true, explain: "Correcto. ver- es un prefijo inseparable, como be-, er-, ent-…" },
        { type: "match", q: "Une cada verbo con su significado.", pairs: [["aufstehen", "levantarse"], ["einkaufen", "hacer la compra"], ["anrufen", "llamar por teléfono"], ["fernsehen", "ver la tele"], ["mitkommen", "venir con alguien"], ["bezahlen", "pagar"]] },
        { type: "translate", q: "Ella hace la compra el lunes.", answers: ["Sie kauft am Montag ein.", "Am Montag kauft sie ein."], explain: "einkaufen: sie <b>kauft</b> … <b>ein</b>. «el lunes» = am Montag." },
        { type: "translate", q: "No entiendo la pregunta.", answers: ["Ich verstehe die Frage nicht."], explain: "verstehen no se separa. «nicht» va al final porque niega toda la frase." },
        { type: "mc", q: "Er ___ jeden Abend ___.", options: ["fernsieht / —", "sieht / fern", "seht / fern", "fern / sieht"], answer: 1, explain: "fernsehen: er <b>sieht</b> jeden Abend <b>fern</b> (sehen cambia e → ie en er)." }
      ]
    },
    {
      id: "a1-2-g04",
      section: "grammar",
      title: "Los verbos modales en presente",
      summary: "können, müssen, wollen, möchten, dürfen, sollen, mögen: modal en posición 2 + infinitivo al final.",
      theory: [
        {
          type: "text",
          title: "¿Qué son los verbos modales?",
          html: "Los verbos modales expresan <b>capacidad, obligación, deseo o permiso</b>: «puedo», «tengo que», «quiero», «me dejan»… Igual que en español, van acompañados de otro verbo en <b>infinitivo</b>: <i>Puedo <u>nadar</u></i> → <i>Ich kann <u>schwimmen</u></i>.<br><br>La gran diferencia: en alemán el <b>modal conjugado va en posición 2</b> y el <b>infinitivo se va al final de la frase</b>. Es la misma «pinza» (<i>Satzklammer</i>) que con los verbos separables:<br><b>Ich kann</b> sehr gut <b>schwimmen</b>."
        },
        {
          type: "table",
          title: "Significado de cada modal",
          headers: ["Modal", "Significado", "Ejemplo"],
          rows: [
            ["können", "poder, saber hacer algo (capacidad, posibilidad)", "Ich kann Gitarre spielen."],
            ["müssen", "tener que (obligación, necesidad)", "Ich muss arbeiten."],
            ["wollen", "querer (deseo firme, plan)", "Ich will Deutsch lernen."],
            ["möchten", "querer, quisiera (deseo cortés)", "Ich möchte einen Tee."],
            ["dürfen", "poder, tener permiso", "Hier darf man parken."],
            ["sollen", "deber (lo dice otra persona)", "Ich soll viel Wasser trinken."],
            ["mögen", "gustar (sobre todo con sustantivos)", "Ich mag Pizza."]
          ]
        },
        {
          type: "table",
          title: "Conjugación en presente",
          headers: ["Persona", "können", "müssen", "wollen", "dürfen", "sollen", "mögen", "möchten"],
          rows: [
            ["ich", "<b>kann</b>", "<b>muss</b>", "<b>will</b>", "<b>darf</b>", "<b>soll</b>", "<b>mag</b>", "möchte"],
            ["du", "kannst", "musst", "willst", "darfst", "sollst", "magst", "möchtest"],
            ["er / sie / es", "<b>kann</b>", "<b>muss</b>", "<b>will</b>", "<b>darf</b>", "<b>soll</b>", "<b>mag</b>", "möchte"],
            ["wir", "können", "müssen", "wollen", "dürfen", "sollen", "mögen", "möchten"],
            ["ihr", "könnt", "müsst", "wollt", "dürft", "sollt", "mögt", "möchtet"],
            ["sie / Sie", "können", "müssen", "wollen", "dürfen", "sollen", "mögen", "möchten"]
          ],
          note: "En singular, la mayoría cambian la vocal (können → kann). ¡Y la forma de ich es igual que la de er/sie/es, sin -t!"
        },
        {
          type: "text",
          title: "Negación, preguntas y verbos separables",
          html: "• <b>Negación:</b> «nicht» va normalmente justo antes del infinitivo: <i>Ich kann heute <b>nicht</b> kommen.</i><br>• <b>Preguntas:</b> el modal va en posición 1 (sí/no) o 2 (con W-): <i><b>Kannst</b> du kochen? / Was <b>möchtest</b> du trinken?</i><br>• <b>Verbos separables:</b> el infinitivo va entero al final, sin separar: <i>Ich muss um sechs Uhr <b>aufstehen</b>.</i><br>• <b>man</b> + modal sirve para normas generales: <i>Hier darf <b>man</b> nicht rauchen.</i> (Aquí no se puede fumar.)"
        },
        {
          type: "examples",
          title: "Los modales en acción",
          items: [
            { de: "Ich <b>kann</b> gut <b>schwimmen</b>.", es: "Sé nadar bien." },
            { de: "<b>Können</b> Sie das bitte <b>wiederholen</b>?", es: "¿Puede repetirlo, por favor?" },
            { de: "Wir <b>müssen</b> heute lange <b>arbeiten</b>.", es: "Hoy tenemos que trabajar mucho tiempo." },
            { de: "Er <b>muss</b> um sechs Uhr <b>aufstehen</b>.", es: "Tiene que levantarse a las seis.", note: "El separable va junto al final: aufstehen." },
            { de: "Ich <b>will</b> Deutsch <b>lernen</b>.", es: "Quiero aprender alemán." },
            { de: "Hier <b>darf</b> man nicht <b>rauchen</b>.", es: "Aquí no se puede fumar." },
            { de: "<b>Darf</b> ich das Fenster <b>aufmachen</b>?", es: "¿Puedo abrir la ventana?" },
            { de: "Ich <b>soll</b> viel Wasser <b>trinken</b>, sagt der Arzt.", es: "Debo beber mucha agua, dice el médico." },
            { de: "Ich <b>möchte</b> einen Kaffee, bitte.", es: "Quisiera un café, por favor.", note: "Con möchten se puede omitir el infinitivo." },
            { de: "<b>Magst</b> du Pizza?", es: "¿Te gusta la pizza?" },
            { de: "Sie <b>mag</b> keine Tomaten.", es: "No le gustan los tomates." }
          ]
        },
        {
          type: "examples",
          title: "Preguntas y negaciones",
          items: [
            { de: "Ich <b>kann</b> heute nicht <b>kommen</b>.", es: "Hoy no puedo venir." },
            { de: "Was <b>möchtest</b> du <b>trinken</b>?", es: "¿Qué quieres beber?" },
            { de: "<b>Müssen</b> wir morgen früh <b>aufstehen</b>?", es: "¿Tenemos que levantarnos temprano mañana?" },
            { de: "Kinder <b>dürfen</b> hier nicht <b>spielen</b>.", es: "Los niños no pueden jugar aquí." },
            { de: "Ihr <b>könnt</b> gern <b>mitkommen</b>.", es: "Podéis venir con nosotros si queréis." },
            { de: "Sie <b>wollen</b> im Sommer nach Spanien <b>fahren</b>.", es: "En verano quieren ir a España." },
            { de: "Du <b>musst</b> nicht <b>kommen</b>.", es: "No hace falta que vengas.", note: "müssen + nicht = no es necesario." }
          ]
        },
        {
          type: "tip",
          title: "Trucos para recordar",
          html: "• <b>ich = er</b>: ich kann / er kann, ich muss / er muss. Nunca «er kannt».<br>• Para pedir algo con educación usa <b>möchte</b>: <i>Ich möchte ein Wasser.</i> Suena mucho más amable que <i>Ich will ein Wasser</i>.<br>• Piensa en la pinza: <b>modal en posición 2 … infinitivo al final</b>. Todo lo demás va en medio."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Ich kann sprechen Deutsch.</i> → ✅ Ich <b>kann</b> Deutsch <b>sprechen</b>. (infinitivo al final)<br>❌ <i>Er kannt / er musst</i> → ✅ er <b>kann</b>, er <b>muss</b>.<br>⚠️ <b>will</b> no es futuro (como en inglés): <i>Ich will</i> = yo quiero.<br>⚠️ <b>müssen nicht</b> ≠ prohibición. <i>Du musst nicht kommen</i> = no hace falta que vengas. Para prohibir: <i>Du <b>darfst</b> nicht kommen</i> = no puedes / no tienes permiso para venir."
        }
      ],
      vocab: [
        { de: "können", es: "poder, saber (hacer)" },
        { de: "müssen", es: "tener que" },
        { de: "wollen", es: "querer" },
        { de: "möchten", es: "querer (cortés), quisiera" },
        { de: "dürfen", es: "poder, tener permiso" },
        { de: "sollen", es: "deber" },
        { de: "mögen", es: "gustar" },
        { de: "man", es: "se (impersonal), uno" },
        { de: "rauchen", es: "fumar" },
        { de: "schwimmen", es: "nadar" },
        { de: "parken", es: "aparcar" },
        { de: "wiederholen", es: "repetir" },
        { de: "der Arzt / die Ärztin", es: "el médico / la médica" },
        { de: "früh", es: "temprano" }
      ],
      exercises: [
        { type: "mc", q: "Er ___ gut kochen.", options: ["kann", "kannt", "könnt", "können"], answer: 0, explain: "En er/sie/es los modales no llevan -t: er <b>kann</b>." },
        { type: "fill", q: "Wir ___ heute lange arbeiten. (müssen)", answers: ["müssen"], explain: "wir → <b>müssen</b> (igual que el infinitivo)." },
        { type: "fill", q: "___ du Tennis spielen? (können)", answers: ["kannst"], explain: "du → <b>kannst</b>. Pregunta de sí/no: el modal va al principio y el infinitivo al final." },
        { type: "fill", q: "Hier ___ man nicht parken. (dürfen)", answers: ["darf"], explain: "man se conjuga como er: man <b>darf</b>. «nicht dürfen» = prohibición." },
        { type: "fill", q: "Ich ___ einen Tee, bitte. (möchten)", answers: ["möchte"], explain: "ich → <b>möchte</b>. Es la forma cortés para pedir." },
        { type: "fill", q: "Der Arzt sagt, ich ___ weniger Kaffee trinken. (sollen)", answers: ["soll"], explain: "Otra persona (el médico) da el consejo → <b>sollen</b>: ich <b>soll</b>." },
        { type: "order", q: "Mañana tengo que levantarme temprano.", words: ["Ich", "muss", "morgen", "früh", "aufstehen."], answers: ["Morgen muss ich früh aufstehen."], explain: "Modal (<b>muss</b>) en posición 2 y el infinitivo separable <b>aufstehen</b> entero al final." },
        { type: "order", q: "¿Puede repetirlo, por favor? (usted)", words: ["Können", "Sie", "das", "bitte", "wiederholen?"], explain: "Pregunta de sí/no: <b>Können</b> al principio, <b>wiederholen</b> al final." },
        { type: "mc", q: "¿Cómo dices «No hace falta que vengas»?", options: ["Du darfst nicht kommen.", "Du musst nicht kommen.", "Du willst nicht kommen.", "Du kannst nicht kommen."], answer: 1, explain: "<b>müssen + nicht</b> = no es necesario. «Du darfst nicht kommen» sería una prohibición." },
        { type: "tf", q: "En «Ich will einen Kaffee», «will» expresa futuro.", answer: false, explain: "Falso. <b>will</b> viene de wollen = querer. Ich will einen Kaffee = Quiero un café (suena algo brusco; mejor «Ich möchte…»)." },
        { type: "tf", q: "Con un modal, el segundo verbo va en infinitivo al final de la frase.", answer: true, explain: "Correcto: Ich <b>kann</b> heute nicht <b>kommen</b>." },
        { type: "match", q: "Une cada modal con su significado.", pairs: [["können", "poder, saber hacer"], ["müssen", "tener que"], ["wollen", "querer"], ["dürfen", "tener permiso"], ["sollen", "deber (según otro)"], ["mögen", "gustar"]] },
        { type: "translate", q: "Quiero aprender alemán.", answers: ["Ich will Deutsch lernen.", "Ich möchte Deutsch lernen."], explain: "Modal en posición 2 y <b>lernen</b> al final. Valen wollen y möchten." },
        { type: "translate", q: "Hoy no puedo venir.", answers: ["Ich kann heute nicht kommen.", "Heute kann ich nicht kommen."], explain: "<b>kann</b> en posición 2, <b>nicht</b> antes del infinitivo, <b>kommen</b> al final." }
      ]
    },
    {
      id: "a1-2-g05",
      section: "grammar",
      title: "Los posesivos: mein, dein, sein, ihr…",
      summary: "Habla de tu familia y tus cosas: mein Bruder, meine Mutter, ich suche meinen Schlüssel.",
      theory: [
        {
          type: "text",
          title: "Un posesivo para cada persona",
          html: "Los posesivos indican de quién es algo: <i>mi, tu, su, nuestro…</i> En alemán hay un posesivo para cada pronombre personal.<br><br>Una gran ventaja frente al español: nuestro «<b>su</b>» es ambiguo (¿de él?, ¿de ella?, ¿de usted?, ¿de ellos?). El alemán lo distingue: <b>sein</b> = de él, <b>ihr</b> = de ella / de ellos, <b>Ihr</b> (con mayúscula) = de usted / de ustedes."
        },
        {
          type: "table",
          title: "Pronombre → posesivo",
          headers: ["Pronombre", "Posesivo", "Español"],
          rows: [
            ["ich", "<b>mein</b>", "mi"],
            ["du", "<b>dein</b>", "tu"],
            ["er", "<b>sein</b>", "su (de él)"],
            ["sie", "<b>ihr</b>", "su (de ella)"],
            ["es", "<b>sein</b>", "su (de ello)"],
            ["wir", "<b>unser</b>", "nuestro/a"],
            ["ihr", "<b>euer</b>", "vuestro/a"],
            ["sie", "<b>ihr</b>", "su (de ellos/ellas)"],
            ["Sie", "<b>Ihr</b>", "su (de usted/es)"]
          ]
        },
        {
          type: "text",
          title: "La terminación depende de la cosa poseída",
          html: "La <b>raíz</b> (mein-, sein-, ihr-…) depende del <b>poseedor</b>. La <b>terminación</b> depende del <b>género, número y caso</b> del sustantivo que viene detrás, exactamente igual que <b>ein / kein</b>:<br>• masculino y neutro (nominativo): <b>mein</b> Vater, <b>mein</b> Kind<br>• femenino y plural: <b>meine</b> Mutter, <b>meine</b> Eltern<br>• masculino en acusativo: <b>meinen</b> Vater<br><br>Ojo con <b>euer</b>: cuando lleva terminación pierde la segunda e → <b>eure</b> Mutter, <b>euren</b> Vater."
        },
        {
          type: "table",
          title: "Terminaciones (como «ein / kein»)",
          headers: ["Género", "Nominativo", "Acusativo"],
          rows: [
            ["Masculino (der Vater)", "mein Vater", "<b>meinen</b> Vater"],
            ["Femenino (die Mutter)", "meine Mutter", "meine Mutter"],
            ["Neutro (das Kind)", "mein Kind", "mein Kind"],
            ["Plural (die Eltern)", "meine Eltern", "meine Eltern"]
          ],
          note: "Lo mismo con todos: dein → deinen, sein → seinen, ihr → ihren, unser → unseren, euer → euren, Ihr → Ihren."
        },
        {
          type: "examples",
          title: "Posesivos en nominativo",
          items: [
            { de: "Das ist <b>mein</b> Bruder.", es: "Este es mi hermano." },
            { de: "Das ist <b>meine</b> Schwester.", es: "Esta es mi hermana." },
            { de: "Wie heißt <b>dein</b> Hund?", es: "¿Cómo se llama tu perro?" },
            { de: "Peter und <b>seine</b> Frau wohnen in Köln.", es: "Peter y su mujer viven en Colonia.", note: "Peter = él → sein; die Frau → seine." },
            { de: "Maria und <b>ihr</b> Mann kommen aus Spanien.", es: "Maria y su marido son de España.", note: "Maria = ella → ihr; der Mann → ihr." },
            { de: "<b>Unsere</b> Wohnung ist klein.", es: "Nuestro piso es pequeño.", note: "die Wohnung → unsere" },
            { de: "Ist das <b>euer</b> Auto?", es: "¿Es este vuestro coche?" },
            { de: "Wo ist <b>eure</b> Schule?", es: "¿Dónde está vuestro colegio?", note: "euer + e → eure" },
            { de: "Herr Braun, ist das <b>Ihr</b> Koffer?", es: "Señor Braun, ¿es esta su maleta?" },
            { de: "<b>Meine</b> Eltern wohnen in Madrid.", es: "Mis padres viven en Madrid." }
          ]
        },
        {
          type: "examples",
          title: "Posesivos en acusativo",
          items: [
            { de: "Ich suche <b>meinen</b> Schlüssel.", es: "Busco mi llave.", note: "der Schlüssel → meinen" },
            { de: "Hast du <b>deinen</b> Pass?", es: "¿Tienes tu pasaporte?" },
            { de: "Er besucht <b>seine</b> Oma.", es: "Él visita a su abuela." },
            { de: "Sie liebt <b>ihren</b> Hund.", es: "Ella quiere a su perro.", note: "ella → ihr-; der Hund en acusativo → ihren" },
            { de: "Wir verkaufen <b>unser</b> Auto.", es: "Vendemos nuestro coche." },
            { de: "Habt ihr <b>eure</b> Bücher?", es: "¿Tenéis vuestros libros?" },
            { de: "Brauchen Sie <b>Ihren</b> Mantel?", es: "¿Necesita usted su abrigo?" },
            { de: "Ich rufe <b>meine</b> Mutter an.", es: "Llamo a mi madre." }
          ]
        },
        {
          type: "tip",
          title: "Dos preguntas para acertar",
          html: "1. <b>¿De quién es?</b> → elige la raíz: de él = <b>sein-</b>, de ella = <b>ihr-</b>…<br>2. <b>¿Qué palabra viene detrás y qué función tiene?</b> → elige la terminación como con <b>ein/kein</b>: (-), <b>-e</b>, <b>-en</b>.<br>Ejemplo: Anna sucht ___ (su) Schlüssel → de ella: ihr- → der Schlüssel, acusativo: <b>ihren</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Anna und sein Bruder</i> → ✅ Anna und <b>ihr</b> Bruder. (Anna es «ella»: el poseedor decide sein/ihr, no el sustantivo.)<br>❌ <i>Peter und ihre Frau</i> → ✅ Peter und <b>seine</b> Frau.<br>❌ <i>Ich suche mein Schlüssel.</i> → ✅ Ich suche <b>meinen</b> Schlüssel. (acusativo masculino)<br>❌ <i>euere Mutter</i> → ✅ <b>eure</b> Mutter."
        }
      ],
      vocab: [
        { de: "der Bruder", es: "el hermano" },
        { de: "die Schwester", es: "la hermana" },
        { de: "die Eltern (Pl.)", es: "los padres" },
        { de: "der Vater", es: "el padre" },
        { de: "die Mutter", es: "la madre" },
        { de: "der Mann", es: "el hombre; el marido" },
        { de: "die Frau", es: "la mujer; la esposa" },
        { de: "das Kind", es: "el niño, la niña; el hijo, la hija" },
        { de: "die Oma / der Opa", es: "la abuela / el abuelo" },
        { de: "der Schlüssel", es: "la llave" },
        { de: "der Pass", es: "el pasaporte" },
        { de: "der Koffer", es: "la maleta" },
        { de: "der Mantel", es: "el abrigo" },
        { de: "die Wohnung", es: "el piso, la vivienda" }
      ],
      exercises: [
        { type: "mc", q: "Das ist ___ Mutter. (mi)", options: ["mein", "meine", "meinen", "meiner"], answer: 1, explain: "«die Mutter» es femenino: <b>meine</b> Mutter." },
        { type: "mc", q: "Anna sucht ___ Schlüssel. (su, de ella)", options: ["seinen", "ihren", "ihre", "ihr"], answer: 1, explain: "De ella → ihr-. «der Schlüssel» es masculino y está en acusativo → <b>ihren</b>." },
        { type: "fill", q: "Peter besucht ___ Eltern. (sus, de él)", answers: ["seine"], explain: "De él → sein-. «die Eltern» es plural → <b>seine</b>." },
        { type: "fill", q: "Ich suche ___ Tasche. (mi)", answers: ["meine"], explain: "«die Tasche» es femenino; el femenino no cambia en acusativo → <b>meine</b>." },
        { type: "fill", q: "Habt ihr ___ Pass? (vuestro)", answers: ["euren"], explain: "vuestro → euer-; «der Pass» en acusativo → <b>euren</b> (sin la segunda e)." },
        { type: "fill", q: "Frau Schmidt, ist das ___ Auto? (su, de usted)", answers: ["Ihr"], explain: "De usted → <b>Ihr</b>, con mayúscula. «das Auto» es neutro: sin terminación." },
        { type: "fill", q: "___ Wohnung ist sehr schön. (nuestro)", answers: ["unsere"], explain: "«die Wohnung» es femenino: <b>unsere</b>." },
        { type: "tf", q: "«ihr Bruder» puede significar «el hermano de ella».", answer: true, explain: "Correcto. <b>ihr</b> = de ella (o de ellos). Para «de él» se usa sein Bruder." },
        { type: "tf", q: "En acusativo, el posesivo masculino termina en -en: «meinen Vater».", answer: true, explain: "Correcto, igual que einen/keinen: Ich besuche <b>meinen</b> Vater." },
        { type: "match", q: "Une cada pronombre con su posesivo.", pairs: [["ich", "mein"], ["du", "dein"], ["er", "sein"], ["wir", "unser"], ["ihr", "euer"], ["Sie", "Ihr"]] },
        { type: "translate", q: "Mi hermano vive en Berlín.", answers: ["Mein Bruder wohnt in Berlin.", "Mein Bruder lebt in Berlin."], explain: "«der Bruder», sujeto (nominativo) → <b>mein</b> Bruder." },
        { type: "translate", q: "¿Tienes tu pasaporte? (tú)", answers: ["Hast du deinen Pass?", "Hast du deinen Reisepass?"], explain: "«der Pass» es complemento directo → <b>deinen</b>." },
        { type: "order", q: "María y su marido vienen el sábado.", words: ["Maria", "und", "ihr", "Mann", "kommen", "am", "Samstag."], answers: ["Am Samstag kommen Maria und ihr Mann."], explain: "María = ella → <b>ihr</b> Mann." },
        { type: "mc", q: "Kinder, ist das ___ Hund?", options: ["euer", "eure", "euren", "euerer"], answer: 0, explain: "Kinder → ihr → euer-. «der Hund» es sujeto (nominativo masculino): <b>euer</b> Hund." }
      ]
    },
    {
      id: "a1-2-g06",
      section: "grammar",
      title: "El imperativo: du, ihr, Sie",
      summary: "Da instrucciones y consejos: Komm! Kommt! Kommen Sie! Steh auf! Sei ruhig!",
      theory: [
        {
          type: "text",
          title: "Tres formas de imperativo",
          html: "El imperativo sirve para dar órdenes, instrucciones, consejos o pedir algo. Como en español (<i>ven / venid / venga usted</i>), en alemán hay tres formas según a quién hablas:<br>• <b>du</b> (una persona, tú): <b>Komm!</b><br>• <b>ihr</b> (varias personas, vosotros): <b>Kommt!</b><br>• <b>Sie</b> (usted / ustedes): <b>Kommen Sie!</b><br><br>El verbo va en <b>posición 1</b>, y las frases suelen terminar con signo de exclamación (¡solo al final!)."
        },
        {
          type: "text",
          title: "Cómo se forma",
          html: "<b>du:</b> toma la forma de <i>du</i> en presente y quita <b>-st</b> y el pronombre: du kommst → <b>Komm!</b>, du machst → <b>Mach!</b><br>• El cambio <b>e → i / ie</b> se mantiene: du sprichst → <b>Sprich!</b>, du nimmst → <b>Nimm!</b>, du liest → <b>Lies!</b><br>• El cambio <b>a → ä</b> desaparece: du fährst → <b>Fahr!</b>, du schläfst → <b>Schlaf!</b><br>• Verbos en -ten, -den, -nen añaden <b>-e</b>: <b>Warte!</b> <b>Arbeite!</b> <b>Öffne!</b><br><br><b>ihr:</b> la forma de <i>ihr</i> sin pronombre: ihr kommt → <b>Kommt!</b><br><b>Sie:</b> el infinitivo + <b>Sie</b>: <b>Kommen Sie!</b>"
        },
        {
          type: "table",
          title: "El imperativo de verbos frecuentes",
          headers: ["Infinitivo", "du", "ihr", "Sie"],
          rows: [
            ["kommen", "Komm!", "Kommt!", "Kommen Sie!"],
            ["machen", "Mach!", "Macht!", "Machen Sie!"],
            ["sprechen", "<b>Sprich!</b>", "Sprecht!", "Sprechen Sie!"],
            ["nehmen", "<b>Nimm!</b>", "Nehmt!", "Nehmen Sie!"],
            ["lesen", "<b>Lies!</b>", "Lest!", "Lesen Sie!"],
            ["fahren", "<b>Fahr!</b>", "Fahrt!", "Fahren Sie!"],
            ["warten", "<b>Warte!</b>", "Wartet!", "Warten Sie!"],
            ["aufstehen", "Steh <b>auf</b>!", "Steht <b>auf</b>!", "Stehen Sie <b>auf</b>!"],
            ["sein", "<b>Sei!</b>", "<b>Seid!</b>", "<b>Seien Sie!</b>"]
          ],
          note: "En la forma du, a veces se añade una -e en lenguaje escrito o formal (Komme! Mache!), pero lo normal hoy es sin -e."
        },
        {
          type: "text",
          title: "Separables y palabras que suavizan",
          html: "Con los <b>verbos separables</b>, el prefijo va al final: <i><b>Ruf</b> mich morgen <b>an</b>! <b>Kauf</b> bitte Milch <b>ein</b>!</i><br><br>Un imperativo solo suena muy directo. Para ser amable, los alemanes añaden <b>bitte</b> (por favor), <b>mal</b> (a ver, un momento) o <b>doch</b> (venga, anda): <i>Komm <b>doch</b> mit!</i> (¡Venga, vente!) / <i>Warte <b>mal</b>!</i> (¡Espera un momento!)."
        },
        {
          type: "examples",
          title: "Imperativo con du",
          items: [
            { de: "<b>Komm</b> doch mit!", es: "¡Venga, vente!" },
            { de: "<b>Mach</b> bitte das Fenster zu!", es: "Cierra la ventana, por favor.", note: "zumachen es separable: zu va al final." },
            { de: "<b>Sprich</b> bitte langsam!", es: "Habla despacio, por favor." },
            { de: "<b>Nimm</b> doch noch ein Stück Kuchen!", es: "¡Venga, coge otro trozo de pastel!" },
            { de: "<b>Lies</b> den Text!", es: "¡Lee el texto!" },
            { de: "<b>Fahr</b> vorsichtig!", es: "¡Conduce con cuidado!", note: "Sin ä: Fahr!, no «Fähr!»." },
            { de: "<b>Steh</b> <b>auf</b>! Es ist schon acht Uhr.", es: "¡Levántate! Ya son las ocho." },
            { de: "<b>Ruf</b> mich morgen <b>an</b>!", es: "¡Llámame mañana!" },
            { de: "<b>Sei</b> ruhig!", es: "¡Cállate! / ¡Tranquilo!" },
            { de: "<b>Warte</b> mal!", es: "¡Espera un momento!" }
          ]
        },
        {
          type: "examples",
          title: "Imperativo con ihr y Sie",
          items: [
            { de: "Kinder, <b>kommt</b> bitte zum Essen!", es: "Niños, venid a comer, por favor." },
            { de: "<b>Seid</b> bitte leise!", es: "¡Haced silencio, por favor!" },
            { de: "<b>Macht</b> eure Hausaufgaben!", es: "¡Haced vuestros deberes!" },
            { de: "<b>Kommen Sie</b> bitte herein!", es: "Pase, por favor." },
            { de: "<b>Nehmen Sie</b> bitte Platz!", es: "Siéntese, por favor.", note: "Platz nehmen = tomar asiento." },
            { de: "<b>Seien Sie</b> bitte pünktlich!", es: "Sea puntual, por favor." },
            { de: "<b>Rufen Sie</b> mich bitte <b>an</b>!", es: "Llámeme, por favor." },
            { de: "<b>Öffnen Sie</b> bitte das Buch auf Seite zehn!", es: "Abran el libro por la página diez, por favor." }
          ]
        },
        {
          type: "tip",
          title: "Suena más amable",
          html: "En alemán, un imperativo con <b>bitte</b> es perfectamente educado: <i>Kommen Sie bitte herein!</i> En una tienda o con desconocidos, aún más suave es una pregunta con modal: <i>Können Sie bitte langsam sprechen?</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Komm du!</i> → ✅ <b>Komm!</b> (en la forma du no se usa el pronombre).<br>❌ <i>Kommen!</i> (a un desconocido) → ✅ <b>Kommen Sie</b> bitte! (la forma Sie siempre lleva el pronombre).<br>❌ <i>Fähr! / Schläf!</i> → ✅ <b>Fahr! Schlaf!</b> (a → ä no pasa al imperativo).<br>❌ <i>Sprech!</i> → ✅ <b>Sprich!</b> (e → i sí se mantiene).<br>❌ <i>Bist ruhig!</i> → ✅ <b>Sei</b> ruhig!"
        }
      ],
      vocab: [
        { de: "bitte", es: "por favor" },
        { de: "mal", es: "(suaviza) a ver, un momento" },
        { de: "doch", es: "(anima) venga, anda" },
        { de: "warten", es: "esperar" },
        { de: "öffnen", es: "abrir" },
        { de: "schließen", es: "cerrar" },
        { de: "leise", es: "en voz baja, silencioso" },
        { de: "ruhig", es: "tranquilo, callado" },
        { de: "langsam", es: "despacio, lento" },
        { de: "vorsichtig", es: "con cuidado" },
        { de: "pünktlich", es: "puntual" },
        { de: "herein", es: "adentro (hacia aquí)" },
        { de: "Platz nehmen", es: "sentarse, tomar asiento" },
        { de: "die Hausaufgaben (Pl.)", es: "los deberes" }
      ],
      exercises: [
        { type: "mc", q: "(du, kommen) ___ bitte!", options: ["Kommst", "Komm", "Kommen", "Kommen du"], answer: 1, explain: "du kommst → quitamos -st y el pronombre: <b>Komm!</b>" },
        { type: "fill", q: "(du, sprechen) ___ bitte langsam!", answers: ["sprich", "sprich bitte"], explain: "El cambio e → i se mantiene: du sprichst → <b>Sprich!</b>" },
        { type: "fill", q: "(du, fahren) ___ vorsichtig!", answers: ["fahr", "fahre"], explain: "El cambio a → ä desaparece en el imperativo: <b>Fahr!</b>" },
        { type: "fill", q: "(ihr, sein) ___ bitte leise!", answers: ["seid"], explain: "sein es irregular: ihr → <b>Seid!</b>" },
        { type: "fill", q: "(Sie, warten) ___ ___ bitte hier!", blanks: [["warten"], ["sie"]], explain: "Forma Sie: infinitivo + Sie → <b>Warten Sie</b> bitte hier!" },
        { type: "fill", q: "(du, lesen) ___ den Text!", answers: ["lies"], explain: "du liest → <b>Lies!</b> (e → ie se mantiene)." },
        { type: "order", q: "¡Llámame mañana!", words: ["Ruf", "mich", "morgen", "an!"], explain: "anrufen es separable: <b>Ruf</b> al principio y <b>an</b> al final." },
        { type: "order", q: "Levántese, por favor. (usted)", words: ["Stehen", "Sie", "bitte", "auf!"], explain: "Forma Sie: <b>Stehen Sie</b> … <b>auf</b>! El prefijo separable va al final." },
        { type: "mc", q: "(du, nehmen) ___ doch noch ein Stück!", options: ["Nehm", "Nimm", "Nimmst", "Nehmt"], answer: 1, explain: "du nimmst → <b>Nimm!</b> El cambio vocálico se mantiene." },
        { type: "tf", q: "En el imperativo de du se usa el pronombre: «Komm du!».", answer: false, explain: "Falso. Normalmente no se usa el pronombre: <b>Komm!</b>" },
        { type: "tf", q: "El imperativo de «sein» para Sie es «Seien Sie!».", answer: true, explain: "Correcto: Sei! (du) – Seid! (ihr) – <b>Seien Sie!</b> (Sie)." },
        { type: "match", q: "Une cada infinitivo con su imperativo de du.", pairs: [["sprechen", "Sprich!"], ["fahren", "Fahr!"], ["lesen", "Lies!"], ["sein", "Sei!"], ["aufstehen", "Steh auf!"], ["warten", "Warte!"]] },
        { type: "translate", q: "Niños, venid a comer.", answers: ["Kinder, kommt zum Essen!", "Kinder, kommt bitte zum Essen!", "Kinder, kommt essen!"], explain: "Forma ihr: <b>kommt</b> (sin pronombre). «a comer» = zum Essen." },
        { type: "translate", q: "Pase, por favor. (usted)", answers: ["Kommen Sie bitte herein!", "Bitte kommen Sie herein!", "Kommen Sie herein, bitte!", "Kommen Sie bitte rein!"], explain: "Forma Sie: <b>Kommen Sie</b> + herein (hacia dentro)." }
      ]
    },
    {
      id: "a1-2-g07",
      section: "grammar",
      title: "Preposiciones de tiempo y la hora coloquial",
      summary: "am Montag, um acht Uhr, im Mai, von 9 bis 17 Uhr, ab Montag, vor/nach der Arbeit, Viertel nach, halb…",
      theory: [
        {
          type: "text",
          title: "El lunes, a las ocho, en mayo",
          html: "En español decimos «<i>el</i> lunes», «<i>a</i> las ocho», «<i>en</i> mayo». En alemán cada tipo de expresión temporal tiene su preposición fija:<br>• <b>am</b> + días y partes del día: <i>am Montag, am Abend</i><br>• <b>um</b> + hora exacta: <i>um acht Uhr</i><br>• <b>im</b> + meses y estaciones: <i>im Mai, im Sommer</i><br><br><b>am</b> es la contracción de <i>an dem</i> e <b>im</b> la de <i>in dem</i>. De momento apréndelos como bloques fijos."
        },
        {
          type: "table",
          title: "Preposiciones de tiempo",
          headers: ["Preposición", "Uso", "Ejemplos"],
          rows: [
            ["<b>am</b>", "días, partes del día, fechas, fin de semana", "am Montag, am Morgen, am 3. Mai, am Wochenende"],
            ["<b>um</b>", "hora exacta", "um acht Uhr, um halb neun"],
            ["<b>im</b>", "meses, estaciones", "im Januar, im Sommer"],
            ["<b>in der</b>", "la noche (¡excepción!)", "in der Nacht"],
            ["<b>von … bis</b>", "de … a / desde … hasta", "von 9 bis 17 Uhr, von Montag bis Freitag"],
            ["<b>ab</b>", "a partir de", "ab Montag, ab 18 Uhr"],
            ["<b>gegen</b>", "hacia, sobre (aproximado)", "gegen sechs Uhr"],
            ["<b>vor</b>", "antes de", "vor dem Essen, vor der Arbeit"],
            ["<b>nach</b>", "después de", "nach dem Kurs, nach der Arbeit"]
          ],
          note: "Tras vor y nach el artículo cambia (vor dem Essen, nach der Arbeit): es el dativo, que estudiarás en A2. Por ahora, aprende estas expresiones de memoria."
        },
        {
          type: "table",
          title: "Días, partes del día, meses y estaciones",
          headers: ["Grupo", "Palabras", "Preposición"],
          rows: [
            ["Días", "Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag", "am"],
            ["Partes del día", "der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend", "am"],
            ["La noche", "die Nacht", "in der"],
            ["Meses", "Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember", "im"],
            ["Estaciones", "der Frühling, der Sommer, der Herbst, der Winter", "im"]
          ],
          note: "Todos los días, meses, estaciones y partes del día son masculinos (excepto die Nacht)."
        },
        {
          type: "text",
          title: "Costumbres: montags, abends, heute Abend",
          html: "Para hablar de algo que haces <b>siempre</b> o <b>habitualmente</b>, añade <b>-s</b> y escribe en minúscula: <b>montags</b> (los lunes), <b>morgens</b> (por las mañanas), <b>abends</b> (por las noches).<br>Con <b>heute</b>, <b>morgen</b> y <b>gestern</b> no hay preposición: <b>heute Abend</b> (esta noche), <b>morgen früh</b> (mañana por la mañana), <b>gestern Nachmittag</b> (ayer por la tarde)."
        },
        {
          type: "text",
          title: "La hora coloquial",
          html: "En conversación, los alemanes dicen la hora con <b>nach</b> (y … ), <b>vor</b> (menos …), <b>Viertel</b> (cuarto) y <b>halb</b> (media). ¡Atención a <b>halb</b>: indica la media hora <b>antes</b> de la hora que se dice! <b>halb drei</b> = 2:30 («media hora hacia las tres»).<br>Para preguntar: <b>Wie spät ist es?</b> o <b>Wie viel Uhr ist es?</b> — y para la hora de una cita: <b>Um wie viel Uhr…?</b>"
        },
        {
          type: "table",
          title: "La hora: coloquial y oficial",
          headers: ["Hora", "Coloquial", "Oficial (radio, horarios)"],
          rows: [
            ["8:00", "acht (Uhr)", "acht Uhr"],
            ["8:05", "fünf nach acht", "acht Uhr fünf"],
            ["8:15", "Viertel nach acht", "acht Uhr fünfzehn"],
            ["8:25", "fünf vor halb neun", "acht Uhr fünfundzwanzig"],
            ["8:30", "<b>halb neun</b>", "acht Uhr dreißig"],
            ["8:35", "fünf nach halb neun", "acht Uhr fünfunddreißig"],
            ["8:45", "Viertel vor neun", "acht Uhr fünfundvierzig"],
            ["8:50", "zehn vor neun", "acht Uhr fünfzig"],
            ["20:30", "halb neun (abends)", "zwanzig Uhr dreißig"]
          ],
          note: "En el lenguaje coloquial se usan solo las horas de 1 a 12. Las 24 horas se usan en horarios oficiales."
        },
        {
          type: "examples",
          title: "am, um, im y compañía",
          items: [
            { de: "Ich arbeite <b>am</b> Montag.", es: "Trabajo el lunes." },
            { de: "<b>Am</b> Wochenende schlafe ich lange.", es: "El fin de semana duermo mucho." },
            { de: "Der Kurs beginnt <b>um</b> neun Uhr.", es: "El curso empieza a las nueve." },
            { de: "<b>Im</b> August fahren wir ans Meer.", es: "En agosto vamos al mar." },
            { de: "<b>Im</b> Winter ist es kalt.", es: "En invierno hace frío." },
            { de: "Das Baby schläft <b>in der</b> Nacht schlecht.", es: "El bebé duerme mal por la noche." },
            { de: "Die Praxis ist <b>von</b> 8 <b>bis</b> 12 Uhr geöffnet.", es: "La consulta está abierta de 8 a 12." },
            { de: "<b>Ab</b> Montag habe ich Urlaub.", es: "A partir del lunes estoy de vacaciones." },
            { de: "<b>Am</b> Abend sehe ich fern.", es: "Por la noche veo la tele.", note: "am Abend = por la noche (hasta irse a dormir)." },
            { de: "Ich habe <b>am</b> 3. Mai Geburtstag.", es: "Mi cumpleaños es el 3 de mayo.", note: "Se lee: am dritten Mai." }
          ]
        },
        {
          type: "examples",
          title: "La hora, vor y nach",
          items: [
            { de: "Es ist <b>halb</b> drei.", es: "Son las dos y media.", note: "¡No las tres y media!" },
            { de: "Der Bus kommt <b>um Viertel nach</b> sieben.", es: "El autobús llega a las siete y cuarto." },
            { de: "Es ist <b>Viertel vor</b> zwölf.", es: "Son las doce menos cuarto." },
            { de: "Der Film beginnt <b>um zehn vor</b> acht.", es: "La película empieza a las ocho menos diez." },
            { de: "Wie spät ist es? – Es ist <b>fünf nach halb</b> vier.", es: "¿Qué hora es? – Son las cuatro menos veinticinco.", note: "3:35" },
            { de: "<b>Vor</b> dem Frühstück gehe ich laufen.", es: "Antes del desayuno salgo a correr." },
            { de: "<b>Nach</b> der Arbeit kaufe ich ein.", es: "Después del trabajo hago la compra." },
            { de: "Ich komme <b>gegen</b> sechs Uhr.", es: "Llego hacia las seis." },
            { de: "<b>Montags</b> habe ich Deutschkurs.", es: "Los lunes tengo clase de alemán." },
            { de: "<b>Heute Abend</b> gehen wir ins Kino.", es: "Esta noche vamos al cine." }
          ]
        },
        {
          type: "tip",
          title: "Orden: primero el día, luego la hora",
          html: "Si combinas varias expresiones de tiempo, ve de lo general a lo concreto: <i>Ich komme <b>am Montag um acht Uhr</b>.</i> Y recuerda: si la expresión de tiempo va en la posición 1, el verbo va detrás y luego el sujeto: <i><b>Am Montag</b> <b>komme</b> ich um acht Uhr.</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "⚠️ <b>halb vier</b> = 3:30, ¡no 4:30! Para «las tres y media» piensa en la hora siguiente: <b>halb vier</b>.<br>❌ <i>in Montag / im Montag</i> → ✅ <b>am</b> Montag.<br>❌ <i>im Wochenende</i> → ✅ <b>am</b> Wochenende.<br>❌ <i>am Nacht</i> → ✅ <b>in der</b> Nacht.<br>❌ <i>Ich arbeite der Montag.</i> (traducción literal de «el lunes») → ✅ Ich arbeite <b>am</b> Montag."
        }
      ],
      vocab: [
        { de: "das Wochenende", es: "el fin de semana" },
        { de: "der Morgen", es: "la mañana (temprano)" },
        { de: "der Vormittag", es: "la mañana (antes del mediodía)" },
        { de: "der Mittag", es: "el mediodía" },
        { de: "der Nachmittag", es: "la tarde" },
        { de: "der Abend", es: "la tarde-noche" },
        { de: "die Nacht", es: "la noche" },
        { de: "die Woche", es: "la semana" },
        { de: "der Monat", es: "el mes" },
        { de: "das Viertel", es: "el cuarto" },
        { de: "halb", es: "medio, media" },
        { de: "der Urlaub", es: "las vacaciones" },
        { de: "der Geburtstag", es: "el cumpleaños" },
        { de: "geöffnet", es: "abierto" }
      ],
      exercises: [
        { type: "mc", q: "Ich komme ___ Freitag.", options: ["am", "um", "im", "in"], answer: 0, explain: "Con los días de la semana se usa <b>am</b>." },
        { type: "mc", q: "Der Kurs beginnt ___ 18 Uhr.", options: ["am", "um", "im", "ab der"], answer: 1, explain: "Con la hora exacta se usa <b>um</b>." },
        { type: "fill", q: "___ Juli fahre ich nach Spanien.", answers: ["im"], explain: "Con los meses se usa <b>im</b>." },
        { type: "fill", q: "Das Geschäft ist ___ 9 ___ 20 Uhr geöffnet.", blanks: [["von"], ["bis"]], explain: "«de … a» = <b>von … bis</b>." },
        { type: "fill", q: "___ Wochenende besuche ich meine Eltern.", answers: ["am"], explain: "Se dice <b>am</b> Wochenende (no «im»)." },
        { type: "fill", q: "Das Baby schläft ___ ___ Nacht schlecht.", blanks: [["in"], ["der"]], explain: "La excepción: <b>in der</b> Nacht." },
        { type: "fill", q: "Ich habe ___ 12. Juni Geburtstag.", answers: ["am"], explain: "Con las fechas se usa <b>am</b>: am zwölften Juni." },
        { type: "mc", q: "¿Qué hora es «halb acht»?", options: ["8:30", "7:30", "7:50", "8:50"], answer: 1, explain: "<b>halb acht</b> = media hora antes de las ocho → 7:30." },
        { type: "mc", q: "Son las 9:45. ¿Cómo lo dices de forma coloquial?", options: ["Es ist Viertel nach neun.", "Es ist Viertel vor zehn.", "Es ist halb zehn.", "Es ist Viertel vor neun."], answer: 1, explain: "9:45 = un cuarto antes de las diez → <b>Viertel vor zehn</b>." },
        { type: "tf", q: "«Ab Montag» significa «a partir del lunes».", answer: true, explain: "Correcto. <b>ab</b> = a partir de: ab Montag, ab 18 Uhr." },
        { type: "tf", q: "Se dice «im Wochenende».", answer: false, explain: "Falso. Se dice <b>am</b> Wochenende." },
        { type: "match", q: "Une cada hora con su forma coloquial.", pairs: [["6:15", "Viertel nach sechs"], ["6:30", "halb sieben"], ["6:45", "Viertel vor sieben"], ["6:50", "zehn vor sieben"], ["6:05", "fünf nach sechs"], ["6:25", "fünf vor halb sieben"]] },
        { type: "translate", q: "El lunes a las ocho tengo clase de alemán.", answers: ["Am Montag um acht Uhr habe ich Deutschkurs.", "Ich habe am Montag um acht Uhr Deutschkurs.", "Am Montag habe ich um acht Uhr Deutschkurs.", "Am Montag um 8 Uhr habe ich Deutschkurs.", "Ich habe am Montag um 8 Uhr Deutschkurs.", "Am Montag um acht Uhr habe ich Deutschunterricht.", "Ich habe am Montag um acht Uhr Deutschunterricht."], explain: "<b>am</b> Montag + <b>um</b> acht Uhr. Si empiezas por el tiempo, el verbo va en posición 2: Am Montag … <b>habe</b> ich…" },
        { type: "order", q: "Después del trabajo hago la compra.", words: ["Nach", "der", "Arbeit", "kaufe", "ich", "ein."], answers: ["Ich kaufe nach der Arbeit ein."], explain: "«Nach der Arbeit» ocupa la posición 1, el verbo <b>kaufe</b> va en posición 2 y <b>ein</b> al final." }
      ]
    },
    {
      id: "a1-2-g08",
      section: "grammar",
      title: "Introducción al Perfekt: hablar del pasado",
      summary: "Ich habe gegessen. Ich bin gefahren. haben/sein + participio al final.",
      theory: [
        {
          type: "text",
          title: "El pasado más usado al hablar",
          html: "Para contar lo que hiciste (ayer, el fin de semana, en vacaciones), en alemán hablado se usa casi siempre el <b>Perfekt</b>. Corresponde tanto a «<i>he comido</i>» como a «<i>comí</i>».<br><br>Se forma como el pretérito perfecto español: <b>haber + participio</b>. Pero en alemán el auxiliar puede ser <b>haben</b> o <b>sein</b>, y el participio (<i>Partizip II</i>) va <b>al final de la frase</b>:<br><b>Ich habe</b> gestern Pizza <b>gegessen</b>. (Ayer comí pizza.)<br>Es otra vez la «pinza»: auxiliar en posición 2 … participio al final."
        },
        {
          type: "table",
          title: "Participio de verbos regulares: ge- + raíz + -t",
          headers: ["Infinitivo", "Partizip II", "Español"],
          rows: [
            ["machen", "<b>ge</b>mach<b>t</b>", "hecho"],
            ["kaufen", "<b>ge</b>kauf<b>t</b>", "comprado"],
            ["spielen", "<b>ge</b>spiel<b>t</b>", "jugado"],
            ["lernen", "<b>ge</b>lern<b>t</b>", "aprendido"],
            ["wohnen", "<b>ge</b>wohn<b>t</b>", "vivido"],
            ["kochen", "<b>ge</b>koch<b>t</b>", "cocinado"],
            ["hören", "<b>ge</b>hör<b>t</b>", "oído"],
            ["arbeiten", "<b>ge</b>arbeit<b>et</b>", "trabajado"]
          ],
          note: "Si la raíz acaba en -t o -d, se añade -et: gearbeitet, gewartet."
        },
        {
          type: "table",
          title: "Participio de verbos irregulares: ge- + raíz + -en",
          headers: ["Infinitivo", "Partizip II", "Auxiliar"],
          rows: [
            ["essen", "gegessen", "haben"],
            ["trinken", "getrunken", "haben"],
            ["sehen", "gesehen", "haben"],
            ["lesen", "gelesen", "haben"],
            ["schreiben", "geschrieben", "haben"],
            ["sprechen", "gesprochen", "haben"],
            ["nehmen", "genommen", "haben"],
            ["schlafen", "geschlafen", "haben"],
            ["kommen", "gekommen", "sein"],
            ["gehen", "gegangen", "sein"],
            ["fahren", "gefahren", "sein"],
            ["fliegen", "geflogen", "sein"],
            ["bleiben", "geblieben", "sein"],
            ["sein", "gewesen", "sein"]
          ],
          note: "Muchos irregulares cambian también la vocal (trinken → getrunken). Hay que aprenderlos de memoria."
        },
        {
          type: "text",
          title: "¿haben o sein?",
          html: "La mayoría de los verbos usan <b>haben</b>. Usan <b>sein</b>:<br>• Verbos de <b>movimiento de un lugar a otro</b>: gehen, kommen, fahren, fliegen, laufen…<br>• Verbos de <b>cambio de estado</b>: aufstehen (levantarse), einschlafen (dormirse)…<br>• Y además: <b>sein</b>, <b>bleiben</b> (quedarse) y <b>passieren</b> (pasar, ocurrir).<br><br><i>Ich <b>habe</b> Kaffee getrunken.</i> / <i>Ich <b>bin</b> nach Hause gegangen.</i>"
        },
        {
          type: "text",
          title: "Separables, no separables y verbos en -ieren",
          html: "• <b>Separables:</b> el <b>ge-</b> va entre el prefijo y la raíz: auf<b>ge</b>standen, ein<b>ge</b>kauft, an<b>ge</b>rufen, fern<b>ge</b>sehen.<br>• <b>No separables</b> (be-, ver-, er-…): <b>sin ge-</b>: besucht, bezahlt, verstanden, erklärt.<br>• Verbos en <b>-ieren</b>: <b>sin ge-</b>: telefoniert, studiert, passiert."
        },
        {
          type: "table",
          title: "Casos especiales",
          headers: ["Tipo", "Infinitivo", "Partizip II"],
          rows: [
            ["Separable", "einkaufen", "ein<b>ge</b>kauft"],
            ["Separable", "aufstehen", "auf<b>ge</b>standen (sein)"],
            ["Separable", "anrufen", "an<b>ge</b>rufen"],
            ["No separable", "besuchen", "besucht"],
            ["No separable", "bezahlen", "bezahlt"],
            ["No separable", "verstehen", "verstanden"],
            ["-ieren", "telefonieren", "telefoniert"],
            ["-ieren", "studieren", "studiert"]
          ]
        },
        {
          type: "examples",
          title: "Perfekt con haben",
          items: [
            { de: "Ich <b>habe</b> Pizza <b>gegessen</b>.", es: "He comido / Comí pizza." },
            { de: "Wir <b>haben</b> gestern Fußball <b>gespielt</b>.", es: "Ayer jugamos al fútbol." },
            { de: "<b>Hast</b> du den Film <b>gesehen</b>?", es: "¿Has visto la película?" },
            { de: "Er <b>hat</b> viel <b>gearbeitet</b>.", es: "Él ha trabajado mucho." },
            { de: "Sie <b>hat</b> ein Buch <b>gelesen</b>.", es: "Ella ha leído un libro." },
            { de: "Was <b>habt</b> ihr am Wochenende <b>gemacht</b>?", es: "¿Qué hicisteis el fin de semana?" },
            { de: "Ich <b>habe</b> im Supermarkt <b>eingekauft</b>.", es: "He hecho la compra en el supermercado.", note: "Separable: ein-ge-kauft." },
            { de: "Wir <b>haben</b> unsere Oma <b>besucht</b>.", es: "Hemos visitado a nuestra abuela.", note: "No separable: sin ge-." },
            { de: "<b>Haben</b> Sie schon <b>bezahlt</b>?", es: "¿Ya ha pagado usted?" },
            { de: "Ich <b>habe</b> gestern lange <b>telefoniert</b>.", es: "Ayer hablé mucho rato por teléfono.", note: "-ieren: sin ge-." }
          ]
        },
        {
          type: "examples",
          title: "Perfekt con sein",
          items: [
            { de: "Ich <b>bin</b> nach Berlin <b>gefahren</b>.", es: "He ido / Fui a Berlín." },
            { de: "Er <b>ist</b> um sieben Uhr <b>aufgestanden</b>.", es: "Se levantó a las siete." },
            { de: "Wir <b>sind</b> ins Kino <b>gegangen</b>.", es: "Fuimos al cine." },
            { de: "<b>Bist</b> du mit dem Zug <b>gekommen</b>?", es: "¿Has venido en tren?" },
            { de: "Sie <b>sind</b> zu Hause <b>geblieben</b>.", es: "Se quedaron en casa." },
            { de: "Was <b>ist</b> <b>passiert</b>?", es: "¿Qué ha pasado?" },
            { de: "Anna <b>ist</b> nach Hamburg <b>geflogen</b>.", es: "Anna voló a Hamburgo." },
            { de: "Ich <b>bin</b> schon in Österreich <b>gewesen</b>.", es: "Ya he estado en Austria.", note: "Para sein y haben se usa más el Präteritum: Ich war in Österreich. Lo verás en A2." }
          ]
        },
        {
          type: "tip",
          title: "Cómo aprender el Perfekt",
          html: "• Aprende los irregulares en tríos: <b>essen – isst – gegessen</b>, <b>fahren – fährt – ist gefahren</b>.<br>• Para elegir el auxiliar pregúntate: <i>¿me muevo de A a B o cambio de estado?</i> → <b>sein</b>. Si no → <b>haben</b>.<br>• Palabras útiles: <b>gestern</b> (ayer), <b>letzte Woche</b> (la semana pasada), <b>letztes Jahr</b> (el año pasado), <b>schon</b> (ya), <b>noch nicht</b> (todavía no)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Ich habe gegessen eine Pizza.</i> → ✅ Ich habe eine Pizza <b>gegessen</b>. (participio al final)<br>❌ <i>Ich habe nach Berlin gefahren.</i> → ✅ Ich <b>bin</b> nach Berlin gefahren. (en español siempre usamos «haber», en alemán no)<br>❌ <i>Ich bin gegessen.</i> → ✅ Ich <b>habe</b> gegessen.<br>❌ <i>geeinkauft / gebesucht</i> → ✅ ein<b>ge</b>kauft, besucht."
        }
      ],
      vocab: [
        { de: "gestern", es: "ayer" },
        { de: "letzte Woche", es: "la semana pasada" },
        { de: "letztes Jahr", es: "el año pasado" },
        { de: "schon", es: "ya" },
        { de: "noch nicht", es: "todavía no" },
        { de: "gehen (ist gegangen)", es: "ir (a pie)" },
        { de: "kommen (ist gekommen)", es: "venir, llegar" },
        { de: "fliegen (ist geflogen)", es: "volar, ir en avión" },
        { de: "bleiben (ist geblieben)", es: "quedarse" },
        { de: "passieren (ist passiert)", es: "pasar, ocurrir" },
        { de: "schreiben (hat geschrieben)", es: "escribir" },
        { de: "telefonieren (hat telefoniert)", es: "hablar por teléfono" },
        { de: "das Kino", es: "el cine" },
        { de: "zu Hause", es: "en casa" }
      ],
      exercises: [
        { type: "mc", q: "Ich ___ gestern Fußball gespielt.", options: ["habe", "bin", "hat", "ist"], answer: 0, explain: "spielen no expresa movimiento ni cambio de estado → <b>haben</b>: ich <b>habe</b> gespielt." },
        { type: "mc", q: "Wir ___ nach Köln gefahren.", options: ["haben", "sind", "sein", "seid"], answer: 1, explain: "fahren = movimiento de un lugar a otro → <b>sein</b>: wir <b>sind</b> gefahren." },
        { type: "fill", q: "Er hat eine Pizza ___. (essen)", answers: ["gegessen"], explain: "essen es irregular: <b>gegessen</b>." },
        { type: "fill", q: "Hast du das Buch ___? (lesen)", answers: ["gelesen"], explain: "lesen → <b>gelesen</b> (ge- + raíz + -en)." },
        { type: "fill", q: "Ich ___ um 6 Uhr ___. (aufstehen)", blanks: [["bin"], ["aufgestanden"]], explain: "aufstehen es cambio de estado → <b>sein</b>; separable: auf-<b>ge</b>-standen." },
        { type: "fill", q: "Wir haben Oma ___. (besuchen)", answers: ["besucht"], explain: "be- es inseparable → participio sin ge-: <b>besucht</b>." },
        { type: "fill", q: "Sie hat gestern lange ___. (telefonieren)", answers: ["telefoniert"], explain: "Los verbos en -ieren no llevan ge-: <b>telefoniert</b>." },
        { type: "fill", q: "Was ___ ihr am Wochenende ___? (machen)", blanks: [["habt"], ["gemacht"]], explain: "ihr → <b>habt</b>; machen es regular → <b>gemacht</b>." },
        { type: "mc", q: "¿Cuál es el participio de «einkaufen»?", options: ["geeinkauft", "eingekauft", "einkauft", "eingekaufen"], answer: 1, explain: "En los separables el ge- va en medio: ein-<b>ge</b>-kauft." },
        { type: "tf", q: "«Ich habe nach Berlin gefahren» es correcto.", answer: false, explain: "Falso. fahren indica movimiento → Ich <b>bin</b> nach Berlin gefahren." },
        { type: "tf", q: "Los verbos en -ieren forman el participio sin ge-.", answer: true, explain: "Correcto: studieren → studiert, telefonieren → telefoniert." },
        { type: "match", q: "Une cada infinitivo con su participio.", pairs: [["trinken", "getrunken"], ["schreiben", "geschrieben"], ["gehen", "gegangen"], ["kaufen", "gekauft"], ["sehen", "gesehen"], ["anrufen", "angerufen"]] },
        { type: "order", q: "Ayer vimos una película.", words: ["Gestern", "haben", "wir", "einen", "Film", "gesehen."], answers: ["Wir haben gestern einen Film gesehen."], explain: "Auxiliar <b>haben</b> en posición 2 y el participio <b>gesehen</b> al final." },
        { type: "translate", q: "¿Has comido ya? (tú)", answers: ["Hast du schon gegessen?"], explain: "<b>Hast</b> du schon <b>gegessen</b>? — schon = ya." },
        { type: "translate", q: "Me he quedado en casa.", answers: ["Ich bin zu Hause geblieben.", "Ich bin daheim geblieben."], explain: "bleiben usa <b>sein</b>: Ich <b>bin</b> zu Hause <b>geblieben</b>." }
      ]
    },
    // ───────────────────────── LECTURA ─────────────────────────
    {
      id: "a1-2-r01",
      section: "reading",
      title: "De compras: ofertas y carta de un café",
      summary: "Lee un folleto de supermercado y una carta para encontrar precios, horarios y productos.",
      theory: [
        {
          type: "text",
          title: "Estrategia: busca la información concreta",
          html: "En folletos, carteles y cartas <b>no necesitas entender todas las palabras</b>. Antes de leer, mira el título y la forma del texto (¿es una lista? ¿hay precios?). Después lee la pregunta y <b>busca solo el dato</b> que necesitas: un precio, una hora, un día, un producto.<br>Fíjate en palabras clave: <b>Angebot</b> (oferta), <b>statt</b> (en lugar de, antes), <b>geschlossen</b> (cerrado), <b>geöffnet</b> (abierto), <b>pro Stück</b> (por unidad)."
        },
        {
          type: "reading",
          title: "Folleto: Angebote der Woche",
          de: "FRISCHMARKT – Angebote der Woche\nÖffnungszeiten: Montag bis Samstag 8:00–21:00 Uhr, Sonntag geschlossen\n\nÄpfel aus Deutschland, 1 kg – 1,99 €\nBananen, 1 kg – 1,29 €\nTomaten, 500 g – 0,99 €\nVollkornbrot, 500 g – 2,49 €\nMilch, 1 Liter – 0,95 €\nKäse (Gouda), 200 g – 1,79 €\nMineralwasser, 6 Flaschen à 1,5 Liter – 2,99 €\nKaffee, 500 g – nur 4,99 € statt 6,49 €!\n\nNeu: Unsere Bäckerei öffnet schon um 7:00 Uhr. Frische Brötchen – 0,35 € pro Stück!",
          es: "FRISCHMARKT – Ofertas de la semana\nHorario: de lunes a sábado de 8:00 a 21:00, domingo cerrado\n\nManzanas de Alemania, 1 kg – 1,99 €\nPlátanos, 1 kg – 1,29 €\nTomates, 500 g – 0,99 €\nPan integral, 500 g – 2,49 €\nLeche, 1 litro – 0,95 €\nQueso (gouda), 200 g – 1,79 €\nAgua mineral, 6 botellas de 1,5 litros – 2,99 €\nCafé, 500 g – ¡solo 4,99 € en lugar de 6,49 €!\n\nNovedad: nuestra panadería abre ya a las 7:00. ¡Panecillos frescos a 0,35 € la unidad!"
        },
        {
          type: "reading",
          title: "Carta: Café Sonne",
          de: "Café Sonne – Speisekarte\n\nFrühstück (bis 11:30 Uhr)\nKleines Frühstück: 1 Brötchen, Butter, Marmelade, Kaffee oder Tee – 5,50 €\nGroßes Frühstück: 2 Brötchen, Käse, Schinken, 1 Ei, Orangensaft, Kaffee oder Tee – 9,90 €\n\nMittagessen (12:00–15:00 Uhr)\nTomatensuppe mit Brot – 4,80 €\nSalat mit Hähnchen – 8,50 €\nSpaghetti mit Gemüse (vegetarisch) – 9,20 €\n\nGetränke\nKaffee 2,60 € · Tee 2,40 € · Apfelsaft 2,90 € · Mineralwasser (0,5 l) 2,20 €\n\nKuchen\nApfelkuchen 3,50 € · Schokoladenkuchen 3,80 €\n\nMontag Ruhetag",
          es: "Café Sonne – Carta\n\nDesayuno (hasta las 11:30)\nDesayuno pequeño: 1 panecillo, mantequilla, mermelada, café o té – 5,50 €\nDesayuno grande: 2 panecillos, queso, jamón, 1 huevo, zumo de naranja, café o té – 9,90 €\n\nComida (de 12:00 a 15:00)\nSopa de tomate con pan – 4,80 €\nEnsalada con pollo – 8,50 €\nEspaguetis con verdura (vegetariano) – 9,20 €\n\nBebidas\nCafé 2,60 € · Té 2,40 € · Zumo de manzana 2,90 € · Agua mineral (0,5 l) 2,20 €\n\nPasteles\nTarta de manzana 3,50 € · Tarta de chocolate 3,80 €\n\nLunes: día de descanso (cerrado)"
        }
      ],
      vocab: [
        { de: "das Angebot", es: "la oferta" },
        { de: "die Öffnungszeiten (Pl.)", es: "el horario de apertura" },
        { de: "geschlossen", es: "cerrado" },
        { de: "statt", es: "en lugar de" },
        { de: "die Flasche", es: "la botella" },
        { de: "das Brötchen", es: "el panecillo" },
        { de: "pro Stück", es: "por unidad" },
        { de: "die Bäckerei", es: "la panadería" },
        { de: "die Speisekarte", es: "la carta (de comidas)" },
        { de: "das Getränk", es: "la bebida" },
        { de: "das Hähnchen", es: "el pollo" },
        { de: "das Gemüse", es: "la verdura" },
        { de: "der Ruhetag", es: "el día de descanso (cerrado)" }
      ],
      exercises: [
        { type: "tf", q: "El supermercado Frischmarkt abre los domingos.", answer: false, explain: "Falso: «Sonntag <b>geschlossen</b>» = el domingo está cerrado." },
        { type: "tf", q: "Esta semana el café es más barato que normalmente.", answer: true, explain: "Correcto: «nur 4,99 € <b>statt</b> 6,49 €» = solo 4,99 € en lugar de 6,49 €." },
        { type: "mc", q: "¿Cuánto cuestan seis botellas de agua mineral?", options: ["1,50 €", "2,99 €", "0,95 €", "6,00 €"], answer: 1, explain: "«Mineralwasser, 6 Flaschen … – <b>2,99 €</b>»." },
        { type: "mc", q: "¿A partir de qué hora puedes comprar panecillos?", options: ["A las 6:00", "A las 7:00", "A las 8:00", "A las 9:00"], answer: 1, explain: "«Unsere Bäckerei öffnet schon <b>um 7:00 Uhr</b>»: la panadería abre antes que el supermercado." },
        { type: "tf", q: "El desayuno grande del Café Sonne incluye un huevo.", answer: true, explain: "Correcto: «Großes Frühstück: … <b>1 Ei</b> …»." },
        { type: "mc", q: "Eres vegetariano y quieres comer a mediodía algo caliente con pasta. ¿Qué pides?", options: ["Salat mit Hähnchen", "Großes Frühstück", "Spaghetti mit Gemüse", "Apfelkuchen"], answer: 2, explain: "«Spaghetti mit Gemüse (<b>vegetarisch</b>)». La ensalada lleva pollo (Hähnchen)." },
        { type: "tf", q: "En el Café Sonne puedes pedir el desayuno a las 12:00.", answer: false, explain: "Falso: «Frühstück (<b>bis 11:30 Uhr</b>)» = desayuno hasta las 11:30." },
        { type: "mc", q: "¿Qué día está cerrado el Café Sonne?", options: ["El domingo", "El sábado", "El lunes", "Nunca"], answer: 2, explain: "«<b>Montag Ruhetag</b>» = el lunes es el día de descanso." },
        { type: "match", q: "Une cada palabra con su significado.", pairs: [["das Angebot", "la oferta"], ["geschlossen", "cerrado"], ["das Getränk", "la bebida"], ["der Ruhetag", "día de descanso"], ["statt", "en lugar de"], ["die Flasche", "la botella"]] }
      ]
    },
    {
      id: "a1-2-r02",
      section: "reading",
      title: "Horarios y correos: la consulta y una invitación",
      summary: "Entiende un cartel con horarios de consulta y un correo informal con una invitación.",
      theory: [
        {
          type: "text",
          title: "Estrategia: las 5 preguntas",
          html: "En horarios, avisos e invitaciones, la información importante responde casi siempre a <b>5 preguntas</b>: <b>Was?</b> (¿qué?), <b>Wann?</b> (¿cuándo?), <b>Wo?</b> (¿dónde?), <b>Wer?</b> (¿quién?) y <b>Was muss ich tun?</b> (¿qué tengo que hacer?). Subraya mentalmente días, horas, direcciones y verbos como <b>müssen, bitte, nur</b>.<br>Recuerda: <b>nur</b> = solo, <b>bis</b> = hasta, <b>vom … bis …</b> = del … al …"
        },
        {
          type: "reading",
          title: "Cartel: Praxis Dr. Weber",
          de: "Praxis Dr. med. Julia Weber – Allgemeinmedizin\n\nSprechzeiten:\nMontag, Dienstag, Donnerstag: 8:00–12:00 Uhr und 15:00–18:00 Uhr\nMittwoch und Freitag: 8:00–12:00 Uhr\n\nTermine nur nach telefonischer Vereinbarung: Telefon 030 4589 2210\n\nUrlaub: Vom 22. bis 26. Juli ist die Praxis geschlossen.\nVertretung: Dr. Klein, Bahnhofstraße 5",
          es: "Consulta de la Dra. Julia Weber – Medicina general\n\nHorario de consulta:\nlunes, martes, jueves: de 8:00 a 12:00 y de 15:00 a 18:00\nmiércoles y viernes: de 8:00 a 12:00\n\nCitas solo previa petición por teléfono: teléfono 030 4589 2210\n\nVacaciones: del 22 al 26 de julio la consulta está cerrada.\nSustituto: Dr. Klein, Bahnhofstraße 5"
        },
        {
          type: "reading",
          title: "Correo: Einladung",
          de: "Von: lukas.berger@mail.de\nAn: sofia.ruiz@mail.es\nBetreff: Party am Samstag!\n\nHallo Sofia,\n\nwie geht's? Am Samstag habe ich Geburtstag und ich mache eine kleine Party. Kommst du? Die Party beginnt um 19 Uhr bei mir zu Hause (Gartenstraße 12, 3. Stock).\nDu musst nichts mitbringen, aber du kannst gern einen Salat machen. Mein Bruder Tim kommt auch, er spielt Gitarre.\nBitte antworte bis Donnerstag.\n\nLiebe Grüße\nLukas",
          es: "De: lukas.berger@mail.de\nPara: sofia.ruiz@mail.es\nAsunto: ¡Fiesta el sábado!\n\nHola, Sofía:\n\n¿Qué tal? El sábado es mi cumpleaños y hago una pequeña fiesta. ¿Vienes? La fiesta empieza a las 19:00 en mi casa (Gartenstraße 12, 3.er piso).\nNo tienes que traer nada, pero si quieres puedes hacer una ensalada. Mi hermano Tim también viene, toca la guitarra.\nPor favor, contesta antes del jueves.\n\nUn abrazo,\nLukas"
        }
      ],
      vocab: [
        { de: "die Praxis", es: "la consulta (médica)" },
        { de: "die Sprechzeiten (Pl.)", es: "el horario de consulta" },
        { de: "der Termin", es: "la cita" },
        { de: "nur", es: "solo" },
        { de: "die Vereinbarung", es: "el acuerdo, la cita concertada" },
        { de: "die Vertretung", es: "el sustituto, la sustitución" },
        { de: "die Einladung", es: "la invitación" },
        { de: "der Betreff", es: "el asunto (de un correo)" },
        { de: "der Stock", es: "el piso, la planta" },
        { de: "mitbringen", es: "traer (consigo)" },
        { de: "antworten", es: "contestar" },
        { de: "Liebe Grüße", es: "un abrazo, saludos cariñosos" }
      ],
      exercises: [
        { type: "tf", q: "La consulta de la Dra. Weber está abierta el miércoles por la tarde.", answer: false, explain: "Falso: «Mittwoch und Freitag: 8:00–12:00 Uhr» → solo por la mañana." },
        { type: "mc", q: "¿En qué horario puedes ir el martes por la tarde?", options: ["De 14:00 a 17:00", "De 15:00 a 18:00", "De 16:00 a 19:00", "El martes por la tarde está cerrado"], answer: 1, explain: "«Montag, Dienstag, Donnerstag: … und <b>15:00–18:00 Uhr</b>»." },
        { type: "tf", q: "Puedes ir a la consulta sin cita.", answer: false, explain: "Falso: «Termine <b>nur</b> nach telefonischer Vereinbarung» = citas solo pidiéndolas por teléfono." },
        { type: "mc", q: "¿Qué pasa del 22 al 26 de julio?", options: ["La consulta abre también por la tarde.", "La doctora está de vacaciones y la consulta cierra.", "Hay que llamar a otro número.", "La consulta se muda a la Bahnhofstraße."], answer: 1, explain: "«Urlaub: Vom 22. bis 26. Juli ist die Praxis <b>geschlossen</b>». El Dr. Klein la sustituye." },
        { type: "tf", q: "La fiesta de Lukas es el sábado.", answer: true, explain: "Correcto: «<b>Am Samstag</b> habe ich Geburtstag und ich mache eine kleine Party»." },
        { type: "mc", q: "¿A qué hora empieza la fiesta?", options: ["A las 9:00", "A las 17:00", "A las 19:00", "A las 21:00"], answer: 2, explain: "«Die Party beginnt <b>um 19 Uhr</b>»." },
        { type: "tf", q: "Sofía tiene que llevar algo a la fiesta.", answer: false, explain: "Falso: «Du <b>musst nichts</b> mitbringen» = no tienes que traer nada (pero puede hacer una ensalada si quiere)." },
        { type: "mc", q: "¿Hasta cuándo tiene que contestar Sofía?", options: ["Hasta el martes", "Hasta el jueves", "Hasta el sábado", "No tiene que contestar"], answer: 1, explain: "«Bitte antworte <b>bis Donnerstag</b>»." },
        { type: "match", q: "Une cada palabra con su significado.", pairs: [["der Termin", "la cita"], ["die Sprechzeiten", "el horario de consulta"], ["die Einladung", "la invitación"], ["mitbringen", "traer"], ["antworten", "contestar"], ["der Stock", "la planta, el piso"]] }
      ]
    },
    // ───────────────────────── AUDICIÓN ─────────────────────────
    {
      id: "a1-2-l01",
      section: "listening",
      title: "En el supermercado y en el restaurante",
      summary: "Escucha conversaciones para comprar y pedir: cantidades, precios y la cuenta.",
      theory: [
        {
          type: "text",
          title: "Estrategia: anticipa y escucha números",
          html: "Antes de escuchar, lee la pregunta y piensa qué palabras puedes oír (comida, bebida, precios). En las tiendas y restaurantes las frases se repiten mucho: <b>Was möchten Sie?</b> (¿Qué desea?), <b>Sonst noch etwas?</b> (¿Algo más?), <b>Das macht … Euro</b> (Son … euros), <b>Zusammen oder getrennt?</b> (¿Junto o por separado?).<br>Los precios se dicen así: 3,20 € = <b>drei Euro zwanzig</b>. Recuerda que en los números alemanes las unidades van antes que las decenas: 32 = <b>zweiunddreißig</b>."
        },
        {
          type: "audio",
          title: "Diálogo 1: En el puesto de quesos",
          lines: [
            { s: "Verkäuferin", de: "Guten Tag! Was möchten Sie?" },
            { s: "Kunde", de: "Guten Tag. Ich hätte gern zweihundert Gramm Gouda, bitte." },
            { s: "Verkäuferin", de: "Gern. Sonst noch etwas?" },
            { s: "Kunde", de: "Ja, ich brauche noch sechs Brötchen." },
            { s: "Verkäuferin", de: "Tut mir leid, Brötchen haben wir hier nicht. Die Bäckerei ist dort vorne." },
            { s: "Kunde", de: "Ach so, danke. Was kostet der Käse?" },
            { s: "Verkäuferin", de: "Das macht drei Euro zwanzig." },
            { s: "Kunde", de: "Hier, bitte." },
            { s: "Verkäuferin", de: "Danke schön. Schönen Tag noch!" }
          ],
          es: "Dependienta: ¡Buenos días! ¿Qué desea?\nCliente: Buenos días. Querría doscientos gramos de gouda, por favor.\nDependienta: Claro. ¿Algo más?\nCliente: Sí, también necesito seis panecillos.\nDependienta: Lo siento, aquí no tenemos panecillos. La panadería está allí delante.\nCliente: Ah, vale, gracias. ¿Cuánto cuesta el queso?\nDependienta: Son tres euros veinte.\nCliente: Aquí tiene.\nDependienta: Muchas gracias. ¡Que tenga un buen día!"
        },
        {
          type: "audio",
          title: "Diálogo 2: En el restaurante",
          lines: [
            { s: "Kellner", de: "Guten Abend! Was möchten Sie bestellen?" },
            { s: "Frau", de: "Ich nehme die Tomatensuppe und ein Mineralwasser, bitte." },
            { s: "Mann", de: "Und ich möchte das Schnitzel mit Pommes." },
            { s: "Kellner", de: "Und was möchten Sie trinken?" },
            { s: "Mann", de: "Ein Bier, bitte." },
            { s: "Kellner", de: "Groß oder klein?" },
            { s: "Mann", de: "Klein, bitte." },
            { s: "Frau", de: "Entschuldigung, wir möchten bitte zahlen." },
            { s: "Kellner", de: "Gern. Zusammen oder getrennt?" },
            { s: "Frau", de: "Zusammen, bitte." },
            { s: "Kellner", de: "Das macht zweiunddreißig Euro fünfzig." },
            { s: "Frau", de: "Fünfunddreißig, bitte. Stimmt so." },
            { s: "Kellner", de: "Vielen Dank! Einen schönen Abend noch!" }
          ],
          es: "Camarero: ¡Buenas noches! ¿Qué desean pedir?\nMujer: Tomo la sopa de tomate y un agua mineral, por favor.\nHombre: Y yo quiero el escalope con patatas fritas.\nCamarero: ¿Y qué desean beber?\nHombre: Una cerveza, por favor.\nCamarero: ¿Grande o pequeña?\nHombre: Pequeña, por favor.\nMujer: Perdone, queremos pagar, por favor.\nCamarero: Claro. ¿Junto o por separado?\nMujer: Junto, por favor.\nCamarero: Son treinta y dos euros con cincuenta.\nMujer: Treinta y cinco, por favor. Quédese con el cambio.\nCamarero: ¡Muchas gracias! ¡Que pasen una buena noche!"
        }
      ],
      vocab: [
        { de: "Ich hätte gern …", es: "Querría…, me pone…" },
        { de: "Sonst noch etwas?", es: "¿Algo más?" },
        { de: "Das macht … Euro.", es: "Son … euros." },
        { de: "das Gramm", es: "el gramo" },
        { de: "der Käse", es: "el queso" },
        { de: "bestellen", es: "pedir (en un restaurante)" },
        { de: "zahlen", es: "pagar" },
        { de: "zusammen", es: "junto" },
        { de: "getrennt", es: "por separado" },
        { de: "Stimmt so.", es: "Quédese con el cambio." },
        { de: "das Schnitzel", es: "el escalope" },
        { de: "die Pommes (Pl.)", es: "las patatas fritas" }
      ],
      exercises: [
        {
          type: "mc", q: "¿Cuánto queso quiere el cliente?",
          lines: [
            { s: "Verkäuferin", de: "Guten Tag! Was möchten Sie?" },
            { s: "Kunde", de: "Guten Tag. Ich hätte gern zweihundert Gramm Gouda, bitte." }
          ],
          options: ["100 g", "200 g", "300 g", "1 kg"], answer: 1,
          explain: "«Ich hätte gern <b>zweihundert</b> Gramm Gouda» = 200 g."
        },
        {
          type: "tf", q: "El cliente puede comprar los panecillos en el mismo puesto.",
          lines: [
            { s: "Kunde", de: "Ja, ich brauche noch sechs Brötchen." },
            { s: "Verkäuferin", de: "Tut mir leid, Brötchen haben wir hier nicht. Die Bäckerei ist dort vorne." }
          ],
          answer: false,
          explain: "Falso: «Brötchen haben wir hier <b>nicht</b>. Die Bäckerei ist dort vorne.» Tiene que ir a la panadería."
        },
        {
          type: "mc", q: "¿Cuánto paga el cliente por el queso?",
          lines: [
            { s: "Kunde", de: "Was kostet der Käse?" },
            { s: "Verkäuferin", de: "Das macht drei Euro zwanzig." }
          ],
          options: ["2,30 €", "3,20 €", "3,30 €", "13,20 €"], answer: 1,
          explain: "«drei Euro zwanzig» = <b>3,20 €</b>."
        },
        {
          type: "mc", q: "¿Qué bebe la mujer?",
          lines: [
            { s: "Kellner", de: "Guten Abend! Was möchten Sie bestellen?" },
            { s: "Frau", de: "Ich nehme die Tomatensuppe und ein Mineralwasser, bitte." },
            { s: "Mann", de: "Und ich möchte das Schnitzel mit Pommes." },
            { s: "Kellner", de: "Und was möchten Sie trinken?" },
            { s: "Mann", de: "Ein Bier, bitte." }
          ],
          options: ["Una cerveza", "Un agua mineral", "Un zumo de manzana", "Un café"], answer: 1,
          explain: "La mujer dice «… und ein <b>Mineralwasser</b>». La cerveza es para el hombre."
        },
        {
          type: "tf", q: "Pagan por separado.",
          lines: [
            { s: "Frau", de: "Entschuldigung, wir möchten bitte zahlen." },
            { s: "Kellner", de: "Gern. Zusammen oder getrennt?" },
            { s: "Frau", de: "Zusammen, bitte." }
          ],
          answer: false,
          explain: "Falso: la mujer dice «<b>Zusammen</b>, bitte» = juntos."
        },
        {
          type: "mc", q: "Escucha. ¿Cuánto cuesta?",
          audio: "Das macht neunzehn Euro achtzig.",
          options: ["19,80 €", "90,18 €", "18,90 €", "9,80 €"], answer: 0,
          explain: "«neunzehn Euro achtzig» = <b>19,80 €</b>. Ojo: neunzehn = 19, achtzig = 80."
        },
        {
          type: "mc", q: "Escucha. ¿Dónde está la leche?",
          lines: [
            { s: "Kundin", de: "Entschuldigung, wo finde ich die Milch?" },
            { s: "Verkäufer", de: "Die Milch ist hinten links, beim Käse." }
          ],
          options: ["Delante a la derecha", "Al fondo a la izquierda", "Al lado del pan", "En la caja"], answer: 1,
          explain: "«<b>hinten links</b>» = al fondo a la izquierda, junto al queso (beim Käse)."
        },
        { type: "dictation", audio: "Ich nehme die Tomatensuppe.", hint: "Escribe exactamente lo que oyes." },
        { type: "dictation", audio: "Zusammen oder getrennt?", hint: "Una pregunta típica del camarero." }
      ]
    },
    {
      id: "a1-2-l02",
      section: "listening",
      title: "Citas, horas y avisos",
      summary: "Escucha cómo se concierta una cita, cómo se queda con amigos y entiende avisos de la estación y del supermercado.",
      theory: [
        {
          type: "text",
          title: "Estrategia: atención a días y horas",
          html: "Al concertar una cita, se proponen varias opciones antes de decidir. <b>Escucha hasta el final</b>: la primera hora que oyes no siempre es la buena. Palabras clave: <b>leider</b> (por desgracia, no), <b>Das passt.</b> (Me viene bien), <b>Geht es auch …?</b> (¿Puede ser también…?), <b>also</b> (entonces, resumiendo).<br>En los avisos (<i>Durchsagen</i>), fíjate en números (andén, hora, minutos) y en palabras como <b>Verspätung</b> (retraso) o <b>schließt</b> (cierra)."
        },
        {
          type: "audio",
          title: "Diálogo 1: Pedir cita por teléfono",
          lines: [
            { s: "Praxis", de: "Praxis Dr. Weber, guten Morgen!" },
            { s: "Herr Costa", de: "Guten Morgen, hier ist Marco Costa. Ich möchte einen Termin machen." },
            { s: "Praxis", de: "Gern. Haben Sie am Dienstag Zeit? Um halb zehn?" },
            { s: "Herr Costa", de: "Am Dienstag kann ich leider nicht. Ich muss arbeiten. Geht es auch am Mittwoch?" },
            { s: "Praxis", de: "Am Mittwoch um Viertel nach elf, geht das?" },
            { s: "Herr Costa", de: "Ja, das passt gut." },
            { s: "Praxis", de: "Gut, also Mittwoch, elf Uhr fünfzehn. Bringen Sie bitte Ihre Versichertenkarte mit." },
            { s: "Herr Costa", de: "Mache ich. Vielen Dank! Auf Wiederhören!" },
            { s: "Praxis", de: "Auf Wiederhören!" }
          ],
          es: "Consulta: Consulta del Dr. Weber, ¡buenos días!\nSr. Costa: Buenos días, soy Marco Costa. Quería pedir una cita.\nConsulta: Claro. ¿Tiene tiempo el martes? ¿A las nueve y media?\nSr. Costa: El martes por desgracia no puedo. Tengo que trabajar. ¿Puede ser también el miércoles?\nConsulta: El miércoles a las once y cuarto, ¿le va bien?\nSr. Costa: Sí, me viene bien.\nConsulta: Bien, entonces miércoles, 11:15. Traiga, por favor, su tarjeta sanitaria.\nSr. Costa: Lo haré. ¡Muchas gracias! ¡Adiós!\nConsulta: ¡Adiós!"
        },
        {
          type: "audio",
          title: "Diálogo 2: Quedar para ir al cine",
          lines: [
            { s: "Lena", de: "Hallo Paul! Hast du am Samstag Zeit? Wir wollen ins Kino gehen." },
            { s: "Paul", de: "Am Samstag? Um wie viel Uhr?" },
            { s: "Lena", de: "Der Film fängt um acht an. Wir treffen uns um halb acht vor dem Kino." },
            { s: "Paul", de: "Ich arbeite bis sieben. Aber halb acht geht. Ich komme mit!" },
            { s: "Lena", de: "Super! Bis Samstag!" }
          ],
          es: "Lena: ¡Hola, Paul! ¿Tienes tiempo el sábado? Queremos ir al cine.\nPaul: ¿El sábado? ¿A qué hora?\nLena: La película empieza a las ocho. Quedamos a las siete y media delante del cine.\nPaul: Trabajo hasta las siete. Pero a las siete y media me va bien. ¡Me apunto!\nLena: ¡Genial! ¡Hasta el sábado!"
        },
        {
          type: "audio",
          title: "Avisos: en la estación y en el supermercado",
          text: "Achtung an Gleis drei: Der Regionalexpress nach Frankfurt, Abfahrt zehn Uhr zwölf, hat heute circa zwanzig Minuten Verspätung. Wir bitten um Entschuldigung.\n\nLiebe Kundinnen und Kunden, unser Markt schließt in fünfzehn Minuten. Bitte kommen Sie jetzt zur Kasse. Vielen Dank für Ihren Einkauf!",
          es: "Atención, andén tres: el Regional Express con destino Fráncfort, salida a las 10:12, lleva hoy unos veinte minutos de retraso. Disculpen las molestias.\n\nEstimados clientes: nuestro supermercado cierra dentro de quince minutos. Por favor, diríjanse ahora a la caja. ¡Muchas gracias por su compra!"
        }
      ],
      vocab: [
        { de: "der Termin", es: "la cita" },
        { de: "Zeit haben", es: "tener tiempo" },
        { de: "leider", es: "por desgracia, lamentablemente" },
        { de: "Das passt (gut).", es: "Me viene (bien)." },
        { de: "Geht das?", es: "¿Puede ser? ¿Le va bien?" },
        { de: "die Versichertenkarte", es: "la tarjeta sanitaria" },
        { de: "Auf Wiederhören!", es: "¡Adiós! (por teléfono)" },
        { de: "sich treffen", es: "quedar, encontrarse" },
        { de: "das Gleis", es: "el andén, la vía" },
        { de: "die Abfahrt", es: "la salida" },
        { de: "die Verspätung", es: "el retraso" },
        { de: "die Kasse", es: "la caja" }
      ],
      exercises: [
        {
          type: "mc", q: "¿Cuándo es la cita del señor Costa?",
          lines: [
            { s: "Praxis", de: "Gern. Haben Sie am Dienstag Zeit? Um halb zehn?" },
            { s: "Herr Costa", de: "Am Dienstag kann ich leider nicht. Ich muss arbeiten. Geht es auch am Mittwoch?" },
            { s: "Praxis", de: "Am Mittwoch um Viertel nach elf, geht das?" },
            { s: "Herr Costa", de: "Ja, das passt gut." }
          ],
          options: ["Martes a las 9:30", "Miércoles a las 11:15", "Miércoles a las 10:45", "Martes a las 10:30"], answer: 1,
          explain: "El martes no puede. La cita es el <b>Mittwoch um Viertel nach elf</b> = miércoles a las 11:15."
        },
        {
          type: "tf", q: "El señor Costa no puede ir el martes porque tiene que trabajar.",
          lines: [
            { s: "Herr Costa", de: "Am Dienstag kann ich leider nicht. Ich muss arbeiten." }
          ],
          answer: true,
          explain: "Correcto: «Ich <b>muss arbeiten</b>» = tengo que trabajar."
        },
        {
          type: "mc", q: "¿Qué tiene que llevar a la consulta?",
          lines: [
            { s: "Praxis", de: "Gut, also Mittwoch, elf Uhr fünfzehn. Bringen Sie bitte Ihre Versichertenkarte mit." }
          ],
          options: ["Su pasaporte", "Su tarjeta sanitaria", "Dinero", "Una foto"], answer: 1,
          explain: "«Bringen Sie bitte Ihre <b>Versichertenkarte</b> mit» = traiga su tarjeta sanitaria."
        },
        {
          type: "mc", q: "¿A qué hora quedan Lena y Paul?",
          lines: [
            { s: "Lena", de: "Der Film fängt um acht an. Wir treffen uns um halb acht vor dem Kino." },
            { s: "Paul", de: "Ich arbeite bis sieben. Aber halb acht geht. Ich komme mit!" }
          ],
          options: ["A las 7:00", "A las 7:30", "A las 8:00", "A las 8:30"], answer: 1,
          explain: "«um <b>halb acht</b>» = a las 7:30. La película empieza a las ocho."
        },
        {
          type: "tf", q: "Paul trabaja hasta las ocho.",
          lines: [
            { s: "Paul", de: "Ich arbeite bis sieben. Aber halb acht geht." }
          ],
          answer: false,
          explain: "Falso: «Ich arbeite <b>bis sieben</b>» = trabajo hasta las siete."
        },
        {
          type: "mc", q: "Escucha el aviso. ¿Qué pasa con el tren a Fráncfort?",
          audio: "Achtung an Gleis drei: Der Regionalexpress nach Frankfurt, Abfahrt zehn Uhr zwölf, hat heute circa zwanzig Minuten Verspätung. Wir bitten um Entschuldigung.",
          options: ["Sale de otro andén.", "Llega con unos 20 minutos de retraso.", "Hoy no circula.", "Sale a las 10:20."], answer: 1,
          explain: "«hat heute circa <b>zwanzig Minuten Verspätung</b>» = tiene unos 20 minutos de retraso."
        },
        {
          type: "tf", q: "El supermercado cierra dentro de cincuenta minutos.",
          audio: "Liebe Kundinnen und Kunden, unser Markt schließt in fünfzehn Minuten. Bitte kommen Sie jetzt zur Kasse.",
          answer: false,
          explain: "Falso: «in <b>fünfzehn</b> Minuten» = dentro de 15 minutos. Cuidado: fünfzehn (15) ≠ fünfzig (50)."
        },
        {
          type: "mc", q: "Escucha. ¿Qué hora es?",
          audio: "Es ist Viertel vor neun.",
          options: ["9:15", "8:45", "9:45", "8:15"], answer: 1,
          explain: "«<b>Viertel vor neun</b>» = un cuarto antes de las nueve → 8:45."
        },
        { type: "dictation", audio: "Am Mittwoch um halb zehn.", hint: "Un día y una hora." }
      ]
    },
    // ───────────────────────── EXPRESIÓN ESCRITA ─────────────────────────
    {
      id: "a1-2-w01",
      section: "writing",
      title: "Mensajes cortos: cancelar o proponer una cita",
      summary: "Escribe un SMS o WhatsApp para quedar, cancelar y proponer otro día.",
      theory: [
        {
          type: "text",
          title: "La estructura de un mensaje informal",
          html: "Un mensaje corto a un amigo tiene casi siempre 4 partes:<br>1. <b>Saludo</b>: <i>Hallo Anna, / Hi Tom, / Liebe Anna, / Lieber Tom,</i><br>2. <b>Motivo</b>: qué pasa (cancelas, propones, preguntas).<br>3. <b>Propuesta o pregunta</b>: otro día, otra hora.<br>4. <b>Despedida</b>: <i>Liebe Grüße / Viele Grüße / Bis bald! / Bis dann!</i> + tu nombre.<br><br>Usa frases cortas y los verbos modales (<b>kann, muss, möchte</b>) con el infinitivo al final."
        },
        {
          type: "table",
          title: "Estructuras útiles",
          headers: ["Función", "Alemán", "Español"],
          rows: [
            ["Cancelar", "Tut mir leid, ich kann am Freitag nicht kommen.", "Lo siento, el viernes no puedo ir."],
            ["Cancelar", "Leider habe ich am Freitag keine Zeit.", "Por desgracia el viernes no tengo tiempo."],
            ["Dar el motivo", "Ich muss arbeiten. / Ich bin krank.", "Tengo que trabajar. / Estoy enfermo/a."],
            ["Proponer", "Hast du am Sonntag Zeit?", "¿Tienes tiempo el domingo?"],
            ["Proponer", "Können wir uns am Sonntag um 17 Uhr treffen?", "¿Podemos quedar el domingo a las 17:00?"],
            ["Proponer", "Wie wäre es mit Sonntag?", "¿Qué tal el domingo?"],
            ["Aceptar", "Das passt gut! / Super, gern!", "¡Me viene bien! / ¡Genial, encantado/a!"],
            ["Pedir respuesta", "Schreib mir bitte!", "¡Escríbeme, por favor!"]
          ]
        },
        {
          type: "examples",
          title: "Frases para tus mensajes",
          items: [
            { de: "<b>Tut mir leid</b>, ich kann heute nicht kommen.", es: "Lo siento, hoy no puedo ir." },
            { de: "<b>Leider</b> muss ich am Samstag arbeiten.", es: "Por desgracia el sábado tengo que trabajar." },
            { de: "Ich bin krank und muss zu Hause bleiben.", es: "Estoy enfermo/a y tengo que quedarme en casa." },
            { de: "<b>Hast du</b> am Montag <b>Zeit</b>?", es: "¿Tienes tiempo el lunes?" },
            { de: "<b>Können wir</b> uns am Sonntag um 15 Uhr <b>treffen</b>?", es: "¿Podemos quedar el domingo a las 15:00?" },
            { de: "<b>Wie wäre es mit</b> Donnerstagabend?", es: "¿Qué tal el jueves por la noche?" },
            { de: "Das passt mir gut. Bis dann!", es: "Me viene bien. ¡Hasta luego!" },
            { de: "Liebe Grüße, Carmen", es: "Un abrazo, Carmen" }
          ]
        },
        {
          type: "reading",
          title: "Mensaje modelo",
          de: "Hallo Julia,\nes tut mir leid, aber ich kann am Freitag nicht ins Kino kommen. Ich muss lange arbeiten. Hast du am Sonntag Zeit? Wir können um 18 Uhr ins Kino gehen.\nLiebe Grüße\nCarmen",
          es: "Hola, Julia:\nlo siento, pero el viernes no puedo ir al cine. Tengo que trabajar hasta tarde. ¿Tienes tiempo el domingo? Podemos ir al cine a las 18:00.\nUn abrazo,\nCarmen"
        },
        {
          type: "tip",
          title: "Liebe o Lieber",
          html: "<b>Liebe</b> + mujer (Liebe Julia), <b>Lieber</b> + hombre (Lieber Tom), <b>Liebe</b> + varias personas (Liebe Freunde). <b>Hallo</b> sirve para todos. Para cerrar: <b>Liebe Grüße</b> (muy común, a veces abreviado <b>LG</b>) o <b>Viele Grüße</b>."
        },
        {
          type: "warning",
          title: "Cuidado con la puntuación y el orden",
          html: "• En alemán, después del saludo se pone una <b>coma</b> y la línea siguiente empieza en <b>minúscula</b> (si no es un sustantivo o «Sie»): <i>Hallo Julia,<br>es tut mir leid…</i><br>• No uses <i>Sehr geehrte…</i> ni <i>Mit freundlichen Grüßen</i> con amigos: es para cartas formales.<br>• Con modales, infinitivo al final: ❌ <i>Ich kann nicht kommen am Freitag.</i> → ✅ Ich kann am Freitag nicht <b>kommen</b>."
        }
      ],
      vocab: [
        { de: "Tut mir leid.", es: "Lo siento." },
        { de: "leider", es: "por desgracia" },
        { de: "Zeit haben", es: "tener tiempo" },
        { de: "krank", es: "enfermo/a" },
        { de: "sich treffen", es: "quedar, verse" },
        { de: "Wie wäre es mit …?", es: "¿Qué tal …?" },
        { de: "Das passt.", es: "Me va bien." },
        { de: "Liebe Grüße", es: "Un abrazo" },
        { de: "Bis bald!", es: "¡Hasta pronto!" },
        { de: "absagen", es: "cancelar" }
      ],
      exercises: [
        { type: "fill", q: "Tut mir ___, ich kann heute nicht kommen.", answers: ["leid"], explain: "La expresión fija es <b>Tut mir leid</b> = Lo siento." },
        { type: "fill", q: "___ Tom, leider habe ich am Freitag keine Zeit.", answers: ["lieber", "hallo", "hi"], explain: "Tom es un hombre: <b>Lieber</b> Tom (o simplemente Hallo Tom)." },
        { type: "order", q: "¿Tienes tiempo el sábado?", words: ["Hast", "du", "am", "Samstag", "Zeit?"], explain: "Pregunta de sí/no: el verbo <b>Hast</b> va al principio." },
        { type: "order", q: "¿Podemos quedar el domingo?", words: ["Können", "wir", "uns", "am", "Sonntag", "treffen?"], explain: "Modal <b>Können</b> al principio (pregunta) e infinitivo <b>treffen</b> al final." },
        { type: "translate", q: "Lo siento, mañana tengo que trabajar.", answers: ["Tut mir leid, ich muss morgen arbeiten.", "Tut mir leid, morgen muss ich arbeiten.", "Es tut mir leid, ich muss morgen arbeiten.", "Es tut mir leid, morgen muss ich arbeiten."], explain: "<b>muss</b> en posición 2 y <b>arbeiten</b> al final." },
        {
          type: "write",
          prompt: "Tu amiga Julia te ha invitado al cine el viernes, pero no puedes. Escríbele un mensaje: (1) salúdala, (2) dile que lo sientes y que no puedes, (3) explica por qué, (4) propón otro día y una hora, (5) despídete.",
          minWords: 30,
          checklist: [
            { label: "Saludo (Hallo / Liebe Julia)", keywords: ["hallo", "liebe"] },
            { label: "Decir que lo sientes o que no puedes", keywords: ["leid", "leider", "nicht kommen", "kann nicht"] },
            { label: "Dar un motivo (trabajo, enfermedad…)", keywords: ["muss", "krank", "arbeit", "keine zeit", "termin"] },
            { label: "Proponer otro día", keywords: ["montag", "dienstag", "mittwoch", "donnerstag", "samstag", "sonntag", "wochenende"] },
            { label: "Proponer una hora", keywords: ["uhr", "halb", "viertel"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruesse", "bis bald", "bis dann"] }
          ],
          model: "Hallo Julia,\ntut mir leid, aber ich kann am Freitag leider nicht ins Kino kommen. Ich muss bis 21 Uhr arbeiten. Hast du am Sonntag Zeit? Wir können um 18 Uhr ins Kino gehen. Schreib mir bitte!\nLiebe Grüße\nCarmen"
        },
        {
          type: "write",
          prompt: "Tu compañero de clase Markus te escribe: «Hallo! Lernen wir am Dienstag um 17 Uhr zusammen Deutsch?». El martes tienes médico. Contéstale: saluda, explica que el martes no puedes y por qué, propón otro día y otra hora y despídete.",
          minWords: 25,
          checklist: [
            { label: "Saludo (Hallo / Lieber Markus)", keywords: ["hallo", "lieber"] },
            { label: "El martes no puedes", keywords: ["dienstag"] },
            { label: "Motivo (cita con el médico)", keywords: ["arzt", "ärztin", "termin", "praxis"] },
            { label: "Propuesta de otro día", keywords: ["montag", "mittwoch", "donnerstag", "freitag", "samstag", "sonntag"] },
            { label: "Propuesta de hora", keywords: ["uhr", "halb", "viertel"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruesse", "bis bald", "bis dann"] }
          ],
          model: "Hallo Markus,\nam Dienstag kann ich leider nicht. Ich habe um 17 Uhr einen Termin beim Arzt. Geht es auch am Mittwoch um 18 Uhr? Das passt mir gut.\nViele Grüße\nLaura"
        }
      ]
    },
    {
      id: "a1-2-w02",
      section: "writing",
      title: "Un correo sobre tu rutina diaria",
      summary: "Describe tu día con conectores (zuerst, dann, danach) y el orden V2.",
      theory: [
        {
          type: "text",
          title: "Cuenta tu día paso a paso",
          html: "Para describir tu rutina necesitas tres cosas:<br>1. <b>Expresiones de tiempo</b>: <i>um 7 Uhr, morgens, am Vormittag, mittags, nachmittags, abends, am Wochenende</i>.<br>2. <b>Verbos de rutina</b> (muchos son separables): <i>aufstehen, frühstücken, zur Arbeit fahren, arbeiten, einkaufen, kochen, fernsehen, ins Bett gehen</i>.<br>3. <b>Conectores</b> para ordenar: <b>zuerst</b> (primero), <b>dann</b> (luego), <b>danach</b> (después), <b>später</b> (más tarde), <b>zum Schluss</b> (al final).<br><br>Muy importante: estos conectores ocupan la <b>posición 1</b>, así que el <b>verbo va justo detrás</b> y el sujeto después: <i><b>Dann frühstücke ich.</b></i>"
        },
        {
          type: "table",
          title: "Conector + verbo + sujeto",
          headers: ["Posición 1", "Verbo (2)", "Sujeto", "Resto"],
          rows: [
            ["Zuerst", "<b>stehe</b>", "ich", "um sieben Uhr auf."],
            ["Dann", "<b>frühstücke</b>", "ich", "mit meinem Mann."],
            ["Um acht Uhr", "<b>fahre</b>", "ich", "mit dem Bus zur Arbeit."],
            ["Danach", "<b>arbeite</b>", "ich", "bis 16 Uhr."],
            ["Abends", "<b>sehe</b>", "ich", "fern oder lese ein Buch."],
            ["Zum Schluss", "<b>gehe</b>", "ich", "um elf Uhr ins Bett."]
          ]
        },
        {
          type: "examples",
          title: "Frases de rutina",
          items: [
            { de: "Ich <b>stehe</b> jeden Tag um halb sieben <b>auf</b>.", es: "Me levanto todos los días a las seis y media." },
            { de: "<b>Zuerst</b> dusche ich, <b>dann</b> frühstücke ich.", es: "Primero me ducho, luego desayuno." },
            { de: "Ich fahre mit dem Fahrrad zur Arbeit.", es: "Voy en bici al trabajo." },
            { de: "Mittags esse ich in der Kantine.", es: "A mediodía como en el comedor (de la empresa)." },
            { de: "<b>Danach</b> kaufe ich im Supermarkt <b>ein</b>.", es: "Después hago la compra en el supermercado." },
            { de: "Abends koche ich und sehe ein bisschen <b>fern</b>.", es: "Por la noche cocino y veo un poco la tele." },
            { de: "Am Wochenende schlafe ich lange.", es: "El fin de semana duermo mucho." },
            { de: "<b>Zum Schluss</b> gehe ich gegen elf Uhr ins Bett.", es: "Al final me acuesto hacia las once." }
          ]
        },
        {
          type: "reading",
          title: "Correo modelo",
          de: "Liebe Hanna,\n\nvielen Dank für deine E-Mail! Du fragst: Wie ist mein Tag? Hier ist mein Alltag: Ich stehe um sieben Uhr auf. Zuerst dusche ich, dann frühstücke ich. Um acht Uhr fahre ich mit dem Bus ins Büro. Ich arbeite von halb neun bis vier. Danach kaufe ich ein oder gehe ins Fitnessstudio. Abends koche ich und sehe fern. Um elf Uhr gehe ich ins Bett.\nUnd du? Wie ist dein Tag?\n\nLiebe Grüße\nElena",
          es: "Querida Hanna:\n\n¡Muchas gracias por tu correo! Me preguntas cómo es mi día. Esta es mi rutina: me levanto a las siete. Primero me ducho, luego desayuno. A las ocho voy en autobús a la oficina. Trabajo de ocho y media a cuatro. Después hago la compra o voy al gimnasio. Por la noche cocino y veo la tele. A las once me acuesto.\n¿Y tú? ¿Cómo es tu día?\n\nUn abrazo,\nElena"
        },
        {
          type: "tip",
          title: "Varía el comienzo de las frases",
          html: "Un texto en el que todas las frases empiezan por <i>Ich…</i> suena monótono. Empieza a veces con una hora o un conector: <i><b>Um acht Uhr</b> fahre ich…, <b>Danach</b> gehe ich…</i>. ¡Y recuerda invertir verbo y sujeto!"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Dann ich frühstücke.</i> → ✅ <b>Dann frühstücke ich.</b> (verbo en posición 2)<br>❌ <i>Ich aufstehe um sieben.</i> → ✅ Ich <b>stehe</b> um sieben <b>auf</b>.<br>⚠️ «Acostarse» se dice <b>ins Bett gehen</b> (literalmente «ir a la cama»).<br>ℹ️ <i>Ich dusche mich</i> es correcto, pero también basta <b>Ich dusche</b>."
        }
      ],
      vocab: [
        { de: "der Alltag", es: "la vida diaria, la rutina" },
        { de: "der Tagesablauf", es: "el horario del día" },
        { de: "duschen", es: "ducharse" },
        { de: "frühstücken", es: "desayunar" },
        { de: "zuerst", es: "primero" },
        { de: "dann", es: "luego, después" },
        { de: "danach", es: "después (de eso)" },
        { de: "später", es: "más tarde" },
        { de: "zum Schluss", es: "al final" },
        { de: "ins Bett gehen", es: "acostarse, irse a la cama" },
        { de: "das Büro", es: "la oficina" },
        { de: "das Fitnessstudio", es: "el gimnasio" }
      ],
      exercises: [
        { type: "order", q: "Luego desayuno.", words: ["Dann", "frühstücke", "ich."], explain: "Después de <b>Dann</b> (posición 1) va el verbo y luego el sujeto." },
        { type: "order", q: "Por las mañanas me levanto a las siete.", words: ["Morgens", "stehe", "ich", "um", "sieben", "Uhr", "auf."], answers: ["Ich stehe morgens um sieben Uhr auf.", "Um sieben Uhr stehe ich morgens auf."], explain: "Verbo <b>stehe</b> en posición 2 y el prefijo <b>auf</b> al final." },
        { type: "fill", q: "Um 8 Uhr ___ ich mit dem Bus zur Arbeit. (fahren)", answers: ["fahre"], explain: "ich → <b>fahre</b> (sin cambio vocálico en ich). Tras «Um 8 Uhr», el verbo va en posición 2." },
        { type: "order", q: "Después vuelvo a casa.", words: ["Danach", "gehe", "ich", "nach", "Hause."], answers: ["Ich gehe danach nach Hause."], explain: "Tras el conector <b>Danach</b> va el verbo (<b>gehe</b>) y después el sujeto (ich). «nach Hause gehen» = irse a casa." },
        { type: "translate", q: "Por la noche veo la tele.", answers: ["Abends sehe ich fern.", "Am Abend sehe ich fern.", "Ich sehe abends fern.", "Ich sehe am Abend fern."], explain: "fernsehen es separable: ich <b>sehe</b> … <b>fern</b>." },
        {
          type: "write",
          prompt: "Tu amiga alemana Hanna te pregunta en un correo cómo es tu día normal. Contéstale (mínimo 50 palabras): saluda, di a qué hora te levantas, qué haces por la mañana, a mediodía y por la noche, usa al menos dos conectores (zuerst, dann, danach…) y hazle una pregunta al final.",
          minWords: 50,
          checklist: [
            { label: "Saludo (Liebe Hanna / Hallo Hanna)", keywords: ["liebe", "hallo"] },
            { label: "Hora de levantarte (aufstehen)", keywords: ["stehe", "auf"] },
            { label: "Indicar horas (um … Uhr)", keywords: ["uhr", "halb", "viertel"] },
            { label: "Conectores (zuerst, dann, danach…)", keywords: ["zuerst", "dann", "danach", "später", "zum schluss"] },
            { label: "Partes del día (morgens, mittags, abends…)", keywords: ["morgens", "mittags", "nachmittags", "abends", "am abend", "am morgen"] },
            { label: "Pregunta final (Und du?)", keywords: ["und du", "wie ist dein", "was machst du"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruesse", "bis bald"] }
          ],
          model: "Liebe Hanna,\nvielen Dank für deine E-Mail! Mein Tag ist ganz normal. Ich stehe um halb sieben auf. Zuerst dusche ich, dann frühstücke ich. Um acht Uhr fahre ich mit dem Fahrrad zur Arbeit. Mittags esse ich mit Kollegen in der Kantine. Danach arbeite ich bis fünf Uhr. Abends koche ich und sehe ein bisschen fern. Um elf Uhr gehe ich ins Bett.\nUnd du? Wie ist dein Tag?\nLiebe Grüße\nPablo"
        },
        {
          type: "write",
          prompt: "Escribe 4–6 frases sobre tu fin de semana típico (am Wochenende): ¿a qué hora te levantas?, ¿qué haces el sábado y el domingo?, ¿con quién? Usa am Samstag / am Sonntag y al menos un verbo separable.",
          minWords: 30,
          checklist: [
            { label: "Fin de semana (am Wochenende)", keywords: ["wochenende"] },
            { label: "Sábado", keywords: ["samstag"] },
            { label: "Domingo", keywords: ["sonntag"] },
            { label: "Un verbo separable (auf, ein, fern, mit…)", keywords: ["auf.", "fern", "kaufe", "mit."] },
            { label: "Hora", keywords: ["uhr", "halb", "lange"] }
          ],
          model: "Am Wochenende schlafe ich lange. Am Samstag stehe ich um zehn Uhr auf. Dann kaufe ich auf dem Markt ein. Nachmittags treffe ich meine Freunde. Am Sonntag besuche ich meine Eltern und wir essen zusammen. Abends sehe ich fern."
        }
      ]
    },
    // ───────────────────────── EXPRESIÓN ORAL ─────────────────────────
    {
      id: "a1-2-s01",
      section: "speaking",
      title: "Pedir comida y comprar",
      summary: "Pide en un café o restaurante, pregunta precios y reacciona como un nativo.",
      theory: [
        {
          type: "text",
          title: "Educado pero directo",
          html: "En tiendas y restaurantes alemanes la comunicación es breve y educada. Las fórmulas más útiles para pedir son <b>Ich hätte gern …</b> (querría…), <b>Ich nehme …</b> (tomo…) e <b>Ich möchte …</b> (quisiera…). Todas llevan <b>acusativo</b>: <i>Ich hätte gern <b>einen</b> Kaffee.</i><br>Para pagar, llama al camarero con <b>Entschuldigung!</b> o <b>Hallo!</b> y di <b>Zahlen, bitte!</b> o <b>Die Rechnung, bitte!</b> La propina se da al pagar: dices la cantidad redondeada o <b>Stimmt so.</b>"
        },
        {
          type: "examples",
          title: "Cliente: frases útiles",
          items: [
            { de: "Ich hätte gern einen Kaffee, bitte.", es: "Querría un café, por favor." },
            { de: "Ich nehme die Tomatensuppe.", es: "Tomo la sopa de tomate." },
            { de: "Ich möchte ein Glas Wasser, bitte.", es: "Quisiera un vaso de agua, por favor." },
            { de: "Was kostet das Brot?", es: "¿Cuánto cuesta el pan?" },
            { de: "Haben Sie auch Apfelkuchen?", es: "¿Tienen también tarta de manzana?" },
            { de: "Wo finde ich die Milch?", es: "¿Dónde encuentro la leche?" },
            { de: "Ein Kilo Äpfel, bitte.", es: "Un kilo de manzanas, por favor." },
            { de: "Nein, danke. Das ist alles.", es: "No, gracias. Eso es todo." },
            { de: "Zahlen, bitte! / Die Rechnung, bitte!", es: "¡La cuenta, por favor!" },
            { de: "Kann ich mit Karte zahlen?", es: "¿Puedo pagar con tarjeta?" },
            { de: "Stimmt so.", es: "Quédese con el cambio." }
          ]
        },
        {
          type: "examples",
          title: "Camarero / dependiente: lo que vas a oír",
          items: [
            { de: "Was darf es sein?", es: "¿Qué desea?" },
            { de: "Was möchten Sie trinken?", es: "¿Qué desea beber?" },
            { de: "Sonst noch etwas?", es: "¿Algo más?" },
            { de: "Groß oder klein?", es: "¿Grande o pequeño?" },
            { de: "Zusammen oder getrennt?", es: "¿Junto o por separado?" },
            { de: "Das macht zwölf Euro fünfzig.", es: "Son doce euros con cincuenta." }
          ]
        },
        {
          type: "tip",
          title: "La propina",
          html: "En Alemania se suele dejar entre un 5 y un 10 % de propina. No se deja en la mesa: se dice al pagar. Si la cuenta es 18,40 €, puedes decir: <i><b>Zwanzig, bitte.</b></i> (Cóbrese veinte) o dar el dinero y decir <i><b>Stimmt so.</b></i>"
        },
        {
          type: "warning",
          title: "Evita sonar brusco",
          html: "❌ <i>Ich will einen Kaffee.</i> suena exigente («quiero un café»). Mejor ✅ <b>Ich hätte gern</b> / <b>Ich möchte</b> / <b>Ich nehme</b> einen Kaffee.<br>❌ No traduzcas «¿Me pones…?» literalmente. Usa ✅ <b>Ich hätte gern …</b> o <b>Kann ich … haben?</b><br>Y no olvides el acusativo: ✅ <b>einen</b> Tee, <b>einen</b> Salat (masculinos)."
        }
      ],
      vocab: [
        { de: "Ich hätte gern …", es: "Querría…" },
        { de: "Ich nehme …", es: "Tomo…, me quedo con…" },
        { de: "Was kostet …?", es: "¿Cuánto cuesta…?" },
        { de: "die Rechnung", es: "la cuenta" },
        { de: "mit Karte / bar zahlen", es: "pagar con tarjeta / en efectivo" },
        { de: "das Glas", es: "el vaso" },
        { de: "das Kilo", es: "el kilo" },
        { de: "Das ist alles.", es: "Eso es todo." },
        { de: "Was darf es sein?", es: "¿Qué desea?" },
        { de: "der Kellner / die Kellnerin", es: "el camarero / la camarera" }
      ],
      exercises: [
        { type: "speak", prompt: "Pide un café de forma educada.", target: "Ich hätte gern einen Kaffee, bitte." },
        { type: "speak", prompt: "Pregunta cuánto cuesta el pan.", target: "Was kostet das Brot?" },
        { type: "speak", prompt: "Pide la cuenta.", target: "Die Rechnung, bitte." },
        { type: "mc", q: "El camarero pregunta: «Was möchten Sie trinken?». ¿Qué respondes?", options: ["Ich nehme ein Mineralwasser, bitte.", "Ich heiße Mineralwasser.", "Das macht drei Euro.", "Ja, gern, zusammen."], answer: 0, explain: "Te pregunta qué quieres <b>beber</b>: «Ich nehme ein Mineralwasser, bitte.»" },
        { type: "mc", q: "La dependienta pregunta: «Sonst noch etwas?». No quieres nada más.", options: ["Ja, bitte.", "Nein, danke. Das ist alles.", "Getrennt, bitte.", "Guten Appetit!"], answer: 1, explain: "«Sonst noch etwas?» = ¿Algo más? → <b>Nein, danke. Das ist alles.</b>" },
        { type: "mc", q: "El camarero pregunta: «Zusammen oder getrennt?». Cada uno quiere pagar lo suyo.", options: ["Zusammen, bitte.", "Getrennt, bitte.", "Stimmt so.", "Mit Karte."], answer: 1, explain: "<b>getrennt</b> = por separado; <b>zusammen</b> = todo junto." },
        { type: "speak", prompt: "Estás en un café. Saluda, pide una bebida y algo de comer, y pregunta si puedes pagar con tarjeta.", checklist: [
          { label: "Saludo (Guten Tag / Hallo)", keywords: ["guten tag", "hallo", "guten morgen", "guten abend"] },
          { label: "Pedir una bebida con «Ich hätte gern» / «Ich nehme» / «Ich möchte»", keywords: ["hätte gern", "ich nehme", "ich möchte"] },
          { label: "Pedir algo de comer (con el artículo correcto en acusativo)", keywords: ["kuchen", "brötchen", "suppe", "salat", "stück"] },
          { label: "Preguntar «Kann ich mit Karte zahlen?»", keywords: ["karte"] },
          { label: "Usar «bitte» y «danke»", keywords: ["bitte", "danke"] }
        ], model: "Guten Tag! Ich hätte gern einen Tee und ein Stück Apfelkuchen, bitte. … Kann ich mit Karte zahlen? … Danke schön!" },
        { type: "speak", prompt: "En el mercado: pide un kilo de manzanas y 500 gramos de tomates, pregunta el precio total y despídete.", checklist: [
          { label: "Ein Kilo Äpfel", keywords: ["kilo", "äpfel"] },
          { label: "500 Gramm Tomaten (fünfhundert Gramm)", keywords: ["gramm", "tomaten"] },
          { label: "Preguntar el precio: «Was kostet das?» o «Wie viel kostet das?»", keywords: ["kostet"] },
          { label: "Despedida (Danke, tschüss / Auf Wiedersehen)", keywords: ["wiedersehen", "tschüss", "danke"] }
        ], model: "Guten Morgen! Ich hätte gern ein Kilo Äpfel und fünfhundert Gramm Tomaten, bitte. Was kostet das zusammen? … Hier, bitte. Danke, auf Wiedersehen!" }
      ]
    },
    {
      id: "a1-2-s02",
      section: "speaking",
      title: "Pedir favores y concertar citas",
      summary: "Pide algo con educación, propone un día y una hora y acepta o rechaza.",
      theory: [
        {
          type: "text",
          title: "Pedir y quedar",
          html: "Para pedir algo con educación usa los modales en pregunta: <b>Kannst du …?</b> / <b>Können Sie …?</b> (¿puedes / puede…?), <b>Darf ich …?</b> (¿puedo…?, pidiendo permiso). El infinitivo va al final: <i>Können Sie das bitte <b>wiederholen</b>?</i><br>Para quedar: propones (<b>Hast du am … Zeit?</b>), preguntas la hora (<b>Um wie viel Uhr?</b>) y aceptas (<b>Das passt!</b>) o rechazas con una alternativa (<b>Leider nicht. Geht es auch am …?</b>)."
        },
        {
          type: "examples",
          title: "Pedir algo",
          items: [
            { de: "Kannst du mir bitte helfen?", es: "¿Me puedes ayudar, por favor?", note: "mir = a mí (dativo, frase fija)." },
            { de: "Können Sie das bitte wiederholen?", es: "¿Puede repetirlo, por favor?" },
            { de: "Können Sie bitte langsam sprechen?", es: "¿Puede hablar despacio, por favor?" },
            { de: "Darf ich das Fenster aufmachen?", es: "¿Puedo abrir la ventana?" },
            { de: "Ja, klar! / Ja, natürlich!", es: "¡Sí, claro!" },
            { de: "Kein Problem.", es: "No hay problema." },
            { de: "Nein, tut mir leid.", es: "No, lo siento." }
          ]
        },
        {
          type: "examples",
          title: "Concertar una cita",
          items: [
            { de: "Hast du am Freitag Zeit?", es: "¿Tienes tiempo el viernes?" },
            { de: "Wann hast du Zeit?", es: "¿Cuándo tienes tiempo?" },
            { de: "Um wie viel Uhr?", es: "¿A qué hora?" },
            { de: "Wie wäre es mit Samstag um drei?", es: "¿Qué tal el sábado a las tres?" },
            { de: "Ja, das passt gut.", es: "Sí, me viene bien." },
            { de: "Am Montag kann ich leider nicht.", es: "El lunes por desgracia no puedo." },
            { de: "Geht es auch am Dienstag?", es: "¿Puede ser también el martes?" },
            { de: "Ich möchte einen Termin machen.", es: "Quería pedir una cita." },
            { de: "Gut, dann bis Samstag!", es: "Bien, ¡pues hasta el sábado!" }
          ]
        },
        {
          type: "tip",
          title: "Rechaza con alternativa",
          html: "Un simple «Nein» suena seco. Lo natural es: <b>disculpa + motivo + alternativa</b>: <i>Am Montag kann ich leider nicht, ich muss arbeiten. Geht es auch am Dienstag?</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "❌ <i>Kannst du helfen mich?</i> → ✅ Kannst du <b>mir</b> helfen? (el infinitivo al final; helfen lleva <b>mir</b>, no «mich»).<br>❌ <i>A qué hora?</i> → ✅ <b>Um</b> wie viel Uhr?<br>❌ <i>Ich habe Zeit am Freitag nicht.</i> → ✅ Am Freitag habe ich <b>keine</b> Zeit."
        }
      ],
      vocab: [
        { de: "helfen", es: "ayudar" },
        { de: "wiederholen", es: "repetir" },
        { de: "Ja, klar!", es: "¡Sí, claro!" },
        { de: "Kein Problem.", es: "No hay problema." },
        { de: "Wann?", es: "¿Cuándo?" },
        { de: "Um wie viel Uhr?", es: "¿A qué hora?" },
        { de: "Das passt.", es: "Me va bien." },
        { de: "Geht es auch …?", es: "¿Puede ser también…?" },
        { de: "der Termin", es: "la cita" },
        { de: "Bis dann!", es: "¡Hasta luego!" }
      ],
      exercises: [
        { type: "speak", prompt: "Pide a alguien (usted) que repita, por favor.", target: "Können Sie das bitte wiederholen?" },
        { type: "speak", prompt: "Pregunta a un amigo si tiene tiempo el viernes.", target: "Hast du am Freitag Zeit?" },
        { type: "speak", prompt: "Di que el lunes, por desgracia, no puedes.", target: "Am Montag kann ich leider nicht." },
        { type: "mc", q: "Tu amiga te dice: «Kannst du mir bitte helfen?». Quieres ayudarla.", options: ["Ja, klar! Was ist los?", "Nein, danke. Das ist alles.", "Stimmt so.", "Auf Wiederhören!"], answer: 0, explain: "<b>Ja, klar!</b> = ¡Sí, claro! «Was ist los?» = ¿Qué pasa?" },
        { type: "mc", q: "Te preguntan: «Hast du am Samstag Zeit?». El sábado no puedes.", options: ["Ja, das passt gut.", "Leider nicht. Geht es auch am Sonntag?", "Um acht Uhr, bitte.", "Ich habe Samstag."], answer: 1, explain: "Rechazas con educación y propones una alternativa: <b>Leider nicht. Geht es auch am Sonntag?</b>" },
        { type: "mc", q: "En clase preguntas: «Darf ich das Fenster aufmachen?». La profesora acepta. ¿Qué dice?", options: ["Ja, natürlich.", "Nein, danke.", "Bis dann!", "Zusammen, bitte."], answer: 0, explain: "<b>Ja, natürlich.</b> = Sí, por supuesto. Es la respuesta para dar permiso." },
        { type: "speak", prompt: "Llamas a una consulta médica. Saluda, di tu nombre, pide una cita, rechaza la primera propuesta (martes) y acepta otro día.", checklist: [
          { label: "Saludo y nombre (Guten Tag, hier ist …)", keywords: ["hier ist", "ich heiße", "mein name"] },
          { label: "«Ich möchte einen Termin machen.»", keywords: ["termin"] },
          { label: "Rechazar: «Am Dienstag kann ich leider nicht.»", keywords: ["leider", "kann ich nicht", "nicht"] },
          { label: "Proponer o aceptar otro día: «Geht es auch am …?» / «Das passt gut.»", keywords: ["geht es", "passt"] },
          { label: "Despedida al teléfono: «Auf Wiederhören!»", keywords: ["wiederhören"] }
        ], model: "Guten Tag, hier ist Ana López. Ich möchte einen Termin machen. … Am Dienstag kann ich leider nicht, ich muss arbeiten. Geht es auch am Donnerstag? … Um zehn Uhr? Ja, das passt gut. Vielen Dank, auf Wiederhören!" },
        { type: "speak", prompt: "Propón a un amigo ir juntos a tomar un café: di qué día y a qué hora, y dónde quedáis.", checklist: [
          { label: "Pregunta: «Hast du am … Zeit?»", keywords: ["zeit"] },
          { label: "Propuesta de actividad (ins Café gehen / einen Kaffee trinken)", keywords: ["café", "cafe", "kaffee"] },
          { label: "Hora con «um»", keywords: ["uhr", "halb", "viertel"] },
          { label: "Lugar de encuentro (vor dem Café, am Bahnhof…)", keywords: ["treffen", "vor dem", "am bahnhof"] },
          { label: "Cierre: «Bis dann!» / «Bis Samstag!»", keywords: ["bis dann", "bis samstag", "bis bald", "bis später"] }
        ], model: "Hallo Tom! Hast du am Samstag Zeit? Wir können ins Café gehen und einen Kaffee trinken. Um drei Uhr? Wir treffen uns vor dem Café Sonne. Super, bis Samstag!" }
      ]
    },
    // ───────────────────────── MEDIACIÓN ─────────────────────────
    {
      id: "a1-2-m01",
      section: "mediation",
      title: "Mediar en la vida diaria: notas, menús y avisos",
      summary: "Transmite la información importante de un idioma a otro con frases sencillas.",
      theory: [
        {
          type: "text",
          title: "¿Qué es mediar?",
          html: "Mediar es ayudar a alguien que no entiende un idioma: le explicas lo importante de un texto o de una conversación. <b>No es traducir palabra por palabra</b>. A nivel A1 basta con transmitir la información clave con frases cortas y correctas."
        },
        {
          type: "text",
          title: "Estrategias",
          html: "1. <b>Lee el texto y busca lo esencial</b>: ¿qué? ¿cuándo? ¿dónde? ¿cuánto? ¿qué hay que hacer?<br>2. <b>Simplifica</b>: si no sabes una palabra, busca otra más general (<i>fontanero</i> → <b>Handwerker</b>, «técnico»).<br>3. <b>Usa estructuras que dominas</b>: es gibt…, … kostet…, am … um …, bitte + imperativo, müssen/können.<br>4. <b>Comprueba</b> que no has olvidado ningún dato (horas, precios, días)."
        },
        {
          type: "table",
          title: "Frases útiles para mediar",
          headers: ["Alemán", "Español"],
          rows: [
            ["Meine Mutter sagt: …", "Mi madre dice: …"],
            ["Es gibt … / Es kostet …", "Hay … / Cuesta …"],
            ["Am Donnerstag um zehn Uhr …", "El jueves a las diez…"],
            ["Du musst / Sie müssen …", "Tienes que / Tiene que…"],
            ["Du kannst … / Ihr könnt …", "Puedes … / Podéis …"],
            ["Bitte …!", "Por favor, … (imperativo)"]
          ]
        },
        {
          type: "tip",
          title: "Menos es más",
          html: "En mediación cuenta más que la información esté <b>completa y clara</b> que el estilo. Cinco frases simples y correctas son mejores que una frase larga con errores."
        },
        {
          type: "warning",
          title: "No traduzcas todo",
          html: "No intentes traducir expresiones como «¡a ver si hay suerte!» o «te dejo la llave donde siempre». Explica la idea: <i>Der Schlüssel ist in der Küche.</i> Y adapta: en un menú español, «primero» y «segundo» se pueden explicar como <b>Vorspeise</b> (entrante) y <b>Hauptgericht</b> (plato principal)."
        }
      ],
      vocab: [
        { de: "der Handwerker", es: "el técnico, el operario" },
        { de: "der Klempner", es: "el fontanero" },
        { de: "die Vorspeise", es: "el primer plato, el entrante" },
        { de: "das Hauptgericht", es: "el plato principal" },
        { de: "der Nachtisch", es: "el postre" },
        { de: "inklusive", es: "incluido" },
        { de: "die Reparatur", es: "la reparación" },
        { de: "der Mieter / die Mieterin", es: "el inquilino / la inquilina" },
        { de: "wegen Krankheit", es: "por enfermedad" },
        { de: "wieder", es: "de nuevo, otra vez" }
      ],
      exercises: [
        {
          type: "write",
          source: "Lisa: el jueves a las 10 viene el fontanero para arreglar el baño. Por favor, quédate en casa por la mañana. La llave del sótano está en la cocina. ¡Gracias! Carmen",
          prompt: "Vives con Lisa, una compañera de piso alemana que no habla español. Tu madre, Carmen, le ha dejado esta nota. Escribe la nota en alemán para Lisa con toda la información importante.",
          minWords: 25,
          checklist: [
            { label: "Día: el jueves (Donnerstag)", keywords: ["donnerstag"] },
            { label: "Hora: a las 10 (um 10 Uhr / zehn Uhr)", keywords: ["10", "zehn"] },
            { label: "Quién viene (Klempner / Handwerker / Installateur)", keywords: ["klempner", "handwerker", "installateur"] },
            { label: "Qué arregla (das Bad)", keywords: ["bad", "toilette"] },
            { label: "Pedirle que se quede en casa (zu Hause bleiben)", keywords: ["zu hause", "daheim", "bleib"] },
            { label: "Dónde está la llave (der Schlüssel, die Küche)", keywords: ["schlüssel", "küche"] }
          ],
          model: "Hallo Lisa,\nam Donnerstag um 10 Uhr kommt der Klempner. Er repariert das Bad. Bitte bleib am Vormittag zu Hause. Der Schlüssel für den Keller ist in der Küche. Danke!\nCarmen"
        },
        {
          type: "write",
          source: "MENÚ DEL DÍA – 12 €\nPrimero: gazpacho o ensalada mixta\nSegundo: pollo asado con patatas o paella de verduras\nPostre: flan o fruta\nPan y bebida incluidos",
          prompt: "Estás en un restaurante en España con tu amigo alemán Jonas. Explícale en alemán qué ofrece el menú del día y cuánto cuesta.",
          minWords: 30,
          checklist: [
            { label: "Precio: 12 euros", keywords: ["12", "zwölf"] },
            { label: "Primer plato: sopa fría o ensalada (Suppe / Salat)", keywords: ["suppe", "salat", "gazpacho"] },
            { label: "Plato principal: pollo o paella (Hähnchen / Paella)", keywords: ["hähnchen", "huhn", "paella"] },
            { label: "Postre (Nachtisch / Dessert): flan o fruta", keywords: ["nachtisch", "dessert", "obst", "pudding", "flan"] },
            { label: "Pan y bebida incluidos (Brot, Getränk, inklusive)", keywords: ["getränk", "inklusive", "brot"] }
          ],
          model: "Jonas, das Menü kostet 12 Euro. Als Vorspeise gibt es Gazpacho, das ist eine kalte Tomatensuppe, oder einen Salat. Als Hauptgericht kannst du Hähnchen mit Kartoffeln oder Paella mit Gemüse nehmen. Zum Nachtisch gibt es Pudding oder Obst. Brot und ein Getränk sind inklusive."
        },
        {
          type: "write",
          text: "Liebe Mieterinnen und Mieter,\nam Dienstag, 14. Mai, gibt es von 9 bis 13 Uhr kein Wasser. Grund: Reparatur im Keller.\nBitte stellen Sie vorher Wasser in Flaschen bereit.\nVielen Dank!\nIhre Hausverwaltung",
          prompt: "Tu padre está de visita y ve este aviso en el portal. No entiende alemán. Explícale en español lo que dice.",
          minWords: 20,
          checklist: [
            { label: "Día: martes 14 de mayo", keywords: ["martes", "14"] },
            { label: "Horario: de 9 a 13 h", keywords: ["9", "nueve"] },
            { label: "Problema: no hay agua", keywords: ["agua"] },
            { label: "Motivo: una reparación en el sótano", keywords: ["repara", "sótano", "sotano"] },
            { label: "Consejo: preparar agua en botellas", keywords: ["botella"] }
          ],
          model: "Papá, el aviso dice que el martes 14 de mayo no hay agua de 9 a 13 h, porque hacen una reparación en el sótano. Piden que preparemos antes agua en botellas."
        },
        {
          type: "mc",
          text: "Speisekarte – Restaurant Lindenhof\nGulaschsuppe mit Brot – 6,50 €\nSchnitzel mit Pommes – 13,90 €\nGemüselasagne (vegetarisch) – 11,50 €\nFisch mit Kartoffeln – 15,20 €\nRindersteak mit Salat – 19,80 €",
          q: "Tu amiga española es vegetariana y te pregunta qué puede comer. ¿Qué le dices?",
          options: ["La sopa de gulasch, a 6,50 €.", "La lasaña de verduras, a 11,50 €.", "El pescado con patatas, a 15,20 €.", "El escalope con patatas fritas, a 13,90 €."], answer: 1,
          explain: "Solo la <b>Gemüselasagne</b> está marcada como <b>vegetarisch</b>. La Gulaschsuppe lleva carne."
        },
        {
          type: "mc",
          text: "Wegen Krankheit heute geschlossen!\nAb Montag sind wir wieder für Sie da.\nIhre Bäckerei Schulz",
          q: "Tu hermano quiere comprar pan en esta panadería. ¿Qué le explicas?",
          options: ["Hoy está cerrada por vacaciones; abre el domingo.", "Hoy está cerrada por enfermedad; vuelve a abrir el lunes.", "Hoy cierra antes; mañana abre a las 7.", "Hoy solo venden pan hasta el mediodía."], answer: 1,
          explain: "«<b>Wegen Krankheit</b> heute geschlossen» = cerrado hoy por enfermedad. «<b>Ab Montag</b> sind wir wieder für Sie da» = a partir del lunes volvemos a estar aquí."
        },
        {
          type: "write",
          source: "Mensaje de tu hermana Lucía: «Dile a Jonas que hoy no puedo ir al cine porque estoy enferma. ¿Puede el sábado a las 8 de la tarde? Un beso.»",
          prompt: "Tu hermana no habla alemán. Escribe a Jonas un mensaje en alemán con lo que ella te dice.",
          minWords: 20,
          checklist: [
            { label: "Saludo (Hallo Jonas)", keywords: ["hallo", "lieber"] },
            { label: "Lucía no puede ir hoy al cine", keywords: ["kann", "nicht", "leider"] },
            { label: "Motivo: está enferma (krank)", keywords: ["krank"] },
            { label: "Propuesta: el sábado (Samstag)", keywords: ["samstag"] },
            { label: "Hora: a las 20 h (acht Uhr / 20 Uhr)", keywords: ["20", "acht"] }
          ],
          model: "Hallo Jonas,\nLucía kann heute leider nicht ins Kino kommen. Sie ist krank. Hast du am Samstag um 20 Uhr Zeit?\nLiebe Grüße von Lucía"
        }
      ]
    }
  ]
});
