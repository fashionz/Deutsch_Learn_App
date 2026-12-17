window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "a2-1",
  code: "A2.1",
  cefr: "A2",
  order: 3,
  title: "Contar y relacionarse",
  description: "Empiezas el nivel A2: aprendes el dativo (el tercer caso del alemán), las preposiciones más importantes, el Perfekt completo y el pasado de sein, haben y los modales. Con los conectores (weil, dass, wenn, deshalb…) podrás contar lo que has hecho, dar razones, aceptar o rechazar invitaciones y orientarte en la ciudad.",
  goals: [
    "Usar el dativo con artículos, posesivos y pronombres (dem, der, mir, ihm…)",
    "Usar los verbos con dativo más frecuentes (helfen, gefallen, gehören…) y expresiones como «Mir ist kalt»",
    "Elegir el caso correcto después de preposiciones de dativo, de acusativo y de doble régimen (Wo? / Wohin?)",
    "Contar experiencias pasadas con el Perfekt (haben/sein) y el Präteritum de sein, haben y los modales",
    "Unir frases con und, aber, denn, sondern, weil, dass, wenn y deshalb con el orden correcto del verbo",
    "Leer y entender blogs, correos informales, invitaciones y programas de cursos",
    "Entender mensajes de contestador, conversaciones sobre el fin de semana e indicaciones en la ciudad",
    "Escribir correos informales sobre el pasado y responder a invitaciones",
    "Hablar de tu fin de semana, pedir y dar indicaciones y planificar algo en pareja (Goethe A2)",
    "Transmitir información sencilla entre el español y el alemán"
  ],
  lessons: [
    // ───────────────────────── GRAMMAR 1: DATIV ─────────────────────────
    {
      id: "a2-1-g01",
      section: "grammar",
      title: "El dativo: artículos, posesivos y pronombres",
      summary: "El tercer caso del alemán: a quién (Wem?) se da, se muestra o se explica algo.",
      theory: [
        {
          type: "text",
          title: "¿Qué es el dativo?",
          html: "Ya conoces el <b>nominativo</b> (el sujeto: <i>Der Mann kommt</i>) y el <b>acusativo</b> (el complemento directo: <i>Ich sehe den Mann</i>). El <b>dativo</b> es el tercer caso y corresponde, sobre todo, al <b>complemento indirecto</b> del español: la persona <b>a quien</b> damos, regalamos, mostramos o explicamos algo.<br><br>Español: <i>Le doy el libro <b>al hombre</b>.</i><br>Alemán: <i>Ich gebe <b>dem Mann</b> das Buch.</i><br><br>La pregunta del dativo es <b>Wem?</b> (¿a quién?). <i>Wem gibst du das Buch? – Dem Mann.</i>"
        },
        {
          type: "text",
          title: "Paso 1: los artículos cambian",
          html: "En dativo cambian <b>todos</b> los artículos, también el femenino y el plural (en acusativo solo cambiaba el masculino). Fíjate en las terminaciones: masculino y neutro terminan en <b>-m</b> (dem, einem), el femenino en <b>-r</b> (der, einer) y el plural en <b>-n</b> (den).<br><br>Además, en dativo plural <b>el sustantivo también lleva -n</b>: <i>die Kinder → den Kinder<b>n</b></i>, <i>die Freunde → den Freunde<b>n</b></i>. Excepción: los plurales que ya terminan en <b>-n</b> o en <b>-s</b> no cambian: <i>den Frauen, den Autos, den Hotels</i>."
        },
        {
          type: "table",
          title: "Artículos en nominativo, acusativo y dativo",
          headers: ["", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["Nominativo", "der / ein / kein", "die / eine / keine", "das / ein / kein", "die / – / keine"],
            ["Acusativo", "den / einen / keinen", "die / eine / keine", "das / ein / kein", "die / – / keine"],
            ["Dativo", "<b>dem / einem / keinem</b>", "<b>der / einer / keiner</b>", "<b>dem / einem / keinem</b>", "<b>den / – / keinen</b> + -n"]
          ],
          note: "Truco: en dativo, masculino y neutro son iguales (dem/einem). El femenino dativo «der» se parece al masculino nominativo: ¡el contexto te dirá cuál es!"
        },
        {
          type: "examples",
          title: "Artículos y kein en dativo",
          items: [
            { de: "Ich gebe <b>dem</b> Mann das Buch.", es: "Le doy el libro al hombre.", note: "der Mann → dem Mann" },
            { de: "Wir zeigen <b>der</b> Frau den Weg.", es: "Le mostramos el camino a la mujer.", note: "die Frau → der Frau" },
            { de: "Die Lehrerin erklärt <b>dem</b> Kind die Aufgabe.", es: "La profesora le explica la tarea al niño.", note: "das Kind → dem Kind" },
            { de: "Ich schenke <b>den</b> Kinder<b>n</b> Schokolade.", es: "Les regalo chocolate a los niños.", note: "Plural: den + sustantivo con -n" },
            { de: "Er schickt <b>einer</b> Freundin eine Postkarte.", es: "Le manda una postal a una amiga." },
            { de: "Sie bringt <b>einem</b> Nachbarn die Post.", es: "Le lleva el correo a un vecino.", note: "der Nachbar es un sustantivo especial: lleva -n también en dativo singular." },
            { de: "Ich leihe <b>keinem</b> Menschen mein Auto.", es: "No le presto mi coche a nadie (a ninguna persona)." },
            { de: "Wir erzählen <b>den</b> Gäste<b>n</b> eine Geschichte.", es: "Les contamos una historia a los invitados." }
          ]
        },
        {
          type: "table",
          title: "Los posesivos en dativo",
          headers: ["Posesivo", "Masculino", "Femenino", "Neutro", "Plural"],
          rows: [
            ["mein (mi)", "meinem", "meiner", "meinem", "meinen"],
            ["dein (tu)", "deinem", "deiner", "deinem", "deinen"],
            ["sein / ihr (su, de él / de ella)", "seinem / ihrem", "seiner / ihrer", "seinem / ihrem", "seinen / ihren"],
            ["unser (nuestro)", "unserem", "unserer", "unserem", "unseren"],
            ["euer (vuestro)", "eurem", "eurer", "eurem", "euren"],
            ["ihr / Ihr (su, de ellos / de usted)", "ihrem / Ihrem", "ihrer / Ihrer", "ihrem / Ihrem", "ihren / Ihren"]
          ],
          note: "Los posesivos y kein llevan las mismas terminaciones que ein: -em, -er, -em, -en."
        },
        {
          type: "text",
          title: "Paso 2: los pronombres personales en dativo",
          html: "En español decimos <i>me, te, le, nos, os, les</i>. En alemán hay una forma propia para el dativo. Algunas coinciden con el acusativo (<i>uns, euch</i>), pero otras son diferentes: <b>mir</b> (no <i>mich</i>), <b>dir</b> (no <i>dich</i>), <b>ihm</b> (no <i>ihn</i>), <b>ihr</b>, <b>ihnen</b>.<br><br><i>Er hilft <b>mir</b>.</i> = Él me ayuda. &nbsp; <i>Ich gebe <b>ihr</b> das Geld.</i> = Le doy el dinero (a ella)."
        },
        {
          type: "table",
          title: "Pronombres personales",
          headers: ["Nominativo", "Acusativo", "Dativo", "Español (dativo)"],
          rows: [
            ["ich", "mich", "<b>mir</b>", "me / a mí"],
            ["du", "dich", "<b>dir</b>", "te / a ti"],
            ["er", "ihn", "<b>ihm</b>", "le / a él"],
            ["sie", "sie", "<b>ihr</b>", "le / a ella"],
            ["es", "es", "<b>ihm</b>", "le / a ello"],
            ["wir", "uns", "<b>uns</b>", "nos / a nosotros"],
            ["ihr", "euch", "<b>euch</b>", "os / a vosotros"],
            ["sie", "sie", "<b>ihnen</b>", "les / a ellos"],
            ["Sie", "Sie", "<b>Ihnen</b>", "le(s) / a usted(es)"]
          ]
        },
        {
          type: "examples",
          title: "Pronombres en dativo",
          items: [
            { de: "Kannst du <b>mir</b> bitte das Salz geben?", es: "¿Me puedes dar la sal, por favor?" },
            { de: "Ich schreibe <b>dir</b> morgen eine E-Mail.", es: "Mañana te escribo un correo." },
            { de: "Wir kaufen <b>ihm</b> ein Fahrrad.", es: "Le compramos una bicicleta (a él)." },
            { de: "Paul schenkt <b>ihr</b> Blumen.", es: "Paul le regala flores (a ella)." },
            { de: "Die Stadtführerin zeigt <b>uns</b> die Altstadt.", es: "La guía nos enseña el casco antiguo." },
            { de: "Ich erkläre <b>euch</b> die Regeln.", es: "Os explico las reglas." },
            { de: "Was empfehlen Sie <b>mir</b>?", es: "¿Qué me recomienda usted?" },
            { de: "Wir bringen <b>Ihnen</b> sofort die Rechnung.", es: "Enseguida le traemos la cuenta." }
          ]
        },
        {
          type: "text",
          title: "Paso 3: ¿dativo o acusativo primero?",
          html: "Muchos verbos (geben, schenken, zeigen, bringen, erklären, schicken…) llevan <b>dos complementos</b>: una persona (dativo) y una cosa (acusativo). El orden sigue tres reglas sencillas:<br><br>1. <b>Dos sustantivos</b>: primero el <b>dativo</b>, después el acusativo. → <i>Ich gebe <b>dem Kind</b> den Ball.</i><br>2. <b>Un pronombre y un sustantivo</b>: el <b>pronombre va primero</b>, sea del caso que sea. → <i>Ich gebe <b>ihm</b> den Ball.</i> / <i>Ich gebe <b>ihn</b> dem Kind.</i><br>3. <b>Dos pronombres</b>: primero el <b>acusativo</b>, después el dativo. → <i>Ich gebe <b>ihn ihm</b>.</i>"
        },
        {
          type: "examples",
          title: "El orden dentro de la frase",
          items: [
            { de: "Ich gebe <b>dem Kind den Ball</b>.", es: "Le doy la pelota al niño.", note: "Sustantivo + sustantivo: dativo – acusativo" },
            { de: "Ich gebe <b>ihm den Ball</b>.", es: "Le doy la pelota.", note: "Pronombre primero" },
            { de: "Ich gebe <b>ihn dem Kind</b>.", es: "Se la doy al niño.", note: "Pronombre (acusativo) primero" },
            { de: "Ich gebe <b>ihn ihm</b>.", es: "Se la doy.", note: "Dos pronombres: acusativo – dativo" },
            { de: "Zeigst du <b>mir dein Zimmer</b>? – Ja, ich zeige <b>es dir</b>.", es: "¿Me enseñas tu habitación? – Sí, te la enseño." }
          ]
        },
        {
          type: "tip",
          title: "Truco: m – r – m – n",
          html: "Memoriza las terminaciones del dativo como una palabra: <b>m-r-m-n</b> (masculino, femenino, neutro, plural): de<b>m</b>, de<b>r</b>, de<b>m</b>, de<b>n</b> / eine<b>m</b>, eine<b>r</b>, eine<b>m</b>, – / meine<b>m</b>, meine<b>r</b>, meine<b>m</b>, meine<b>n</b>. Y en plural, ¡no olvides la <b>-n</b> del sustantivo!"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• En español repetimos el complemento: <i>«<b>Le</b> doy el libro <b>a mi madre</b>»</i>. En alemán <b>no</b> se repite: <i>Ich gebe meiner Mutter das Buch</i> (✗ <i>Ich gebe ihr meiner Mutter das Buch</i>).<br>• No existe una preposición «a» para el complemento indirecto: ✗ <i>Ich gebe zu dem Mann…</i> → ✓ <i>Ich gebe dem Mann…</i><br>• Cuidado con <b>mir/mich</b> y <b>ihm/ihn</b>: ✗ <i>Kannst du mich das Buch geben?</i> → ✓ <i>Kannst du <b>mir</b> das Buch geben?</i><br>• Olvidar la -n del plural: ✗ <i>mit den Kinder</i> → ✓ <i>mit den Kinder<b>n</b></i>."
        }
      ],
      vocab: [
        { de: "geben (gibt)", es: "dar" },
        { de: "schenken", es: "regalar" },
        { de: "zeigen", es: "mostrar, enseñar" },
        { de: "bringen", es: "traer, llevar" },
        { de: "erklären", es: "explicar" },
        { de: "empfehlen (empfiehlt)", es: "recomendar" },
        { de: "schicken", es: "enviar, mandar" },
        { de: "leihen", es: "prestar" },
        { de: "erzählen", es: "contar, narrar" },
        { de: "das Geschenk, -e", es: "el regalo" },
        { de: "der Nachbar, -n", es: "el vecino" },
        { de: "die Großeltern (Pl.)", es: "los abuelos" },
        { de: "der Gast, die Gäste", es: "el invitado / el huésped" },
        { de: "die Rechnung, -en", es: "la cuenta, la factura" }
      ],
      exercises: [
        { type: "mc", q: "Ich gebe ___ Mann das Buch.", options: ["der", "den", "dem", "des"], answer: 2, explain: "«der Mann» es masculino. El hombre es quien recibe (Wem?), por eso va en dativo: <b>dem</b> Mann." },
        { type: "fill", q: "Wir schenken ___ Mutter Blumen. (unser)", answers: ["unserer"], explain: "«die Mutter» es femenino; en dativo el posesivo termina en -er: <b>unserer</b> Mutter." },
        { type: "fill", q: "Der Lehrer erklärt ___ Kindern die Grammatik.", answers: ["den"], explain: "Dativo plural: <b>den</b> + sustantivo con -n (Kinder<b>n</b>)." },
        { type: "mc", q: "Kannst du ___ das Salz geben? (a mí)", options: ["mich", "mir", "ich", "mein"], answer: 1, explain: "La persona que recibe va en dativo: <b>mir</b>. «mich» es acusativo." },
        { type: "match", q: "Relaciona cada pronombre con su forma en dativo.", pairs: [["ich", "mir"], ["du", "dir"], ["er", "ihm"], ["sie (ella)", "ihr"], ["wir", "uns"], ["sie (ellos)", "ihnen"]] },
        { type: "order", q: "Ordena: «Le doy el libro a mi hermano.»", words: ["Ich", "gebe", "meinem", "Bruder", "das", "Buch"], answers: ["Meinem Bruder gebe ich das Buch", "Das Buch gebe ich meinem Bruder"], explain: "Con dos sustantivos, el dativo (meinem Bruder) va antes que el acusativo (das Buch). El verbo, en posición 2." },
        { type: "translate", q: "Le enseño la ciudad (a ella).", answers: ["Ich zeige ihr die Stadt.", "Ich zeige ihr die Stadt"], explain: "«a ella» = <b>ihr</b> (dativo). El pronombre va antes que el sustantivo «die Stadt»." },
        { type: "tf", q: "«Ich gebe es ihm.» es correcto: con dos pronombres, primero el acusativo y luego el dativo.", answer: true, explain: "Correcto. Dos pronombres: acusativo (es) + dativo (ihm)." },
        { type: "tf", q: "«Ich spiele mit den Kinder.» es correcto.", answer: false, explain: "Falso. En dativo plural el sustantivo lleva -n: mit den Kinder<b>n</b>." },
        { type: "fill", q: "Ich kaufe ___ Sohn ___ Fahrrad. (mein / ein)", blanks: [["meinem"], ["ein"]], explain: "«der Sohn» recibe → dativo masculino: <b>meinem</b>. «das Fahrrad» es lo que compro → acusativo neutro: <b>ein</b>." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Ich gebe dem Kind ihn.", "Ich gebe ihn das Kind.", "Ich gebe den Kind ihn.", "Ich gebe ihn dem Kind."], answer: 3, explain: "El pronombre (ihn) va antes que el sustantivo, y el niño va en dativo: <b>dem</b> Kind." },
        { type: "translate", q: "¿Me das tu número?", answers: ["Gibst du mir deine Nummer?", "Gibst du mir deine Telefonnummer?", "Gibst du mir deine Handynummer?"], explain: "«me» = <b>mir</b> (dativo). En la pregunta el verbo va en posición 1." },
        { type: "fill", q: "Ich gebe ___ Menschen meine PIN. (kein)", answers: ["keinem"], explain: "«der Mensch» es masculino; en dativo «kein» → <b>keinem</b> (y Mensch lleva -en: Menschen)." },
        { type: "mc", q: "¿Cuál es el dativo plural de «die Freunde»?", options: ["den Freunden", "den Freunde", "dem Freunden", "der Freunden"], answer: 0, explain: "Dativo plural: <b>den</b> + sustantivo con -n → den Freunde<b>n</b>." }
      ]
    },
    // ───────────────────────── GRAMMAR 2: VERBEN MIT DATIV ─────────────────────────
    {
      id: "a2-1-g02",
      section: "grammar",
      title: "Verbos con dativo y expresiones con dativo",
      summary: "helfen, danken, gefallen, gehören… y frases como «Mir ist kalt» o «Wie geht es dir?».",
      theory: [
        {
          type: "text",
          title: "Verbos que solo llevan dativo",
          html: "Normalmente el complemento de un verbo va en acusativo (<i>Ich sehe <b>dich</b></i>). Pero algunos verbos muy frecuentes llevan <b>siempre dativo</b>, aunque en español usemos un complemento directo. Es el caso de <b>helfen</b> (ayudar): en español decimos <i>«<b>lo</b> ayudo»</i> o <i>«<b>le</b> ayudo»</i>, pero en alemán siempre es <i>Ich helfe <b>ihm</b></i> (dativo).<br><br>Estos verbos no tienen una regla clara: hay que <b>aprenderlos de memoria</b>, junto con el caso. Lo bueno es que son pocos y aparecen continuamente."
        },
        {
          type: "table",
          title: "Los verbos con dativo más importantes",
          headers: ["Verbo", "Significado", "Ejemplo"],
          rows: [
            ["helfen (hilft)", "ayudar a alguien", "Ich helfe <b>dir</b>."],
            ["danken", "dar las gracias a alguien", "Wir danken <b>Ihnen</b>."],
            ["gratulieren (zu + D)", "felicitar a alguien (por algo)", "Ich gratuliere <b>dir</b> zum Geburtstag."],
            ["antworten", "responder a alguien", "Er antwortet <b>dem Lehrer</b>."],
            ["gehören", "pertenecer a alguien, ser de", "Das Auto gehört <b>meinem Vater</b>."],
            ["gefallen (gefällt)", "gustar (algo a alguien)", "Die Stadt gefällt <b>mir</b>."],
            ["schmecken", "saber (bien/mal), gustar (comida)", "Die Suppe schmeckt <b>uns</b>."],
            ["passen", "quedar bien (talla) / venir bien (fecha)", "Die Hose passt <b>ihm</b> nicht."],
            ["stehen", "sentar bien (ropa, color)", "Rot steht <b>dir</b> gut."],
            ["wehtun", "doler", "Der Rücken tut <b>mir</b> weh."],
            ["fehlen", "faltar; echar de menos", "Du fehlst <b>mir</b>."]
          ],
          note: "Pregunta siempre: Wem? → Wem hilfst du? Wem gehört das Handy?"
        },
        {
          type: "text",
          title: "gefallen, schmecken, gehören: ¡funcionan como «gustar»!",
          html: "Con <b>gefallen</b>, <b>schmecken</b>, <b>gehören</b>, <b>passen</b> o <b>wehtun</b>, el sujeto es la <b>cosa</b> y la persona va en dativo. Es exactamente como el verbo <i>gustar</i> en español:<br><br><i><b>Me</b> gusta <b>la película</b>.</i> → <i><b>Der Film</b> gefällt <b>mir</b>.</i><br><i><b>Me</b> gustan <b>las películas</b>.</i> → <i><b>Die Filme</b> gefallen <b>mir</b>.</i><br><br>Por eso el verbo concuerda con la cosa: si es plural, el verbo va en plural (<i>gefallen, schmecken, gehören</i>)."
        },
        {
          type: "table",
          title: "Español «gustar» = alemán «gefallen»",
          headers: ["Español", "Alemán", "Sujeto en alemán"],
          rows: [
            ["Me gusta el piso.", "Die Wohnung gefällt mir.", "die Wohnung (singular)"],
            ["Me gustan los zapatos.", "Die Schuhe gefallen mir.", "die Schuhe (plural)"],
            ["¿Te gusta Berlín?", "Gefällt dir Berlin?", "Berlin"],
            ["A mi madre le gusta el regalo.", "Das Geschenk gefällt meiner Mutter.", "das Geschenk"],
            ["Nos gusta mucho la tarta.", "Der Kuchen schmeckt uns sehr gut.", "der Kuchen (comida → schmecken)"]
          ],
          note: "Para comida y bebida se usa schmecken; para cosas, personas, ciudades o películas, gefallen. Para gustos en general (hobbies) sigue usando «gern» o «mögen»: Ich schwimme gern. Ich mag Kaffee."
        },
        {
          type: "examples",
          title: "Verbos con dativo en contexto",
          items: [
            { de: "Kannst du <b>mir</b> bitte <b>helfen</b>?", es: "¿Me puedes ayudar, por favor?" },
            { de: "Ich <b>danke</b> <b>dir</b> für das Geschenk.", es: "Te doy las gracias por el regalo." },
            { de: "Wir <b>gratulieren</b> <b>euch</b> zur Hochzeit!", es: "¡Os felicitamos por la boda!" },
            { de: "Warum <b>antwortest</b> du <b>mir</b> nicht?", es: "¿Por qué no me contestas?" },
            { de: "Wem <b>gehört</b> der Schlüssel? – Er <b>gehört</b> <b>meiner</b> Kollegin.", es: "¿De quién es la llave? – Es de mi compañera." },
            { de: "Die Wohnung <b>gefällt</b> <b>uns</b> sehr gut.", es: "El piso nos gusta mucho." },
            { de: "Die Schuhe <b>gefallen</b> <b>ihr</b> nicht.", es: "Los zapatos no le gustan (a ella).", note: "Plural: die Schuhe → gefallen" },
            { de: "<b>Schmeckt</b> <b>dir</b> der Fisch?", es: "¿Te gusta el pescado? / ¿Está bueno el pescado?" },
            { de: "Der Termin am Freitag <b>passt</b> <b>mir</b> leider nicht.", es: "La cita del viernes no me viene bien, lo siento." },
            { de: "Die Jacke <b>steht</b> <b>dir</b> super!", es: "¡La chaqueta te queda genial!" }
          ]
        },
        {
          type: "text",
          title: "Expresiones con dativo: sensaciones y estados",
          html: "Para hablar de lo que <b>sentimos</b> (frío, calor, mareo, aburrimiento…), el alemán usa una construcción impersonal con dativo: <b>Mir ist kalt</b> (literalmente «a mí me está frío»). No se dice <i>Ich bin kalt</i>, que significaría «soy una persona fría».<br><br>Otras expresiones fijas con dativo:<br>• <b>Wie geht es dir / Ihnen?</b> – <b>Es geht mir</b> gut. (¿Cómo estás? – Estoy bien.)<br>• <b>Es tut mir leid.</b> (Lo siento.)<br>• <b>Das ist mir egal.</b> (Me da igual.)<br>• <b>Mir ist langweilig.</b> (Me aburro.)<br>• <b>Mir ist schlecht.</b> (Me encuentro mal / tengo náuseas.)"
        },
        {
          type: "examples",
          title: "Expresiones con dativo",
          items: [
            { de: "<b>Mir ist kalt.</b> Kannst du das Fenster zumachen?", es: "Tengo frío. ¿Puedes cerrar la ventana?" },
            { de: "Ist <b>dir</b> warm? Du kannst die Jacke ausziehen.", es: "¿Tienes calor? Puedes quitarte la chaqueta." },
            { de: "Wie geht es <b>Ihnen</b>, Frau Schmidt? – Danke, es geht <b>mir</b> gut.", es: "¿Cómo está usted, señora Schmidt? – Bien, gracias." },
            { de: "Es tut <b>mir</b> leid, ich habe keine Zeit.", es: "Lo siento, no tengo tiempo." },
            { de: "Pizza oder Pasta? Das ist <b>mir</b> egal.", es: "¿Pizza o pasta? Me da igual." },
            { de: "Den Kindern ist langweilig.", es: "Los niños se aburren.", note: "Con sustantivo: den Kindern (dativo plural)" },
            { de: "<b>Mir</b> tut der Kopf weh.", es: "Me duele la cabeza." },
            { de: "Meinem Opa geht es heute nicht so gut.", es: "Mi abuelo hoy no está muy bien." }
          ]
        },
        {
          type: "tip",
          title: "Recuerda",
          html: "Aprende estos verbos en «parejas»: <b>helfen + Dativ</b>, <b>danken + Dativ</b>, <b>gefallen + Dativ</b>. Un truco: <i>helfen, danken, gratulieren, antworten</i> son acciones que «van dirigidas <b>a</b> una persona», como un regalo: por eso dativo.<br>Y para sensaciones: <b>Mir ist + adjetivo</b>, nunca <i>Ich bin…</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich helfe <b>dich</b>.</i> → ✓ <i>Ich helfe <b>dir</b>.</i> (en español «te ayudo» no distingue el caso)<br>• ✗ <i>Ich danke <b>dich</b>.</i> → ✓ <i>Ich danke <b>dir</b>.</i><br>• ✗ <i>Ich gefalle das Buch.</i> → ✓ <i>Das Buch gefällt <b>mir</b>.</i> (¡la cosa es el sujeto!)<br>• ✗ <i>Ich bin kalt / Ich habe kalt.</i> → ✓ <i><b>Mir</b> ist kalt.</i><br>• ✗ <i>Die Schuhe gefällt mir.</i> → ✓ <i>Die Schuhe <b>gefallen</b> mir.</i> (verbo en plural)"
        }
      ],
      vocab: [
        { de: "helfen (hilft)", es: "ayudar" },
        { de: "danken", es: "agradecer, dar las gracias" },
        { de: "gefallen (gefällt)", es: "gustar" },
        { de: "gehören", es: "pertenecer, ser de" },
        { de: "passen", es: "quedar bien (talla); venir bien" },
        { de: "schmecken", es: "saber (bien/mal)" },
        { de: "gratulieren", es: "felicitar" },
        { de: "antworten", es: "responder, contestar" },
        { de: "wehtun", es: "doler" },
        { de: "fehlen", es: "faltar; echar de menos" },
        { de: "Es tut mir leid.", es: "Lo siento." },
        { de: "egal", es: "igual (me da igual)" },
        { de: "langweilig", es: "aburrido" },
        { de: "der Schlüssel, -", es: "la llave" }
      ],
      exercises: [
        { type: "mc", q: "Kannst du ___ helfen?", options: ["mich", "mir", "ich", "meiner"], answer: 1, explain: "«helfen» siempre lleva dativo: helfen + <b>mir</b>." },
        { type: "fill", q: "Das Kleid gefällt ___ sehr. (a ella)", answers: ["ihr"], explain: "Con «gefallen» la persona va en dativo: sie → <b>ihr</b>." },
        { type: "fill", q: "Die Schuhe ___ mir nicht. (gefallen)", answers: ["gefallen"], explain: "El sujeto es «die Schuhe» (plural), por eso el verbo va en plural: <b>gefallen</b>." },
        { type: "mc", q: "¿Cómo se dice «Tengo frío»?", options: ["Ich bin kalt.", "Ich habe kalt.", "Mir ist kalt.", "Mich ist kalt."], answer: 2, explain: "Las sensaciones se expresan con dativo: <b>Mir ist kalt</b>. «Ich bin kalt» significa «soy (una persona) fría»." },
        { type: "translate", q: "La bicicleta es de mi hermano (le pertenece a mi hermano).", answers: ["Das Fahrrad gehört meinem Bruder.", "Das Rad gehört meinem Bruder."], explain: "«gehören» + dativo: der Bruder → <b>meinem</b> Bruder." },
        { type: "tf", q: "«Ich danke dich für die Hilfe.» es correcto.", answer: false, explain: "Falso. «danken» lleva dativo: Ich danke <b>dir</b> für die Hilfe." },
        { type: "match", q: "Relaciona cada verbo con su significado.", pairs: [["helfen", "ayudar"], ["danken", "dar las gracias"], ["gefallen", "gustar"], ["gehören", "pertenecer"], ["schmecken", "saber (bien/mal)"], ["gratulieren", "felicitar"]] },
        { type: "order", q: "Ordena: «¿Te gusta la película?»", words: ["Gefällt", "dir", "der", "Film"], explain: "Pregunta de sí/no: el verbo en posición 1. El pronombre en dativo (dir) va antes que el sujeto sustantivo (der Film)." },
        { type: "fill", q: "Wie geht es ___? (a vosotros)", answers: ["euch"], explain: "«Wie geht es…?» lleva dativo: ihr → <b>euch</b>." },
        { type: "fill", q: "Ich gratuliere ___ zum Geburtstag! (a ti)", answers: ["dir"], explain: "«gratulieren» + dativo: <b>dir</b>. El motivo va con «zu»: zum Geburtstag." },
        { type: "translate", q: "Lo siento.", answers: ["Es tut mir leid.", "Tut mir leid.", "Das tut mir leid."], explain: "Expresión fija con dativo: Es tut <b>mir</b> leid." },
        { type: "mc", q: "Der Termin am Montag passt ___ nicht. (a nosotros)", options: ["wir", "unser", "euch", "uns"], answer: 3, explain: "«passen» (venir bien) + dativo: wir → <b>uns</b>." },
        { type: "translate", q: "Me duele la cabeza.", answers: ["Mir tut der Kopf weh.", "Der Kopf tut mir weh.", "Ich habe Kopfschmerzen.", "Mir tut mein Kopf weh.", "Mein Kopf tut mir weh."], explain: "«wehtun» + dativo: der Kopf (sujeto) tut <b>mir</b> weh. También: Ich habe Kopfschmerzen." },
        { type: "fill", q: "Schmeckt ___ die Suppe? – Ja, sie schmeckt ___ sehr gut. (a ti / a mí)", blanks: [["dir"], ["mir"]], explain: "«schmecken» + dativo: <b>dir</b> (a ti), <b>mir</b> (a mí). El sujeto es «die Suppe»." },
        { type: "tf", q: "En la frase «Die Stadt gefällt den Touristen», el sujeto es «die Stadt».", answer: true, explain: "Correcto. Como con «gustar», el sujeto es la cosa (die Stadt) y la persona va en dativo (den Touristen)." }
      ]
    },
    // ───────────────────────── GRAMMAR 3: PRÄPOSITIONEN DAT/AKK ─────────────────────────
    {
      id: "a2-1-g03",
      section: "grammar",
      title: "Preposiciones con dativo y con acusativo",
      summary: "aus, bei, mit, nach, seit, von, zu, gegenüber (+ dativo) y durch, für, gegen, ohne, um (+ acusativo).",
      theory: [
        {
          type: "text",
          title: "Cada preposición «exige» un caso",
          html: "En alemán, después de una preposición el artículo (o el pronombre) va en un caso concreto. Hay preposiciones que llevan <b>siempre dativo</b>, otras que llevan <b>siempre acusativo</b> y otras que pueden llevar los dos (las verás en la próxima lección).<br><br>La buena noticia: no tienes que pensar en el significado de la frase. Si la preposición es <b>mit</b>, el caso es <b>dativo</b>, y punto: <i>mit <b>dem</b> Bus, mit <b>der</b> Bahn, mit <b>meinen</b> Freunden</i>."
        },
        {
          type: "table",
          title: "Preposiciones con DATIVO",
          headers: ["Preposición", "Significado", "Ejemplo"],
          rows: [
            ["aus", "de (procedencia), de dentro de", "Ich komme <b>aus der</b> Türkei. / Er kommt <b>aus dem</b> Haus."],
            ["bei", "en casa de, en (empresa), cerca de", "Ich wohne <b>bei meinen</b> Eltern. / Sie arbeitet <b>bei</b> Siemens."],
            ["mit", "con; en (medio de transporte)", "Ich fahre <b>mit dem</b> Zug."],
            ["nach", "después de; a (ciudades, países, «nach Hause»)", "<b>Nach dem</b> Essen fahren wir <b>nach</b> Wien."],
            ["seit", "desde, desde hace", "Ich lerne <b>seit einem</b> Jahr Deutsch."],
            ["von", "de, desde (origen), de (posesión)", "Das ist ein Geschenk <b>von meiner</b> Oma."],
            ["zu", "a (personas, lugares con artículo)", "Ich gehe <b>zum</b> Arzt / <b>zur</b> Apotheke."],
            ["gegenüber", "enfrente de", "Die Bank ist <b>gegenüber dem</b> Bahnhof."]
          ],
          note: "Para memorizarlas: «aus – bei – mit – nach – seit – von – zu» se puede cantar con la melodía del vals «El Danubio azul». ¡Pruébalo!"
        },
        {
          type: "table",
          title: "Preposiciones con ACUSATIVO",
          headers: ["Preposición", "Significado", "Ejemplo"],
          rows: [
            ["durch", "por, a través de", "Wir gehen <b>durch den</b> Park."],
            ["für", "para, por", "Das Geschenk ist <b>für dich</b>."],
            ["gegen", "contra; hacia (hora aproximada)", "Ich bin <b>gegen den</b> Plan. / Ich komme <b>gegen</b> 8 Uhr."],
            ["ohne", "sin", "Ich trinke Kaffee <b>ohne</b> Zucker."],
            ["um", "alrededor de; a (hora exacta)", "Wir sitzen <b>um den</b> Tisch. / Der Kurs beginnt <b>um</b> 9 Uhr."]
          ],
          note: "Truco: las iniciales forman «DOGFU» (durch, ohne, gegen, für, um)."
        },
        {
          type: "text",
          title: "Las contracciones",
          html: "Con algunas preposiciones, el artículo <b>dem</b> o <b>der</b> se une a la preposición, igual que en español «a + el = al», «de + el = del». En la lengua normal se usan casi siempre las formas contraídas:<br><br><b>zu + dem = zum</b> &nbsp;·&nbsp; <b>zu + der = zur</b> &nbsp;·&nbsp; <b>bei + dem = beim</b> &nbsp;·&nbsp; <b>von + dem = vom</b>"
        },
        {
          type: "table",
          title: "Contracciones frecuentes",
          headers: ["Preposición + artículo", "Contracción", "Ejemplo"],
          rows: [
            ["zu + dem", "zum", "Ich gehe <b>zum</b> Bahnhof."],
            ["zu + der", "zur", "Sie fährt <b>zur</b> Arbeit."],
            ["bei + dem", "beim", "Er ist <b>beim</b> Arzt."],
            ["von + dem", "vom", "Ich komme gerade <b>vom</b> Sport."]
          ]
        },
        {
          type: "examples",
          title: "Preposiciones con dativo",
          items: [
            { de: "Meine Kollegin kommt <b>aus der</b> Schweiz.", es: "Mi compañera es de Suiza.", note: "die Schweiz → aus der Schweiz" },
            { de: "Ich wohne noch <b>bei meinen</b> Eltern.", es: "Todavía vivo en casa de mis padres." },
            { de: "Wir fahren <b>mit dem</b> Fahrrad zur Uni.", es: "Vamos en bici a la universidad.", note: "Medio de transporte: mit + dativo (no «in»)" },
            { de: "<b>Nach dem</b> Unterricht gehe ich <b>nach</b> Hause.", es: "Después de clase me voy a casa." },
            { de: "Im Sommer fliegen wir <b>nach</b> Portugal.", es: "En verano volamos a Portugal.", note: "nach + ciudades y países sin artículo" },
            { de: "Ich wohne <b>seit drei</b> Monaten in Köln.", es: "Vivo en Colonia desde hace tres meses.", note: "seit + presente (¡no pasado!)" },
            { de: "Das ist der Hund <b>von meinem</b> Nachbarn.", es: "Ese es el perro de mi vecino." },
            { de: "Morgen muss ich <b>zum</b> Zahnarzt.", es: "Mañana tengo que ir al dentista." },
            { de: "Gehst du heute <b>zur</b> Party von Tom?", es: "¿Vas hoy a la fiesta de Tom?" },
            { de: "Das Café ist direkt <b>gegenüber dem</b> Kino.", es: "La cafetería está justo enfrente del cine.", note: "En la lengua hablada también: gegenüber vom Kino." }
          ]
        },
        {
          type: "examples",
          title: "Preposiciones con acusativo",
          items: [
            { de: "Wir laufen <b>durch die</b> Altstadt.", es: "Caminamos por el casco antiguo." },
            { de: "Ich habe ein Geschenk <b>für meinen</b> Bruder.", es: "Tengo un regalo para mi hermano." },
            { de: "Spanien spielt heute <b>gegen</b> Deutschland.", es: "España juega hoy contra Alemania." },
            { de: "Ich gehe nie <b>ohne meinen</b> Schirm aus dem Haus.", es: "Nunca salgo de casa sin mi paraguas." },
            { de: "Der Zug fährt <b>um</b> 10:15 Uhr ab.", es: "El tren sale a las 10:15." },
            { de: "Danke <b>für die</b> Einladung!", es: "¡Gracias por la invitación!" }
          ]
        },
        {
          type: "text",
          title: "nach Hause / zu Hause · nach / zu",
          html: "Dos parejas que confunden mucho:<br><br>• <b>nach Hause</b> = <i>a</i> casa (dirección) – <i>Ich gehe nach Hause.</i><br>• <b>zu Hause</b> = <i>en</i> casa (lugar) – <i>Ich bin zu Hause.</i><br><br>• <b>nach</b> + ciudades y países sin artículo: <i>nach Berlin, nach Italien</i>.<br>• <b>zu</b> + personas y lugares con artículo: <i>zu meiner Oma, zum Supermarkt, zur Post</i>."
        },
        {
          type: "tip",
          title: "Recuerda",
          html: "Con <b>seit</b> el verbo va en <b>presente</b>, como «desde hace» en español: <i>Ich lerne <b>seit</b> zwei Jahren Deutsch</i> = Llevo dos años aprendiendo alemán. Y fíjate: después de seit el plural lleva -n en dativo: seit zwei Jahre<b>n</b>, seit drei Monate<b>n</b>, seit vier Woche<b>n</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich fahre <b>in dem</b> Bus.</i> → ✓ <i>Ich fahre <b>mit dem</b> Bus.</i> (en español «en autobús»)<br>• ✗ <i>Das ist für <b>mir</b>.</i> → ✓ <i>Das ist für <b>mich</b>.</i> (für = acusativo)<br>• ✗ <i>Ich gehe zu Hause.</i> → ✓ <i>Ich gehe <b>nach</b> Hause.</i><br>• ✗ <i>Ich habe seit zwei Jahren Deutsch gelernt.</i> → ✓ <i>Ich lerne seit zwei Jahren Deutsch.</i><br>• ✗ <i>Ich gehe nach dem Arzt.</i> → ✓ <i>Ich gehe <b>zum</b> Arzt.</i> (a personas: zu)"
        }
      ],
      vocab: [
        { de: "der Bahnhof, -höfe", es: "la estación de tren" },
        { de: "die Apotheke, -n", es: "la farmacia" },
        { de: "der Arzt, Ärzte / die Ärztin", es: "el médico / la médica" },
        { de: "der Zahnarzt", es: "el dentista" },
        { de: "die Haltestelle, -n", es: "la parada" },
        { de: "die Altstadt", es: "el casco antiguo" },
        { de: "der Schirm, -e", es: "el paraguas" },
        { de: "die Einladung, -en", es: "la invitación" },
        { de: "der Unterricht", es: "la clase (las clases)" },
        { de: "nach Hause", es: "a casa" },
        { de: "zu Hause", es: "en casa" },
        { de: "gegenüber", es: "enfrente (de)" },
        { de: "der Zucker", es: "el azúcar" }
      ],
      exercises: [
        { type: "mc", q: "Ich fahre ___ Bus zur Arbeit.", options: ["mit den", "mit dem", "mit der", "mit das"], answer: 1, explain: "«mit» lleva siempre dativo; «der Bus» es masculino → <b>mit dem</b> Bus." },
        { type: "fill", q: "Das Geschenk ist für ___. (tú)", answers: ["dich"], explain: "«für» lleva acusativo: du → <b>dich</b>." },
        { type: "fill", q: "Ich wohne ___ meinen Eltern. (en casa de)", answers: ["bei"], explain: "«en casa de alguien» = <b>bei</b> + dativo." },
        { type: "mc", q: "Ich lerne ___ zwei Jahren Deutsch.", options: ["seit", "vor", "für", "um"], answer: 0, explain: "«desde hace dos años» = <b>seit</b> zwei Jahren, con el verbo en presente." },
        { type: "fill", q: "Ich gehe heute ___ Arzt. (zu + dem)", answers: ["zum"], explain: "zu + dem = <b>zum</b>. A personas (el médico) se va con «zu»." },
        { type: "fill", q: "Wir fahren im Sommer ___ Spanien.", answers: ["nach"], explain: "Con países y ciudades sin artículo se usa <b>nach</b>." },
        { type: "match", q: "Relaciona cada preposición con su significado.", pairs: [["durch", "a través de"], ["ohne", "sin"], ["gegen", "contra"], ["seit", "desde hace"], ["gegenüber", "enfrente de"], ["aus", "de (procedencia)"]] },
        { type: "tf", q: "«Ich komme aus der Schweiz.» Es correcto: «aus» lleva dativo y «die Schweiz» es femenino.", answer: true, explain: "Correcto. Dativo femenino: der → aus <b>der</b> Schweiz." },
        { type: "translate", q: "Voy a casa.", answers: ["Ich gehe nach Hause.", "Ich fahre nach Hause."], explain: "Dirección «a casa» = <b>nach Hause</b>." },
        { type: "translate", q: "Estoy en casa.", answers: ["Ich bin zu Hause.", "Ich bin daheim."], explain: "Lugar «en casa» = <b>zu Hause</b>." },
        { type: "order", q: "Ordena: «Después del trabajo voy con mi amiga a hacer deporte.»", words: ["Nach", "der", "Arbeit", "gehe", "ich", "mit", "meiner", "Freundin", "zum", "Sport"], answers: ["Ich gehe nach der Arbeit mit meiner Freundin zum Sport"], explain: "nach + dativo (der Arbeit), mit + dativo (meiner Freundin), zu + dem = zum. El verbo, en posición 2." },
        { type: "fill", q: "Wir gehen ___ den Park ___ Bahnhof. (a través de / a + el)", blanks: [["durch"], ["zum"]], explain: "«a través de» = <b>durch</b> + acusativo (den Park); «a la estación» = <b>zum</b> (zu + dem) Bahnhof." },
        { type: "mc", q: "Ich trinke Kaffee ___ Zucker.", options: ["aus", "seit", "ohne", "bei"], answer: 2, explain: "«sin azúcar» = <b>ohne</b> Zucker (ohne + acusativo)." },
        { type: "tf", q: "«Ich gehe zu Hause» significa «voy a casa».", answer: false, explain: "Falso. «voy a casa» = Ich gehe <b>nach</b> Hause. «zu Hause» significa «en casa»." },
        { type: "mc", q: "Die Apotheke ist gegenüber ___ Bank.", options: ["die", "den", "das", "der"], answer: 3, explain: "«gegenüber» lleva dativo; «die Bank» es femenino → gegenüber <b>der</b> Bank." }
      ]
    },
    // ───────────────────────── GRAMMAR 4: WECHSELPRÄPOSITIONEN ─────────────────────────
    {
      id: "a2-1-g04",
      section: "grammar",
      title: "Preposiciones de doble régimen: Wo? o Wohin?",
      summary: "in, an, auf, über, unter, vor, hinter, neben, zwischen: dativo para el lugar, acusativo para la dirección.",
      theory: [
        {
          type: "text",
          title: "Nueve preposiciones con dos casos",
          html: "Hay nueve preposiciones que pueden ir con <b>dativo</b> o con <b>acusativo</b>. Se llaman <i>Wechselpräpositionen</i> («preposiciones que cambian»): <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.<br><br>El caso depende de la pregunta:<br>• <b>Wo?</b> (¿dónde?) → posición, lugar, algo está quieto → <b>DATIVO</b><br>• <b>Wohin?</b> (¿adónde?) → dirección, movimiento hacia un lugar nuevo → <b>ACUSATIVO</b><br><br><i>Wo bist du? – Ich bin <b>in der</b> Küche.</i> (dativo)<br><i>Wohin gehst du? – Ich gehe <b>in die</b> Küche.</i> (acusativo)"
        },
        {
          type: "text",
          title: "Comparación con el español",
          html: "En español decimos «en» para casi todo: <i>estoy <b>en</b> la cocina</i>, <i>entro <b>en</b> la cocina</i>, <i>el libro está <b>en</b> la mesa</i>. El alemán es más preciso:<br>• <b>in</b> = dentro de: <i>in der Tasche</i> (en el bolso)<br>• <b>auf</b> = encima de, tocando una superficie horizontal: <i>auf dem Tisch</i> (en la mesa)<br>• <b>an</b> = pegado a una superficie vertical o al borde: <i>an der Wand</i> (en la pared), <i>am Fenster</i> (junto a la ventana)<br><br>Y además, el caso te dice si hay <b>movimiento hacia</b> ese lugar o no."
        },
        {
          type: "table",
          title: "Las nueve preposiciones",
          headers: ["Preposición", "Significado", "Wo? + Dativo", "Wohin? + Acusativo"],
          rows: [
            ["in", "en, dentro de", "Ich bin <b>im</b> Kino.", "Ich gehe <b>ins</b> Kino."],
            ["an", "en, junto a (vertical, borde)", "Das Bild hängt <b>an der</b> Wand.", "Ich hänge das Bild <b>an die</b> Wand."],
            ["auf", "sobre, encima de (tocando)", "Das Buch liegt <b>auf dem</b> Tisch.", "Ich lege das Buch <b>auf den</b> Tisch."],
            ["über", "encima de (sin tocar)", "Die Lampe hängt <b>über dem</b> Tisch.", "Ich hänge die Lampe <b>über den</b> Tisch."],
            ["unter", "debajo de", "Die Katze schläft <b>unter dem</b> Bett.", "Die Katze läuft <b>unter das</b> Bett."],
            ["vor", "delante de", "Das Auto steht <b>vor dem</b> Haus.", "Ich fahre das Auto <b>vor das</b> Haus."],
            ["hinter", "detrás de", "Der Garten ist <b>hinter dem</b> Haus.", "Wir gehen <b>hinter das</b> Haus."],
            ["neben", "al lado de", "Der Stuhl steht <b>neben dem</b> Sofa.", "Ich stelle den Stuhl <b>neben das</b> Sofa."],
            ["zwischen", "entre", "Die Bank ist <b>zwischen der</b> Post und <b>dem</b> Café.", "Ich stelle mich <b>zwischen die</b> Kinder."]
          ],
          note: "Contracciones: in + dem = im · in + das = ins · an + dem = am · an + das = ans (también: auf + das = aufs, en la lengua hablada)."
        },
        {
          type: "examples",
          title: "Wo? → dativo (lugar)",
          items: [
            { de: "Die Kinder spielen <b>im</b> Garten.", es: "Los niños juegan en el jardín.", note: "Se mueven, pero dentro del mismo lugar → dativo" },
            { de: "Mein Handy liegt <b>auf dem</b> Sofa.", es: "Mi móvil está en el sofá." },
            { de: "Wir treffen uns <b>vor dem</b> Kino.", es: "Quedamos delante del cine." },
            { de: "Die Schuhe stehen <b>unter dem</b> Bett.", es: "Los zapatos están debajo de la cama." },
            { de: "Der Spiegel hängt <b>an der</b> Tür.", es: "El espejo está colgado en la puerta." },
            { de: "Die Apotheke ist <b>neben der</b> Bäckerei.", es: "La farmacia está al lado de la panadería." },
            { de: "Ich sitze <b>zwischen meiner</b> Mutter und <b>meinem</b> Vater.", es: "Estoy sentado entre mi madre y mi padre." },
            { de: "Wir wohnen <b>in der</b> Schweiz.", es: "Vivimos en Suiza." }
          ]
        },
        {
          type: "examples",
          title: "Wohin? → acusativo (dirección)",
          items: [
            { de: "Am Wochenende fahren wir <b>in die</b> Berge.", es: "El fin de semana vamos a la montaña." },
            { de: "Leg dein Handy bitte <b>auf den</b> Tisch.", es: "Deja tu móvil en la mesa, por favor." },
            { de: "Ich gehe heute Abend <b>ins</b> Theater.", es: "Esta noche voy al teatro.", note: "in + das = ins" },
            { de: "Wir fahren im August <b>ans</b> Meer.", es: "En agosto vamos a la playa (al mar).", note: "an + das = ans" },
            { de: "Stell die Milch bitte <b>in den</b> Kühlschrank.", es: "Mete la leche en la nevera, por favor." },
            { de: "Der Hund springt <b>auf das</b> Sofa.", es: "El perro salta al sofá." },
            { de: "Sie hängt die Jacke <b>an die</b> Garderobe.", es: "Ella cuelga la chaqueta en el perchero." },
            { de: "Im Sommer fliegen wir <b>in die</b> USA.", es: "En verano volamos a EE. UU.", note: "Países con artículo: in die USA, in die Schweiz, in die Türkei" }
          ]
        },
        {
          type: "text",
          title: "Verbos de posición: stellen/stehen, legen/liegen, hängen",
          html: "Estos verbos van en parejas. Uno indica la <b>acción</b> de poner algo (movimiento → <b>Wohin? → acusativo</b>) y el otro el <b>resultado</b>, cómo está algo (posición → <b>Wo? → dativo</b>):<br><br>• <b>stellen</b> (poner de pie / en vertical) → <b>stehen</b> (estar de pie): botellas, sillas, libros en la estantería…<br>• <b>legen</b> (poner tumbado / en horizontal) → <b>liegen</b> (estar tumbado): un libro sobre la mesa, el móvil, una toalla…<br>• <b>hängen</b> (colgar) → <b>hängen</b> (estar colgado): el mismo verbo para las dos cosas; el caso te dice cuál es.<br>• <b>setzen</b> (sentar) → <b>sitzen</b> (estar sentado)."
        },
        {
          type: "table",
          title: "Acción (acusativo) y posición (dativo)",
          headers: ["Acción – Wohin? (Akk.)", "Posición – Wo? (Dat.)"],
          rows: [
            ["Ich <b>stelle</b> die Flasche auf <b>den</b> Tisch.", "Die Flasche <b>steht</b> auf <b>dem</b> Tisch."],
            ["Ich <b>lege</b> das Buch auf <b>das</b> Regal.", "Das Buch <b>liegt</b> auf <b>dem</b> Regal."],
            ["Ich <b>hänge</b> das Bild an <b>die</b> Wand.", "Das Bild <b>hängt</b> an <b>der</b> Wand."],
            ["Ich <b>setze</b> das Kind auf <b>den</b> Stuhl.", "Das Kind <b>sitzt</b> auf <b>dem</b> Stuhl."]
          ],
          note: "stellen, legen, setzen (acción) son regulares y llevan complemento directo. stehen, liegen, sitzen (posición) son irregulares: gestanden, gelegen, gesessen."
        },
        {
          type: "tip",
          title: "Truco para decidir",
          html: "Pregúntate: <b>¿cambia algo de lugar?</b> Si algo o alguien va <b>de un sitio A a un sitio B</b> → acusativo (<i>Ich gehe in <b>den</b> Park</i>). Si se mueve <b>dentro</b> del mismo sitio o está quieto → dativo (<i>Ich jogge im Park</i> = corro por el parque, ya estoy dentro). Los verbos <i>stellen, legen, setzen, hängen (colgar), gehen, fahren</i> suelen ir con acusativo; <i>stehen, liegen, sitzen, sein, wohnen, arbeiten</i> con dativo."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich bin in die Küche.</i> → ✓ <i>Ich bin in <b>der</b> Küche.</i> (sein = lugar → dativo)<br>• ✗ <i>Ich gehe in der Schule.</i> → ✓ <i>Ich gehe in <b>die</b> Schule.</i> (dirección → acusativo)<br>• ✗ <i>Das Buch ist in dem Tisch.</i> → ✓ <i>Das Buch liegt <b>auf</b> dem Tisch.</i> («en la mesa» = encima → auf)<br>• ✗ <i>Ich stehe das Glas auf den Tisch.</i> → ✓ <i>Ich <b>stelle</b> das Glas auf den Tisch.</i> (acción = stellen)<br>• No mezcles con «nach»: <i>nach Spanien</i> (país sin artículo), pero <i>in die Schweiz</i> (país con artículo)."
        }
      ],
      vocab: [
        { de: "der Schrank, Schränke", es: "el armario" },
        { de: "das Regal, -e", es: "la estantería" },
        { de: "die Wand, Wände", es: "la pared" },
        { de: "das Sofa, -s", es: "el sofá" },
        { de: "der Teppich, -e", es: "la alfombra" },
        { de: "das Bild, -er", es: "el cuadro, la imagen" },
        { de: "die Lampe, -n", es: "la lámpara" },
        { de: "der Kühlschrank", es: "la nevera" },
        { de: "stellen – stehen", es: "poner (de pie) – estar (de pie)" },
        { de: "legen – liegen", es: "poner (tumbado) – estar (tumbado)" },
        { de: "hängen", es: "colgar / estar colgado" },
        { de: "setzen – sitzen", es: "sentar – estar sentado" },
        { de: "die Bäckerei, -en", es: "la panadería" },
        { de: "das Meer, -e", es: "el mar" }
      ],
      exercises: [
        { type: "mc", q: "Das Buch liegt auf ___ Tisch.", options: ["den", "dem", "der", "das"], answer: 1, explain: "«liegen» indica posición (Wo?) → dativo: auf <b>dem</b> Tisch." },
        { type: "mc", q: "Ich lege das Buch auf ___ Tisch.", options: ["dem", "der", "den", "des"], answer: 2, explain: "«legen» es una acción con dirección (Wohin?) → acusativo: auf <b>den</b> Tisch." },
        { type: "fill", q: "Wir gehen heute Abend ___ Kino. (in + das)", answers: ["ins"], explain: "Dirección → acusativo: in + das = <b>ins</b> Kino." },
        { type: "fill", q: "Das Bild hängt ___ der Wand.", answers: ["an"], explain: "Sobre una superficie vertical se usa <b>an</b>: an der Wand (dativo, porque está colgado = posición)." },
        { type: "mc", q: "Ich ___ die Flasche in den Kühlschrank.", options: ["stelle", "stehe", "liege", "sitze"], answer: 0, explain: "Es una acción (meto la botella) y la botella queda de pie: <b>stellen</b>. Además «in den» (acusativo) indica dirección." },
        { type: "fill", q: "Die Flasche ___ jetzt im Kühlschrank. (estar de pie)", answers: ["steht"], explain: "Posición en vertical = <b>stehen</b> (er/sie/es steht). «im» = in dem (dativo)." },
        { type: "tf", q: "«Ich bin in die Küche.» es correcto.", answer: false, explain: "Falso. Con «sein» expresamos lugar (Wo?) → dativo: Ich bin in <b>der</b> Küche." },
        { type: "match", q: "Relaciona cada preposición con su significado.", pairs: [["über", "encima de (sin tocar)"], ["unter", "debajo de"], ["vor", "delante de"], ["hinter", "detrás de"], ["neben", "al lado de"], ["zwischen", "entre"]] },
        { type: "translate", q: "El gato está debajo de la cama.", answers: ["Die Katze ist unter dem Bett.", "Die Katze liegt unter dem Bett.", "Die Katze sitzt unter dem Bett.", "Der Kater ist unter dem Bett.", "Der Kater liegt unter dem Bett."], explain: "Posición (Wo?) → dativo: unter <b>dem</b> Bett (das Bett, neutro)." },
        { type: "translate", q: "Pongo el móvil en la mesa.", answers: ["Ich lege das Handy auf den Tisch.", "Ich lege mein Handy auf den Tisch.", "Ich lege das Smartphone auf den Tisch."], explain: "Acción con dirección y el móvil queda tumbado: <b>legen</b> + auf <b>den</b> Tisch (acusativo)." },
        { type: "order", q: "Ordena: «Cuelgo la lámpara encima de la mesa.»", words: ["Ich", "hänge", "die", "Lampe", "über", "den", "Tisch"], explain: "Acción de colgar (Wohin?) → acusativo: über <b>den</b> Tisch." },
        { type: "fill", q: "Ich stelle das Fahrrad ___ das Haus. Jetzt steht es ___ dem Haus. (detrás de)", blanks: [["hinter"], ["hinter"]], explain: "La preposición es la misma (<b>hinter</b>); lo que cambia es el caso: hinter <b>das</b> Haus (acción, acusativo) / hinter <b>dem</b> Haus (posición, dativo)." },
        { type: "mc", q: "Wo ist Paul? – Er ist ___ Garten.", options: ["in den", "ins", "in die", "im"], answer: 3, explain: "Pregunta Wo? → dativo: in + dem = <b>im</b> Garten." },
        { type: "fill", q: "Das Sofa steht zwischen dem Fenster und ___ Tür.", answers: ["der"], explain: "Posición (steht) → dativo. «die Tür» es femenino → <b>der</b> Tür." },
        { type: "tf", q: "«Ich jogge im Park» usa dativo porque me muevo dentro del parque, no hacia él.", answer: true, explain: "Correcto. Si el movimiento ocurre dentro del mismo lugar, se pregunta Wo? → dativo." }
      ]
    },
    // ───────────────────────── GRAMMAR 5: PERFEKT ─────────────────────────
    {
      id: "a2-1-g05",
      section: "grammar",
      title: "El Perfekt completo",
      summary: "Todos los tipos de participio y la elección entre haben y sein para contar el pasado.",
      theory: [
        {
          type: "text",
          title: "Repaso: la estructura del Perfekt",
          html: "El <b>Perfekt</b> es el pasado más usado en el alemán hablado y en los mensajes informales. Equivale a la vez al pretérito perfecto (<i>he comido</i>) y al indefinido (<i>comí</i>) del español.<br><br>Se forma con <b>haben</b> o <b>sein</b> conjugado (en posición 2) + el <b>participio</b> (Partizip II) <b>al final de la frase</b>. Es la «frase con paréntesis» (Satzklammer):<br><br><i>Ich <b>habe</b> gestern einen Film <b>gesehen</b>.</i> (Ayer vi una película.)<br><i>Wir <b>sind</b> am Samstag nach Hamburg <b>gefahren</b>.</i> (El sábado fuimos a Hamburgo.)"
        },
        {
          type: "text",
          title: "Paso 1: cómo se forma el participio",
          html: "Hay seis tipos de participio. Parece mucho, pero la lógica es sencilla:<br><br>1. <b>Regulares</b>: <b>ge-</b> + raíz + <b>-t</b>: <i>machen → <b>ge</b>mach<b>t</b></i>. Si la raíz termina en -t o -d se añade <b>-et</b>: <i>arbeiten → gearbeit<b>et</b></i>.<br>2. <b>Irregulares</b>: <b>ge-</b> + raíz (a menudo con otra vocal) + <b>-en</b>: <i>schreiben → <b>ge</b>schrieb<b>en</b></i>. ¡Hay que aprenderlos!<br>3. <b>Mixtos</b>: cambian la vocal como los irregulares, pero terminan en <b>-t</b>: <i>bringen → gebrach<b>t</b>, denken → gedach<b>t</b></i>.<br>4. <b>Separables</b>: el <b>ge-</b> va <b>entre</b> el prefijo y el verbo: <i>ein<b>ge</b>kauft, auf<b>ge</b>standen</i>.<br>5. Verbos en <b>-ieren</b>: <b>sin ge-</b>: <i>studieren → studiert</i>.<br>6. Verbos con prefijo <b>no separable</b> (be-, ver-, er-, ent-, emp-, ge-, zer-, miss-): <b>sin ge-</b>: <i>besuchen → besucht, verstehen → verstanden</i>."
        },
        {
          type: "table",
          title: "Los tipos de participio",
          headers: ["Tipo", "Regla", "Ejemplos"],
          rows: [
            ["Regular", "ge- + raíz + -(e)t", "machen → gemacht · kaufen → gekauft · arbeiten → gearbeitet · warten → gewartet"],
            ["Irregular", "ge- + raíz (vocal cambia) + -en", "sehen → gesehen · schreiben → geschrieben · trinken → getrunken · gehen → gegangen · essen → gegessen"],
            ["Mixto", "ge- + raíz (vocal cambia) + -t", "bringen → gebracht · denken → gedacht · kennen → gekannt · wissen → gewusst"],
            ["Separable", "prefijo + ge + participio", "einkaufen → eingekauft · anrufen → angerufen · aufstehen → aufgestanden · fernsehen → ferngesehen"],
            ["-ieren", "sin ge-, termina en -t", "studieren → studiert · telefonieren → telefoniert · fotografieren → fotografiert · passieren → passiert"],
            ["No separable", "sin ge-", "besuchen → besucht · erzählen → erzählt · verstehen → verstanden · bekommen → bekommen · vergessen → vergessen"]
          ]
        },
        {
          type: "examples",
          title: "Participios en frases",
          items: [
            { de: "Am Samstag habe ich lange <b>gearbeitet</b>.", es: "El sábado trabajé mucho tiempo.", note: "Regular con -et" },
            { de: "Wir haben im Supermarkt <b>eingekauft</b>.", es: "Hemos hecho la compra en el supermercado.", note: "Separable: ein-ge-kauft" },
            { de: "Hast du schon <b>gegessen</b>?", es: "¿Ya has comido?", note: "Irregular" },
            { de: "Sie hat mir einen Brief <b>geschrieben</b>.", es: "Me ha escrito una carta.", note: "Irregular: ei → ie" },
            { de: "Ich habe dir ein Geschenk <b>mitgebracht</b>.", es: "Te he traído un regalo.", note: "Mixto + separable: mit-ge-bracht" },
            { de: "Gestern habe ich meine Mutter <b>angerufen</b>.", es: "Ayer llamé a mi madre." },
            { de: "Lena hat in Salamanca <b>studiert</b>.", es: "Lena estudió en Salamanca.", note: "-ieren: sin ge-" },
            { de: "Am Wochenende haben wir unsere Großeltern <b>besucht</b>.", es: "El fin de semana visitamos a nuestros abuelos.", note: "No separable: sin ge-" },
            { de: "Entschuldigung, ich habe das nicht <b>verstanden</b>.", es: "Perdón, no lo he entendido." },
            { de: "Ich habe meinen Schlüssel <b>vergessen</b>!", es: "¡Me he olvidado la llave!", note: "vergessen → vergessen (igual que el infinitivo)" }
          ]
        },
        {
          type: "text",
          title: "Paso 2: ¿haben o sein?",
          html: "La mayoría de los verbos forman el Perfekt con <b>haben</b>. Usan <b>sein</b> los verbos <b>sin complemento directo</b> que expresan:<br><br>• <b>Movimiento de un lugar a otro</b>: gehen, fahren, fliegen, kommen, laufen, reisen, fallen, umziehen, wandern…<br>• <b>Cambio de estado</b>: aufstehen, aufwachen, einschlafen, werden, sterben, wachsen…<br>• Y además: <b>sein</b> (ist gewesen), <b>bleiben</b> (ist geblieben), <b>passieren</b> (ist passiert).<br><br>En español siempre usamos «haber» (<i>he ido, he venido</i>); en alemán decimos literalmente «soy ido»: <i>Ich <b>bin</b> gegangen</i>."
        },
        {
          type: "table",
          title: "Perfekt con haben y con sein",
          headers: ["", "haben", "sein"],
          rows: [
            ["ich", "habe gekocht", "bin gefahren"],
            ["du", "hast gekocht", "bist gefahren"],
            ["er / sie / es", "hat gekocht", "ist gefahren"],
            ["wir", "haben gekocht", "sind gefahren"],
            ["ihr", "habt gekocht", "seid gefahren"],
            ["sie / Sie", "haben gekocht", "sind gefahren"]
          ],
          note: "Verbos frecuentes con sein: gehen → ist gegangen · kommen → ist gekommen · fahren → ist gefahren · fliegen → ist geflogen · laufen → ist gelaufen · aufstehen → ist aufgestanden · einschlafen → ist eingeschlafen · bleiben → ist geblieben · sein → ist gewesen · werden → ist geworden · passieren → ist passiert."
        },
        {
          type: "examples",
          title: "haben o sein",
          items: [
            { de: "Ich <b>bin</b> heute um sechs Uhr <b>aufgestanden</b>.", es: "Hoy me he levantado a las seis.", note: "Cambio de estado → sein" },
            { de: "Wir <b>sind</b> mit dem Zug nach München <b>gefahren</b>.", es: "Fuimos en tren a Múnich.", note: "Movimiento → sein" },
            { de: "Mein Bruder <b>ist</b> letztes Jahr nach Berlin <b>umgezogen</b>.", es: "Mi hermano se mudó a Berlín el año pasado." },
            { de: "<b>Bist</b> du schon mal in Österreich <b>gewesen</b>?", es: "¿Has estado alguna vez en Austria?" },
            { de: "Am Sonntag <b>sind</b> wir zu Hause <b>geblieben</b>.", es: "El domingo nos quedamos en casa." },
            { de: "Was <b>ist</b> denn <b>passiert</b>?", es: "¿Qué ha pasado?" },
            { de: "Das Baby <b>ist</b> sofort <b>eingeschlafen</b>.", es: "El bebé se durmió enseguida." },
            { de: "Ich <b>habe</b> das Auto in die Garage <b>gefahren</b>.", es: "He metido el coche en el garaje.", note: "Con complemento directo (das Auto) → haben" }
          ]
        },
        {
          type: "tip",
          title: "Cómo aprender los participios",
          html: "Aprende cada verbo irregular con sus formas y el auxiliar, como una pequeña canción: <b>gehen – ist gegangen</b>, <b>essen – hat gegessen</b>, <b>schlafen – hat geschlafen</b>. Y una pista para el acento: si el verbo <b>no lleva el acento en la primera sílaba</b> (be<u>su</u>chen, stu<u>die</u>ren, ver<u>ste</u>hen), su participio <b>no lleva ge-</b>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich habe nach Hause gegangen.</i> → ✓ <i>Ich <b>bin</b> nach Hause gegangen.</i> (movimiento → sein)<br>• ✗ <i>Ich habe gestudiert.</i> → ✓ <i>Ich habe <b>studiert</b>.</i><br>• ✗ <i>Ich habe geeinkauft / eingekauft gehabt.</i> → ✓ <i>Ich habe ein<b>ge</b>kauft.</i><br>• ✗ <i>Ich habe gebesucht.</i> → ✓ <i>Ich habe <b>besucht</b>.</i><br>• ✗ <i>Ich habe gesehen den Film.</i> → ✓ <i>Ich habe den Film <b>gesehen</b>.</i> (¡el participio va al final!)"
        }
      ],
      vocab: [
        { de: "aufstehen (ist aufgestanden)", es: "levantarse" },
        { de: "einkaufen (hat eingekauft)", es: "hacer la compra" },
        { de: "anrufen (hat angerufen)", es: "llamar por teléfono" },
        { de: "besuchen (hat besucht)", es: "visitar" },
        { de: "vergessen (hat vergessen)", es: "olvidar" },
        { de: "verstehen (hat verstanden)", es: "entender" },
        { de: "passieren (ist passiert)", es: "pasar, ocurrir" },
        { de: "bleiben (ist geblieben)", es: "quedarse" },
        { de: "einschlafen (ist eingeschlafen)", es: "dormirse" },
        { de: "umziehen (ist umgezogen)", es: "mudarse" },
        { de: "mitbringen (hat mitgebracht)", es: "traer (consigo)" },
        { de: "gestern", es: "ayer" },
        { de: "letztes Wochenende", es: "el fin de semana pasado" },
        { de: "schon mal", es: "alguna vez, ya" }
      ],
      exercises: [
        { type: "mc", q: "Gestern ___ ich nach Berlin gefahren.", options: ["habe", "hat", "bin", "ist"], answer: 2, explain: "«fahren» (movimiento de un lugar a otro, sin complemento directo) forma el Perfekt con <b>sein</b>: ich <b>bin</b> gefahren." },
        { type: "fill", q: "Wir haben am Samstag Pizza ___. (essen)", answers: ["gegessen"], explain: "«essen» es irregular: hat <b>gegessen</b>." },
        { type: "fill", q: "Ich bin heute um 7 Uhr ___. (aufstehen)", answers: ["aufgestanden"], explain: "Verbo separable e irregular: auf + ge + standen = <b>aufgestanden</b>." },
        { type: "mc", q: "¿Cuál es el participio de «studieren»?", options: ["gestudiert", "studiert", "gestudieren", "studieren"], answer: 1, explain: "Los verbos en -ieren no llevan ge-: <b>studiert</b>." },
        { type: "fill", q: "Hast du am Wochenende deine Oma ___? (besuchen)", answers: ["besucht"], explain: "«be-» es un prefijo no separable: sin ge- → <b>besucht</b>." },
        { type: "match", q: "Relaciona cada infinitivo con su participio.", pairs: [["bringen", "gebracht"], ["einkaufen", "eingekauft"], ["verstehen", "verstanden"], ["telefonieren", "telefoniert"], ["schreiben", "geschrieben"], ["denken", "gedacht"]] },
        { type: "tf", q: "«Ich habe nach Hause gegangen.» es correcto.", answer: false, explain: "Falso. «gehen» expresa movimiento → <b>sein</b>: Ich <b>bin</b> nach Hause gegangen." },
        { type: "translate", q: "¿Qué ha pasado?", answers: ["Was ist passiert?", "Was ist denn passiert?"], explain: "«passieren» forma el Perfekt con <b>sein</b> y no lleva ge-: Was <b>ist</b> passiert?" },
        { type: "order", q: "Ordena: «Ayer por la noche llamé a mi madre.»", words: ["Gestern", "Abend", "habe", "ich", "meine", "Mutter", "angerufen"], answers: ["Ich habe gestern Abend meine Mutter angerufen", "Ich habe meine Mutter gestern Abend angerufen"], explain: "Auxiliar (habe) en posición 2, participio (angerufen) al final. Si la frase empieza por «Gestern Abend», el sujeto va detrás del verbo." },
        { type: "fill", q: "Paul ___ den ganzen Tag zu Hause ___. (bleiben)", blanks: [["ist"], ["geblieben"]], explain: "«bleiben» forma el Perfekt con <b>sein</b>: Paul <b>ist</b> … <b>geblieben</b>." },
        { type: "mc", q: "Ich ___ den Film schon gesehen.", options: ["bin", "hast", "ist", "habe"], answer: 3, explain: "«sehen» tiene complemento directo (den Film) → <b>haben</b>: ich <b>habe</b> gesehen." },
        { type: "translate", q: "He olvidado mi llave.", answers: ["Ich habe meinen Schlüssel vergessen.", "Ich habe meinen Schlüssel vergessen"], explain: "«vergessen» → participio <b>vergessen</b> (sin ge-). der Schlüssel en acusativo: meinen." },
        { type: "fill", q: "Wann bist du gestern ___? (einschlafen)", answers: ["eingeschlafen"], explain: "Separable: ein + ge + schlafen = <b>eingeschlafen</b>. Cambio de estado → sein." },
        { type: "tf", q: "El participio de «bekommen» es «bekommen» (sin ge-).", answer: true, explain: "Correcto. «be-» es no separable, así que no hay ge-; y como es irregular termina en -en: bekommen." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Ich habe gestern viel gearbeitet.", "Ich habe gestern viel arbeitet.", "Ich bin gestern viel gearbeitet.", "Ich habe gearbeitet gestern viel."], answer: 0, explain: "arbeiten → <b>gearbeitet</b> (ge- + -et), con <b>haben</b>, y el participio al final." }
      ]
    },
    // ───────────────────────── GRAMMAR 6: PRÄTERITUM ─────────────────────────
    {
      id: "a2-1-g06",
      section: "grammar",
      title: "El Präteritum de sein, haben y los verbos modales",
      summary: "war, hatte, konnte, musste, wollte, durfte, sollte: el pasado que se usa con estos verbos.",
      theory: [
        {
          type: "text",
          title: "¿Por qué otro pasado?",
          html: "Al hablar, el alemán usa el <b>Perfekt</b> para casi todos los verbos. Pero hay excepciones muy importantes: con <b>sein</b>, <b>haben</b> y los <b>verbos modales</b> se prefiere el <b>Präteritum</b> (pasado simple), porque es más corto y natural.<br><br><i>Ich <b>war</b> im Kino.</i> (más frecuente que <i>Ich bin im Kino gewesen</i>)<br><i>Ich <b>hatte</b> keine Zeit.</i> (más frecuente que <i>Ich habe keine Zeit gehabt</i>)<br><i>Ich <b>konnte</b> nicht kommen.</i> (casi nunca <i>Ich habe nicht kommen können</i>)<br><br>En español, el Präteritum puede traducirse por el indefinido o el imperfecto: <i>war</i> = fui / era / estuve / estaba; <i>hatte</i> = tuve / tenía."
        },
        {
          type: "table",
          title: "sein y haben en Präteritum",
          headers: ["Persona", "sein", "haben"],
          rows: [
            ["ich", "<b>war</b>", "<b>hatte</b>"],
            ["du", "warst", "hattest"],
            ["er / sie / es", "<b>war</b>", "<b>hatte</b>"],
            ["wir", "waren", "hatten"],
            ["ihr", "wart", "hattet"],
            ["sie / Sie", "waren", "hatten"]
          ],
          note: "¡Atención! En Präteritum, la 1.ª y la 3.ª persona del singular son iguales y no llevan -t: ich war / er war, ich hatte / sie hatte."
        },
        {
          type: "examples",
          title: "war y hatte",
          items: [
            { de: "Gestern <b>war</b> ich krank.", es: "Ayer estuve enfermo." },
            { de: "Wo <b>warst</b> du am Wochenende?", es: "¿Dónde estuviste el fin de semana?" },
            { de: "Das Konzert <b>war</b> super!", es: "¡El concierto fue genial!" },
            { de: "Wir <b>waren</b> letzten Sommer in Kroatien.", es: "El verano pasado estuvimos en Croacia." },
            { de: "<b>Wart</b> ihr schon mal in Wien?", es: "¿Habéis estado alguna vez en Viena?" },
            { de: "Ich <b>hatte</b> leider keine Zeit.", es: "Por desgracia no tuve tiempo." },
            { de: "<b>Hattest</b> du einen schönen Urlaub?", es: "¿Tuviste unas buenas vacaciones?" },
            { de: "Als Kind <b>hatte</b> ich einen Hund.", es: "De niño tenía un perro." },
            { de: "Auf der Party <b>gab</b> es viele Leute.", es: "En la fiesta había mucha gente.", note: "es gibt (hay) → es gab (había/hubo)" }
          ]
        },
        {
          type: "text",
          title: "Los verbos modales en Präteritum",
          html: "Los modales forman el Präteritum de forma muy regular: <b>raíz sin diéresis + -te</b> y las terminaciones del pasado (-te, -test, -te, -ten, -tet, -ten).<br><br><b>können → konnte</b> · <b>müssen → musste</b> · <b>dürfen → durfte</b> · <b>wollen → wollte</b> · <b>sollen → sollte</b> · <b>mögen → mochte</b><br><br>Igual que en presente, el modal va en <b>posición 2</b> y el otro verbo, en <b>infinitivo al final</b>: <i>Ich <b>musste</b> gestern lange <b>arbeiten</b>.</i>"
        },
        {
          type: "table",
          title: "Conjugación de los modales en Präteritum",
          headers: ["Persona", "können", "müssen", "wollen", "dürfen", "sollen"],
          rows: [
            ["ich", "konnte", "musste", "wollte", "durfte", "sollte"],
            ["du", "konntest", "musstest", "wolltest", "durftest", "solltest"],
            ["er / sie / es", "konnte", "musste", "wollte", "durfte", "sollte"],
            ["wir", "konnten", "mussten", "wollten", "durften", "sollten"],
            ["ihr", "konntet", "musstet", "wolltet", "durftet", "solltet"],
            ["sie / Sie", "konnten", "mussten", "wollten", "durften", "sollten"]
          ],
          note: "mögen → ich mochte (me gustaba). Ejemplo: Als Kind mochte ich keinen Fisch."
        },
        {
          type: "examples",
          title: "Modales en pasado",
          items: [
            { de: "Ich <b>konnte</b> leider nicht <b>kommen</b>.", es: "Por desgracia no pude venir." },
            { de: "Wir <b>mussten</b> eine Stunde auf den Bus <b>warten</b>.", es: "Tuvimos que esperar una hora el autobús." },
            { de: "Sie <b>wollte</b> Ärztin <b>werden</b>.", es: "Ella quería ser médica." },
            { de: "Als Kind <b>durfte</b> ich nicht lange <b>fernsehen</b>.", es: "De niño no me dejaban ver mucho la tele." },
            { de: "Du <b>solltest</b> mich doch <b>anrufen</b>!", es: "¡Pero si tenías que llamarme!", note: "sollen: una obligación que viene de otra persona" },
            { de: "<b>Konntet</b> ihr den Weg gut <b>finden</b>?", es: "¿Pudisteis encontrar bien el camino?" },
            { de: "Meine Eltern <b>wollten</b> am Wochenende ans Meer <b>fahren</b>.", es: "Mis padres querían ir a la playa el fin de semana." },
            { de: "Ich <b>war</b> müde, aber ich <b>musste</b> noch <b>lernen</b>.", es: "Estaba cansado, pero todavía tenía que estudiar." }
          ]
        },
        {
          type: "tip",
          title: "Sin diéresis",
          html: "En Präteritum los modales <b>pierden la diéresis</b>: k<b>ö</b>nnen → k<b>o</b>nnte, m<b>ü</b>ssen → m<b>u</b>sste, d<b>ü</b>rfen → d<b>u</b>rfte. La forma con diéresis (<i>könnte, müsste, dürfte</i>) es otro tiempo: el condicional (Konjunktiv II): <i>Ich könnte</i> = yo podría."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Als Kind könnte ich gut schwimmen.</i> → ✓ <i>Als Kind <b>konnte</b> ich gut schwimmen.</i> (könnte = podría)<br>• ✗ <i>Er wart krank.</i> / ✗ <i>Er hattet…</i> → ✓ <i>Er <b>war</b> krank. Er <b>hatte</b>…</i> (3.ª persona sin -t)<br>• ✗ <i>Ich habe nicht kommen gekonnt.</i> → ✓ <i>Ich <b>konnte</b> nicht kommen.</i><br>• En español distinguimos «estuve/estaba» y «tuve/tenía»; en alemán ambos son <b>war</b> y <b>hatte</b>. ¡No busques otra forma!"
        }
      ],
      vocab: [
        { de: "krank", es: "enfermo" },
        { de: "müde", es: "cansado" },
        { de: "die Erkältung, -en", es: "el resfriado" },
        { de: "der Stau, -s", es: "el atasco" },
        { de: "die Verspätung, -en", es: "el retraso" },
        { de: "pünktlich", es: "puntual" },
        { de: "leider", es: "por desgracia, lamentablemente" },
        { de: "früher", es: "antes, antiguamente" },
        { de: "als Kind", es: "de niño/a" },
        { de: "letzte Woche", es: "la semana pasada" },
        { de: "der Urlaub, -e", es: "las vacaciones" },
        { de: "Zeit haben", es: "tener tiempo" },
        { de: "es gab", es: "había, hubo" }
      ],
      exercises: [
        { type: "mc", q: "Gestern ___ ich krank.", options: ["bin", "war", "hatte", "warst"], answer: 1, explain: "Pasado de «sein» para ich: <b>war</b>." },
        { type: "fill", q: "___ du am Wochenende Zeit? (haben, Präteritum)", answers: ["Hattest"], explain: "haben → du <b>hattest</b>. En la pregunta, el verbo en posición 1." },
        { type: "fill", q: "Wir ___ leider nicht kommen. (können)", answers: ["konnten"], explain: "können → wir <b>konnten</b> (sin diéresis). «kommen» en infinitivo al final." },
        { type: "mc", q: "Präteritum de «müssen» para «ich»:", options: ["müsste", "mussten", "musste", "musst"], answer: 2, explain: "ich <b>musste</b>. «müsste» (con diéresis) es condicional: «tendría que»." },
        { type: "match", q: "Relaciona cada infinitivo con su forma en Präteritum (er/sie/es).", pairs: [["sein", "war"], ["haben", "hatte"], ["können", "konnte"], ["müssen", "musste"], ["dürfen", "durfte"], ["wollen", "wollte"]] },
        { type: "tf", q: "«Als Kind könnte ich gut schwimmen» es el pasado correcto de «können».", answer: false, explain: "Falso. El pasado es <b>konnte</b> (sin diéresis). «könnte» significa «podría»." },
        { type: "translate", q: "¿Dónde estabas ayer?", answers: ["Wo warst du gestern?", "Wo bist du gestern gewesen?"], explain: "sein → du <b>warst</b>. Es la forma más natural para hablar del pasado de «sein»." },
        { type: "translate", q: "No tuvimos tiempo.", answers: ["Wir hatten keine Zeit.", "Wir haben keine Zeit gehabt."], explain: "haben → wir <b>hatten</b>; «no… tiempo» = <b>keine</b> Zeit." },
        { type: "order", q: "Ordena: «Tuve que trabajar el sábado.»", words: ["Ich", "musste", "am", "Samstag", "arbeiten"], answers: ["Am Samstag musste ich arbeiten"], explain: "El modal en Präteritum (musste) en posición 2 y el infinitivo (arbeiten) al final." },
        { type: "fill", q: "Ihr ___ gestern nicht da. ___ ihr keine Lust? (sein / haben)", blanks: [["wart"], ["Hattet"]], explain: "ihr → <b>wart</b> (sein) y <b>hattet</b> (haben)." },
        { type: "mc", q: "Als Kind ___ ich keine Cola trinken.", options: ["darf", "durften", "dürfte", "durfte"], answer: 3, explain: "Pasado de «dürfen» para ich: <b>durfte</b> (no me dejaban)." },
        { type: "fill", q: "Die Kinder ___ ins Kino gehen, aber sie mussten Hausaufgaben machen. (wollen)", answers: ["wollten"], explain: "wollen → sie <b>wollten</b> (querían)." },
        { type: "tf", q: "En la lengua hablada, «Ich war im Kino» es más frecuente que «Ich bin im Kino gewesen».", answer: true, explain: "Correcto. Con sein, haben y los modales se prefiere el Präteritum." },
        { type: "translate", q: "En la fiesta había mucha gente.", answers: ["Auf der Party waren viele Leute.", "Auf der Party gab es viele Leute.", "Es gab viele Leute auf der Party.", "Auf der Feier waren viele Leute.", "Auf der Feier gab es viele Leute."], explain: "«había» = <b>es gab</b> (pasado de es gibt) o «waren viele Leute». «en la fiesta» = auf der Party." },
        { type: "mc", q: "Wir ___ um 8 Uhr da sein, aber der Bus hatte Verspätung.", options: ["sollen", "sollten", "sollte", "solltet"], answer: 1, explain: "sollen → wir <b>sollten</b> (teníamos que / debíamos estar allí)." }
      ]
    },
    // ───────────────────────── GRAMMAR 7: KONNEKTOREN ─────────────────────────
    {
      id: "a2-1-g07",
      section: "grammar",
      title: "Conectores: und, aber, denn, sondern · weil, dass, wenn · deshalb",
      summary: "Cómo unir frases y dónde va el verbo: posición 0, verbo al final e inversión.",
      theory: [
        {
          type: "text",
          title: "Tres tipos de conectores, tres órdenes del verbo",
          html: "Para unir frases, el alemán tiene conectores que <b>afectan de forma distinta a la posición del verbo</b>. Es una de las claves del nivel A2:<br><br>1. <b>Conjunciones coordinantes</b> (und, aber, oder, denn, sondern): ocupan la <b>posición 0</b>, no cuentan. Después viene una frase normal: sujeto + verbo.<br>2. <b>Conjunciones subordinantes</b> (weil, dass, wenn…): mandan el verbo conjugado <b>al final</b> de su frase.<br>3. <b>Adverbios conectores</b> (deshalb, darum, deswegen…): ocupan la <b>posición 1</b>, así que el verbo va justo detrás (inversión)."
        },
        {
          type: "table",
          title: "Resumen",
          headers: ["Tipo", "Conectores", "Orden", "Ejemplo"],
          rows: [
            ["Posición 0", "und, aber, oder, denn, sondern", "conector + sujeto + verbo…", "…, <b>denn</b> ich <b>bin</b> krank."],
            ["Subordinante", "weil, dass, wenn", "conector + sujeto + … + verbo", "…, <b>weil</b> ich krank <b>bin</b>."],
            ["Posición 1", "deshalb (darum, deswegen)", "conector + verbo + sujeto…", "…, <b>deshalb</b> <b>bleibe</b> ich zu Hause."]
          ],
          note: "Truco para la posición 0: ADUSO = Aber, Denn, Und, Sondern, Oder."
        },
        {
          type: "text",
          title: "Paso 1: und, aber, oder, denn, sondern",
          html: "• <b>und</b> = y · <b>aber</b> = pero · <b>oder</b> = o<br>• <b>denn</b> = porque / pues: da una razón, pero con orden normal (verbo en posición 2). Nunca va al principio de la frase completa.<br>• <b>sondern</b> = sino: corrige una negación (<i>nicht… sondern</i>, <i>kein… sondern</i>).<br><br><i>Ich trinke keinen Kaffee, <b>sondern</b> Tee.</i> (No bebo café, sino té.)<br><i>Ich bin müde, <b>aber</b> ich gehe noch ins Kino.</i>"
        },
        {
          type: "examples",
          title: "Conectores de posición 0",
          items: [
            { de: "Ich koche, <b>und</b> mein Mann deckt den Tisch.", es: "Yo cocino y mi marido pone la mesa." },
            { de: "Die Wohnung ist schön, <b>aber</b> sie ist sehr teuer.", es: "El piso es bonito, pero es muy caro." },
            { de: "Kommst du mit, <b>oder</b> bleibst du zu Hause?", es: "¿Vienes o te quedas en casa?" },
            { de: "Ich lerne Deutsch, <b>denn</b> ich <b>möchte</b> in Wien arbeiten.", es: "Aprendo alemán porque quiero trabajar en Viena.", note: "denn + sujeto + verbo (posición 2)" },
            { de: "Wir fahren nicht mit dem Auto, <b>sondern</b> mit dem Zug.", es: "No vamos en coche, sino en tren." },
            { de: "Ich habe nicht geschlafen, <b>sondern</b> gelesen.", es: "No he dormido, sino que he leído." }
          ]
        },
        {
          type: "text",
          title: "Paso 2: weil, dass, wenn – ¡el verbo al final!",
          html: "Las subordinadas con <b>weil</b> (porque), <b>dass</b> (que) y <b>wenn</b> (si / cuando) llevan el <b>verbo conjugado al final</b>. Siempre van separadas por una <b>coma</b>.<br><br><i>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</i><br><i>Ich glaube, <b>dass</b> er heute <b>kommt</b>.</i><br><i><b>Wenn</b> das Wetter schön <b>ist</b>, gehen wir schwimmen.</i><br><br>Si hay dos verbos, el conjugado va <b>el último de todos</b>:<br>• Modal: <i>…, weil ich arbeiten <b>muss</b>.</i><br>• Perfekt: <i>…, weil ich den Bus verpasst <b>habe</b>.</i><br>• Separable: el verbo se vuelve a unir: <i>…, wenn ich früh <b>aufstehe</b>.</i>"
        },
        {
          type: "text",
          title: "Paso 3: subordinada delante → inversión",
          html: "Si la subordinada va <b>al principio</b>, cuenta como posición 1 entera. Por eso la frase principal empieza con el <b>verbo</b>. Así quedan dos verbos juntos separados por la coma: <b>verbo, verbo</b>.<br><br><i>Wenn ich Zeit <b>habe</b>, <b>komme</b> ich.</i> (Si tengo tiempo, vengo.)<br><i>Weil es <b>regnet</b>, <b>nehmen</b> wir den Bus.</i><br><br><b>deshalb</b> (por eso) funciona igual que una palabra en posición 1: <i>Es regnet, <b>deshalb nehmen</b> wir den Bus.</i>"
        },
        {
          type: "examples",
          title: "weil, dass, wenn y deshalb",
          items: [
            { de: "Ich komme nicht mit, <b>weil</b> ich keine Zeit <b>habe</b>.", es: "No voy porque no tengo tiempo." },
            { de: "Sie ist müde, <b>weil</b> sie lange gearbeitet <b>hat</b>.", es: "Está cansada porque ha trabajado mucho tiempo." },
            { de: "Ich lerne heute, <b>weil</b> ich morgen eine Prüfung schreiben <b>muss</b>.", es: "Hoy estudio porque mañana tengo que hacer un examen." },
            { de: "Ich finde, <b>dass</b> Berlin eine tolle Stadt <b>ist</b>.", es: "Me parece que Berlín es una ciudad estupenda." },
            { de: "Weißt du, <b>dass</b> Anna ein Baby <b>bekommen hat</b>?", es: "¿Sabes que Anna ha tenido un bebé?" },
            { de: "Ich hoffe, <b>dass</b> du bald wieder gesund <b>bist</b>.", es: "Espero que pronto vuelvas a estar bien." },
            { de: "<b>Wenn</b> ich Zeit <b>habe</b>, <b>rufe</b> ich dich an.", es: "Si tengo tiempo, te llamo.", note: "verbo, verbo" },
            { de: "Ich trinke immer Kaffee, <b>wenn</b> ich <b>aufstehe</b>.", es: "Siempre tomo café cuando me levanto.", note: "Separable unido al final: aufstehe" },
            { de: "<b>Weil</b> der Zug Verspätung <b>hatte</b>, <b>bin</b> ich zu spät gekommen.", es: "Como el tren tenía retraso, llegué tarde." },
            { de: "Ich habe morgen frei, <b>deshalb</b> <b>gehe</b> ich heute aus.", es: "Mañana libro, por eso hoy salgo.", note: "deshalb + verbo + sujeto" },
            { de: "Das Wetter war schlecht, <b>deshalb</b> <b>sind</b> wir im Hotel geblieben.", es: "Hacía mal tiempo, por eso nos quedamos en el hotel." }
          ]
        },
        {
          type: "tip",
          title: "weil o denn: misma idea, distinto orden",
          html: "<b>weil</b> y <b>denn</b> significan lo mismo («porque»), pero:<br>• <b>weil</b> → verbo al final: <i>…, weil ich krank <b>bin</b>.</i><br>• <b>denn</b> → verbo en posición 2: <i>…, denn ich <b>bin</b> krank.</i><br>Si dudas en el examen, usa <b>denn</b>: el orden es el de siempre. Y para preguntar «¿por qué?» se usa <b>warum</b>: <i>Warum kommst du nicht? – Weil…</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>…, weil ich habe keine Zeit.</i> → ✓ <i>…, weil ich keine Zeit <b>habe</b>.</i> (algunos alemanes lo dicen así al hablar, ¡pero en el examen es un error!)<br>• ✗ <i>…, denn ich keine Zeit habe.</i> → ✓ <i>…, denn ich <b>habe</b> keine Zeit.</i><br>• ✗ <i>Es regnet, deshalb ich bleibe zu Hause.</i> → ✓ <i>…, deshalb <b>bleibe ich</b> zu Hause.</i><br>• ✗ <i>Ich bin nicht müde, aber hungrig.</i> → ✓ <i>…, <b>sondern</b> hungrig.</i> (tras negación que se corrige: sondern)<br>• En español a veces omitimos «que»; en alemán <b>dass</b> se puede omitir, pero entonces el orden es normal: <i>Ich glaube, er kommt.</i> Para practicar, úsalo siempre con verbo al final."
        }
      ],
      vocab: [
        { de: "weil", es: "porque (verbo al final)" },
        { de: "denn", es: "porque, pues (verbo en posición 2)" },
        { de: "deshalb", es: "por eso" },
        { de: "dass", es: "que" },
        { de: "wenn", es: "si; cuando (presente / repetición)" },
        { de: "sondern", es: "sino" },
        { de: "aber", es: "pero" },
        { de: "oder", es: "o" },
        { de: "warum", es: "por qué" },
        { de: "glauben", es: "creer" },
        { de: "finden", es: "encontrar; opinar, parecer" },
        { de: "hoffen", es: "esperar (tener esperanza)" },
        { de: "wissen (weiß)", es: "saber" },
        { de: "verpassen", es: "perder (el bus, el tren)" }
      ],
      exercises: [
        { type: "mc", q: "Ich komme nicht, ___ ich bin krank.", options: ["denn", "weil", "deshalb", "dass"], answer: 0, explain: "El verbo «bin» va en posición 2 tras el sujeto → hace falta un conector de posición 0: <b>denn</b>. Con weil sería: weil ich krank bin." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Ich bleibe zu Hause, weil ich habe keine Zeit.", "Ich bleibe zu Hause, weil habe ich keine Zeit.", "Ich bleibe zu Hause, weil ich keine Zeit habe.", "Ich bleibe zu Hause, weil keine Zeit ich habe."], answer: 2, explain: "Con <b>weil</b> el verbo conjugado (habe) va al final de la subordinada." },
        { type: "order", q: "Ordena: «No voy porque tengo que trabajar.»", words: ["Ich", "komme", "nicht", "weil", "ich", "arbeiten", "muss"], answers: ["Ich komme nicht, weil ich arbeiten muss"], explain: "Tras <b>weil</b>, el verbo conjugado (muss) va al final, detrás del infinitivo (arbeiten)." },
        { type: "fill", q: "Ich glaube, ___ das Wetter morgen gut ist.", answers: ["dass"], explain: "«creo que…» = Ich glaube, <b>dass</b>… (verbo «ist» al final)." },
        { type: "fill", q: "___ es regnet, bleiben wir zu Hause.", answers: ["Wenn"], explain: "«Si llueve…» = <b>Wenn</b> es regnet, … Fíjate: verbo, verbo (regnet, bleiben)." },
        { type: "mc", q: "Es regnet, ___ nehme ich den Bus.", options: ["denn", "weil", "dass", "deshalb"], answer: 3, explain: "Detrás del conector viene directamente el verbo (nehme) → conector de posición 1: <b>deshalb</b>." },
        { type: "fill", q: "Das ist kein Kaffee, ___ Tee.", answers: ["sondern"], explain: "Tras una negación (kein Kaffee) que se corrige → <b>sondern</b> (sino)." },
        { type: "tf", q: "En «Ich lerne Deutsch, denn ich arbeite in Berlin», el verbo «arbeite» va en posición 2.", answer: true, explain: "Correcto. «denn» está en posición 0; ich = posición 1; arbeite = posición 2." },
        { type: "translate", q: "Sé que tienes razón.", answers: ["Ich weiß, dass du recht hast.", "Ich weiß, dass du Recht hast."], explain: "«que» = <b>dass</b>, y el verbo (hast) al final." },
        { type: "order", q: "Ordena: «Si tengo tiempo, te llamo.»", words: ["Wenn", "ich", "Zeit", "habe", "rufe", "ich", "dich", "an"], answers: ["Ich rufe dich an, wenn ich Zeit habe"], explain: "La subordinada delante ocupa la posición 1, así que la principal empieza por el verbo: habe, rufe (verbo, verbo)." },
        { type: "match", q: "Relaciona cada conector con su significado.", pairs: [["und", "y"], ["aber", "pero"], ["oder", "o"], ["denn", "porque (verbo en posición 2)"], ["sondern", "sino"], ["deshalb", "por eso"]] },
        { type: "fill", q: "Ich bin müde, ___ ich gestern spät ins Bett gegangen ___.", blanks: [["weil"], ["bin"]], explain: "Subordinada con <b>weil</b> + Perfekt: el auxiliar (<b>bin</b>) va al final, detrás del participio." },
        { type: "translate", q: "Hace frío, por eso me quedo en casa.", answers: ["Es ist kalt, deshalb bleibe ich zu Hause.", "Es ist kalt, darum bleibe ich zu Hause.", "Es ist kalt, deswegen bleibe ich zu Hause.", "Es ist kalt, deshalb bleibe ich daheim."], explain: "<b>deshalb</b> ocupa la posición 1 → verbo (bleibe) + sujeto (ich)." },
        { type: "mc", q: "Weil ich Hunger hatte, ___.", options: ["ich habe eine Pizza bestellt", "habe ich eine Pizza bestellt", "ich eine Pizza bestellt habe", "bestellt ich eine Pizza habe"], answer: 1, explain: "Subordinada delante → la principal empieza por el verbo: hatte, <b>habe</b> ich… (verbo, verbo)." },
        { type: "tf", q: "«Ich weiß, dass er hat keine Zeit.» es correcto.", answer: false, explain: "Falso. Con <b>dass</b> el verbo va al final: Ich weiß, dass er keine Zeit <b>hat</b>." }
      ]
    },
    // ───────────────────────── READING 1 ─────────────────────────
    {
      id: "a2-1-r01",
      section: "reading",
      title: "Un blog: mi fin de semana en Hamburgo",
      summary: "Lee una entrada de blog escrita en Perfekt y entiende qué pasó, cuándo y dónde.",
      theory: [
        {
          type: "text",
          title: "Estrategia: leer un texto sobre el pasado",
          html: "1. <b>Lee primero el título y las preguntas</b>: así sabes qué información buscar.<br>2. <b>Busca las expresiones de tiempo</b> (am Freitag, am Samstag, mittags, am Abend…): te ayudan a ordenar lo que pasó.<br>3. <b>Fíjate en los participios</b> al final de las frases (gefahren, gegessen, gegangen…): ahí está la acción.<br>4. <b>No traduzcas palabra por palabra.</b> Si no conoces una palabra, intenta adivinarla por el contexto (Hafen<i>rundfahrt</i> → «vuelta por el puerto»)."
        },
        {
          type: "reading",
          title: "Lenas Reiseblog: Ein Wochenende in Hamburg",
          de: "Hallo zusammen!\nLetztes Wochenende bin ich mit meiner Freundin Sara nach Hamburg gefahren. Wir sind am Freitagabend mit dem Zug angekommen und haben in einem kleinen Hotel am Hafen geschlafen.\nAm Samstag sind wir früh aufgestanden. Zuerst haben wir eine Hafenrundfahrt gemacht. Das Wetter war leider nicht so gut: Es war windig und kalt. Mittags haben wir Fischbrötchen gegessen – sie haben mir sehr gut geschmeckt! Am Nachmittag waren wir in der Elbphilharmonie. Von dort hat man einen tollen Blick über die Stadt.\nAm Abend wollten wir ins Musical gehen, aber es gab keine Karten mehr. Deshalb sind wir in eine Bar auf der Reeperbahn gegangen und haben bis zwei Uhr getanzt.\nAm Sonntag hat es den ganzen Tag geregnet. Wir haben lange im Hotel gefrühstückt und sind dann ins Museum gegangen. Um 17 Uhr sind wir mit dem Zug zurückgefahren.\nHamburg hat mir super gefallen! Ich will unbedingt wiederkommen – vielleicht im Sommer, wenn das Wetter besser ist.\nEure Lena",
          es: "¡Hola a todos!\nEl fin de semana pasado fui con mi amiga Sara a Hamburgo. Llegamos el viernes por la noche en tren y dormimos en un pequeño hotel en el puerto.\nEl sábado nos levantamos temprano. Primero hicimos una vuelta en barco por el puerto. Por desgracia, el tiempo no era muy bueno: hacía viento y frío. A mediodía comimos bocadillos de pescado: ¡me gustaron mucho! Por la tarde estuvimos en la Elbphilharmonie. Desde allí hay unas vistas fantásticas de la ciudad.\nPor la noche queríamos ir a un musical, pero ya no había entradas. Por eso fuimos a un bar en la Reeperbahn y bailamos hasta las dos.\nEl domingo llovió todo el día. Desayunamos tranquilamente en el hotel y después fuimos al museo. A las 17 h volvimos en tren.\n¡Hamburgo me ha encantado! Quiero volver sin falta, quizás en verano, cuando haga mejor tiempo.\nVuestra Lena"
        }
      ],
      vocab: [
        { de: "der Hafen, Häfen", es: "el puerto" },
        { de: "die Hafenrundfahrt", es: "la vuelta en barco por el puerto" },
        { de: "ankommen (ist angekommen)", es: "llegar" },
        { de: "zuerst", es: "primero" },
        { de: "windig", es: "con viento" },
        { de: "das Fischbrötchen", es: "el bocadillo de pescado" },
        { de: "der Blick, -e", es: "la vista, la mirada" },
        { de: "die Karte, -n", es: "la entrada; la tarjeta" },
        { de: "tanzen", es: "bailar" },
        { de: "zurückfahren (ist zurückgefahren)", es: "volver (en un vehículo)" },
        { de: "unbedingt", es: "sin falta, a toda costa" },
        { de: "wiederkommen", es: "volver (a venir)" }
      ],
      exercises: [
        { type: "tf", q: "Lena und Sara sind mit dem Auto nach Hamburg gefahren.", answer: false, explain: "Falso: «Wir sind am Freitagabend mit dem <b>Zug</b> angekommen.»" },
        { type: "tf", q: "Am Samstag war das Wetter schön und warm.", answer: false, explain: "Falso: «Das Wetter war leider nicht so gut: Es war <b>windig und kalt</b>.»" },
        { type: "tf", q: "Die Fischbrötchen haben Lena gut geschmeckt.", answer: true, explain: "Correcto: «sie haben mir sehr gut geschmeckt!»" },
        { type: "tf", q: "Am Samstagabend haben die Freundinnen ein Musical gesehen.", answer: false, explain: "Falso: querían ir, pero «es gab keine Karten mehr». Fueron a un bar." },
        { type: "mc", q: "Wo haben Lena und Sara geschlafen?", options: ["Bei Freunden", "In einem Hotel neben der Elbphilharmonie", "In einem kleinen Hotel am Hafen", "In einer Jugendherberge"], answer: 2, explain: "«…und haben in einem kleinen Hotel am Hafen geschlafen.»" },
        { type: "mc", q: "Warum sind sie in eine Bar gegangen?", options: ["Weil es keine Musicalkarten mehr gab.", "Weil es geregnet hat.", "Weil sie tanzen lernen wollten.", "Weil das Museum geschlossen war."], answer: 0, explain: "«…aber es gab keine Karten mehr. <b>Deshalb</b> sind wir in eine Bar … gegangen.»" },
        { type: "mc", q: "Was haben sie am Sonntag gemacht?", options: ["Sie haben eine Hafenrundfahrt gemacht.", "Sie sind am Morgen nach Hause gefahren.", "Sie waren den ganzen Tag im Hotel.", "Sie haben lange gefrühstückt und ein Museum besucht."], answer: 3, explain: "«Wir haben lange im Hotel gefrühstückt und sind dann ins Museum gegangen.» Volvieron a las 17 h." },
        { type: "match", q: "¿Cuándo hicieron qué? Relaciona.", pairs: [["Freitagabend", "mit dem Zug angekommen"], ["Samstagmorgen", "Hafenrundfahrt"], ["Samstagmittag", "Fischbrötchen gegessen"], ["Samstagnachmittag", "Elbphilharmonie"], ["Samstagabend", "in einer Bar getanzt"], ["Sonntag, 17 Uhr", "zurückgefahren"]] },
        { type: "tf", q: "Lena möchte im Sommer noch einmal nach Hamburg fahren.", answer: true, explain: "Correcto: «Ich will unbedingt wiederkommen – vielleicht im Sommer.»" }
      ]
    },
    // ───────────────────────── READING 2 ─────────────────────────
    {
      id: "a2-1-r02",
      section: "reading",
      title: "Una invitación y un programa de cursos",
      summary: "Entiende un correo informal con una invitación y busca información en un programa de cursos.",
      theory: [
        {
          type: "text",
          title: "Estrategia: textos informativos",
          html: "En el examen Goethe A2 encontrarás <b>correos personales</b> e <b>informaciones prácticas</b> (anuncios, programas, horarios).<br><br>• En un <b>correo/invitación</b>, busca: ¿qué se celebra?, ¿cuándo y dónde?, ¿qué tengo que hacer o llevar?, ¿hasta cuándo tengo que contestar?<br>• En un <b>programa o anuncio</b>, no lo leas todo: busca solo los datos que necesitas (día, hora, precio, lugar, qué hay que llevar). Las abreviaturas ayudan: <i>Mo–Fr</i> = de lunes a viernes, <i>€</i> = euros, <i>Anmeldung</i> = inscripción."
        },
        {
          type: "reading",
          title: "Eine E-Mail von Jonas",
          de: "Liebe Marta,\nwie geht es dir? Ich hoffe, du hast deine Prüfung gut geschafft!\nAm Samstag, den 14. Juni, werde ich 30 – und das möchte ich feiern! Ich mache eine Grillparty in meinem Garten. Die Party beginnt um 18 Uhr. Kommst du auch? Du kannst gern deinen Freund mitbringen.\nIch kaufe das Fleisch und die Getränke. Kannst du vielleicht einen Salat oder einen Kuchen mitbringen? Das wäre toll!\nWenn es regnet, feiern wir im Keller. Dort ist genug Platz für alle.\nMein Haus ist leicht zu finden: Du fährst mit der Straßenbahn Nummer 4 bis zur Haltestelle „Rosenplatz“. Mein Haus steht direkt gegenüber der Apotheke.\nBitte schreib mir bis Mittwoch, ob du kommen kannst.\nLiebe Grüße\nJonas",
          es: "Querida Marta:\n¿Qué tal estás? ¡Espero que hayas aprobado bien tu examen!\nEl sábado 14 de junio cumplo 30 años, ¡y quiero celebrarlo! Hago una barbacoa en mi jardín. La fiesta empieza a las 18 h. ¿Vienes tú también? Puedes traer a tu novio, si quieres.\nYo compro la carne y las bebidas. ¿Podrías traer una ensalada o un pastel? ¡Sería genial!\nSi llueve, lo celebramos en el sótano. Allí hay sitio suficiente para todos.\nMi casa es fácil de encontrar: coges el tranvía número 4 hasta la parada «Rosenplatz». Mi casa está justo enfrente de la farmacia.\nPor favor, escríbeme antes del miércoles para decirme si puedes venir.\nUn abrazo,\nJonas"
        },
        {
          type: "reading",
          title: "Volkshochschule Neustadt – Kurse im Herbst",
          de: "1) Spanisch für Anfänger\nmontags, 18:00–19:30 Uhr, Raum 12. Für Teilnehmer ohne Vorkenntnisse. 10 Termine, 85 €.\n\n2) Kochen aus aller Welt\ndonnerstags, 18:30–21:30 Uhr, in der Schulküche. Bitte eine Schürze mitbringen. Lebensmittel: 10 € pro Abend extra.\n\n3) Yoga am Morgen\ndienstags und freitags, 7:00–8:00 Uhr, in der Turnhalle. Bitte eine Matte mitbringen. 12 Termine, 60 €.\n\n4) Fotografieren mit dem Handy\nsamstags, 10:00–13:00 Uhr, 3 Termine, 45 €. Treffpunkt: vor dem Rathaus.\n\nAnmeldung: online unter www.vhs-neustadt.de oder im Büro (Mo–Fr, 9–12 Uhr). Schüler und Studenten bekommen 20 % Ermäßigung.",
          es: "1) Español para principiantes\nlos lunes, de 18:00 a 19:30, aula 12. Para participantes sin conocimientos previos. 10 sesiones, 85 €.\n\n2) Cocina del mundo\nlos jueves, de 18:30 a 21:30, en la cocina de la escuela. Traed un delantal, por favor. Alimentos: 10 € por noche aparte.\n\n3) Yoga por la mañana\nlos martes y viernes, de 7:00 a 8:00, en el gimnasio. Traed una esterilla, por favor. 12 sesiones, 60 €.\n\n4) Fotografía con el móvil\nlos sábados, de 10:00 a 13:00, 3 sesiones, 45 €. Punto de encuentro: delante del ayuntamiento.\n\nInscripción: online en www.vhs-neustadt.de o en la oficina (de lunes a viernes, de 9 a 12 h). Los alumnos y estudiantes tienen un 20 % de descuento."
        }
      ],
      vocab: [
        { de: "feiern", es: "celebrar" },
        { de: "die Grillparty, -s", es: "la barbacoa (fiesta)" },
        { de: "mitbringen", es: "traer (consigo)" },
        { de: "das Getränk, -e", es: "la bebida" },
        { de: "der Keller, -", es: "el sótano" },
        { de: "die Straßenbahn, -en", es: "el tranvía" },
        { de: "die Vorkenntnisse (Pl.)", es: "los conocimientos previos" },
        { de: "der Termin, -e", es: "la sesión; la cita" },
        { de: "die Schürze, -n", es: "el delantal" },
        { de: "die Turnhalle, -n", es: "el gimnasio (de un colegio)" },
        { de: "die Anmeldung, -en", es: "la inscripción" },
        { de: "die Ermäßigung, -en", es: "el descuento" },
        { de: "der Treffpunkt, -e", es: "el punto de encuentro" }
      ],
      exercises: [
        { type: "tf", q: "Jonas feiert seinen Geburtstag am Sonntag.", answer: false, explain: "Falso: «Am <b>Samstag</b>, den 14. Juni, werde ich 30.»" },
        { type: "tf", q: "Marta soll die Getränke mitbringen.", answer: false, explain: "Falso: Jonas compra la carne y las bebidas. Marta puede traer una ensalada o un pastel." },
        { type: "tf", q: "Wenn das Wetter schlecht ist, feiern sie im Keller.", answer: true, explain: "Correcto: «Wenn es regnet, feiern wir im Keller.»" },
        { type: "mc", q: "Wo wohnt Jonas?", options: ["Neben der Haltestelle", "Hinter dem Rosenplatz", "Gegenüber der Apotheke", "Über der Apotheke"], answer: 2, explain: "«Mein Haus steht direkt <b>gegenüber der Apotheke</b>.»" },
        { type: "mc", q: "Bis wann soll Marta antworten?", options: ["Bis Samstag", "Bis Mittwoch", "Bis zum 14. Juni", "Bis Montag"], answer: 1, explain: "«Bitte schreib mir <b>bis Mittwoch</b>, ob du kommen kannst.»" },
        { type: "match", q: "¿Qué curso es el mejor para cada persona? Relaciona.", pairs: [["Sie möchten vor der Arbeit Sport machen.", "Kurs 3: Yoga am Morgen"], ["Sie fahren nächstes Jahr nach Madrid und können noch kein Wort Spanisch.", "Kurs 1: Spanisch für Anfänger"], ["Sie probieren gern neue Rezepte aus.", "Kurs 2: Kochen aus aller Welt"], ["Sie haben nur am Wochenende Zeit.", "Kurs 4: Fotografieren mit dem Handy"]] },
        { type: "mc", q: "Was muss man zum Kochkurs mitbringen?", options: ["Eine Matte", "Ein Handy", "Lebensmittel", "Eine Schürze"], answer: 3, explain: "«Bitte eine <b>Schürze</b> mitbringen.» Los alimentos se pagan aparte (10 €)." },
        { type: "tf", q: "Man kann sich nur im Büro anmelden.", answer: false, explain: "Falso: «Anmeldung: <b>online</b> unter www.vhs-neustadt.de <b>oder</b> im Büro.»" },
        { type: "mc", q: "Wer bekommt eine Ermäßigung?", options: ["Schüler und Studenten", "Alle Teilnehmer", "Nur Rentner", "Teilnehmer ohne Vorkenntnisse"], answer: 0, explain: "«<b>Schüler und Studenten</b> bekommen 20 % Ermäßigung.»" }
      ]
    },
    // ───────────────────────── LISTENING 1 ─────────────────────────
    {
      id: "a2-1-l01",
      section: "listening",
      title: "Mensajes en el contestador",
      summary: "Entiende mensajes de voz: quién llama, por qué y qué tienes que hacer.",
      theory: [
        {
          type: "text",
          title: "Estrategia: mensajes de voz",
          html: "En los mensajes del contestador (Goethe A2 Hören Teil 1) casi siempre hay que entender <b>datos concretos</b>: una hora, un día, un lugar, un motivo.<br><br>• Antes de escuchar, lee la pregunta y piensa qué tipo de dato buscas (¿una hora?, ¿un lugar?).<br>• Al principio la persona dice <b>quién es</b>: <i>Hallo, hier ist…</i> / <i>Hier ist die Praxis…</i><br>• Presta atención a palabras como <b>leider</b> (por desgracia), <b>weil</b>, <b>deshalb</b>, <b>aber</b>: suelen anunciar un cambio o un motivo.<br>• Al final aparece lo que <b>tienes que hacer</b>: <i>Ruf mich zurück</i>, <i>Kannst du mich abholen?</i>"
        },
        {
          type: "audio",
          title: "Mensaje 1: Sabine",
          text: "Hallo Tim, hier ist Sabine. Ich wollte dir nur sagen: Ich kann heute leider nicht zum Training kommen, weil ich arbeiten muss. Mein Chef ist krank und ich muss bis 20 Uhr im Büro bleiben. Können wir am Donnerstag zusammen gehen? Ruf mich bitte zurück. Tschüs!",
          es: "Hola, Tim, soy Sabine. Solo quería decirte que hoy, por desgracia, no puedo ir al entrenamiento porque tengo que trabajar. Mi jefe está enfermo y tengo que quedarme en la oficina hasta las 20 h. ¿Podemos ir juntos el jueves? Llámame, por favor. ¡Adiós!"
        },
        {
          type: "audio",
          title: "Mensaje 2: la consulta del médico",
          text: "Guten Tag, Frau Becker, hier ist die Praxis Dr. Hoffmann. Ihr Termin am Dienstag um 10 Uhr muss leider ausfallen. Der Doktor ist an diesem Tag nicht in der Praxis. Wir haben einen neuen Termin für Sie: Mittwoch um 15:30 Uhr. Wenn der Termin nicht passt, rufen Sie uns bitte an. Unsere Nummer ist 089 34 56 78. Vielen Dank und auf Wiederhören!",
          es: "Buenos días, señora Becker, le llamamos de la consulta del Dr. Hoffmann. Su cita del martes a las 10 h, por desgracia, se tiene que anular. El doctor no está en la consulta ese día. Tenemos una nueva cita para usted: el miércoles a las 15:30. Si la cita no le viene bien, llámenos, por favor. Nuestro número es el 089 34 56 78. ¡Muchas gracias y hasta luego!"
        },
        {
          type: "audio",
          title: "Mensaje 3: Lisa",
          text: "Hallo Papa, ich bin’s, Lisa. Ich bin gerade am Bahnhof in Köln. Mein Zug hat eine Stunde Verspätung, deshalb komme ich erst um halb neun an. Kannst du mich vom Bahnhof abholen? Ich habe einen großen Koffer dabei. Bis später!",
          es: "Hola, papá, soy yo, Lisa. Estoy ahora en la estación de Colonia. Mi tren lleva una hora de retraso, por eso no llego hasta las ocho y media. ¿Puedes recogerme en la estación? Llevo una maleta grande. ¡Hasta luego!"
        }
      ],
      vocab: [
        { de: "Hier ist …", es: "Soy … (al teléfono)" },
        { de: "das Training", es: "el entrenamiento" },
        { de: "zurückrufen", es: "devolver la llamada" },
        { de: "die Praxis, Praxen", es: "la consulta (médica)" },
        { de: "ausfallen (fällt aus)", es: "anularse, suspenderse" },
        { de: "Auf Wiederhören!", es: "¡Adiós! (al teléfono)" },
        { de: "die Verspätung, -en", es: "el retraso" },
        { de: "erst", es: "no antes de, solo (tiempo)" },
        { de: "abholen", es: "recoger, ir a buscar" },
        { de: "der Koffer, -", es: "la maleta" },
        { de: "fertig", es: "listo, terminado" },
        { de: "geöffnet haben", es: "estar abierto" }
      ],
      exercises: [
        { type: "mc", audio: "Hallo Tim, hier ist Sabine. Ich wollte dir nur sagen: Ich kann heute leider nicht zum Training kommen, weil ich arbeiten muss. Mein Chef ist krank und ich muss bis 20 Uhr im Büro bleiben. Können wir am Donnerstag zusammen gehen? Ruf mich bitte zurück. Tschüs!", q: "Warum kann Sabine heute nicht zum Training kommen?", options: ["Sie ist krank.", "Sie muss arbeiten.", "Sie hat keine Lust.", "Ihr Chef hat Geburtstag."], answer: 1, explain: "«…weil ich <b>arbeiten muss</b>. Mein Chef ist krank…» El enfermo es el jefe, no ella." },
        { type: "tf", audio: "Hallo Tim, hier ist Sabine. Ich wollte dir nur sagen: Ich kann heute leider nicht zum Training kommen, weil ich arbeiten muss. Mein Chef ist krank und ich muss bis 20 Uhr im Büro bleiben. Können wir am Donnerstag zusammen gehen? Ruf mich bitte zurück. Tschüs!", q: "Sabine möchte am Donnerstag mit Tim zum Training gehen.", answer: true, explain: "Correcto: «Können wir am <b>Donnerstag</b> zusammen gehen?»" },
        { type: "mc", audio: "Guten Tag, Frau Becker, hier ist die Praxis Dr. Hoffmann. Ihr Termin am Dienstag um 10 Uhr muss leider ausfallen. Der Doktor ist an diesem Tag nicht in der Praxis. Wir haben einen neuen Termin für Sie: Mittwoch um 15:30 Uhr. Wenn der Termin nicht passt, rufen Sie uns bitte an. Unsere Nummer ist 089 34 56 78. Vielen Dank und auf Wiederhören!", q: "Wann ist der neue Termin von Frau Becker?", options: ["Am Dienstag um 10 Uhr", "Am Mittwoch um 10:30 Uhr", "Am Mittwoch um 15:30 Uhr", "Am Donnerstag um 15:30 Uhr"], answer: 2, explain: "«Wir haben einen neuen Termin für Sie: <b>Mittwoch um 15:30 Uhr</b>.» El martes a las 10 era la cita anulada." },
        { type: "tf", audio: "Guten Tag, Frau Becker, hier ist die Praxis Dr. Hoffmann. Ihr Termin am Dienstag um 10 Uhr muss leider ausfallen. Der Doktor ist an diesem Tag nicht in der Praxis. Wir haben einen neuen Termin für Sie: Mittwoch um 15:30 Uhr. Wenn der Termin nicht passt, rufen Sie uns bitte an. Unsere Nummer ist 089 34 56 78. Vielen Dank und auf Wiederhören!", q: "Frau Becker muss nur anrufen, wenn der neue Termin nicht passt.", answer: true, explain: "Correcto: «<b>Wenn</b> der Termin nicht passt, rufen Sie uns bitte an.»" },
        { type: "mc", audio: "Hallo Papa, ich bin’s, Lisa. Ich bin gerade am Bahnhof in Köln. Mein Zug hat eine Stunde Verspätung, deshalb komme ich erst um halb neun an. Kannst du mich vom Bahnhof abholen? Ich habe einen großen Koffer dabei. Bis später!", q: "Wann kommt Lisa an?", options: ["Um 9:30 Uhr", "Um 7:30 Uhr", "In einer Stunde", "Um 8:30 Uhr"], answer: 3, explain: "«…deshalb komme ich erst um <b>halb neun</b> an.» halb neun = las ocho y media (8:30)." },
        { type: "tf", audio: "Hallo Papa, ich bin’s, Lisa. Ich bin gerade am Bahnhof in Köln. Mein Zug hat eine Stunde Verspätung, deshalb komme ich erst um halb neun an. Kannst du mich vom Bahnhof abholen? Ich habe einen großen Koffer dabei. Bis später!", q: "Lisa möchte mit dem Taxi nach Hause fahren.", answer: false, explain: "Falso: le pide a su padre que la recoja: «Kannst du mich vom Bahnhof <b>abholen</b>?»" },
        { type: "mc", audio: "Hallo Frau Wagner, hier ist Klaus Meier vom Fahrradladen. Ihr Fahrrad ist fertig. Sie können es morgen ab 9 Uhr abholen. Wir haben bis 18 Uhr geöffnet. Bis morgen!", q: "Ab wann kann Frau Wagner ihr Fahrrad abholen?", options: ["Heute bis 18 Uhr", "Morgen ab 9 Uhr", "Morgen ab 18 Uhr", "Heute ab 9 Uhr"], answer: 1, explain: "«Sie können es <b>morgen ab 9 Uhr</b> abholen.» Las 18 h es la hora de cierre." },
        { type: "dictation", audio: "Ruf mich bitte zurück." },
        { type: "dictation", audio: "Mein Zug hat eine Stunde Verspätung." }
      ]
    },
    // ───────────────────────── LISTENING 2 ─────────────────────────
    {
      id: "a2-1-l02",
      section: "listening",
      title: "El fin de semana y cómo llegar al museo",
      summary: "Entiende una conversación sobre el fin de semana y unas indicaciones en la ciudad.",
      theory: [
        {
          type: "text",
          title: "Estrategia: conversaciones e indicaciones",
          html: "• En una conversación sobre el pasado, fíjate en <b>quién</b> hizo <b>qué</b>: escucha los nombres y los pronombres (ich, du, wir) y los participios.<br>• En las indicaciones hay pocas palabras clave: <b>geradeaus</b> (todo recto), <b>links</b> (a la izquierda), <b>rechts</b> (a la derecha), <b>bis zur Kreuzung / Ampel</b> (hasta el cruce / el semáforo), <b>über die Brücke</b> (por el puente).<br>• Para saber dónde está un edificio, escucha las <b>preposiciones con dativo</b>: <i>neben der Kirche, gegenüber dem Park, zwischen…</i><br>• Si puedes, dibuja un pequeño plano mientras escuchas."
        },
        {
          type: "audio",
          title: "Diálogo 1: ¿Qué tal el fin de semana?",
          lines: [
            { s: "Mia", de: "Hallo Ben! Wie war dein Wochenende?" },
            { s: "Ben", de: "Super! Ich war mit meinem Bruder in den Bergen. Wir sind am Samstag sehr früh losgefahren und sind fünf Stunden gewandert." },
            { s: "Mia", de: "Fünf Stunden? Wow! Warst du nicht müde?" },
            { s: "Ben", de: "Doch, sehr! Am Abend bin ich schon um neun Uhr eingeschlafen. Und du? Was hast du gemacht?" },
            { s: "Mia", de: "Ich hatte nicht so viel Glück. Ich wollte eigentlich ins Schwimmbad gehen, aber ich musste für meine Prüfung lernen." },
            { s: "Ben", de: "Oh, schade. Und am Sonntag?" },
            { s: "Mia", de: "Am Sonntag hat mich meine Oma besucht. Wir haben zusammen einen Apfelkuchen gebacken. Das war sehr schön." }
          ],
          es: "Mia: ¡Hola, Ben! ¿Qué tal tu fin de semana?\nBen: ¡Genial! Estuve con mi hermano en la montaña. El sábado salimos muy temprano y caminamos cinco horas.\nMia: ¿Cinco horas? ¡Guau! ¿No estabas cansado?\nBen: ¡Sí, mucho! Por la noche ya me dormí a las nueve. ¿Y tú? ¿Qué hiciste?\nMia: Yo no tuve tanta suerte. En realidad quería ir a la piscina, pero tuve que estudiar para mi examen.\nBen: Oh, qué pena. ¿Y el domingo?\nMia: El domingo me visitó mi abuela. Hicimos juntas una tarta de manzana. Fue muy bonito."
        },
        {
          type: "audio",
          title: "Diálogo 2: ¿Cómo llego al museo?",
          lines: [
            { s: "Tourist", de: "Entschuldigung, wie komme ich zum Stadtmuseum?" },
            { s: "Passantin", de: "Zum Stadtmuseum? Das ist nicht weit. Gehen Sie hier geradeaus bis zur Kreuzung. Dann gehen Sie links in die Bahnhofstraße." },
            { s: "Tourist", de: "Links in die Bahnhofstraße, okay." },
            { s: "Passantin", de: "Genau. Gehen Sie über die Brücke, dann sehen Sie auf der rechten Seite eine Kirche. Das Museum ist direkt neben der Kirche, zwischen der Kirche und einem großen Hotel." },
            { s: "Tourist", de: "Neben der Kirche. Gibt es dort auch ein Café?" },
            { s: "Passantin", de: "Ja, im Museum gibt es ein Café, im Erdgeschoss. Und vor dem Museum ist eine Bushaltestelle." },
            { s: "Tourist", de: "Vielen Dank!" },
            { s: "Passantin", de: "Gern geschehen." }
          ],
          es: "Turista: Perdone, ¿cómo llego al Museo de la Ciudad?\nTranseúnte: ¿Al Museo de la Ciudad? No está lejos. Siga todo recto hasta el cruce. Luego gire a la izquierda por la Bahnhofstraße.\nTurista: A la izquierda por la Bahnhofstraße, vale.\nTranseúnte: Exacto. Cruce el puente y verá a la derecha una iglesia. El museo está justo al lado de la iglesia, entre la iglesia y un hotel grande.\nTurista: Al lado de la iglesia. ¿Hay allí también una cafetería?\nTranseúnte: Sí, en el museo hay una cafetería, en la planta baja. Y delante del museo hay una parada de autobús.\nTurista: ¡Muchas gracias!\nTranseúnte: De nada."
        }
      ],
      vocab: [
        { de: "die Berge (Pl.)", es: "la montaña (las montañas)" },
        { de: "losfahren (ist losgefahren)", es: "salir, ponerse en marcha" },
        { de: "wandern (ist gewandert)", es: "hacer senderismo, caminar" },
        { de: "das Glück", es: "la suerte" },
        { de: "eigentlich", es: "en realidad" },
        { de: "das Schwimmbad, -bäder", es: "la piscina" },
        { de: "backen (hat gebacken)", es: "hornear, hacer (un pastel)" },
        { de: "geradeaus", es: "todo recto" },
        { de: "links / rechts", es: "a la izquierda / a la derecha" },
        { de: "die Kreuzung, -en", es: "el cruce" },
        { de: "die Brücke, -n", es: "el puente" },
        { de: "das Erdgeschoss", es: "la planta baja" },
        { de: "Gern geschehen.", es: "De nada." }
      ],
      exercises: [
        { type: "mc", lines: [{ s: "Mia", de: "Hallo Ben! Wie war dein Wochenende?" }, { s: "Ben", de: "Super! Ich war mit meinem Bruder in den Bergen. Wir sind am Samstag sehr früh losgefahren und sind fünf Stunden gewandert." }], q: "Was hat Ben am Samstag gemacht?", options: ["Er ist mit seinem Bruder gewandert.", "Er ist ins Schwimmbad gegangen.", "Er hat für eine Prüfung gelernt.", "Er hat seine Oma besucht."], answer: 0, explain: "«Ich war mit meinem Bruder in den Bergen … und sind fünf Stunden <b>gewandert</b>.»" },
        { type: "tf", lines: [{ s: "Mia", de: "Fünf Stunden? Wow! Warst du nicht müde?" }, { s: "Ben", de: "Doch, sehr! Am Abend bin ich schon um neun Uhr eingeschlafen." }], q: "Ben war am Abend sehr müde.", answer: true, explain: "Correcto: «Doch, sehr! … bin ich schon um neun Uhr eingeschlafen.» «Doch» responde «sí» a una pregunta negativa." },
        { type: "mc", lines: [{ s: "Ben", de: "Und du? Was hast du gemacht?" }, { s: "Mia", de: "Ich hatte nicht so viel Glück. Ich wollte eigentlich ins Schwimmbad gehen, aber ich musste für meine Prüfung lernen." }], q: "Warum ist Mia nicht ins Schwimmbad gegangen?", options: ["Das Schwimmbad war geschlossen.", "Das Wetter war schlecht.", "Sie musste lernen.", "Sie war krank."], answer: 2, explain: "«…aber ich <b>musste</b> für meine Prüfung <b>lernen</b>.»" },
        { type: "tf", lines: [{ s: "Ben", de: "Oh, schade. Und am Sonntag?" }, { s: "Mia", de: "Am Sonntag hat mich meine Oma besucht. Wir haben zusammen einen Apfelkuchen gebacken. Das war sehr schön." }], q: "Am Sonntag hat Mia ihre Oma besucht.", answer: false, explain: "Falso: fue al revés. «Am Sonntag hat <b>mich</b> meine Oma besucht» = la abuela la visitó a ella (mich = acusativo, la abuela es el sujeto)." },
        { type: "mc", lines: [{ s: "Tourist", de: "Entschuldigung, wie komme ich zum Stadtmuseum?" }, { s: "Passantin", de: "Gehen Sie hier geradeaus bis zur Kreuzung. Dann gehen Sie links in die Bahnhofstraße." }], q: "Wohin muss der Tourist an der Kreuzung gehen?", options: ["Nach rechts", "Geradeaus", "Zurück", "Nach links"], answer: 3, explain: "«Dann gehen Sie <b>links</b> in die Bahnhofstraße.»" },
        { type: "mc", lines: [{ s: "Passantin", de: "Gehen Sie über die Brücke, dann sehen Sie auf der rechten Seite eine Kirche. Das Museum ist direkt neben der Kirche, zwischen der Kirche und einem großen Hotel." }], q: "Wo ist das Museum?", options: ["Hinter der Kirche", "Zwischen der Kirche und einem Hotel", "Gegenüber dem Hotel", "Unter der Brücke"], answer: 1, explain: "«…direkt neben der Kirche, <b>zwischen der Kirche und einem großen Hotel</b>.»" },
        { type: "tf", lines: [{ s: "Tourist", de: "Gibt es dort auch ein Café?" }, { s: "Passantin", de: "Ja, im Museum gibt es ein Café, im Erdgeschoss. Und vor dem Museum ist eine Bushaltestelle." }], q: "Das Café ist neben dem Museum.", answer: false, explain: "Falso: «<b>im</b> Museum gibt es ein Café, im Erdgeschoss». Delante del museo hay una parada de autobús." },
        { type: "dictation", audio: "Gehen Sie hier geradeaus bis zur Kreuzung." },
        { type: "dictation", audio: "Das Museum ist direkt neben der Kirche." }
      ]
    },
    // ───────────────────────── WRITING 1 ─────────────────────────
    {
      id: "a2-1-w01",
      section: "writing",
      title: "Un correo informal: contar lo que has hecho",
      summary: "Escribe a un amigo sobre tu fin de semana o un viaje usando el Perfekt y el Präteritum.",
      theory: [
        {
          type: "text",
          title: "La estructura de un correo informal",
          html: "En el Goethe A2 (Schreiben) escribes mensajes cortos a amigos o conocidos. Un buen correo informal tiene cinco partes:<br><br>1. <b>Saludo</b>: <i>Liebe Anna, / Lieber Tom, / Hallo Lukas,</i> (después de la coma, se sigue en <b>minúscula</b>).<br>2. <b>Introducción</b>: <i>wie geht es dir? / Danke für deine E-Mail!</i><br>3. <b>Contenido</b>: lo que has hecho, en <b>Perfekt</b> (y <i>war, hatte, konnte…</i> en Präteritum), ordenado con <b>zuerst, dann, danach, am Ende</b>.<br>4. <b>Pregunta o propuesta</b>: <i>Und du? Was hast du gemacht? / Wollen wir uns bald treffen?</i><br>5. <b>Despedida</b>: <i>Liebe Grüße / Viele Grüße / Bis bald</i> + tu nombre."
        },
        {
          type: "table",
          title: "Estructuras útiles",
          headers: ["Para…", "Alemán", "Español"],
          rows: [
            ["saludar", "Lieber Paul, / Liebe Eva, / Hallo Mia,", "Querido Paul: / Querida Eva: / Hola, Mia:"],
            ["empezar", "Wie geht es dir? Mir geht es gut.", "¿Qué tal? Yo estoy bien."],
            ["decir dónde estuviste", "Letztes Wochenende war ich in …", "El fin de semana pasado estuve en …"],
            ["ordenar", "Zuerst … Dann … Danach … Am Ende …", "Primero … Luego … Después … Al final …"],
            ["valorar", "Es war toll / langweilig. Die Stadt hat mir (sehr) gut gefallen.", "Fue genial / aburrido. La ciudad me gustó (mucho)."],
            ["preguntar", "Und du? Was hast du am Wochenende gemacht?", "¿Y tú? ¿Qué hiciste el fin de semana?"],
            ["despedirse", "Liebe Grüße / Viele Grüße / Bis bald!", "Un abrazo / Saludos / ¡Hasta pronto!"]
          ]
        },
        {
          type: "examples",
          title: "Frases modelo",
          items: [
            { de: "Letzten Samstag <b>bin</b> ich mit meinen Freunden an den See <b>gefahren</b>.", es: "El sábado pasado fui con mis amigos al lago." },
            { de: "<b>Zuerst</b> haben wir gefrühstückt, <b>dann</b> sind wir geschwommen.", es: "Primero desayunamos y luego nos bañamos.", note: "Tras zuerst / dann, el verbo va en posición 2" },
            { de: "<b>Danach</b> haben wir im Restaurant Fisch gegessen.", es: "Después comimos pescado en el restaurante." },
            { de: "Das Wetter <b>war</b> fantastisch, es <b>war</b> 30 Grad warm!", es: "El tiempo fue fantástico, ¡hacía 30 grados!" },
            { de: "Leider <b>hatte</b> ich am Sonntag keine Zeit, <b>weil</b> ich arbeiten <b>musste</b>.", es: "Por desgracia, el domingo no tuve tiempo porque tuve que trabajar." },
            { de: "Der Ausflug hat <b>mir</b> sehr gut <b>gefallen</b>.", es: "La excursión me gustó mucho." },
            { de: "Und wie war dein Wochenende? Schreib mir bald!", es: "¿Y qué tal tu fin de semana? ¡Escríbeme pronto!" }
          ]
        },
        {
          type: "tip",
          title: "Consejos para el examen",
          html: "• Responde a <b>todos</b> los puntos de la tarea: cada punto da puntos.<br>• Escribe 2–3 frases por punto, no más; mejor frases sencillas y correctas.<br>• Usa conectores (<i>und, aber, denn, weil, deshalb, dann</i>): hacen el texto más natural y suben la nota.<br>• Revisa al final: ¿el verbo está en posición 2? ¿el participio, al final? ¿los sustantivos con mayúscula?"
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• ✗ <i>Lieber Anna</i> → ✓ <i>Lieb<b>e</b> Anna</i> (mujer) / <i>Lieb<b>er</b> Tom</i> (hombre).<br>• ✗ <i>Liebe Anna, Wie geht es dir?</i> → ✓ <i>Liebe Anna,<br><b>w</b>ie geht es dir?</i> (minúscula tras la coma).<br>• ✗ <i>Dann wir sind gegangen.</i> → ✓ <i>Dann <b>sind wir</b> gegangen.</i> (inversión)<br>• No mezcles <i>du</i> y <i>Sie</i> en el mismo correo."
        }
      ],
      vocab: [
        { de: "Liebe … / Lieber …", es: "Querida … / Querido …" },
        { de: "Liebe Grüße", es: "Un abrazo / Saludos cariñosos" },
        { de: "zuerst", es: "primero" },
        { de: "dann", es: "luego, entonces" },
        { de: "danach", es: "después" },
        { de: "am Ende", es: "al final" },
        { de: "der Ausflug, -flüge", es: "la excursión" },
        { de: "der See, -n", es: "el lago" },
        { de: "besichtigen", es: "visitar (monumentos)" },
        { de: "Schreib mir bald!", es: "¡Escríbeme pronto!" }
      ],
      exercises: [
        { type: "fill", q: "___ Anna, vielen Dank für deine E-Mail!", answers: ["Liebe"], explain: "Para una mujer: <b>Liebe</b> Anna. Para un hombre: Lieber Tom." },
        { type: "order", q: "Ordena: «Primero fuimos al museo.»", words: ["Zuerst", "sind", "wir", "ins", "Museum", "gegangen"], answers: ["Wir sind zuerst ins Museum gegangen"], explain: "«Zuerst» en posición 1 → verbo (sind) en posición 2 y sujeto detrás. Participio al final." },
        { type: "translate", q: "Después fuimos a un restaurante.", answers: ["Danach sind wir in ein Restaurant gegangen.", "Dann sind wir in ein Restaurant gegangen.", "Danach sind wir ins Restaurant gegangen.", "Dann sind wir ins Restaurant gegangen."], explain: "Danach/Dann + verbo (sind) + sujeto (wir). gehen → sein + gegangen. Dirección → in + acusativo." },
        { type: "fill", q: "Das Wetter ___ leider schlecht, deshalb sind wir ins Kino gegangen. (sein)", answers: ["war"], explain: "Pasado de «sein»: das Wetter <b>war</b>." },
        { type: "fill", q: "Die Stadt hat ___ sehr gut gefallen. (a mí)", answers: ["mir"], explain: "«gefallen» + dativo: <b>mir</b>." },
        {
          type: "write",
          prompt: "Escribe un correo a tu amigo Lukas (unas 50 palabras). Cuéntale: dónde estuviste el fin de semana pasado y con quién; qué hiciste (al menos dos actividades); qué te gustó. Hazle también una pregunta sobre su fin de semana.",
          minWords: 40,
          checklist: [
            { label: "Saludo informal (Lieber Lukas / Hallo Lukas)",             keywords: ["lieber", "hallo"] },
            { label: "Dónde estuviste (war / bin … gefahren)", keywords: ["war", "gefahren", "gewesen", "geflogen"] },
            { label: "Actividades en Perfekt", keywords: ["gemacht", "gegessen", "gesehen", "besucht", "besichtigt", "gegangen", "getrunken", "gespielt"] },
            { label: "Orden de las acciones (zuerst, dann, danach)", keywords: ["zuerst", "dann", "danach", "am ende"] },
            { label: "Opinión (gefallen, toll, schön…)", keywords: ["gefallen", "toll", "schön", "super", "prima", "interessant"] },
            { label: "Pregunta a Lukas", keywords: ["und du", "was hast du", "wie war"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruss", "bis bald", "tschüs"] }
          ],
          model: "Lieber Lukas,\nwie geht es dir? Letztes Wochenende war ich mit meiner Schwester in München. Wir sind am Samstag mit dem Zug gefahren. Zuerst haben wir die Altstadt besichtigt, dann haben wir in einem Biergarten gegessen. Am Sonntag waren wir im Deutschen Museum. Die Stadt hat mir sehr gut gefallen! Und du? Was hast du am Wochenende gemacht?\nLiebe Grüße\nCarmen"
        },
        {
          type: "write",
          prompt: "El sábado no pudiste ir a la fiesta de tu amiga Anna. Escríbele (unas 50 palabras): discúlpate; explica por qué no pudiste ir (usa konnte, musste o war); pregúntale cómo fue la fiesta; propón quedar otro día.",
          minWords: 40,
          checklist: [
            { label: "Saludo (Liebe Anna)", keywords: ["liebe", "hallo"] },
            { label: "Disculpa (Es tut mir leid / Entschuldigung)", keywords: ["leid", "entschuldig"] },
            { label: "Motivo en Präteritum (konnte, musste, war, hatte)", keywords: ["konnte", "musste", "war", "hatte"] },
            { label: "Conector de causa (weil / denn)", keywords: ["weil", "denn"] },
            { label: "Pregunta por la fiesta", keywords: ["wie war", "party", "feier", "fest"] },
            { label: "Propuesta para quedar", keywords: ["zeit", "treffen", "können wir", "wollen wir"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruss", "bis bald"] }
          ],
          model: "Liebe Anna,\nes tut mir sehr leid, aber ich konnte am Samstag nicht zu deiner Party kommen, denn ich war krank. Ich musste den ganzen Tag im Bett bleiben. Wie war die Party? Hast du schöne Geschenke bekommen? Ich möchte dich gern sehen. Hast du nächste Woche Zeit? Dann können wir zusammen einen Kaffee trinken.\nLiebe Grüße\nPablo"
        }
      ]
    },
    // ───────────────────────── WRITING 2 ─────────────────────────
    {
      id: "a2-1-w02",
      section: "writing",
      title: "Responder a una invitación: aceptar o rechazar",
      summary: "Acepta o rechaza una invitación de forma amable y da razones con weil y denn.",
      theory: [
        {
          type: "text",
          title: "Cómo responder a una invitación",
          html: "Cuando alguien te invita (a una fiesta, a cenar, a una excursión), tu respuesta debe tener:<br><br>1. <b>Agradecimiento</b>: <i>Vielen Dank für die Einladung!</i><br>2. <b>Respuesta</b>: <i>Ich komme gern.</i> / <i>Leider kann ich nicht kommen.</i><br>3. <b>Motivo o detalle</b>: con <b>weil</b> (verbo al final) o <b>denn</b> (verbo en posición 2). Si aceptas: qué llevas, a qué hora llegas, una pregunta.<br>4. <b>Cierre</b>: si rechazas, una alternativa (<i>Vielleicht können wir nächste Woche…</i>) y buenos deseos (<i>Viel Spaß!</i>)."
        },
        {
          type: "table",
          title: "Aceptar y rechazar",
          headers: ["Aceptar", "Rechazar"],
          rows: [
            ["Vielen Dank für die Einladung!", "Vielen Dank für die Einladung, aber …"],
            ["Ich komme sehr gern!", "Leider kann ich nicht kommen, weil …"],
            ["Das ist eine tolle Idee!", "Es tut mir leid, ich habe keine Zeit, denn …"],
            ["Soll ich etwas mitbringen?", "Schade! Ich wäre gern gekommen."],
            ["Ich bringe einen Kuchen mit.", "Vielleicht können wir uns nächste Woche treffen?"],
            ["Kann ich meinen Freund mitbringen?", "Ich wünsche dir / euch viel Spaß!"]
          ],
          note: "«Ich wäre gern gekommen» (me habría gustado ir) es una fórmula fija muy útil, aunque todavía no estudiemos el Konjunktiv II."
        },
        {
          type: "examples",
          title: "Dar razones con weil y denn",
          items: [
            { de: "Leider kann ich nicht kommen, <b>weil</b> ich am Samstag arbeiten <b>muss</b>.", es: "Por desgracia no puedo ir porque el sábado tengo que trabajar." },
            { de: "Leider kann ich nicht kommen, <b>denn</b> ich <b>muss</b> am Samstag arbeiten.", es: "Por desgracia no puedo ir, pues el sábado tengo que trabajar." },
            { de: "Ich kann leider nicht, <b>weil</b> meine Eltern zu Besuch <b>kommen</b>.", es: "No puedo, lo siento, porque vienen mis padres de visita." },
            { de: "Ich komme gern, aber erst um acht, <b>weil</b> ich bis halb acht im Büro <b>bin</b>.", es: "Voy encantado, pero no antes de las ocho, porque estoy en la oficina hasta las siete y media." },
            { de: "Ich bringe einen Salat mit, <b>denn</b> ich <b>koche</b> sehr gern.", es: "Llevo una ensalada, porque me encanta cocinar." },
            { de: "<b>Weil</b> ich krank <b>bin</b>, <b>bleibe</b> ich zu Hause.", es: "Como estoy enfermo, me quedo en casa.", note: "Subordinada delante → verbo, verbo" }
          ]
        },
        {
          type: "tip",
          title: "Sé amable",
          html: "En alemán, rechazar una invitación sin motivo suena brusco. Da siempre <b>una razón</b> y, si puedes, <b>propón otra fecha</b>. Palabras como <b>leider</b> (por desgracia), <b>schade</b> (qué pena) o <b>es tut mir leid</b> suavizan la respuesta."
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• ✗ <i>Ich danke dich für die Einladung.</i> → ✓ <i>Ich danke <b>dir</b> für die Einladung.</i> (danken + dativo)<br>• ✗ <i>…, weil ich muss arbeiten.</i> → ✓ <i>…, weil ich arbeiten <b>muss</b>.</i><br>• ✗ <i>Ich komme gern zu deiner Party mit.</i> (si es tu fiesta, no «mitkommen») → ✓ <i>Ich komme gern zu deiner Party.</i><br>• ✗ <i>Ich bringe mit einen Kuchen.</i> → ✓ <i>Ich bringe einen Kuchen <b>mit</b>.</i> (prefijo separable al final)"
        }
      ],
      vocab: [
        { de: "die Einladung, -en", es: "la invitación" },
        { de: "einladen (lädt ein)", es: "invitar" },
        { de: "zusagen", es: "aceptar (una invitación)" },
        { de: "absagen", es: "rechazar, cancelar" },
        { de: "mitbringen", es: "traer, llevar (consigo)" },
        { de: "schade", es: "qué pena" },
        { de: "zu Besuch kommen", es: "venir de visita" },
        { de: "Viel Spaß!", es: "¡Que lo pases bien!" },
        { de: "der Geburtstag, -e", es: "el cumpleaños" },
        { de: "das Abendessen", es: "la cena" }
      ],
      exercises: [
        { type: "fill", q: "Vielen Dank ___ die Einladung!", answers: ["für"], explain: "«gracias por…» = Danke <b>für</b> + acusativo." },
        { type: "order", q: "Ordena: «Por desgracia no puedo ir porque tengo que trabajar.»", words: ["Leider", "kann", "ich", "nicht", "kommen", "weil", "ich", "arbeiten", "muss"], answers: ["Ich kann leider nicht kommen, weil ich arbeiten muss"], explain: "Principal: Leider + kann (posición 2) + ich … kommen. Subordinada: weil … arbeiten <b>muss</b> (modal al final)." },
        { type: "translate", q: "Voy encantado. ¿Llevo algo?", answers: ["Ich komme gern. Soll ich etwas mitbringen?", "Ich komme sehr gern. Soll ich etwas mitbringen?", "Ich komme gerne. Soll ich etwas mitbringen?", "Ich komme gern. Kann ich etwas mitbringen?"], explain: "«ir a casa de alguien que te invita» = <b>kommen</b>. «¿Llevo algo?» = Soll ich etwas <b>mitbringen</b>?" },
        { type: "fill", q: "Ich kann am Freitag nicht kommen, denn ich ___ Besuch von meinen Eltern. (haben)", answers: ["habe"], explain: "Tras <b>denn</b> el orden es normal: ich + <b>habe</b> (posición 2)." },
        { type: "fill", q: "Ich bringe einen Kuchen ___.", answers: ["mit"], explain: "«mitbringen» es separable: el prefijo <b>mit</b> va al final." },
        {
          type: "write",
          prompt: "Responde a la invitación de Jonas (lección de lectura): quiere celebrar su 30 cumpleaños con una barbacoa el sábado a las 18 h. Escribe unas 50 palabras: dale las gracias y felicítalo; di que vas y qué llevas; pregunta si puede venir tu hermana; di a qué hora llegas y por qué (weil/denn).",
          minWords: 40,
          checklist: [
            { label: "Saludo (Lieber Jonas)", keywords: ["lieber", "hallo"] },
            { label: "Agradecimiento por la invitación", keywords: ["dank", "einladung"] },
            { label: "Aceptas (Ich komme gern)", keywords: ["komme gern", "komme sehr gern", "komme gerne", "bin dabei"] },
            { label: "Qué llevas (mitbringen)", keywords: ["mitbringe", "bringe", "salat", "kuchen"] },
            { label: "Pregunta por tu hermana", keywords: ["schwester", "kann meine", "darf meine"] },
            { label: "Hora de llegada con motivo (weil / denn)", keywords: ["weil", "denn"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruss", "bis samstag", "bis bald"] }
          ],
          model: "Lieber Jonas,\nvielen Dank für die Einladung und alles Gute zum Geburtstag! Ich komme sehr gern zu deiner Party. Ich bringe einen Kartoffelsalat mit. Kann meine Schwester auch mitkommen? Sie ist gerade bei mir zu Besuch. Ich komme erst um halb sieben, weil ich bis sechs Uhr arbeiten muss.\nBis Samstag und liebe Grüße\nMarta"
        },
        {
          type: "write",
          prompt: "Tu compañero de trabajo Mark te invita a cenar en su casa el viernes. No puedes ir. Escríbele (unas 50 palabras): agradece la invitación; explica por qué no puedes (weil o denn); di que lo sientes; propón otro día.",
          minWords: 40,
          checklist: [
            { label: "Saludo (Lieber Mark / Hallo Mark)", keywords: ["lieber", "hallo"] },
            { label: "Agradecimiento", keywords: ["dank"] },
            { label: "Rechazo amable (leider / es tut mir leid)", keywords: ["leider", "leid", "schade"] },
            { label: "Motivo con weil o denn", keywords: ["weil", "denn"] },
            { label: "Propuesta de otro día", keywords: ["nächste", "samstag", "sonntag", "montag", "dienstag", "mittwoch", "donnerstag", "andermal", "zeit"] },
            { label: "Despedida", keywords: ["grüß", "gruß", "gruss", "bis bald", "bis morgen"] }
          ],
          model: "Lieber Mark,\nvielen Dank für deine Einladung zum Abendessen! Leider kann ich am Freitag nicht kommen, weil meine Eltern aus Spanien zu Besuch kommen. Ich muss sie am Abend vom Flughafen abholen. Das tut mir wirklich leid! Hast du vielleicht nächste Woche Zeit? Dann koche ich für dich.\nViele Grüße und bis morgen im Büro\nElena"
        }
      ]
    },
    // ───────────────────────── SPEAKING 1 ─────────────────────────
    {
      id: "a2-1-s01",
      section: "speaking",
      title: "Hablar de tu fin de semana y de tus vacaciones",
      summary: "Cuenta qué hiciste, dónde estuviste y qué te pareció, como en el Goethe A2 Sprechen Teil 2.",
      theory: [
        {
          type: "text",
          title: "Cómo contar algo en pasado",
          html: "En la parte 2 del examen oral (Sprechen Teil 2) hablas unos minutos sobre tu vida a partir de una tarjeta con preguntas (Wo? Mit wem? Was? Wie?). Para hacerlo bien:<br><br>• Usa el <b>Perfekt</b> para las acciones (<i>ich habe gemacht, ich bin gefahren</i>) y <b>war / hatte</b> para describir (<i>Es war toll. Ich hatte viel Zeit.</i>).<br>• Ordena con <b>zuerst, dann, danach, am Abend, am Ende</b>.<br>• Da tu opinión: <i>Das hat mir gut gefallen, weil…</i><br>• Habla despacio y con frases cortas: es mejor que frases largas con errores."
        },
        {
          type: "examples",
          title: "Frases útiles",
          items: [
            { de: "Am Wochenende <b>war</b> ich bei meinen Eltern.", es: "El fin de semana estuve en casa de mis padres." },
            { de: "Letzten Sommer <b>bin</b> ich nach Italien <b>geflogen</b>.", es: "El verano pasado volé a Italia." },
            { de: "Ich <b>war</b> zwei Wochen mit meinem Freund in Portugal.", es: "Estuve dos semanas con mi novio en Portugal." },
            { de: "Wir <b>haben</b> in einem Hotel direkt am Strand <b>gewohnt</b>.", es: "Nos alojamos en un hotel justo en la playa." },
            { de: "<b>Zuerst</b> haben wir die Stadt besichtigt, <b>dann</b> sind wir ans Meer gefahren.", es: "Primero visitamos la ciudad, luego fuimos a la playa." },
            { de: "Am Abend <b>sind</b> wir essen <b>gegangen</b>.", es: "Por la noche salimos a cenar." },
            { de: "Das Wetter <b>war</b> super, es hat nicht einmal geregnet.", es: "El tiempo fue estupendo, no llovió ni una vez." },
            { de: "Der Urlaub hat <b>mir</b> sehr gut <b>gefallen</b>, <b>weil</b> die Leute so nett <b>waren</b>.", es: "Las vacaciones me gustaron mucho porque la gente era muy simpática." },
            { de: "Leider <b>hatte</b> ich am Sonntag eine Erkältung.", es: "Por desgracia, el domingo tenía un resfriado." },
            { de: "Und du? Was hast du am Wochenende gemacht?", es: "¿Y tú? ¿Qué hiciste el fin de semana?" }
          ]
        },
        {
          type: "tip",
          title: "Gana tiempo para pensar",
          html: "Si necesitas pensar, usa estas «palabras de relleno»: <i>Also …</i> (Bueno…), <i>Hmm, lass mich überlegen …</i> (Hmm, déjame pensar…), <i>Na ja …</i> (Bueno…). Suenan naturales y evitan silencios largos."
        }
      ],
      vocab: [
        { de: "der Strand, Strände", es: "la playa" },
        { de: "wohnen (hat gewohnt)", es: "vivir, alojarse" },
        { de: "fliegen (ist geflogen)", es: "volar" },
        { de: "essen gehen", es: "salir a comer/cenar" },
        { de: "nett", es: "simpático, amable" },
        { de: "nicht einmal", es: "ni una vez, ni siquiera" },
        { de: "also", es: "bueno, pues" },
        { de: "überlegen", es: "pensar, reflexionar" }
      ],
      exercises: [
        { type: "speak", prompt: "Repite en voz alta:", target: "Am Wochenende war ich mit meiner Familie am Meer." },
        { type: "speak", prompt: "Repite en voz alta:", target: "Zuerst haben wir gefrühstückt, dann sind wir in die Stadt gefahren." },
        { type: "speak", prompt: "Repite en voz alta:", target: "Der Urlaub hat mir sehr gut gefallen." },
        { type: "mc", q: "Tu compañero pregunta: «Wie war dein Urlaub?» ¿Qué respuesta encaja?", options: ["Ich fahre morgen in Urlaub.", "Ja, ich habe Urlaub gern.", "Super! Wir waren zwei Wochen in Griechenland.", "Mein Urlaub ist im August."], answer: 2, explain: "La pregunta es sobre el pasado (<b>war</b>) y pide una valoración: «Super! Wir <b>waren</b>…». Las otras hablan del presente o del futuro." },
        { type: "mc", q: "«Was hast du am Samstag gemacht?» ¿Qué respuesta es correcta?", options: ["Ich bin ins Kino gegangen.", "Ich habe ins Kino gegangen.", "Ich gehe ins Kino gegangen.", "Ich bin ins Kino gehen."], answer: 0, explain: "«gehen» forma el Perfekt con <b>sein</b>: Ich <b>bin</b> ins Kino <b>gegangen</b>." },
        { type: "mc", q: "Quieres decir «El concierto fue aburrido». ¿Qué dices?", options: ["Das Konzert ist langweilig gewesen worden.", "Mir war das Konzert gefallen.", "Das Konzert hatte langweilig.", "Das Konzert war langweilig."], answer: 3, explain: "Para describir en pasado se usa <b>war</b>: Das Konzert <b>war</b> langweilig." },
        {
          type: "speak",
          prompt: "Habla aproximadamente un minuto sobre tu último fin de semana. Di dónde estuviste, con quién, qué hiciste (al menos tres cosas, en orden) y qué te gustó o no te gustó, y por qué.",
          checklist: [
            { label: "Dónde estuviste (war …)", keywords: ["war", "gewesen"] },
            { label: "Con quién (mit …)", keywords: ["mit"] },
            { label: "Acciones en Perfekt", keywords: ["habe", "haben", "bin", "sind"] },
            { label: "Orden (zuerst, dann, danach)", keywords: ["zuerst", "dann", "danach"] },
            { label: "Opinión con motivo (gefallen, weil / denn)", keywords: ["gefallen", "weil", "denn"] }
          ],
          model: "Am Wochenende war ich mit meinem Freund in Toledo. Wir sind am Samstagmorgen mit dem Bus gefahren. Zuerst haben wir die Kathedrale besichtigt. Dann haben wir in einem kleinen Restaurant gegessen. Danach sind wir lange durch die Altstadt gelaufen. Am Abend waren wir sehr müde. Der Ausflug hat mir sehr gut gefallen, weil die Stadt so schön ist. Nur das Wetter war nicht so gut, es war sehr heiß."
        },
        {
          type: "speak",
          prompt: "Tarjeta de examen: «Urlaub». Habla sobre tus últimas vacaciones respondiendo a estas preguntas: Wo? Mit wem? Wie lange? Was hast du gemacht? Wie war das Wetter? Was hat dir (nicht) gefallen?",
          checklist: [
            { label: "Lugar y duración (war … Wochen / Tage)", keywords: ["woche", "tage", "war"] },
            { label: "Compañía (mit …)", keywords: ["mit"] },
            { label: "Actividades (Perfekt)", keywords: ["gemacht", "besichtigt", "gegangen", "gefahren", "geschwommen", "gegessen", "besucht"] },
            { label: "El tiempo (das Wetter war …)", keywords: ["wetter", "sonne", "regen", "warm", "heiß", "kalt"] },
            { label: "Opinión (gefallen)", keywords: ["gefallen", "toll", "schön", "super"] }
          ],
          model: "Letzten Sommer war ich zwei Wochen mit meiner Familie in Galicien. Wir haben in einem Ferienhaus in der Nähe vom Meer gewohnt. Wir sind fast jeden Tag an den Strand gegangen und sind geschwommen. Einmal haben wir einen Ausflug nach Santiago gemacht. Das Wetter war meistens gut, aber manchmal hat es geregnet. Das Essen hat mir besonders gut gefallen, vor allem der Fisch."
        }
      ]
    },
    // ───────────────────────── SPEAKING 2 ─────────────────────────
    {
      id: "a2-1-s02",
      section: "speaking",
      title: "Pedir indicaciones y planificar algo juntos",
      summary: "Pregunta y explica el camino, y organiza una cita con otra persona (Goethe A2 Sprechen Teil 3).",
      theory: [
        {
          type: "text",
          title: "Dos situaciones muy prácticas",
          html: "<b>1. En la calle</b>: para preguntar el camino, empieza con <i>Entschuldigung</i> y usa <b>zu</b> + dativo (<i>zum Bahnhof, zur Post</i>). Para explicar el camino, usa el imperativo formal (<i>Gehen Sie…, Nehmen Sie…</i>) y las preposiciones de lugar (<i>neben der Bank, gegenüber dem Kino</i>).<br><br><b>2. Planificar juntos</b> (Sprechen Teil 3): tú y tu compañero tenéis una agenda con huecos y tenéis que encontrar un momento para hacer algo juntos. Hay que <b>proponer</b>, <b>reaccionar</b> (aceptar o rechazar con un motivo) y <b>llegar a un acuerdo</b>."
        },
        {
          type: "examples",
          title: "Preguntar y explicar el camino",
          items: [
            { de: "Entschuldigung, wie komme ich <b>zum</b> Bahnhof?", es: "Perdone, ¿cómo llego a la estación?" },
            { de: "Entschuldigen Sie, wo ist hier <b>die</b> nächste Apotheke?", es: "Disculpe, ¿dónde está la farmacia más cercana?" },
            { de: "Gehen Sie geradeaus bis <b>zur</b> Ampel.", es: "Siga todo recto hasta el semáforo." },
            { de: "Dann gehen Sie die zweite Straße rechts.", es: "Luego tome la segunda calle a la derecha." },
            { de: "Gehen Sie <b>über die</b> Brücke und dann links.", es: "Cruce el puente y luego a la izquierda.", note: "Dirección → über + acusativo" },
            { de: "Die Post ist <b>neben dem</b> Supermarkt, <b>gegenüber der</b> Kirche.", es: "Correos está al lado del supermercado, enfrente de la iglesia." },
            { de: "Nehmen Sie den Bus Nummer 5 und fahren Sie bis <b>zum</b> Marktplatz.", es: "Coja el autobús número 5 y vaya hasta la plaza del mercado." },
            { de: "Tut mir leid, ich bin nicht von hier.", es: "Lo siento, no soy de aquí." }
          ]
        },
        {
          type: "examples",
          title: "Proponer, reaccionar y ponerse de acuerdo",
          items: [
            { de: "<b>Wollen wir</b> am Samstag zusammen ins Kino gehen?", es: "¿Vamos el sábado juntos al cine?" },
            { de: "<b>Wann hast du Zeit?</b>", es: "¿Cuándo tienes tiempo?" },
            { de: "<b>Wie wäre es mit</b> Freitagabend?", es: "¿Qué te parece el viernes por la noche?" },
            { de: "Am Freitag kann ich leider nicht, <b>weil</b> ich einen Deutschkurs <b>habe</b>.", es: "El viernes no puedo, lo siento, porque tengo clase de alemán." },
            { de: "<b>Passt dir</b> Sonntagnachmittag?", es: "¿Te viene bien el domingo por la tarde?", note: "passen + dativo" },
            { de: "Ja, das passt mir gut. <b>Gute Idee!</b>", es: "Sí, me viene bien. ¡Buena idea!" },
            { de: "Wo <b>treffen wir uns</b>? – Vor dem Kino?", es: "¿Dónde quedamos? – ¿Delante del cine?" },
            { de: "<b>Gut, dann</b> treffen wir uns um drei Uhr vor dem Kino.", es: "Vale, entonces quedamos a las tres delante del cine." }
          ]
        },
        {
          type: "tip",
          title: "Para el examen",
          html: "En el Teil 3 no importa si al final hacéis el plan o no: lo que se evalúa es que <b>propongas</b>, <b>reacciones</b> a las propuestas del otro y des <b>motivos</b>. Usa al menos una vez <b>weil</b> o <b>denn</b> y repite el acuerdo al final: <i>Also, dann am Sonntag um drei. Super!</i>"
        }
      ],
      vocab: [
        { de: "Entschuldigung, wie komme ich …?", es: "Perdone, ¿cómo llego …?" },
        { de: "die Ampel, -n", es: "el semáforo" },
        { de: "die Straße, -n", es: "la calle" },
        { de: "die erste / zweite Straße", es: "la primera / segunda calle" },
        { de: "der Marktplatz", es: "la plaza del mercado" },
        { de: "nächste", es: "el/la más cercano/a; próximo/a" },
        { de: "Wollen wir …?", es: "¿Vamos a …? / ¿Quedamos para …?" },
        { de: "Wie wäre es mit …?", es: "¿Qué tal …? / ¿Qué te parece …?" },
        { de: "sich treffen", es: "quedar, encontrarse" },
        { de: "Gute Idee!", es: "¡Buena idea!" }
      ],
      exercises: [
        { type: "speak", prompt: "Repite en voz alta:", target: "Entschuldigung, wie komme ich zum Bahnhof?" },
        { type: "speak", prompt: "Repite en voz alta:", target: "Gehen Sie geradeaus und dann an der Ampel links." },
        { type: "speak", prompt: "Repite en voz alta:", target: "Wollen wir am Samstag zusammen ins Kino gehen?" },
        { type: "mc", q: "¿Cómo preguntas educadamente por la oficina de correos?", options: ["Wo Post?", "Du, sag mir die Post!", "Entschuldigung, wo ist hier die Post?", "Entschuldigung, wie komme ich nach der Post?"], answer: 2, explain: "«Entschuldigung, wo ist hier die Post?» es educado y correcto. Con «wie komme ich…» se usa <b>zur</b> Post, no «nach der Post»." },
        { type: "mc", q: "Tu compañero dice: «Am Samstag kann ich leider nicht.» ¿Qué respondes para seguir planificando?", options: ["Gut, dann am Samstag.", "Schade. Passt dir vielleicht Sonntag?", "Ich war am Samstag im Kino.", "Ja, ich kann nicht."], answer: 1, explain: "Reaccionas (Schade) y haces una <b>nueva propuesta</b> (Passt dir … Sonntag?). Así sigue la conversación." },
        { type: "mc", q: "¿Qué frase describe correctamente dónde está el café?", options: ["Das Café ist gegenüber das Rathaus.", "Das Café ist gegenüber den Rathaus.", "Das Café ist gegenüber zum Rathaus.", "Das Café ist gegenüber dem Rathaus."], answer: 3, explain: "«gegenüber» lleva dativo: das Rathaus → gegenüber <b>dem</b> Rathaus." },
        {
          type: "speak",
          prompt: "Un turista te pregunta: «Entschuldigung, wie komme ich zum Rathaus?». Explícale el camino: todo recto hasta el semáforo, luego a la derecha, cruzar el puente; el ayuntamiento está al lado de una iglesia, enfrente de un parque.",
          checklist: [
            { label: "Todo recto hasta el semáforo (geradeaus bis zur Ampel)", keywords: ["geradeaus", "ampel"] },
            { label: "A la derecha (rechts)", keywords: ["rechts"] },
            { label: "Cruzar el puente (über die Brücke)", keywords: ["brücke"] },
            { label: "Al lado de la iglesia (neben der Kirche)", keywords: ["neben der kirche", "neben"] },
            { label: "Enfrente del parque (gegenüber dem Park)", keywords: ["gegenüber"] }
          ],
          model: "Das ist nicht weit. Gehen Sie hier geradeaus bis zur Ampel. Dann gehen Sie rechts. Gehen Sie über die Brücke. Das Rathaus ist neben der Kirche, gegenüber dem Park. Sie können es nicht verfehlen!"
        },
        {
          type: "speak",
          prompt: "Sprechen Teil 3: Tu amiga Julia y tú queréis ir juntas a la piscina este fin de semana. Tu agenda: sábado por la mañana compras, sábado por la tarde libre, domingo comida con tu familia. Habla con Julia: propón un momento, reacciona a una propuesta suya que no te viene bien (da un motivo con weil/denn) y acordad hora y lugar de encuentro.",
          checklist: [
            { label: "Propuesta (Wollen wir … / Wie wäre es mit …?)", keywords: ["wollen wir", "wie wäre", "passt dir", "hast du zeit"] },
            { label: "Rechazo con motivo (weil / denn)", keywords: ["weil", "denn"] },
            { label: "Momento concreto (Samstagnachmittag, um … Uhr)", keywords: ["nachmittag", "uhr"] },
            { label: "Lugar de encuentro (treffen wir uns … vor …)", keywords: ["treffen", "vor dem", "vor der"] },
            { label: "Acuerdo final (Gut / Super / Prima, dann …)", keywords: ["gut", "super", "prima", "okay", "einverstanden"] }
          ],
          model: "Yo: Hallo Julia, wollen wir am Wochenende zusammen ins Schwimmbad gehen?\nJulia: Gern! Hast du am Sonntag Zeit?\nYo: Am Sonntag kann ich leider nicht, weil ich mit meiner Familie essen gehe. Und am Samstagvormittag muss ich einkaufen. Wie wäre es mit Samstagnachmittag?\nJulia: Super, das passt mir gut.\nYo: Treffen wir uns um drei Uhr vor dem Schwimmbad?\nJulia: Okay!\nYo: Gut, dann am Samstag um drei vor dem Schwimmbad. Ich freue mich!"
        },
        { type: "mc", q: "¿Qué frase usas para cerrar el acuerdo al final de la conversación?", options: ["Also, dann treffen wir uns am Samstag um drei.", "Wann hast du Zeit?", "Am Samstag kann ich nicht.", "Wie komme ich zum Schwimmbad?"], answer: 0, explain: "Para cerrar, <b>repite el acuerdo</b>: Also, dann treffen wir uns… Las otras frases sirven para preguntar o rechazar." }
      ]
    },
    // ───────────────────────── MEDIATION 1 ─────────────────────────
    {
      id: "a2-1-m01",
      section: "mediation",
      title: "Hacer de puente: transmitir mensajes entre español y alemán",
      summary: "Transmite lo importante de un mensaje, un aviso o una conversación a otra persona.",
      theory: [
        {
          type: "text",
          title: "¿Qué es mediar?",
          html: "Mediar es <b>ayudar a dos personas que no se entienden</b>: tu madre y la vecina alemana, un amigo español y tu compañero de piso alemán… No es traducir palabra por palabra, sino <b>transmitir el mensaje</b> de forma clara y adecuada a la persona que lo recibe."
        },
        {
          type: "text",
          title: "Estrategias",
          html: "1. <b>Selecciona</b>: ¿qué necesita saber la otra persona? Deja fuera los detalles sin importancia.<br>2. <b>Simplifica</b>: usa frases cortas y vocabulario que conoces. Si no sabes una palabra, explícala con otras (<i>felpudo</i> → <i>vor der Tür</i>).<br>3. <b>Cambia la perspectiva</b>: transmites lo que dice otra persona. En alemán puedes usar <b>sagt, dass…</b> (verbo al final) o <b>fragt, ob…</b>: <i>Meine Mutter sagt, dass sie am Samstag nicht da ist.</i><br>4. <b>Adapta el registro</b>: ¿la persona es amiga (du) o desconocida (Sie)?<br>5. <b>Comprueba</b>: ¿he transmitido todos los datos importantes (día, hora, lugar, petición)?"
        },
        {
          type: "examples",
          title: "Frases útiles para mediar",
          items: [
            { de: "Meine Mutter sagt, <b>dass</b> sie am Samstag nicht zu Hause <b>ist</b>.", es: "Mi madre dice que el sábado no está en casa." },
            { de: "Mein Freund möchte wissen, wann der Zug <b>abfährt</b>.", es: "Mi amigo quiere saber cuándo sale el tren." },
            { de: "Sie fragt, <b>ob</b> Sie ihr helfen <b>können</b>.", es: "Pregunta si usted la puede ayudar.", note: "ob = si (en preguntas indirectas de sí/no); verbo al final, como con dass" },
            { de: "Er bedankt sich für die Einladung.", es: "Da las gracias por la invitación." },
            { de: "Auf dem Schild steht, dass das Museum montags geschlossen ist.", es: "En el cartel pone que el museo cierra los lunes." },
            { de: "Kurz gesagt: Morgen gibt es kein Wasser.", es: "En resumen: mañana no hay agua." }
          ]
        },
        {
          type: "tip",
          title: "Lo esencial primero",
          html: "Antes de escribir, subraya en el texto original las <b>4 o 5 informaciones clave</b> (quién, qué, cuándo, dónde, qué tiene que hacer el otro). Después, escribe una frase sencilla para cada una."
        },
        {
          type: "warning",
          title: "Errores típicos",
          html: "• Traducir literalmente expresiones españolas: <i>«echar una mano»</i> ✗ <i>eine Hand werfen</i> → ✓ <i>helfen</i>.<br>• Olvidar cambiar las personas: si tu madre dice «no estoy», tú dices «<b>sie</b> ist nicht da».<br>• Con <b>dass</b> y <b>ob</b>, ¡el verbo al final!: ✗ <i>Sie sagt, dass sie ist krank</i> → ✓ <i>…, dass sie krank <b>ist</b>.</i>"
        }
      ],
      vocab: [
        { de: "sagen, dass …", es: "decir que …" },
        { de: "fragen, ob …", es: "preguntar si …" },
        { de: "wissen möchten", es: "querer saber" },
        { de: "sich bedanken (für + A)", es: "dar las gracias (por)" },
        { de: "das Schild, -er", es: "el cartel, el letrero" },
        { de: "gießen (hat gegossen)", es: "regar" },
        { de: "der Briefkasten, -kästen", es: "el buzón" },
        { de: "die Hochzeit, -en", es: "la boda" },
        { de: "der Mieter, - / die Mieterin, -nen", es: "el inquilino / la inquilina" },
        { de: "die Hausverwaltung", es: "la administración de la finca" }
      ],
      exercises: [
        {
          type: "write",
          source: "Mensaje de tu madre (que no habla alemán): «Por favor, dile a la señora Klein, la vecina, que este fin de semana no estamos en casa porque vamos a la boda de tu prima en Sevilla. ¿Podría regarnos las plantas del balcón el sábado y el domingo? Le dejo la llave en su buzón el viernes por la noche. ¡Mil gracias, es un sol!»",
          prompt: "Escribe una nota en alemán para la señora Klein (unas 40 palabras) con la información de tu madre. Usa «Sie».",
          minWords: 30,
          checklist: [
            { label: "Saludo formal (Liebe Frau Klein / Sehr geehrte Frau Klein)", keywords: ["frau klein"] },
            { label: "No estáis en casa el fin de semana", keywords: ["wochenende", "nicht zu hause", "nicht da"] },
            { label: "Motivo: boda en Sevilla (weil / denn)", keywords: ["hochzeit", "sevilla"] },
            { label: "Petición: regar las plantas", keywords: ["blumen", "pflanzen", "gießen"] },
            { label: "La llave en el buzón el viernes", keywords: ["schlüssel", "briefkasten"] },
            { label: "Agradecimiento", keywords: ["dank"] }
          ],
          model: "Liebe Frau Klein,\nmeine Mutter sagt, dass wir am Wochenende nicht zu Hause sind, weil wir zur Hochzeit von meiner Cousine nach Sevilla fahren. Können Sie bitte am Samstag und am Sonntag die Pflanzen auf dem Balkon gießen? Meine Mutter legt Ihnen den Schlüssel am Freitagabend in den Briefkasten. Vielen Dank!\nViele Grüße\nIhre Familie García"
        },
        {
          type: "write",
          text: "Liebe Mieterinnen und Mieter,\nam Dienstag, den 5. März, gibt es von 8 bis 14 Uhr kein Wasser, weil wir die Wasserleitungen reparieren müssen. Bitte stellen Sie am Montagabend genug Wasser in Flaschen bereit. Außerdem müssen alle Fahrräder bis Montag aus dem Keller in den Hof. Vielen Dank für Ihr Verständnis!\nIhre Hausverwaltung",
          prompt: "Tu compañero de piso español no entiende este aviso del portal. Explícale en español (unas 40 palabras) lo que dice y qué tenéis que hacer.",
          minWords: 25,
          checklist: [
            { label: "Cuándo: el martes 5 de marzo, de 8 a 14 h", keywords: ["martes", "5 de marzo"] },
            { label: "Qué pasa: no habrá agua", keywords: ["agua"] },
            { label: "Por qué: reparan las tuberías", keywords: ["tuberí", "repar"] },
            { label: "Qué hacer: guardar agua en botellas el lunes", keywords: ["botella"] },
            { label: "Sacar las bicis del sótano al patio", keywords: ["bici", "sótano", "patio"] }
          ],
          model: "El aviso dice que el martes 5 de marzo, de 8 a 14 h, no habrá agua porque tienen que reparar las tuberías. Tenemos que llenar botellas de agua el lunes por la noche. Además, hay que sacar las bicis del sótano y dejarlas en el patio antes del lunes."
        },
        {
          type: "mc",
          text: "Stadtmuseum Neustadt\nÖffnungszeiten: Dienstag bis Sonntag 10–18 Uhr, montags geschlossen.\nEintritt: Erwachsene 8 €, Kinder unter 12 Jahren frei.\nFührungen: samstags um 11 Uhr (nur auf Deutsch).\nIm Erdgeschoss: Museumscafé und Shop. Garderobe im Keller.",
          q: "Tu amiga española quiere ir mañana lunes con su hijo de 10 años y te pregunta: «¿Está abierto y cuánto cuesta?». ¿Qué le transmites?",
          options: ["Abre a las 10 y hay visitas guiadas los sábados a las 11.", "Mañana lunes está cerrado. Otro día: tú pagas 8 € y tu hijo entra gratis.", "Hay una cafetería en la planta baja y el guardarropa está en el sótano.", "Mañana está abierto de 10 a 18 h y los dos pagáis 8 €."], answer: 1,
          explain: "Ella quiere saber <b>si abre</b> y <b>el precio</b>. El lunes está cerrado (montags geschlossen); los adultos pagan 8 € y los niños menores de 12, nada (frei). Lo demás no lo ha preguntado."
        },
        {
          type: "mc",
          text: "Liebe Kundinnen und Kunden,\nwegen Krankheit bleibt unser Geschäft heute geschlossen. Ab Donnerstag sind wir wieder wie gewohnt für Sie da.",
          q: "Estás con tu padre delante de una tienda cerrada. Te pregunta: «¿Qué pone en el cartel?». ¿Qué le dices?",
          options: ["Que la tienda cierra para siempre.", "Que hoy cierran antes y que vuelven mañana.", "Que hoy está cerrada porque alguien está enfermo y que abren otra vez el jueves.", "Que el jueves está cerrada por enfermedad."], answer: 2,
          explain: "«wegen Krankheit» = por enfermedad; «heute geschlossen» = hoy cerrado; «ab Donnerstag … wieder … da» = a partir del jueves vuelven a abrir."
        },
        {
          type: "speak",
          prompt: "Estás cenando en casa de Herr y Frau Becker con tu amiga Lucía, que no habla alemán. Lucía te dice: «Diles que muchas gracias por la cena, que la tarta de manzana estaba buenísima y pregúntales si me pueden dar la receta.» Transmite el mensaje en alemán a los Becker (usa «Sie»).",
          checklist: [
            { label: "Lucía da las gracias por la cena", keywords: ["dank", "bedankt"] },
            { label: "La tarta le ha gustado (schmecken / gefallen)", keywords: ["geschmeckt", "lecker", "schmeckt"] },
            { label: "Pregunta por la receta (fragt, ob …)", keywords: ["rezept"] },
            { label: "Estilo indirecto (sagt, dass / fragt, ob)", keywords: ["sagt", "fragt", "möchte wissen"] }
          ],
          model: "Lucía bedankt sich sehr für das Abendessen. Sie sagt, dass der Apfelkuchen super lecker war. Er hat ihr sehr gut geschmeckt! Und sie fragt, ob Sie ihr das Rezept geben können."
        },
        {
          type: "write",
          source: "Audio de WhatsApp de tu hermano: «Oye, dile a Tom que llego el viernes a las 20:30 al aeropuerto de Berlín. Pregúntale si me puede recoger, porque llevo mucho equipaje. Ah, y dile que le llevo jamón y vino de regalo.»",
          prompt: "Escribe un mensaje en alemán a tu amigo Tom (unas 35 palabras) con la información de tu hermano. Usa «du».",
          minWords: 25,
          checklist: [
            { label: "Saludo a Tom", keywords: ["tom"] },
            { label: "Llega el viernes a las 20:30", keywords: ["freitag", "20:30", "20.30", "halb neun"] },
            { label: "Aeropuerto de Berlín", keywords: ["flughafen"] },
            { label: "Petición: recogerlo (abholen)", keywords: ["abholen"] },
            { label: "Motivo: mucho equipaje (weil / denn)", keywords: ["gepäck", "koffer"] },
            { label: "Regalo: jamón y vino", keywords: ["schinken", "wein", "geschenk"] }
          ],
          model: "Hallo Tom,\nmein Bruder kommt am Freitag um 20:30 Uhr am Flughafen in Berlin an. Er fragt, ob du ihn abholen kannst, denn er hat viel Gepäck. Und er bringt dir Schinken und Wein als Geschenk mit!\nLiebe Grüße"
        }
      ]
    }
  ]
});
