window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "a1-1",
  code: "A1.1",
  cefr: "A1",
  order: 1,
  title: "Primeros pasos",
  description: "Empiezas desde cero: pronunciación, saludos, los verbos sein y haben, el presente de los verbos regulares, los artículos der/die/das, el orden de la frase, la negación, los números y la hora. Con esto ya puedes presentarte y entender textos muy sencillos.",
  goals: [
    "Pronunciar correctamente las letras y combinaciones típicas del alemán y deletrear tu nombre",
    "Saludar, despedirte y presentarte (nombre, origen, residencia, edad, profesión, idiomas)",
    "Conjugar sein, haben y los verbos regulares en presente",
    "Usar los artículos der/die/das y ein/eine y formar los plurales más frecuentes",
    "Construir frases con el verbo en 2.ª posición y hacer preguntas W- y preguntas de sí/no",
    "Negar con nicht y kein, contar de 0 a 100 y decir la hora oficial",
    "Entender y rellenar formularios sencillos, carteles y mensajes cortos"
  ],
  lessons: [
    // ───────────────────────── GRAMÁTICA 1 ─────────────────────────
    {
      id: "a1-1-g01",
      section: "grammar",
      title: "Pronunciación, alfabeto y saludos",
      summary: "Cómo suenan las letras alemanas, cómo se deletrea y cómo saludar y despedirse.",
      theory: [
        {
          type: "text",
          title: "El alemán se lee casi como se escribe",
          html: "Buena noticia: igual que el español, el alemán tiene una pronunciación bastante <b>regular</b>. Si aprendes unas pocas reglas, podrás leer en voz alta casi cualquier palabra.<br><br>El alfabeto tiene las mismas 26 letras que el español (sin la ñ) y cuatro letras especiales: <b>ä, ö, ü</b> (vocales con <i>Umlaut</i>, la diéresis) y <b>ß</b> (se llama <i>Eszett</i> y es una «s» fuerte).<br><br>Las vocales pueden ser <b>largas</b> o <b>cortas</b>. Pista: una vocal doble (<i>Tee, Boot</i>) o seguida de <b>h</b> (<i>sehr, Uhr</i>) es larga; una vocal delante de dos consonantes (<i>Bett, kommen</i>) suele ser corta."
        },
        {
          type: "table",
          title: "Letras y combinaciones que suenan distinto al español",
          headers: ["Letras", "Cómo suena (aproximadamente)", "Ejemplos"],
          rows: [
            ["ä", "como una «e» abierta", "Käse, Mädchen"],
            ["ö", "di «e» con los labios redondeados como para «o»", "schön, Österreich"],
            ["ü", "di «i» con los labios redondeados como para «u»", "müde, Tür, für"],
            ["ß", "«s» fuerte, nunca como la «z» española", "heißen, Straße, groß"],
            ["ei / ai", "«ai»", "mein, drei, Mai"],
            ["ie", "«i» larga (¡no se pronuncia la e!)", "Bier, vier, sie"],
            ["eu / äu", "«oi»", "neun, Euro, Deutsch, Häuser"],
            ["ch (tras a, o, u, au)", "como la «j» española, pero más suave", "acht, Buch, auch"],
            ["ch (tras e, i, ä, ö, ü, ei, eu, l, n, r)", "sonido suave, como soplar una «y» sin voz", "ich, nicht, München"],
            ["chs", "«ks»", "sechs"],
            ["sch", "«sh» inglesa (como para pedir silencio: «shhh»)", "Schule, schön"],
            ["sp / st (al principio)", "«shp» / «sht»", "sprechen, Straße, Stuhl"],
            ["z / tz", "«ts»", "zehn, Zeit, Platz"],
            ["w", "«v» con el labio inferior en los dientes (como la v inglesa)", "Wasser, wie, Wien"],
            ["v", "normalmente «f»", "Vater, vier, viel"],
            ["j", "como la «y» de «yo»", "ja, Jahr, Juli"],
            ["h (al principio)", "aspirada, como una «j» muy suave", "Hallo, Haus"],
            ["s (delante de vocal)", "«s» sonora, zumbando como una abeja", "sie, Sonne, Saft"],
            ["-er (al final)", "una «a» suave", "Lehrer, Vater, aber"]
          ],
          note: "Al final de palabra, b, d y g suenan p, t y k: und («unt»), Tag («tak»)."
        },
        {
          type: "examples",
          title: "Escucha y repite: sonidos típicos",
          items: [
            { de: "<b>ei</b>ns, zw<b>ei</b>, dr<b>ei</b>", es: "uno, dos, tres", note: "ei = «ai»" },
            { de: "v<b>ie</b>r, B<b>ie</b>r, s<b>ie</b>", es: "cuatro, cerveza, ella", note: "ie = «i» larga" },
            { de: "n<b>eu</b>n, <b>Eu</b>ro, D<b>eu</b>tsch", es: "nueve, euro, alemán", note: "eu = «oi»" },
            { de: "a<b>ch</b>t, au<b>ch</b>, Bu<b>ch</b>", es: "ocho, también, libro", note: "ch fuerte, tras a/o/u/au" },
            { de: "i<b>ch</b>, ni<b>ch</b>t, Mün<b>ch</b>en", es: "yo, no, Múnich", note: "ch suave, tras i/e/ü…" },
            { de: "<b>Sch</b>ule, <b>sch</b>ön", es: "escuela, bonito", note: "sch = «sh»" },
            { de: "<b>Sp</b>anien, <b>St</b>raße", es: "España, calle", note: "sp/st al principio = «shp/sht»" },
            { de: "<b>z</b>ehn, <b>Z</b>eit", es: "diez, tiempo", note: "z = «ts»" },
            { de: "<b>W</b>asser, <b>W</b>ien", es: "agua, Viena", note: "w = v labiodental" },
            { de: "<b>V</b>ater, <b>v</b>iel", es: "padre, mucho", note: "v = «f»" },
            { de: "<b>J</b>a, <b>J</b>ahr", es: "sí, año", note: "j = «y»" },
            { de: "m<b>ü</b>de, sch<b>ö</b>n, K<b>ä</b>se", es: "cansado, bonito, queso", note: "vocales con Umlaut" },
            { de: "hei<b>ß</b>en, Stra<b>ß</b>e", es: "llamarse, calle", note: "ß = «s» fuerte" }
          ]
        },
        {
          type: "table",
          title: "El alfabeto: cómo se dicen las letras (para deletrear)",
          headers: ["Letra", "Se dice", "Letra", "Se dice"],
          rows: [
            ["A", "a", "P", "pe"],
            ["B", "be", "Q", "ku"],
            ["C", "tse", "R", "er"],
            ["D", "de", "S", "es"],
            ["E", "e", "T", "te"],
            ["F", "ef", "U", "u"],
            ["G", "gue (como en «guerra»)", "V", "fau"],
            ["H", "ha (h aspirada)", "W", "ve"],
            ["I", "i", "X", "iks"],
            ["J", "yot", "Y", "üpsilon"],
            ["K", "ka", "Z", "tset"],
            ["L", "el", "Ä", "e (A-Umlaut)"],
            ["M", "em", "Ö", "ö (O-Umlaut)"],
            ["N", "en", "Ü", "ü (U-Umlaut)"],
            ["O", "o", "ß", "es-tset (Eszett)"]
          ],
          note: "Para deletrear se pregunta: „Wie schreibt man das?“ (¿Cómo se escribe?) o „Können Sie das bitte buchstabieren?“ (¿Puede deletrearlo, por favor?)."
        },
        {
          type: "text",
          title: "Saludos y despedidas",
          html: "Los saludos cambian según la <b>hora del día</b> y según si hablas de manera <b>informal</b> (amigos, familia, compañeros jóvenes) o <b>formal</b> (desconocidos, en una tienda, en una oficina).<br><br>• <b>Guten Morgen!</b> por la mañana (hasta las 10–11 h aprox.).<br>• <b>Guten Tag!</b> durante el día; es el saludo formal «estándar».<br>• <b>Guten Abend!</b> a partir de las 18 h aprox.<br>• <b>Gute Nacht!</b> solo para despedirse antes de dormir.<br>• <b>Hallo!</b> informal, a cualquier hora.<br><br>Para despedirte: <b>Tschüss!</b> (informal) y <b>Auf Wiedersehen!</b> (formal). <b>Bis morgen!</b> = ¡Hasta mañana!"
        },
        {
          type: "examples",
          title: "Saludos en contexto",
          items: [
            { de: "<b>Hallo!</b> Ich bin Lukas.", es: "¡Hola! Soy Lukas.", note: "informal" },
            { de: "<b>Guten Morgen</b>, Frau Schneider!", es: "¡Buenos días, señora Schneider!" },
            { de: "<b>Guten Tag</b>, Herr Wagner!", es: "¡Buenos días / Buenas tardes, señor Wagner!", note: "formal, durante el día" },
            { de: "<b>Guten Abend</b>! Willkommen!", es: "¡Buenas tardes / noches! ¡Bienvenido!", note: "a partir de las 18 h" },
            { de: "<b>Gute Nacht</b>, Mama!", es: "¡Buenas noches, mamá!", note: "solo al irse a dormir" },
            { de: "<b>Wie geht's?</b> – Danke, gut. Und dir?", es: "¿Qué tal? – Bien, gracias. ¿Y tú?", note: "informal" },
            { de: "<b>Wie geht es Ihnen?</b> – Sehr gut, danke. Und Ihnen?", es: "¿Cómo está usted? – Muy bien, gracias. ¿Y usted?", note: "formal" },
            { de: "<b>Freut mich!</b>", es: "¡Encantado/a!" },
            { de: "<b>Tschüss</b>, bis morgen!", es: "¡Adiós, hasta mañana!", note: "informal" },
            { de: "<b>Auf Wiedersehen</b>, Herr Becker!", es: "¡Adiós, señor Becker!", note: "formal" },
            { de: "<b>Entschuldigung!</b>", es: "¡Perdón! / ¡Disculpe!" }
          ]
        },
        {
          type: "tip",
          title: "Saludos regionales",
          html: "En el sur de Alemania y en Austria oirás <b>Grüß Gott!</b> (buenos días, formal) y <b>Servus!</b> (hola/adiós, informal). En Suiza: <b>Grüezi!</b> En el norte: <b>Moin!</b> No hace falta que los uses, pero es útil reconocerlos."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• <b>ie</b> no es «i-e»: <i>vier</i> se dice «fir», no «fi-er».<br>• <b>ei</b> no es «e-i»: <i>drei</i> se dice «drai».<br>• La <b>z</b> no es la «z» española: <i>zehn</i> = «tsen».<br>• La <b>v</b> suele sonar «f»: <i>Vater</i> = «fáta»; y la <b>w</b> es una «v» labiodental, nunca «u»: <i>Wasser</i>.<br>• La <b>h</b> inicial sí se oye (<i>Hallo</i>), y la <b>s</b> delante de vocal es sonora (<i>sie</i>).<br>• <b>Gute Nacht</b> no es un saludo: no lo digas al llegar a una cena; di <b>Guten Abend</b>."
        }
      ],
      vocab: [
        { de: "Hallo!", es: "¡Hola!" },
        { de: "Guten Morgen!", es: "¡Buenos días! (por la mañana)" },
        { de: "Guten Tag!", es: "¡Buenos días! / ¡Buenas tardes! (formal)" },
        { de: "Guten Abend!", es: "¡Buenas tardes/noches! (al llegar)" },
        { de: "Gute Nacht!", es: "¡Buenas noches! (al irse a dormir)" },
        { de: "Tschüss!", es: "¡Adiós! / ¡Chao! (informal)" },
        { de: "Auf Wiedersehen!", es: "¡Adiós! (formal)" },
        { de: "Wie geht's?", es: "¿Qué tal?" },
        { de: "gut", es: "bien / bueno" },
        { de: "danke", es: "gracias" },
        { de: "bitte", es: "por favor / de nada" },
        { de: "ja", es: "sí" },
        { de: "nein", es: "no" },
        { de: "Entschuldigung!", es: "¡Perdón! / ¡Disculpe!" },
        { de: "Freut mich!", es: "¡Encantado/a!" }
      ],
      exercises: [
        { type: "mc", q: "¿Cómo se pronuncia «ei» en „drei“?", options: ["«ei», como en «rey»", "«ai», como en «hay»", "«i» larga"], answer: 1, explain: "La combinación <b>ei</b> siempre suena «ai»: drei = «drai», mein = «main»." },
        { type: "mc", q: "¿Cómo se pronuncia „vier“ (cuatro)?", options: ["«fi-er»", "«vi-er»", "«fir»"], answer: 2, explain: "<b>v</b> suena «f» e <b>ie</b> es una «i» larga (la e no se pronuncia): «fir»." },
        { type: "mc", q: "¿Qué sonido tiene la «z» en „zehn“?", options: ["«ts»", "como la «z» española", "«s»"], answer: 0, explain: "En alemán la <b>z</b> suena siempre «ts»: zehn = «tsen», Zeit = «tsait»." },
        { type: "mc", q: "¿Qué palabra tiene el sonido «oi»?", options: ["drei", "neun", "vier"], answer: 1, explain: "<b>eu</b> (y äu) suena «oi»: neun = «noin». Drei tiene «ai» y vier tiene «i» larga." },
        { type: "mc", q: "¿Cómo se dice la letra J al deletrear?", options: ["jota", "yot", "ye"], answer: 1, explain: "La J se dice <b>yot</b>. Y su sonido en palabras es como la «y» de «yo»: ja = «ya»." },
        { type: "tf", q: "La «w» alemana suena como la «u» española (como en «Wasser» = «uaser»).", answer: false, explain: "Falso. La <b>w</b> es una «v» labiodental, como la v inglesa: Wasser = «vasa»." },
        { type: "tf", q: "La «ß» se pronuncia como una «s» fuerte.", answer: true, explain: "Correcto. <b>ß</b> (Eszett) es una «s» sorda y fuerte: heißen, Straße." },
        { type: "tf", q: "„Gute Nacht!“ es un buen saludo al llegar a una fiesta a las 21 h.", answer: false, explain: "Falso. <b>Gute Nacht</b> solo se usa para despedirse antes de dormir. Al llegar por la noche se dice <b>Guten Abend!</b>" },
        { type: "match", q: "Relaciona cada expresión con su significado.", pairs: [["Guten Morgen!", "¡Buenos días! (temprano)"], ["Tschüss!", "¡Adiós! (informal)"], ["Auf Wiedersehen!", "¡Adiós! (formal)"], ["Entschuldigung!", "¡Perdón!"], ["Freut mich!", "¡Encantado/a!"]] },
        { type: "fill", q: "Son las 8 de la mañana: „Guten ___, Frau Klein!“", answers: ["Morgen"], explain: "Por la mañana se dice <b>Guten Morgen!</b> (también vale Guten Tag, pero Morgen es lo típico a esa hora)." },
        { type: "fill", q: "Te despides de tu médico: „Auf ___!“", answers: ["Wiedersehen"], explain: "<b>Auf Wiedersehen!</b> es la despedida formal. Ojo: Wiedersehen se escribe con <b>ie</b>." },
        { type: "fill", q: "– Wie geht's? – Danke, ___. Und dir?", answers: ["gut", "sehr gut"], explain: "<b>Danke, gut.</b> = Bien, gracias. Con <b>Und dir?</b> devuelves la pregunta de forma informal." },
        { type: "order", q: "Ordena: «¿Cómo está usted?» (formal)", words: ["Wie", "geht", "es", "Ihnen?"], explain: "La pregunta formal es <b>Wie geht es Ihnen?</b> La informal es <b>Wie geht's?</b> / <b>Wie geht es dir?</b>" },
        { type: "translate", q: "Buenas tardes (al llegar a las 19 h), señor Braun.", answers: ["Guten Abend, Herr Braun.", "Guten Abend, Herr Braun!"], explain: "A partir de las 18 h aprox. se saluda con <b>Guten Abend</b>. «Señor» = <b>Herr</b>, «señora» = <b>Frau</b>." },
        { type: "mc", q: "Un compañero de clase de tu edad te dice „Hallo!“. ¿Qué respuesta es la más natural?", options: ["Hallo!", "Gute Nacht!", "Auf Wiedersehen!"], answer: 0, explain: "Entre compañeros jóvenes se responde de forma informal: <b>Hallo!</b> Las otras dos son despedidas." }
      ]
    },
    // ───────────────────────── GRAMÁTICA 2 ─────────────────────────
    {
      id: "a1-1-g02",
      section: "grammar",
      title: "Los pronombres personales y el verbo sein",
      summary: "Ich, du, er, sie… y el verbo más importante: sein (ser/estar).",
      theory: [
        {
          type: "text",
          title: "Los pronombres personales",
          html: "Los pronombres personales (yo, tú, él…) son la base de cualquier frase. En alemán son:<br><br><b>ich</b> (yo), <b>du</b> (tú), <b>er</b> (él), <b>sie</b> (ella), <b>es</b> (ello / para cosas y personas neutras), <b>wir</b> (nosotros/as), <b>ihr</b> (vosotros/as), <b>sie</b> (ellos/as) y <b>Sie</b> (usted / ustedes).<br><br>Diferencia clave con el español: en alemán <b>el pronombre es obligatorio</b>. En español decimos «soy Ana»; en alemán hay que decir <b>Ich bin Ana</b>. El verbo solo no basta."
        },
        {
          type: "table",
          title: "El verbo sein (ser / estar) en presente",
          headers: ["Pronombre", "Español", "sein"],
          rows: [
            ["ich", "yo", "bin"],
            ["du", "tú", "bist"],
            ["er / sie / es", "él / ella / ello", "ist"],
            ["wir", "nosotros/as", "sind"],
            ["ihr", "vosotros/as", "seid"],
            ["sie", "ellos/as", "sind"],
            ["Sie", "usted / ustedes", "sind"]
          ],
          note: "sein es irregular: hay que aprenderlo de memoria. Ojo: seid (ihr) se escribe con d final."
        },
        {
          type: "text",
          title: "du o Sie: ¿tutear o tratar de usted?",
          html: "• <b>du</b>: con amigos, familia, niños, compañeros de clase y, en general, entre jóvenes.<br>• <b>Sie</b>: con adultos desconocidos, en tiendas, oficinas, con el profesor (al principio)… En Alemania se usa <b>Sie</b> bastante más que «usted» en España.<br><br><b>Sie</b> (usted/ustedes) se escribe <b>siempre con mayúscula</b> y se conjuga igual que <b>sie</b> (ellos): <i>Sie sind</i>.<br>¿Y cómo distinguir <b>sie</b> = ella de <b>sie</b> = ellos? Por el verbo: <i>sie <b>ist</b></i> = ella es; <i>sie <b>sind</b></i> = ellos son."
        },
        {
          type: "text",
          title: "Un verbo para «ser» y «estar»",
          html: "En alemán no hay diferencia entre «ser» y «estar»: los dos son <b>sein</b>.<br><br>Usos típicos:<br>• Nombre: <i>Ich bin Ana.</i><br>• Origen: <i>Ich bin aus Spanien.</i><br>• Profesión (¡sin artículo!): <i>Ich bin Lehrer.</i><br>• Estado o cualidad: <i>Ich bin müde.</i> / <i>Berlin ist groß.</i><br>• Edad: <i>Ich bin 25 Jahre alt.</i> (¡en alemán la edad se «es», no se «tiene»!)<br>• Presentar a alguien: <i>Das ist Paul.</i> (Este es Paul.)"
        },
        {
          type: "examples",
          title: "sein con todas las personas",
          items: [
            { de: "Ich <b>bin</b> Lucía.", es: "Soy Lucía.", note: "el pronombre ich es obligatorio" },
            { de: "Du <b>bist</b> sehr nett.", es: "Eres muy simpático/a." },
            { de: "Er <b>ist</b> aus Mexiko.", es: "Él es de México." },
            { de: "Sie <b>ist</b> Lehrerin.", es: "Ella es profesora.", note: "sie + ist = ella" },
            { de: "Es <b>ist</b> kalt.", es: "Hace frío.", note: "literalmente: «ello es frío»" },
            { de: "Wir <b>sind</b> aus Spanien.", es: "Somos de España." },
            { de: "Ihr <b>seid</b> müde.", es: "Estáis cansados." },
            { de: "Sie <b>sind</b> Studenten.", es: "Ellos son estudiantes.", note: "sie + sind = ellos" },
            { de: "<b>Sind</b> Sie Frau Müller?", es: "¿Es usted la señora Müller?", note: "Sie con mayúscula = usted" }
          ]
        },
        {
          type: "examples",
          title: "sein = ser y estar",
          items: [
            { de: "Ich <b>bin</b> müde.", es: "Estoy cansado/a.", note: "estado → sein" },
            { de: "Das Café <b>ist</b> klein.", es: "La cafetería es pequeña.", note: "cualidad → sein" },
            { de: "Ich <b>bin</b> 30 Jahre alt.", es: "Tengo 30 años.", note: "¡la edad va con sein!" },
            { de: "Wie alt <b>bist</b> du?", es: "¿Cuántos años tienes?" },
            { de: "Ich <b>bin</b> Ärztin.", es: "Soy médica.", note: "profesión sin artículo" },
            { de: "Wo <b>bist</b> du? – Ich <b>bin</b> hier.", es: "¿Dónde estás? – Estoy aquí." },
            { de: "<b>Bist</b> du verheiratet? – Nein, ich <b>bin</b> ledig.", es: "¿Estás casado/a? – No, estoy soltero/a." },
            { de: "Das <b>ist</b> Maria. Sie <b>ist</b> aus Chile.", es: "Esta es María. Es de Chile.", note: "Das ist… para presentar" }
          ]
        },
        {
          type: "tip",
          title: "Las tres caras de «sie»",
          html: "• <b>sie ist</b> → ella es/está<br>• <b>sie sind</b> → ellos/ellas son<br>• <b>Sie sind</b> (mayúscula) → usted es / ustedes son<br>Al principio de frase siempre va mayúscula, así que ahí solo el contexto te dirá si es «ellos» o «usted»."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Bin Ana.</i> → ✓ <b>Ich bin Ana.</b> (el sujeto no se omite)<br>• ✗ <i>Ich habe 20 Jahre.</i> → ✓ <b>Ich bin 20 Jahre alt.</b><br>• ✗ <i>Ich bin ein Lehrer.</i> → ✓ <b>Ich bin Lehrer.</b> (profesión sin artículo, como en español)<br>• ✗ <i>Ihr seit…</i> → ✓ <b>Ihr seid…</b> (con d)"
        }
      ],
      vocab: [
        { de: "ich", es: "yo" },
        { de: "du", es: "tú" },
        { de: "er / sie / es", es: "él / ella / ello" },
        { de: "wir", es: "nosotros/as" },
        { de: "ihr", es: "vosotros/as" },
        { de: "sie / Sie", es: "ellos/as / usted(es)" },
        { de: "sein", es: "ser / estar" },
        { de: "müde", es: "cansado/a" },
        { de: "alt", es: "viejo/a; (con Jahre) de edad" },
        { de: "nett", es: "simpático/a, amable" },
        { de: "aus", es: "de (origen)" },
        { de: "der Lehrer / die Lehrerin", es: "el profesor / la profesora" },
        { de: "der Student / die Studentin", es: "el estudiante / la estudiante" },
        { de: "verheiratet", es: "casado/a" },
        { de: "ledig", es: "soltero/a" }
      ],
      exercises: [
        { type: "fill", q: "Ich ___ Anna.", answers: ["bin"], explain: "Con <b>ich</b> la forma de sein es <b>bin</b>." },
        { type: "fill", q: "___ du aus Spanien?", answers: ["Bist"], explain: "Con <b>du</b>: <b>bist</b>. En la pregunta de sí/no el verbo va primero." },
        { type: "fill", q: "Er ___ Lehrer.", answers: ["ist"], explain: "Con <b>er/sie/es</b>: <b>ist</b>. Y la profesión va sin artículo." },
        { type: "fill", q: "Wir ___ müde.", answers: ["sind"], explain: "Con <b>wir</b>: <b>sind</b>. Recuerda: «estar cansado» también es sein." },
        { type: "fill", q: "Ihr ___ sehr nett.", answers: ["seid"], explain: "Con <b>ihr</b>: <b>seid</b>, con <b>d</b> final." },
        { type: "fill", q: "Ich ___ Tom und das ___ Lisa.", blanks: [["bin"], ["ist"]], explain: "<b>Ich bin</b> Tom und <b>das ist</b> Lisa. «Das ist…» sirve para presentar a alguien." },
        { type: "mc", q: "Marco und Paola ___ aus Italien.", options: ["ist", "sind", "seid"], answer: 1, explain: "Marco und Paola = <b>sie</b> (ellos) → <b>sind</b>." },
        { type: "mc", q: "Hablas con un señor mayor que no conoces. ¿Cómo preguntas «¿Es usted el señor Weber?»?", options: ["Bist du Herr Weber?", "Sind Sie Herr Weber?", "Sind sie Herr Weber?"], answer: 1, explain: "Con desconocidos se usa <b>Sie</b> (siempre con mayúscula) + <b>sind</b>." },
        { type: "mc", q: "¿Qué significa „Sie ist müde“?", options: ["Ellos están cansados.", "Ella está cansada.", "Usted está cansado."], answer: 1, explain: "Con el verbo <b>ist</b>, «sie» solo puede ser <b>ella</b>. «Ellos» y «usted» llevarían <b>sind</b>." },
        { type: "match", q: "Relaciona el pronombre con la forma de sein.", pairs: [["ich", "bin"], ["du", "bist"], ["er", "ist"], ["wir", "sind"], ["ihr", "seid"]] },
        { type: "translate", q: "Tengo 25 años.", answers: ["Ich bin 25 Jahre alt.", "Ich bin fünfundzwanzig Jahre alt.", "Ich bin 25.", "Ich bin fünfundzwanzig."], explain: "La edad se expresa con <b>sein</b>: <b>Ich bin 25 (Jahre alt).</b> Nunca «Ich habe 25 Jahre»." },
        { type: "translate", q: "Somos de España.", answers: ["Wir sind aus Spanien."], explain: "<b>Wir sind aus Spanien.</b> El origen se indica con <b>aus</b> + país." },
        { type: "order", q: "Ordena: «Ella es profesora.»", words: ["Sie", "ist", "Lehrerin."], explain: "Sujeto + verbo + profesión, sin artículo: <b>Sie ist Lehrerin.</b>" },
        { type: "tf", q: "En alemán, como en español, normalmente se omite el pronombre sujeto (se dice „Bin müde“).", answer: false, explain: "Falso. En alemán el sujeto es obligatorio: <b>Ich bin müde.</b>" },
        { type: "tf", q: "„Sie sind“ puede significar «ellos son» y también «usted es».", answer: true, explain: "Correcto. <b>sie sind</b> = ellos son; <b>Sie sind</b> (mayúscula) = usted es / ustedes son." }
      ]
    },
    // ───────────────────────── GRAMÁTICA 3 ─────────────────────────
    {
      id: "a1-1-g03",
      section: "grammar",
      title: "El presente de los verbos regulares",
      summary: "Raíz + terminación: ich komme, du kommst, er kommt… y los casos especiales arbeiten y heißen.",
      theory: [
        {
          type: "text",
          title: "Infinitivo y raíz",
          html: "En español los infinitivos acaban en -ar, -er, -ir. En alemán casi todos acaban en <b>-en</b>: <i>komm<b>en</b></i> (venir), <i>wohn<b>en</b></i> (vivir, residir), <i>lern<b>en</b></i> (aprender), <i>heiß<b>en</b></i> (llamarse).<br><br>Para conjugar un verbo regular:<br>1. Quita <b>-en</b> → obtienes la <b>raíz</b>: komm-, wohn-, lern-.<br>2. Añade la <b>terminación</b> de cada persona: <b>-e, -st, -t, -en, -t, -en</b>.<br><br>¡Y ya está! Es mucho más sencillo que en español: solo hay cuatro terminaciones distintas."
        },
        {
          type: "table",
          title: "Terminaciones del presente",
          headers: ["Pronombre", "Terminación", "kommen", "wohnen", "lernen"],
          rows: [
            ["ich", "-e", "komme", "wohne", "lerne"],
            ["du", "-st", "kommst", "wohnst", "lernst"],
            ["er / sie / es", "-t", "kommt", "wohnt", "lernt"],
            ["wir", "-en", "kommen", "wohnen", "lernen"],
            ["ihr", "-t", "kommt", "wohnt", "lernt"],
            ["sie / Sie", "-en", "kommen", "wohnen", "lernen"]
          ],
          note: "Fíjate: las formas de wir, sie y Sie son iguales al infinitivo; y er e ihr tienen la misma forma."
        },
        {
          type: "text",
          title: "Caso especial 1: raíces en -t o -d (arbeiten, finden…)",
          html: "Si la raíz termina en <b>-t</b> o <b>-d</b>, sería imposible pronunciar «du arbeitst» o «er findt». Por eso se añade una <b>-e-</b> de apoyo delante de <b>-st</b> y <b>-t</b>:<br><br>arbeit-en → du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t<br>find-en → du find<b>e</b>st, er find<b>e</b>t, ihr find<b>e</b>t<br><br>Otros verbos así: <i>warten</i> (esperar), <i>kosten</i> (costar), <i>antworten</i> (responder)."
        },
        {
          type: "text",
          title: "Caso especial 2: raíces en -s, -ß o -z (heißen, reisen, tanzen…)",
          html: "Si la raíz termina en <b>-s, -ß, -z</b> (o -tz), en la forma <b>du</b> solo se añade <b>-t</b> (la «s» ya está en la raíz):<br><br>heiß-en → du hei<b>ßt</b> (no ✗ heißst)<br>reis-en → du rei<b>st</b><br>tanz-en → du tan<b>zt</b><br><br>Por eso, en estos verbos, las formas de <b>du</b> y <b>er</b> son iguales: <i>du heißt, er heißt</i>."
        },
        {
          type: "table",
          title: "Los casos especiales",
          headers: ["Pronombre", "arbeiten", "finden", "heißen", "reisen", "tanzen"],
          rows: [
            ["ich", "arbeite", "finde", "heiße", "reise", "tanze"],
            ["du", "arbeitest", "findest", "heißt", "reist", "tanzt"],
            ["er / sie / es", "arbeitet", "findet", "heißt", "reist", "tanzt"],
            ["wir", "arbeiten", "finden", "heißen", "reisen", "tanzen"],
            ["ihr", "arbeitet", "findet", "heißt", "reist", "tanzt"],
            ["sie / Sie", "arbeiten", "finden", "heißen", "reisen", "tanzen"]
          ]
        },
        {
          type: "text",
          title: "¿Para qué sirve el presente?",
          html: "El presente alemán (<i>Präsens</i>) se usa para:<br>• lo que pasa ahora: <i>Ich lerne Deutsch.</i> = Aprendo / <b>Estoy aprendiendo</b> alemán.<br>• hábitos: <i>Ich arbeite viel.</i><br>• el futuro cercano, con una palabra de tiempo: <i>Morgen komme ich.</i> = Mañana vengo.<br><br>¡No existe una forma «estar + gerundio»! El presente simple lo cubre todo."
        },
        {
          type: "examples",
          title: "Verbos regulares en frases",
          items: [
            { de: "Ich <b>komme</b> aus Spanien.", es: "Soy (vengo) de España." },
            { de: "Du <b>wohnst</b> in Berlin.", es: "Vives en Berlín." },
            { de: "Er <b>heißt</b> Peter.", es: "Él se llama Peter." },
            { de: "Wir <b>lernen</b> Deutsch.", es: "Aprendemos alemán." },
            { de: "Ihr <b>spielt</b> Fußball.", es: "Jugáis al fútbol." },
            { de: "Sie <b>kommen</b> aus Italien.", es: "Ellos son de Italia." },
            { de: "Woher <b>kommen</b> Sie?", es: "¿De dónde es usted?", note: "Sie = usted, forma igual al infinitivo" },
            { de: "Was <b>machst</b> du?", es: "¿Qué haces?" },
            { de: "Sie <b>trinkt</b> Kaffee.", es: "Ella bebe café." },
            { de: "Ich <b>lerne</b> gerade Deutsch.", es: "Estoy aprendiendo alemán ahora.", note: "presente = «estar + gerundio»" }
          ]
        },
        {
          type: "examples",
          title: "Los casos especiales en frases",
          items: [
            { de: "Du <b>arbeitest</b> in München.", es: "Trabajas en Múnich.", note: "raíz en -t → -est" },
            { de: "Er <b>arbeitet</b> bei Siemens.", es: "Él trabaja en Siemens.", note: "bei + empresa" },
            { de: "Ihr <b>wartet</b> hier.", es: "Esperáis aquí." },
            { de: "Das <b>kostet</b> fünf Euro.", es: "Eso cuesta cinco euros." },
            { de: "Wie <b>findest</b> du Berlin?", es: "¿Qué te parece Berlín?", note: "finden = encontrar / opinar" },
            { de: "Wie <b>heißt</b> du?", es: "¿Cómo te llamas?", note: "raíz en -ß → du solo -t" },
            { de: "Sie <b>reist</b> gern.", es: "A ella le gusta viajar." },
            { de: "Du <b>tanzt</b> sehr gut!", es: "¡Bailas muy bien!" }
          ]
        },
        {
          type: "tip",
          title: "Truco: «gern» = me gusta",
          html: "Para decir que te gusta hacer algo, pon <b>gern</b> después del verbo:<br><i>Ich spiele <b>gern</b> Tennis.</i> = Me gusta jugar al tenis.<br><i>Wir tanzen <b>gern</b>.</i> = Nos gusta bailar.<br>Así puedes hablar de tus hobbies sin otras estructuras complicadas."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich bin lernen Deutsch.</i> → ✓ <b>Ich lerne Deutsch.</b> (no existe «estar + gerundio»)<br>• ✗ <i>du arbeitst / er arbeit</i> → ✓ <b>du arbeitest / er arbeitet</b><br>• ✗ <i>du heißst</i> → ✓ <b>du heißt</b><br>• No olvides la <b>-e</b> de <i>ich</i>: ✗ <i>ich komm</i> → ✓ <b>ich komme</b> (al hablar rápido se oye «ich komm», pero se escribe con -e)."
        }
      ],
      vocab: [
        { de: "kommen", es: "venir; ser de (origen)" },
        { de: "wohnen", es: "vivir (residir)" },
        { de: "heißen", es: "llamarse" },
        { de: "lernen", es: "aprender, estudiar" },
        { de: "arbeiten", es: "trabajar" },
        { de: "machen", es: "hacer" },
        { de: "spielen", es: "jugar; tocar (un instrumento)" },
        { de: "trinken", es: "beber" },
        { de: "warten", es: "esperar" },
        { de: "reisen", es: "viajar" },
        { de: "tanzen", es: "bailar" },
        { de: "finden", es: "encontrar; opinar, parecer" },
        { de: "gern", es: "con gusto (verbo + gern = me gusta…)" },
        { de: "in", es: "en (lugar)" },
        { de: "Deutsch", es: "alemán (idioma)" }
      ],
      exercises: [
        { type: "fill", q: "Ich ___ aus Chile. (kommen)", answers: ["komme"], explain: "ich → raíz + <b>-e</b>: komm + e = <b>komme</b>." },
        { type: "fill", q: "Du ___ in Madrid. (wohnen)", answers: ["wohnst"], explain: "du → raíz + <b>-st</b>: <b>wohnst</b>." },
        { type: "fill", q: "Er ___ bei BMW. (arbeiten)", answers: ["arbeitet"], explain: "La raíz <b>arbeit-</b> termina en -t, así que se añade -e-: er <b>arbeitet</b>." },
        { type: "fill", q: "Wie ___ du? (heißen)", answers: ["heißt"], explain: "La raíz <b>heiß-</b> termina en -ß, por eso con du solo se añade -t: <b>heißt</b>." },
        { type: "fill", q: "Wir ___ Deutsch. (lernen)", answers: ["lernen"], explain: "wir → raíz + <b>-en</b>, igual que el infinitivo: <b>lernen</b>." },
        { type: "fill", q: "Ihr ___ gern. (tanzen)", answers: ["tanzt"], explain: "ihr → raíz + <b>-t</b>: <b>tanzt</b>." },
        { type: "fill", q: "Ich ___ Ana und ___ in Sevilla. (heißen / wohnen)", blanks: [["heiße"], ["wohne"]], explain: "Con ich, ambos verbos terminan en <b>-e</b>: Ich <b>heiße</b> Ana und <b>wohne</b> in Sevilla." },
        { type: "mc", q: "du + arbeiten = ?", options: ["du arbeitst", "du arbeitest", "du arbeiten"], answer: 1, explain: "Raíz en -t → se añade -e-: <b>du arbeitest</b>." },
        { type: "mc", q: "du + reisen = ?", options: ["du reist", "du reisst", "du reisest"], answer: 0, explain: "Raíz en -s → con du solo -t: <b>du reist</b>." },
        { type: "mc", q: "¿Cómo se dice «Estoy aprendiendo alemán»?", options: ["Ich bin lernen Deutsch.", "Ich lerne Deutsch.", "Ich bin Deutsch lernen."], answer: 1, explain: "En alemán no hay «estar + gerundio»: el presente simple <b>Ich lerne Deutsch</b> vale para ambos sentidos." },
        { type: "match", q: "Relaciona el pronombre con la forma de kommen.", pairs: [["ich", "komme"], ["du", "kommst"], ["er", "kommt"], ["wir", "kommen"]] },
        { type: "translate", q: "¿De dónde vienes? (informal)", answers: ["Woher kommst du?"], explain: "Palabra interrogativa + verbo + sujeto: <b>Woher kommst du?</b>" },
        { type: "translate", q: "Vivimos en Hamburgo.", answers: ["Wir wohnen in Hamburg."], explain: "Para el lugar donde vives: <b>wohnen in</b> + ciudad. Hamburgo = <b>Hamburg</b>." },
        { type: "order", q: "Ordena: «Ella trabaja en Berlín.»", words: ["Sie", "arbeitet", "in", "Berlin."], answers: ["In Berlin arbeitet sie."], explain: "<b>Sie arbeitet in Berlin.</b> Con raíz en -t, la forma de er/sie/es es <b>arbeitet</b>." },
        { type: "tf", q: "En „ihr arbeitet“ hay una -e- extra porque la raíz termina en -t.", answer: true, explain: "Correcto: arbeit + <b>e</b> + t. Sin esa -e- no se podría pronunciar." }
      ]
    },
    // ───────────────────────── GRAMÁTICA 4 ─────────────────────────
    {
      id: "a1-1-g04",
      section: "grammar",
      title: "Sustantivos: género, artículos y plural",
      summary: "der, die, das; ein, eine; mayúsculas y las terminaciones de plural más comunes.",
      theory: [
        {
          type: "text",
          title: "Todos los sustantivos con mayúscula",
          html: "En alemán <b>todos los sustantivos</b> se escriben con mayúscula inicial, no solo los nombres propios: <i>der <b>T</b>isch</i> (la mesa), <i>das <b>B</b>uch</i> (el libro), <i>die <b>S</b>tadt</i> (la ciudad).<br><br>Es una gran ayuda al leer: si ves una mayúscula en medio de la frase, ¡es un sustantivo!"
        },
        {
          type: "text",
          title: "Tres géneros: masculino, femenino y neutro",
          html: "El español tiene dos géneros (el/la). El alemán tiene <b>tres</b>:<br>• <b>der</b> → masculino: <i>der Mann</i> (el hombre)<br>• <b>die</b> → femenino: <i>die Frau</i> (la mujer)<br>• <b>das</b> → neutro: <i>das Kind</i> (el niño/la niña)<br><br>El género de las cosas <b>no coincide</b> muchas veces con el español: <i>der Tisch</i> (la mesa, masculino), <i>die Sonne</i> (el sol, femenino), <i>das Mädchen</i> (la chica, ¡neutro!).<br><br>Por eso la regla de oro es: <b>aprende cada sustantivo siempre con su artículo</b>."
        },
        {
          type: "table",
          title: "Artículo determinado e indeterminado (nominativo)",
          headers: ["Género", "Determinado (el/la)", "Indeterminado (un/una)", "Ejemplo"],
          rows: [
            ["masculino", "der", "ein", "der Mann – ein Mann"],
            ["femenino", "die", "eine", "die Frau – eine Frau"],
            ["neutro", "das", "ein", "das Kind – ein Kind"],
            ["plural", "die", "— (sin artículo)", "die Kinder – Kinder"]
          ],
          note: "En plural el artículo es siempre die, para los tres géneros. Y no existe «unos/unas»: simplemente no se pone artículo."
        },
        {
          type: "text",
          title: "Pistas para adivinar el género",
          html: "No hay reglas perfectas, pero estas pistas funcionan muy a menudo:<br>• <b>femenino (die)</b>: palabras en <b>-e</b> (<i>die Lampe, die Tasche</i>), <b>-ung</b> (<i>die Zeitung</i>), <b>-heit, -keit</b>, <b>-ion</b> (<i>die Information</i>) y <b>-in</b> para mujeres (<i>die Lehrerin</i>).<br>• <b>neutro (das)</b>: diminutivos en <b>-chen</b> y <b>-lein</b> (<i>das Mädchen, das Brötchen</i>).<br>• <b>masculino (der)</b>: hombres y profesiones masculinas (<i>der Lehrer</i>), días, meses y estaciones (<i>der Montag</i>).<br>• <b>Palabras compuestas</b>: el género lo decide la <b>última</b> palabra: <i>das Haus + die Tür = <b>die</b> Haustür</i>."
        },
        {
          type: "table",
          title: "El plural: terminaciones principales",
          headers: ["Terminación", "Singular", "Plural", "Típico de…"],
          rows: [
            ["-e (a veces con Umlaut)", "der Tag / der Stuhl", "die Tage / die Stühle", "muchos masculinos"],
            ["-(e)n", "die Frau / die Lampe", "die Frauen / die Lampen", "casi todos los femeninos"],
            ["-nen", "die Lehrerin", "die Lehrerinnen", "femeninos en -in"],
            ["-er (con Umlaut si se puede)", "das Kind / das Buch", "die Kinder / die Bücher", "muchos neutros"],
            ["— (sin cambio, a veces Umlaut)", "der Lehrer / der Apfel", "die Lehrer / die Äpfel", "palabras en -er, -el, -en, -chen"],
            ["-s", "das Auto / das Handy", "die Autos / die Handys", "palabras extranjeras y en -a, -o, -i, -y"]
          ],
          note: "Lo más práctico: aprende cada palabra así → der Tisch, die Tische / das Buch, die Bücher."
        },
        {
          type: "examples",
          title: "Artículos en singular",
          items: [
            { de: "Das ist <b>ein</b> Tisch. <b>Der</b> Tisch ist neu.", es: "Es una mesa. La mesa es nueva.", note: "Tisch es masculino en alemán" },
            { de: "Das ist <b>ein</b> Stuhl. <b>Der</b> Stuhl ist bequem.", es: "Es una silla. La silla es cómoda.", note: "masculino" },
            { de: "Das ist <b>eine</b> Lampe. <b>Die</b> Lampe ist modern.", es: "Es una lámpara. La lámpara es moderna.", note: "femenino (-e)" },
            { de: "Das ist <b>ein</b> Buch. <b>Das</b> Buch ist gut.", es: "Es un libro. El libro es bueno.", note: "neutro" },
            { de: "<b>Das</b> Mädchen heißt Lena.", es: "La chica se llama Lena.", note: "-chen → siempre das" },
            { de: "<b>Die</b> Sonne ist warm.", es: "El sol calienta.", note: "femenino en alemán, masculino en español" },
            { de: "<b>Der</b> Mond ist schön.", es: "La luna es bonita.", note: "masculino en alemán, femenino en español" },
            { de: "Das ist <b>eine</b> Lehrerin.", es: "Es una profesora." },
            { de: "<b>Die</b> Zeitung ist von heute.", es: "El periódico es de hoy.", note: "-ung → femenino" }
          ]
        },
        {
          type: "examples",
          title: "Plurales",
          items: [
            { de: "Das sind <b>die Kinder</b> von Frau Lang.", es: "Estos son los niños de la señora Lang.", note: "das Kind → die Kinder" },
            { de: "<b>Die Bücher</b> sind teuer.", es: "Los libros son caros.", note: "das Buch → die Bücher" },
            { de: "Hier sind zwei <b>Stühle</b>.", es: "Aquí hay dos sillas.", note: "der Stuhl → die Stühle" },
            { de: "Das sind <b>Autos</b> aus Japan.", es: "Son coches de Japón.", note: "plural sin artículo = «unos»" },
            { de: "<b>Die Frauen</b> kommen aus Polen.", es: "Las mujeres son de Polonia.", note: "die Frau → die Frauen" },
            { de: "<b>Die Lehrerinnen</b> sind nett.", es: "Las profesoras son simpáticas.", note: "-in → -innen" },
            { de: "Hier sind drei <b>Äpfel</b>.", es: "Aquí hay tres manzanas.", note: "der Apfel → die Äpfel" }
          ]
        },
        {
          type: "tip",
          title: "Aprende con colores",
          html: "Muchos estudiantes usan colores: <b>azul</b> para <b>der</b>, <b>rojo</b> para <b>die</b>, <b>verde</b> para <b>das</b>. Escribe tus tarjetas de vocabulario así: <i>der Tisch, -e</i> (el -e indica el plural: die Tische). Y para presentar cosas: <b>Das ist…</b> (singular) / <b>Das sind…</b> (plural)."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• Copiar el género del español: ✗ <i>die Tisch</i> (porque «la mesa») → ✓ <b>der Tisch</b>.<br>• Olvidar la mayúscula: ✗ <i>das buch</i> → ✓ <b>das Buch</b>.<br>• Poner «unos» en plural: ✗ <i>eine Autos</i> → ✓ <b>Autos</b>.<br>• Pensar que la -s es el plural normal: solo lo es en palabras extranjeras (<i>Autos, Handys</i>). ✗ <i>Kinds</i> → ✓ <b>Kinder</b>."
        }
      ],
      vocab: [
        { de: "der Mann, die Männer", es: "el hombre" },
        { de: "die Frau, die Frauen", es: "la mujer; señora" },
        { de: "das Kind, die Kinder", es: "el niño / la niña" },
        { de: "das Mädchen, die Mädchen", es: "la chica, la niña" },
        { de: "der Tisch, die Tische", es: "la mesa" },
        { de: "der Stuhl, die Stühle", es: "la silla" },
        { de: "die Lampe, die Lampen", es: "la lámpara" },
        { de: "das Buch, die Bücher", es: "el libro" },
        { de: "das Auto, die Autos", es: "el coche" },
        { de: "die Tasche, die Taschen", es: "el bolso, la bolsa" },
        { de: "das Handy, die Handys", es: "el móvil" },
        { de: "die Zeitung, die Zeitungen", es: "el periódico" },
        { de: "der Apfel, die Äpfel", es: "la manzana" },
        { de: "neu", es: "nuevo/a" },
        { de: "teuer", es: "caro/a" }
      ],
      exercises: [
        { type: "mc", q: "___ Tisch ist neu.", options: ["Der", "Die", "Das"], answer: 0, explain: "<b>der Tisch</b> es masculino, aunque en español «mesa» sea femenino." },
        { type: "mc", q: "___ Lampe ist modern.", options: ["Der", "Die", "Das"], answer: 1, explain: "<b>die Lampe</b>: muchas palabras terminadas en -e son femeninas." },
        { type: "mc", q: "___ Mädchen heißt Sara.", options: ["Der", "Die", "Das"], answer: 2, explain: "Todas las palabras en <b>-chen</b> son neutras: <b>das Mädchen</b>." },
        { type: "mc", q: "¿Qué género tiene probablemente „Wohnung“ (piso)?", options: ["der", "die", "das"], answer: 1, explain: "Las palabras en <b>-ung</b> son femeninas: <b>die Wohnung</b>." },
        { type: "mc", q: "¿Cuál es el plural de „das Kind“?", options: ["die Kinds", "die Kinder", "die Kinden"], answer: 1, explain: "Muchos neutros hacen el plural en <b>-er</b>: das Kind → <b>die Kinder</b>." },
        { type: "mc", q: "¿Qué frase está bien escrita?", options: ["das Kind heißt Tim.", "Das kind heißt Tim.", "Das Kind heißt Tim."], answer: 2, explain: "Mayúscula al principio de frase y en todos los sustantivos: <b>Das Kind heißt Tim.</b>" },
        { type: "fill", q: "Das ist ___ Tasche. (una)", answers: ["eine"], explain: "die Tasche es femenino → artículo indeterminado <b>eine</b>." },
        { type: "fill", q: "Das ist ___ Buch. (un)", answers: ["ein"], explain: "das Buch es neutro → <b>ein</b> (igual que el masculino)." },
        { type: "fill", q: "___ Auto ist neu. (el)", answers: ["Das"], explain: "<b>das Auto</b> es neutro." },
        { type: "fill", q: "Hier sind zwei ___. (Buch)", answers: ["Bücher"], explain: "das Buch → <b>die Bücher</b>: plural en -er y con Umlaut (u → ü)." },
        { type: "tf", q: "En alemán todos los sustantivos se escriben con mayúscula.", answer: true, explain: "Correcto. No solo los nombres propios: <b>der Tisch, die Stadt, das Buch</b>." },
        { type: "tf", q: "En plural el artículo determinado es siempre „die“, sea cual sea el género.", answer: true, explain: "Correcto: der Mann → <b>die</b> Männer, das Kind → <b>die</b> Kinder, die Frau → <b>die</b> Frauen." },
        { type: "match", q: "Relaciona cada singular con su plural.", pairs: [["der Mann", "die Männer"], ["die Frau", "die Frauen"], ["das Auto", "die Autos"], ["der Lehrer", "die Lehrer"], ["der Stuhl", "die Stühle"]] },
        { type: "translate", q: "Es una mesa. La mesa es nueva.", answers: ["Das ist ein Tisch. Der Tisch ist neu."], explain: "Primero <b>ein Tisch</b> (algo nuevo en la conversación), luego <b>der Tisch</b> (ya sabemos cuál)." },
        { type: "order", q: "Ordena: «Las mujeres son de Austria.»", words: ["Die", "Frauen", "kommen", "aus", "Österreich."], explain: "<b>Die Frauen kommen aus Österreich.</b> Plural de die Frau = die Frauen; verbo en forma de plural (kommen)." }
      ]
    },
    // ───────────────────────── GRAMÁTICA 5 ─────────────────────────
    {
      id: "a1-1-g05",
      section: "grammar",
      title: "El verbo haben y el acusativo con ein/kein",
      summary: "Ich habe einen Bruder: haben (tener) y el primer contacto con el acusativo.",
      theory: [
        {
          type: "text",
          title: "haben = tener",
          html: "<b>haben</b> es, junto con sein, el verbo más importante del alemán. Significa «tener» y es casi regular: solo cambia en <b>du</b> y <b>er/sie/es</b>, donde desaparece la -b-: <i>du ha<b>st</b>, er ha<b>t</b></i>."
        },
        {
          type: "table",
          title: "haben en presente",
          headers: ["Pronombre", "haben", "Ejemplo"],
          rows: [
            ["ich", "habe", "Ich habe Zeit."],
            ["du", "hast", "Hast du Hunger?"],
            ["er / sie / es", "hat", "Er hat ein Auto."],
            ["wir", "haben", "Wir haben Durst."],
            ["ihr", "habt", "Habt ihr Kinder?"],
            ["sie / Sie", "haben", "Haben Sie Fragen?"]
          ]
        },
        {
          type: "text",
          title: "¿Qué es el acusativo?",
          html: "En la frase <i>Ich habe einen Hund</i> (Tengo un perro), «un perro» es lo que tengo: el <b>complemento directo</b>. En alemán el complemento directo va en un «caso» llamado <b>acusativo</b>, y eso a veces cambia el artículo.<br><br>¡Buena noticia! En acusativo <b>solo cambia el masculino</b>:<br>• der → <b>den</b><br>• ein → <b>einen</b><br>• kein → <b>keinen</b><br><br>Femenino, neutro y plural se quedan <b>igual</b> que en nominativo.<br><br>Además de <i>haben</i>, otros verbos frecuentes llevan acusativo: <i>brauchen</i> (necesitar), <i>kaufen</i> (comprar), <i>suchen</i> (buscar), <i>trinken</i> (beber)."
        },
        {
          type: "table",
          title: "Nominativo (Das ist…) y acusativo (Ich habe…)",
          headers: ["Género", "Nominativo", "Acusativo", "Negación (acusativo)"],
          rows: [
            ["masculino", "ein Hund", "einen Hund", "keinen Hund"],
            ["femenino", "eine Katze", "eine Katze", "keine Katze"],
            ["neutro", "ein Fahrrad", "ein Fahrrad", "kein Fahrrad"],
            ["plural", "Kinder", "Kinder", "keine Kinder"]
          ],
          note: "Solo la fila del masculino cambia: ein → einen, kein → keinen."
        },
        {
          type: "text",
          title: "kein = «no… ningún / no tengo…»",
          html: "<b>kein</b> es la negación de <b>ein</b> (y de los sustantivos sin artículo). Se declina como ein:<br><i>Ich habe <b>einen</b> Bruder.</i> → <i>Ich habe <b>keinen</b> Bruder.</i> (No tengo hermano.)<br><i>Ich habe Zeit.</i> → <i>Ich habe <b>keine</b> Zeit.</i> (No tengo tiempo.)<br><br>En español decimos «no tengo coche»; en alemán no se dice «nicht ein Auto», sino <b>kein Auto</b>. (En la lección 7 verás cuándo se usa <b>nicht</b>.)"
        },
        {
          type: "examples",
          title: "haben en frases",
          items: [
            { de: "Ich <b>habe</b> heute Zeit.", es: "Hoy tengo tiempo." },
            { de: "<b>Hast</b> du Hunger?", es: "¿Tienes hambre?" },
            { de: "Er <b>hat</b> ein Auto.", es: "Él tiene un coche." },
            { de: "Sie <b>hat</b> zwei Kinder.", es: "Ella tiene dos hijos.", note: "Kinder = niños / hijos" },
            { de: "Wir <b>haben</b> Durst.", es: "Tenemos sed." },
            { de: "<b>Habt</b> ihr Kinder?", es: "¿Tenéis hijos?" },
            { de: "<b>Haben</b> Sie Fragen?", es: "¿Tiene(n) usted(es) preguntas?" }
          ]
        },
        {
          type: "examples",
          title: "El acusativo con ein / kein",
          items: [
            { de: "Ich habe <b>einen</b> Bruder.", es: "Tengo un hermano.", note: "der Bruder → einen" },
            { de: "Ich habe <b>eine</b> Schwester.", es: "Tengo una hermana.", note: "femenino: no cambia" },
            { de: "Er hat <b>ein</b> Handy.", es: "Él tiene un móvil.", note: "neutro: no cambia" },
            { de: "Wir haben <b>keinen</b> Hund.", es: "No tenemos perro.", note: "der Hund → keinen" },
            { de: "Sie hat <b>keine</b> Zeit.", es: "Ella no tiene tiempo." },
            { de: "Ich habe <b>kein</b> Auto.", es: "No tengo coche." },
            { de: "Habt ihr Kinder? – Nein, wir haben <b>keine</b> Kinder.", es: "¿Tenéis hijos? – No, no tenemos hijos.", note: "plural → keine" },
            { de: "Hast du <b>einen</b> Kuli? – Ja, hier, bitte.", es: "¿Tienes un boli? – Sí, aquí tienes.", note: "der Kuli → einen" },
            { de: "Ich brauche <b>einen</b> Stift.", es: "Necesito un lápiz / bolígrafo.", note: "brauchen + acusativo" },
            { de: "Ich kaufe <b>einen</b> Kaffee.", es: "Compro un café.", note: "der Kaffee → einen" },
            { de: "Ich habe <b>den</b> Schlüssel.", es: "Tengo la llave.", note: "der → den" }
          ]
        },
        {
          type: "tip",
          title: "Truco para recordar",
          html: "Piensa: <b>«el masculino se pone -en»</b>.<br>der → d<b>en</b> · ein → ein<b>en</b> · kein → kein<b>en</b>.<br>Si el sustantivo no es masculino, en acusativo no tienes que cambiar nada."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• Edad: ✗ <i>Ich habe 20 Jahre.</i> → ✓ <b>Ich bin 20 Jahre alt.</b><br>• Pero hambre, sed y tiempo sí van con haben, como en español: <b>Ich habe Hunger / Durst / Zeit.</b> (✗ <i>Ich bin Hunger</i>)<br>• Olvidar el acusativo masculino: ✗ <i>Ich habe ein Bruder.</i> → ✓ <b>Ich habe einen Bruder.</b><br>• ✗ <i>Ich habe nicht ein Auto.</i> → ✓ <b>Ich habe kein Auto.</b>"
        }
      ],
      vocab: [
        { de: "haben", es: "tener" },
        { de: "der Bruder, die Brüder", es: "el hermano" },
        { de: "die Schwester, die Schwestern", es: "la hermana" },
        { de: "die Eltern (pl.)", es: "los padres" },
        { de: "der Hund, die Hunde", es: "el perro" },
        { de: "die Katze, die Katzen", es: "el gato / la gata" },
        { de: "das Fahrrad, die Fahrräder", es: "la bicicleta" },
        { de: "der Kuli, die Kulis", es: "el boli" },
        { de: "der Schlüssel, die Schlüssel", es: "la llave" },
        { de: "die Zeit", es: "el tiempo (disponible)" },
        { de: "der Hunger", es: "el hambre" },
        { de: "der Durst", es: "la sed" },
        { de: "brauchen", es: "necesitar" },
        { de: "kaufen", es: "comprar" },
        { de: "kein / keine", es: "ningún, ninguna / no… (un)" }
      ],
      exercises: [
        { type: "fill", q: "Ich ___ einen Bruder.", answers: ["habe"], explain: "ich → <b>habe</b>." },
        { type: "fill", q: "___ du Zeit?", answers: ["Hast"], explain: "du → <b>hast</b> (sin b). En la pregunta de sí/no el verbo va primero." },
        { type: "fill", q: "Er ___ ein Fahrrad.", answers: ["hat"], explain: "er/sie/es → <b>hat</b>." },
        { type: "fill", q: "Ihr ___ eine Katze.", answers: ["habt"], explain: "ihr → <b>habt</b>." },
        { type: "mc", q: "Ich habe ___ Hund.", options: ["ein", "einen", "eine"], answer: 1, explain: "der Hund es masculino y va en acusativo (complemento de haben) → <b>einen</b>." },
        { type: "mc", q: "Sie hat ___ Schwester.", options: ["einen", "eine", "ein"], answer: 1, explain: "die Schwester es femenino: en acusativo no cambia → <b>eine</b>." },
        { type: "mc", q: "Wir haben ___ Auto. (no tenemos coche)", options: ["kein", "keinen", "nicht"], answer: 0, explain: "das Auto es neutro: en acusativo no cambia → <b>kein</b> Auto." },
        { type: "mc", q: "¿Cómo se dice «Tengo 30 años»?", options: ["Ich habe 30 Jahre.", "Ich bin 30 Jahre alt.", "Ich habe 30 Jahre alt."], answer: 1, explain: "La edad va con <b>sein</b>: <b>Ich bin 30 Jahre alt.</b>" },
        { type: "fill", q: "Ich habe ___ Zeit. (no tengo tiempo)", answers: ["keine"], explain: "die Zeit es femenino → <b>keine</b> Zeit." },
        { type: "fill", q: "Ich habe ___ Bruder, aber ___ Schwester. (un / ninguna)", blanks: [["einen"], ["keine"]], explain: "Ich habe <b>einen</b> Bruder (masculino, acusativo), aber <b>keine</b> Schwester (femenino)." },
        { type: "match", q: "Relaciona: ¿cómo queda en acusativo (Ich habe…)?", pairs: [["ein Hund", "einen Hund"], ["eine Katze", "eine Katze"], ["ein Handy", "ein Handy"], ["kein Kuli", "keinen Kuli"], ["der Schlüssel", "den Schlüssel"]] },
        { type: "translate", q: "Tengo hambre.", answers: ["Ich habe Hunger."], explain: "Igual que en español: <b>Ich habe Hunger.</b> (sin artículo)." },
        { type: "translate", q: "No tengo hermano.", answers: ["Ich habe keinen Bruder."], explain: "der Bruder → acusativo masculino negativo: <b>keinen</b> Bruder." },
        { type: "order", q: "Ordena: «¿Tienes un perro?»", words: ["Hast", "du", "einen", "Hund?"], explain: "Pregunta de sí/no: verbo primero. der Hund → <b>einen</b> Hund." },
        { type: "tf", q: "En acusativo cambian los artículos de los tres géneros.", answer: false, explain: "Falso. Solo cambia el <b>masculino</b>: der → den, ein → einen, kein → keinen." }
      ]
    },
    // ───────────────────────── GRAMÁTICA 6 ─────────────────────────
    {
      id: "a1-1-g06",
      section: "grammar",
      title: "El orden de la frase y las preguntas",
      summary: "El verbo en 2.ª posición, la inversión, las preguntas W- y las preguntas de sí/no.",
      theory: [
        {
          type: "text",
          title: "La regla de oro: el verbo en la posición 2",
          html: "En una frase afirmativa alemana, el verbo conjugado va <b>siempre en la segunda posición</b>.<br><br>Ojo: «posición» no es lo mismo que «palabra». Una posición puede ser un bloque de varias palabras: <i>[Anna und Tom] <b>kommen</b> aus Peru.</i> → «Anna und Tom» ocupa la posición 1.<br><br>En español el orden es bastante libre; en alemán, el verbo es como un ancla: no se mueve de su sitio."
        },
        {
          type: "text",
          title: "La inversión",
          html: "La posición 1 no tiene por qué ser el sujeto. Puedes empezar por una expresión de tiempo, de lugar u otro elemento para darle énfasis. Entonces el <b>sujeto pasa detrás del verbo</b> (inversión):<br><br><i>Ich <b>lerne</b> heute Deutsch.</i><br><i>Heute <b>lerne</b> ich Deutsch.</i> (no ✗ <i>Heute ich lerne</i>)<br><br>El verbo sigue en la posición 2; lo que cambia es el sitio del sujeto."
        },
        {
          type: "table",
          title: "Posición 2 en frases afirmativas",
          headers: ["Posición 1", "Posición 2 (verbo)", "Resto"],
          rows: [
            ["Ich", "wohne", "in Berlin."],
            ["In Berlin", "wohne", "ich."],
            ["Heute", "lerne", "ich Deutsch."],
            ["Anna und Tom", "kommen", "aus Peru."],
            ["Morgen", "arbeitet", "Herr Schulz nicht."]
          ]
        },
        {
          type: "text",
          title: "Preguntas con palabra interrogativa (W-Fragen)",
          html: "Casi todas las palabras interrogativas empiezan por <b>W</b>. Se colocan en la posición 1, el verbo va en la 2 y después el sujeto:<br><br><b>W-Wort + verbo + sujeto + …?</b><br><i>Wo <b>wohnst</b> du?</i> (¿Dónde vives?)<br><br>La entonación normalmente <b>baja</b> al final."
        },
        {
          type: "table",
          title: "Las palabras W más importantes",
          headers: ["W-Wort", "Español", "Ejemplo"],
          rows: [
            ["wer", "quién", "Wer ist das?"],
            ["was", "qué", "Was machst du?"],
            ["wo", "dónde", "Wo wohnen Sie?"],
            ["woher", "de dónde", "Woher kommst du?"],
            ["wie", "cómo", "Wie heißt du?"],
            ["wie alt", "cuántos años", "Wie alt bist du?"],
            ["wann", "cuándo", "Wann kommt der Bus?"]
          ]
        },
        {
          type: "text",
          title: "Preguntas de sí/no",
          html: "Si la respuesta es <b>ja</b> o <b>nein</b>, la pregunta empieza directamente por el <b>verbo</b> (posición 1):<br><br><i><b>Kommst</b> du aus Spanien?</i> – Ja. / Nein, aus Mexiko.<br><i><b>Sprechen</b> Sie Englisch?</i> – Ja, ein bisschen.<br><br>En español a menudo solo cambia la entonación («¿Vienes de España?»); en alemán <b>cambia el orden</b>, y además la entonación <b>sube</b> al final."
        },
        {
          type: "table",
          title: "Resumen: tipos de frase",
          headers: ["Tipo", "Posición 1", "Posición 2", "Resto"],
          rows: [
            ["Afirmación", "Ich", "komme", "aus Spanien."],
            ["Inversión", "Heute", "komme", "ich."],
            ["Pregunta W-", "Woher", "kommst", "du?"],
            ["Pregunta sí/no", "Kommst", "du", "aus Spanien?"]
          ]
        },
        {
          type: "examples",
          title: "Verbo en posición 2 e inversión",
          items: [
            { de: "Ich <b>lerne</b> heute Deutsch.", es: "Hoy aprendo alemán." },
            { de: "Heute <b>lerne</b> ich Deutsch.", es: "Hoy aprendo alemán.", note: "inversión: verbo + sujeto" },
            { de: "In Madrid <b>wohnt</b> Pedro.", es: "En Madrid vive Pedro." },
            { de: "Am Montag <b>arbeite</b> ich.", es: "El lunes trabajo." },
            { de: "Jetzt <b>trinken</b> wir Kaffee.", es: "Ahora tomamos café." },
            { de: "Deutsch <b>lerne</b> ich gern.", es: "Me gusta aprender alemán.", note: "énfasis en «alemán»" },
            { de: "Morgen <b>kommt</b> Anna.", es: "Mañana viene Anna." },
            { de: "Ich komme aus Spanien und ich <b>wohne</b> in Bonn.", es: "Soy de España y vivo en Bonn.", note: "und no cuenta como posición" }
          ]
        },
        {
          type: "examples",
          title: "Preguntas",
          items: [
            { de: "<b>Wer</b> ist das? – Das ist Herr Klein.", es: "¿Quién es? – Es el señor Klein." },
            { de: "<b>Was</b> machst du? – Ich lerne.", es: "¿Qué haces? – Estudio." },
            { de: "<b>Wo</b> wohnen Sie? – In Köln.", es: "¿Dónde vive usted? – En Colonia." },
            { de: "<b>Woher</b> kommt ihr? – Aus Kolumbien.", es: "¿De dónde sois? – De Colombia." },
            { de: "<b>Wie</b> heißt sie? – Sie heißt Mia.", es: "¿Cómo se llama ella? – Se llama Mia." },
            { de: "<b>Wann</b> kommst du? – Um acht.", es: "¿Cuándo vienes? – A las ocho." },
            { de: "<b>Kommst</b> du aus Italien? – Nein, aus Spanien.", es: "¿Eres de Italia? – No, de España.", note: "sí/no: verbo primero" },
            { de: "<b>Sprechen</b> Sie Englisch? – Ja, ein bisschen.", es: "¿Habla usted inglés? – Sí, un poco." },
            { de: "<b>Wohnst</b> du hier? – Ja.", es: "¿Vives aquí? – Sí." },
            { de: "<b>Ist</b> das Frau Becker? – Ja, das ist Frau Becker.", es: "¿Es esa la señora Becker? – Sí, es la señora Becker." }
          ]
        },
        {
          type: "tip",
          title: "und, aber, oder: posición 0",
          html: "Las conjunciones <b>und</b> (y), <b>aber</b> (pero) y <b>oder</b> (o) unen dos frases pero <b>no ocupan ninguna posición</b>. Después de ellas, el orden es normal:<br><i>Ich lerne Deutsch, <b>aber</b> ich <b>spreche</b> noch nicht gut.</i><br><i>Kommst du aus Spanien <b>oder</b> aus Mexiko?</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Heute ich lerne Deutsch.</i> → ✓ <b>Heute lerne ich Deutsch.</b><br>• ✗ <i>Wo du wohnst?</i> → ✓ <b>Wo wohnst du?</b><br>• ✗ <i>Du kommst aus Spanien?</i> (solo con entonación) → ✓ <b>Kommst du aus Spanien?</b><br>• Si sabes inglés, ¡cuidado! <b>wer</b> = quién (no «where»), <b>wo</b> = dónde, <b>wie</b> = cómo."
        }
      ],
      vocab: [
        { de: "wer", es: "quién" },
        { de: "was", es: "qué" },
        { de: "wo", es: "dónde" },
        { de: "woher", es: "de dónde" },
        { de: "wie", es: "cómo" },
        { de: "wann", es: "cuándo" },
        { de: "heute", es: "hoy" },
        { de: "morgen", es: "mañana" },
        { de: "jetzt", es: "ahora" },
        { de: "hier", es: "aquí" },
        { de: "Sprechen Sie…?", es: "¿Habla usted…?" },
        { de: "Englisch / Spanisch", es: "inglés / español (idioma)" },
        { de: "ein bisschen", es: "un poco" },
        { de: "und / aber / oder", es: "y / pero / o" }
      ],
      exercises: [
        { type: "order", q: "Ordena empezando por «Heute»: «Hoy aprendo alemán.»", words: ["Heute", "lerne", "ich", "Deutsch."], answers: ["Ich lerne heute Deutsch."], explain: "Si empiezas por <b>Heute</b>, el verbo sigue en posición 2 y el sujeto va detrás: <b>Heute lerne ich Deutsch.</b>" },
        { type: "order", q: "Ordena: «¿Dónde vives?»", words: ["Wo", "wohnst", "du?"], explain: "W-Wort + verbo + sujeto: <b>Wo wohnst du?</b>" },
        { type: "order", q: "Ordena: «¿Eres de Italia?»", words: ["Kommst", "du", "aus", "Italien?"], explain: "Pregunta de sí/no: el verbo va en posición 1: <b>Kommst du aus Italien?</b>" },
        { type: "order", q: "Ordena empezando por el lugar: «En Berlín vive Anna.»", words: ["In", "Berlin", "wohnt", "Anna."], answers: ["Anna wohnt in Berlin."], explain: "«In Berlin» es un bloque (posición 1), el verbo <b>wohnt</b> va en la 2 y el sujeto detrás." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Morgen Paul kommt.", "Morgen kommt Paul.", "Morgen Paul kommen."], answer: 1, explain: "Tras <b>Morgen</b> (posición 1) viene el verbo y luego el sujeto: <b>Morgen kommt Paul.</b>" },
        { type: "mc", q: "___ kommst du? – Aus Mexiko.", options: ["Wo", "Woher", "Wer"], answer: 1, explain: "La respuesta es un origen (aus…), así que la pregunta es <b>Woher</b> (de dónde)." },
        { type: "fill", q: "___ heißt du? – Ich heiße Jonas.", answers: ["Wie"], explain: "Para preguntar el nombre: <b>Wie</b> heißt du? (literalmente «¿cómo te llamas?»)." },
        { type: "fill", q: "___ ist das? – Das ist Frau Schmidt.", answers: ["Wer"], explain: "Para preguntar por una persona: <b>Wer</b> (quién)." },
        { type: "fill", q: "___ wohnen Sie? – In Köln.", answers: ["Wo"], explain: "Para el lugar: <b>Wo</b> (dónde)." },
        { type: "fill", q: "___ machst du? – Ich lerne Deutsch.", answers: ["Was"], explain: "Para preguntar por una cosa o actividad: <b>Was</b> (qué)." },
        { type: "fill", q: "___ kommt der Bus? – Um neun Uhr.", answers: ["Wann"], explain: "La respuesta es una hora, así que se pregunta con <b>Wann</b> (cuándo)." },
        { type: "match", q: "Relaciona cada pregunta con su respuesta.", pairs: [["Wie heißen Sie?", "Ich heiße Maria Ruiz."], ["Woher kommen Sie?", "Aus Argentinien."], ["Wo wohnen Sie?", "In Hamburg."], ["Wie alt sind Sie?", "Ich bin 41."], ["Sprechen Sie Deutsch?", "Ja, ein bisschen."]] },
        { type: "tf", q: "En una pregunta de sí/no, el verbo va en la primera posición.", answer: true, explain: "Correcto: <b>Wohnst</b> du hier? / <b>Sind</b> Sie Herr Lang?" },
        { type: "translate", q: "¿Habla usted alemán?", answers: ["Sprechen Sie Deutsch?"], explain: "Pregunta de sí/no formal: verbo + <b>Sie</b>: <b>Sprechen Sie Deutsch?</b>" },
        { type: "translate", q: "Mañana trabajo.", answers: ["Morgen arbeite ich.", "Ich arbeite morgen."], explain: "Dos órdenes posibles, siempre con el verbo en posición 2: <b>Morgen arbeite ich.</b> / <b>Ich arbeite morgen.</b>" }
      ]
    },
    // ───────────────────────── GRAMÁTICA 7 ─────────────────────────
    {
      id: "a1-1-g07",
      section: "grammar",
      title: "Negación (nicht / kein), números 0–100 y la hora",
      summary: "Cuándo usar nicht y cuándo kein, cómo contar hasta cien y decir la hora oficial.",
      theory: [
        {
          type: "text",
          title: "Dos maneras de decir «no»",
          html: "Para responder, basta con <b>nein</b>. Pero para negar una frase, el alemán tiene dos palabras:<br><br>• <b>kein</b> niega un <b>sustantivo</b> que llevaría <b>ein/eine</b> o que va <b>sin artículo</b>: <i>Das ist <b>kein</b> Hund.</i> / <i>Ich habe <b>keine</b> Zeit.</i><br>• <b>nicht</b> niega <b>todo lo demás</b>: verbos, adjetivos, nombres propios, lugares, sustantivos con der/die/das: <i>Ich arbeite <b>nicht</b>.</i> / <i>Das ist <b>nicht</b> teuer.</i><br><br>Pregunta clave: ¿en la frase afirmativa hay <b>ein/eine</b> o un sustantivo sin artículo? → <b>kein</b>. Si no → <b>nicht</b>."
        },
        {
          type: "table",
          title: "¿nicht o kein?",
          headers: ["Caso", "Frase afirmativa", "Frase negativa"],
          rows: [
            ["sustantivo con ein/eine", "Das ist ein Hund.", "Das ist kein Hund."],
            ["sustantivo sin artículo", "Ich habe Zeit.", "Ich habe keine Zeit."],
            ["plural sin artículo", "Wir haben Kinder.", "Wir haben keine Kinder."],
            ["verbo", "Ich arbeite heute.", "Ich arbeite heute nicht."],
            ["adjetivo", "Das Hotel ist teuer.", "Das Hotel ist nicht teuer."],
            ["nombre propio", "Ich bin Tom.", "Ich bin nicht Tom."],
            ["lugar", "Sie wohnt in Wien.", "Sie wohnt nicht in Wien."],
            ["sustantivo con der/die/das", "Das ist der Bus.", "Das ist nicht der Bus."]
          ],
          note: "kein se declina como ein: kein (masc./neutro), keine (fem./plural) y keinen (masc. en acusativo)."
        },
        {
          type: "text",
          title: "¿Dónde va «nicht»?",
          html: "Regla sencilla para A1:<br>• Si niegas la acción entera, <b>nicht</b> va <b>al final</b>: <i>Ich komme heute <b>nicht</b>.</i> / <i>Ich verstehe das <b>nicht</b>.</i><br>• Si niegas un adjetivo o un lugar, <b>nicht</b> va <b>justo delante</b>: <i>Das ist <b>nicht</b> gut.</i> / <i>Er wohnt <b>nicht</b> in Berlin.</i>"
        },
        {
          type: "examples",
          title: "Negación en frases",
          items: [
            { de: "Das ist <b>kein</b> Hund, das ist eine Katze.", es: "No es un perro, es un gato." },
            { de: "Ich habe <b>keine</b> Zeit.", es: "No tengo tiempo." },
            { de: "Wir haben <b>keine</b> Kinder.", es: "No tenemos hijos." },
            { de: "Ich habe <b>kein</b> Auto.", es: "No tengo coche." },
            { de: "Er hat <b>keinen</b> Bruder.", es: "Él no tiene hermano.", note: "masc. acusativo" },
            { de: "Ich arbeite heute <b>nicht</b>.", es: "Hoy no trabajo.", note: "nicht al final" },
            { de: "Das Hotel ist <b>nicht</b> teuer.", es: "El hotel no es caro." },
            { de: "Er ist <b>nicht</b> Herr Braun.", es: "Él no es el señor Braun." },
            { de: "Sie wohnt <b>nicht</b> in Wien.", es: "Ella no vive en Viena." },
            { de: "Ich verstehe das <b>nicht</b>.", es: "No entiendo eso." },
            { de: "Ich bin <b>nicht</b> müde.", es: "No estoy cansado/a." }
          ]
        },
        {
          type: "text",
          title: "Los números de 0 a 100",
          html: "• <b>0–12</b> hay que aprenderlos de memoria.<br>• <b>13–19</b>: unidad + <b>zehn</b>: <i>drei<b>zehn</b></i> (13), <i>vier<b>zehn</b></i> (14).<br>• <b>Decenas</b>: casi todas terminan en <b>-zig</b>: <i>zwanzig, vierzig…</i> ¡Excepción: <b>dreißig</b> (30) con ß!<br>• <b>21–99</b>: ¡al revés que en español! Primero la <b>unidad</b>, luego <b>und</b> y al final la <b>decena</b>, todo junto: <i><b>ein</b>und<b>zwanzig</b></i> (21 = «uno y veinte»), <i>fünfundvierzig</i> (45).<br><br>Fíjate en <b>sechzehn, sechzig</b> (sin -s) y <b>siebzehn, siebzig</b> (sin -en)."
        },
        {
          type: "table",
          title: "0–19",
          headers: ["Número", "Alemán", "Número", "Alemán"],
          rows: [
            ["0", "null", "10", "zehn"],
            ["1", "eins", "11", "elf"],
            ["2", "zwei", "12", "zwölf"],
            ["3", "drei", "13", "dreizehn"],
            ["4", "vier", "14", "vierzehn"],
            ["5", "fünf", "15", "fünfzehn"],
            ["6", "sechs", "16", "sechzehn"],
            ["7", "sieben", "17", "siebzehn"],
            ["8", "acht", "18", "achtzehn"],
            ["9", "neun", "19", "neunzehn"]
          ]
        },
        {
          type: "table",
          title: "Decenas y ejemplos",
          headers: ["Número", "Alemán", "Número", "Alemán"],
          rows: [
            ["20", "zwanzig", "21", "einundzwanzig"],
            ["30", "dreißig", "34", "vierunddreißig"],
            ["40", "vierzig", "46", "sechsundvierzig"],
            ["50", "fünfzig", "57", "siebenundfünfzig"],
            ["60", "sechzig", "62", "zweiundsechzig"],
            ["70", "siebzig", "78", "achtundsiebzig"],
            ["80", "achtzig", "83", "dreiundachtzig"],
            ["90", "neunzig", "99", "neunundneunzig"],
            ["100", "(ein)hundert", "—", "—"]
          ]
        },
        {
          type: "text",
          title: "La hora oficial",
          html: "Para preguntar la hora: <b>Wie spät ist es?</b> o <b>Wie viel Uhr ist es?</b><br><br>La <b>hora oficial</b> (la de los trenes, la radio, las citas y los horarios) usa el reloj de 24 horas y es muy fácil:<br><b>Es ist + hora + Uhr + minutos.</b><br><br>8:00 → <i>Es ist acht Uhr.</i><br>9:15 → <i>Es ist neun Uhr fünfzehn.</i><br>14:30 → <i>Es ist vierzehn Uhr dreißig.</i><br>20:45 → <i>Es ist zwanzig Uhr fünfundvierzig.</i><br><br>Para decir <b>a qué hora</b> pasa algo, usa <b>um</b>: <i>Der Kurs beginnt <b>um</b> 18 Uhr.</i> (El curso empieza a las 18 h.)"
        },
        {
          type: "examples",
          title: "Números y horas en contexto",
          items: [
            { de: "Ich bin <b>dreiundzwanzig</b> Jahre alt.", es: "Tengo veintitrés años." },
            { de: "Das kostet <b>neunzehn</b> Euro.", es: "Eso cuesta diecinueve euros." },
            { de: "Das Zimmer hat die Nummer <b>siebenundvierzig</b>.", es: "La habitación tiene el número cuarenta y siete." },
            { de: "Wie spät ist es? – Es ist <b>acht Uhr</b>.", es: "¿Qué hora es? – Son las ocho." },
            { de: "Es ist <b>neun Uhr fünfzehn</b>.", es: "Son las nueve y cuarto (9:15)." },
            { de: "Es ist <b>ein Uhr</b>.", es: "Es la una (1:00).", note: "¡ein Uhr, no «eins Uhr»!" },
            { de: "Der Zug kommt <b>um vierzehn Uhr dreißig</b>.", es: "El tren llega a las 14:30." },
            { de: "Der Kurs beginnt <b>um achtzehn Uhr</b>.", es: "El curso empieza a las 18:00." },
            { de: "Es ist <b>zwanzig Uhr zehn</b>.", es: "Son las 20:10." }
          ]
        },
        {
          type: "tip",
          title: "Truco para los números del 21 al 99",
          html: "Piensa en cómo se decía antiguamente en español: «<b>uno y veinte</b>». En alemán: <b>ein-und-zwanzig</b>. Al oír un número, <b>escribe primero la segunda cifra</b>: oyes «fünfund…» → escribe _5, luego «…sechzig» → <b>65</b>. Y recuerda: en la terminación <b>-ig</b> la g suena como el «ch» de <i>ich</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• ✗ <i>Ich habe nicht Zeit.</i> → ✓ <b>Ich habe keine Zeit.</b><br>• ✗ <i>Das ist nicht ein Hund.</i> → ✓ <b>Das ist kein Hund.</b><br>• ✗ <i>sechszehn, siebenzehn, dreizig</i> → ✓ <b>sechzehn, siebzehn, dreißig</b><br>• ✗ <i>zwanzigeins</i> → ✓ <b>einundzwanzig</b> (y se escribe todo junto)<br>• 1:00 = ✓ <b>ein Uhr</b> (no ✗ <i>eins Uhr</i>)"
        }
      ],
      vocab: [
        { de: "nicht", es: "no (negación general)" },
        { de: "kein / keine", es: "ningún / ninguna; no… (un)" },
        { de: "die Zahl, die Zahlen", es: "el número" },
        { de: "die Uhr", es: "el reloj; (con números) hora" },
        { de: "Wie spät ist es?", es: "¿Qué hora es?" },
        { de: "um (+ hora)", es: "a las (+ hora)" },
        { de: "der Euro, die Euro", es: "el euro" },
        { de: "das Jahr, die Jahre", es: "el año" },
        { de: "kosten", es: "costar" },
        { de: "verstehen", es: "entender" },
        { de: "beginnen", es: "empezar" },
        { de: "teuer / billig", es: "caro / barato" },
        { de: "der Zug, die Züge", es: "el tren" },
        { de: "die Telefonnummer", es: "el número de teléfono" }
      ],
      exercises: [
        { type: "mc", q: "Das ist ___ Hund, das ist eine Katze.", options: ["nicht", "kein", "nicht ein"], answer: 1, explain: "Afirmativa: «Das ist <b>ein</b> Hund» → con ein se niega con <b>kein</b>." },
        { type: "mc", q: "Ich komme heute ___.", options: ["kein", "nicht", "keine"], answer: 1, explain: "Se niega el verbo (la acción) → <b>nicht</b>, al final de la frase." },
        { type: "fill", q: "Ich habe ___ Zeit.", answers: ["keine"], explain: "Zeit va sin artículo y es femenino → <b>keine</b> Zeit." },
        { type: "fill", q: "Das Hotel ist ___ teuer.", answers: ["nicht"], explain: "Se niega un adjetivo (teuer) → <b>nicht</b>, justo delante." },
        { type: "fill", q: "Wir haben ___ Auto.", answers: ["kein"], explain: "das Auto (neutro) con ein → <b>kein</b> Auto." },
        { type: "tf", q: "Para negar „Ich habe einen Bruder“ se dice „Ich habe nicht einen Bruder“.", answer: false, explain: "Falso. ein se niega con kein: <b>Ich habe keinen Bruder.</b>" },
        { type: "mc", q: "¿Cómo se dice 47?", options: ["vierzigsieben", "siebenundvierzig", "siebzigvier"], answer: 1, explain: "Primero la unidad (sieben), luego <b>und</b> y la decena (vierzig): <b>siebenundvierzig</b>." },
        { type: "mc", q: "¿Qué número es „dreiundsechzig“?", options: ["36", "63", "33"], answer: 1, explain: "drei (3) und sechzig (60) = <b>63</b>. ¡Se lee al revés!" },
        { type: "fill", q: "16 = ___", answers: ["sechzehn"], explain: "Ojo: <b>sechzehn</b> pierde la -s de sechs." },
        { type: "mc", q: "¿Cómo se dice 14:30 en hora oficial?", options: ["vierzehn Uhr dreißig", "dreißig Uhr vierzehn", "vierzehn dreißig Uhr"], answer: 0, explain: "Hora + <b>Uhr</b> + minutos: <b>vierzehn Uhr dreißig</b>." },
        { type: "fill", q: "El curso empieza a las 18:00: Der Kurs beginnt ___ achtzehn Uhr.", answers: ["um"], explain: "«A las» + hora = <b>um</b>: um achtzehn Uhr." },
        { type: "match", q: "Relaciona cada número con su nombre.", pairs: [["12", "zwölf"], ["17", "siebzehn"], ["30", "dreißig"], ["55", "fünfundfünfzig"], ["100", "hundert"]] },
        { type: "translate", q: "No tengo coche.", answers: ["Ich habe kein Auto."], explain: "das Auto → <b>kein</b> Auto (no «nicht ein»)." },
        { type: "translate", q: "No vivo en Berlín.", answers: ["Ich wohne nicht in Berlin."], explain: "Se niega un lugar → <b>nicht</b> delante de «in Berlin»." },
        { type: "order", q: "Ordena: «No entiendo eso.»", words: ["Ich", "verstehe", "das", "nicht."], explain: "Al negar la acción completa, <b>nicht</b> va al final: <b>Ich verstehe das nicht.</b>" }
      ]
    },
    // ───────────────────────── LECTURA 1 ─────────────────────────
    {
      id: "a1-1-r01",
      section: "reading",
      title: "Presentaciones de compañeros de curso",
      summary: "Lee dos perfiles cortos y encuentra los datos personales.",
      theory: [
        {
          type: "text",
          title: "Estrategia: busca los datos clave",
          html: "No necesitas entender cada palabra. En una presentación busca siempre los mismos datos: <b>nombre</b> (heißen, Name), <b>origen</b> (kommen aus), <b>residencia</b> (wohnen in), <b>edad</b> (… Jahre alt), <b>profesión</b> (ich bin + profesión), <b>idiomas</b> (sprechen) y <b>aficiones</b> (… gern).<br><br>Ayúdate de las <b>mayúsculas</b> (sustantivos y nombres propios) y de las palabras parecidas al español o al inglés: <i>Italien, Fußball, Englisch</i>.<br><br>Lee primero las preguntas y después el texto."
        },
        {
          type: "reading",
          title: "Kursteilnehmer stellen sich vor (1): Marco",
          de: "Hallo! Ich heiße Marco Rossi. Ich komme aus Italien, aus Rom. Jetzt wohne ich in München.\nIch bin 28 Jahre alt und ich bin Koch. Ich bin ledig.\nIch spreche Italienisch, Englisch und ein bisschen Deutsch. Ich lerne Deutsch hier im Kurs.\nIch spiele gern Fußball und ich koche gern.",
          es: "¡Hola! Me llamo Marco Rossi. Soy de Italia, de Roma. Ahora vivo en Múnich.\nTengo 28 años y soy cocinero. Estoy soltero.\nHablo italiano, inglés y un poco de alemán. Aprendo alemán aquí en el curso.\nMe gusta jugar al fútbol y me gusta cocinar."
        },
        {
          type: "reading",
          title: "Kursteilnehmer stellen sich vor (2): Ewa",
          de: "Guten Tag! Mein Name ist Ewa Nowak. Ich bin 35 Jahre alt.\nIch komme aus Polen, aus Krakau, und ich wohne in Hamburg. Ich bin Ärztin von Beruf.\nIch bin verheiratet und habe zwei Kinder. Wir haben keinen Hund, aber wir haben eine Katze.\nIch spreche Polnisch und Englisch. Ich lese gern und ich reise gern.",
          es: "¡Buenos días! Mi nombre es Ewa Nowak. Tengo 35 años.\nSoy de Polonia, de Cracovia, y vivo en Hamburgo. Soy médica de profesión.\nEstoy casada y tengo dos hijos. No tenemos perro, pero tenemos un gato.\nHablo polaco e inglés. Me gusta leer y me gusta viajar."
        }
      ],
      vocab: [
        { de: "der Kursteilnehmer / die Kursteilnehmerin", es: "el/la participante del curso" },
        { de: "sich vorstellen", es: "presentarse" },
        { de: "der Koch / die Köchin", es: "el cocinero / la cocinera" },
        { de: "der Arzt / die Ärztin", es: "el médico / la médica" },
        { de: "von Beruf", es: "de profesión" },
        { de: "kochen", es: "cocinar" },
        { de: "lesen (ich lese)", es: "leer (leo)" },
        { de: "der Fußball", es: "el fútbol" },
        { de: "Italien / Polen", es: "Italia / Polonia" },
        { de: "Italienisch / Polnisch", es: "italiano / polaco (idioma)" },
        { de: "mein Name ist…", es: "mi nombre es…" },
        { de: "jetzt", es: "ahora" }
      ],
      exercises: [
        { type: "tf", q: "Marco kommt aus Rom.", answer: true, explain: "Richtig: „Ich komme aus Italien, <b>aus Rom</b>.“" },
        { type: "tf", q: "Marco wohnt jetzt in Rom.", answer: false, explain: "Falsch: es de Roma, pero ahora vive en Múnich: „Jetzt <b>wohne</b> ich in München.“ Ojo a la diferencia entre <b>kommen aus</b> y <b>wohnen in</b>." },
        { type: "mc", q: "Was ist Marco von Beruf?", options: ["Arzt", "Koch", "Lehrer"], answer: 1, explain: "„Ich bin 28 Jahre alt und ich bin <b>Koch</b>.“ (cocinero)" },
        { type: "mc", q: "Welche Sprachen spricht Marco?", options: ["Italienisch und Polnisch", "Italienisch, Englisch und ein bisschen Deutsch", "Nur Italienisch"], answer: 1, explain: "„Ich spreche <b>Italienisch, Englisch und ein bisschen Deutsch</b>.“" },
        { type: "tf", q: "Marco ist verheiratet.", answer: false, explain: "Falsch: „Ich bin <b>ledig</b>.“ (soltero)" },
        { type: "tf", q: "Ewa hat einen Hund.", answer: false, explain: "Falsch: „Wir haben <b>keinen</b> Hund, aber wir haben eine Katze.“" },
        { type: "mc", q: "Wie viele Kinder hat Ewa?", options: ["keine", "ein Kind", "zwei"], answer: 2, explain: "„Ich bin verheiratet und habe <b>zwei Kinder</b>.“" },
        { type: "mc", q: "Wo wohnt Ewa?", options: ["in Krakau", "in Hamburg", "in München"], answer: 1, explain: "Ewa es de Cracovia (kommt aus Krakau), pero vive en Hamburgo: „ich <b>wohne in Hamburg</b>“." },
        { type: "match", q: "Relaciona cada pregunta con la respuesta correcta según los textos.", pairs: [["Woher kommt Ewa?", "Aus Polen."], ["Was ist Ewa von Beruf?", "Ärztin."], ["Wie alt ist Marco?", "28 Jahre."], ["Was macht Marco gern?", "Fußball spielen und kochen."], ["Was macht Ewa gern?", "Lesen und reisen."]] }
      ]
    },
    // ───────────────────────── LECTURA 2 ─────────────────────────
    {
      id: "a1-1-r02",
      section: "reading",
      title: "Carteles y mensajes cortos",
      summary: "Entiende horarios, avisos y un mensaje de un compañero.",
      theory: [
        {
          type: "text",
          title: "Estrategia: ¿qué tipo de texto es?",
          html: "Antes de leer, fíjate en el <b>tipo de texto</b>: ¿es un cartel, un horario, un mensaje? Eso te dice qué información buscar.<br><br>• En <b>carteles y horarios</b>: días (<i>Montag bis Freitag</i> = de lunes a viernes), horas (<i>6 bis 18 Uhr</i> = de 6 a 18 h), palabras como <i>geschlossen</i> (cerrado), <i>Eingang</i> (entrada), <i>Ausgang</i> (salida).<br>• En <b>mensajes</b>: quién escribe, a quién, y qué quiere (una pregunta, una información)."
        },
        {
          type: "reading",
          title: "Schilder und Aushänge",
          de: "BÄCKEREI MÜLLER\nÖffnungszeiten:\nMontag bis Freitag: 6 bis 18 Uhr\nSamstag: 7 bis 12 Uhr\nSonntag: geschlossen\n\nSPRACHSCHULE LINGUA\nDeutschkurs A1 – Raum 12 – Beginn: 18 Uhr\n\nBitte nicht rauchen!\n\nKein Eingang! Eingang links.\n\nAusgang →",
          es: "PANADERÍA MÜLLER\nHorario de apertura:\nDe lunes a viernes: de 6 a 18 h\nSábado: de 7 a 12 h\nDomingo: cerrado\n\nESCUELA DE IDIOMAS LINGUA\nCurso de alemán A1 – Aula 12 – Comienzo: 18 h\n\n¡Por favor, no fumar!\n\n¡No es la entrada! Entrada a la izquierda.\n\nSalida →"
        },
        {
          type: "reading",
          title: "Eine Nachricht von Tom",
          de: "Hallo Lisa,\nich bin heute nicht im Kurs. Ich bin krank.\nHast du morgen Zeit? Wir lernen zusammen, okay?\nMeine Nummer ist 0176 4583921.\nLiebe Grüße\nTom",
          es: "Hola, Lisa:\nhoy no estoy en el curso. Estoy enfermo.\n¿Tienes tiempo mañana? Estudiamos juntos, ¿vale?\nMi número es el 0176 4583921.\nUn abrazo,\nTom"
        }
      ],
      vocab: [
        { de: "die Bäckerei", es: "la panadería" },
        { de: "die Öffnungszeiten (pl.)", es: "el horario de apertura" },
        { de: "Montag bis Freitag", es: "de lunes a viernes" },
        { de: "der Samstag / der Sonntag", es: "el sábado / el domingo" },
        { de: "geschlossen / geöffnet", es: "cerrado / abierto" },
        { de: "der Raum", es: "la sala, el aula" },
        { de: "der Beginn", es: "el comienzo" },
        { de: "rauchen", es: "fumar" },
        { de: "der Eingang / der Ausgang", es: "la entrada / la salida" },
        { de: "links / rechts", es: "a la izquierda / a la derecha" },
        { de: "krank", es: "enfermo/a" },
        { de: "zusammen", es: "juntos" },
        { de: "Liebe Grüße", es: "un abrazo, saludos (en mensajes)" }
      ],
      exercises: [
        { type: "tf", q: "Die Bäckerei ist am Sonntag geschlossen.", answer: true, explain: "Richtig: „Sonntag: <b>geschlossen</b>“ (cerrado)." },
        { type: "mc", q: "Wann ist die Bäckerei am Samstag offen?", options: ["von 6 bis 18 Uhr", "von 7 bis 12 Uhr", "gar nicht"], answer: 1, explain: "„Samstag: <b>7 bis 12 Uhr</b>“. De 6 a 18 h es de lunes a viernes." },
        { type: "mc", q: "Wann beginnt der Deutschkurs?", options: ["um 12 Uhr", "um 18 Uhr", "um 6 Uhr"], answer: 1, explain: "„Beginn: <b>18 Uhr</b>“. El 12 es el número del aula (Raum 12)." },
        { type: "mc", q: "Wo ist der Deutschkurs?", options: ["in Raum 12", "in Raum 18", "in der Bäckerei"], answer: 0, explain: "„Deutschkurs A1 – <b>Raum 12</b>“." },
        { type: "match", q: "Relaciona cada cartel con su significado.", pairs: [["Bitte nicht rauchen!", "Prohibido fumar"], ["geschlossen", "cerrado"], ["Eingang", "entrada"], ["Ausgang", "salida"], ["Öffnungszeiten", "horario de apertura"]] },
        { type: "tf", q: "Tom ist heute im Kurs.", answer: false, explain: "Falsch: „ich bin heute <b>nicht</b> im Kurs.“" },
        { type: "mc", q: "Warum ist Tom nicht im Kurs?", options: ["Er arbeitet.", "Er ist krank.", "Er ist in Berlin."], answer: 1, explain: "„Ich bin <b>krank</b>.“ (Estoy enfermo.)" },
        { type: "tf", q: "Tom propone a Lisa estudiar juntos mañana.", answer: true, explain: "Richtig: „Hast du <b>morgen</b> Zeit? Wir lernen <b>zusammen</b>, okay?“" },
        { type: "mc", q: "¿Cuál es el número de teléfono de Tom?", options: ["0176 4583921", "0167 4583912", "0176 5483921"], answer: 0, explain: "„Meine Nummer ist <b>0176 4583921</b>.“ Fíjate bien en el orden de las cifras." }
      ]
    },
    // ───────────────────────── AUDICIÓN 1 ─────────────────────────
    {
      id: "a1-1-l01",
      section: "listening",
      title: "Saludos y presentaciones",
      summary: "Escucha dos diálogos: uno formal (Sie) y otro informal (du).",
      theory: [
        {
          type: "text",
          title: "Estrategia: ¿formal o informal?",
          html: "Al escuchar un diálogo, fíjate primero en el <b>saludo</b> y en si las personas usan <b>du</b> o <b>Sie</b>. Así sabrás qué relación tienen.<br><br>Después, escucha buscando los datos: nombre (<i>heißen</i>), origen (<i>kommen aus</i>), residencia (<i>wohnen in</i>). Puedes escuchar varias veces: la primera, para la idea general; la segunda, para los detalles. Intenta no leer la transcripción hasta el final."
        },
        {
          type: "audio",
          title: "Diálogo 1: el primer día del curso",
          lines: [
            { s: "Frau Weber", de: "Guten Morgen! Ich bin Frau Weber, die Deutschlehrerin. Wie heißen Sie?" },
            { s: "Carlos", de: "Guten Morgen! Ich heiße Carlos Pérez." },
            { s: "Frau Weber", de: "Woher kommen Sie, Herr Pérez?" },
            { s: "Carlos", de: "Ich komme aus Spanien, aus Valencia." },
            { s: "Frau Weber", de: "Und wo wohnen Sie jetzt?" },
            { s: "Carlos", de: "Ich wohne jetzt in Frankfurt." },
            { s: "Frau Weber", de: "Herzlich willkommen im Kurs!" },
            { s: "Carlos", de: "Danke schön!" }
          ],
          es: "Frau Weber: ¡Buenos días! Soy la señora Weber, la profesora de alemán. ¿Cómo se llama usted?\nCarlos: ¡Buenos días! Me llamo Carlos Pérez.\nFrau Weber: ¿De dónde es usted, señor Pérez?\nCarlos: Soy de España, de Valencia.\nFrau Weber: ¿Y dónde vive ahora?\nCarlos: Ahora vivo en Fráncfort.\nFrau Weber: ¡Bienvenido al curso!\nCarlos: ¡Muchas gracias!"
        },
        {
          type: "audio",
          title: "Diálogo 2: en la pausa",
          lines: [
            { s: "Jana", de: "Hallo, ich bin Jana. Und wer bist du?" },
            { s: "Ali", de: "Hi, ich bin Ali. Freut mich!" },
            { s: "Jana", de: "Freut mich auch! Woher kommst du, Ali?" },
            { s: "Ali", de: "Ich komme aus Marokko, aus Casablanca. Und du?" },
            { s: "Jana", de: "Ich komme aus Österreich, aus Wien. Wohnst du hier in Leipzig?" },
            { s: "Ali", de: "Ja, ich wohne und arbeite hier." },
            { s: "Jana", de: "Oh, der Kurs beginnt. Tschüss!" },
            { s: "Ali", de: "Tschüss, bis morgen!" }
          ],
          es: "Jana: Hola, soy Jana. ¿Y tú quién eres?\nAli: Hola, soy Ali. ¡Encantado!\nJana: ¡Encantada también! ¿De dónde eres, Ali?\nAli: Soy de Marruecos, de Casablanca. ¿Y tú?\nJana: Soy de Austria, de Viena. ¿Vives aquí en Leipzig?\nAli: Sí, vivo y trabajo aquí.\nJana: Oh, empieza el curso. ¡Adiós!\nAli: ¡Adiós, hasta mañana!"
        }
      ],
      vocab: [
        { de: "Herzlich willkommen!", es: "¡Bienvenido/a!" },
        { de: "Danke schön!", es: "¡Muchas gracias!" },
        { de: "Freut mich auch!", es: "¡Encantado/a también!" },
        { de: "Wer bist du?", es: "¿Quién eres?" },
        { de: "Und du? / Und Sie?", es: "¿Y tú? / ¿Y usted?" },
        { de: "Bis morgen!", es: "¡Hasta mañana!" },
        { de: "der Kurs, die Kurse", es: "el curso" },
        { de: "Spanien / Österreich / Marokko", es: "España / Austria / Marruecos" },
        { de: "Herr / Frau", es: "señor / señora" }
      ],
      exercises: [
        {
          type: "mc", q: "¿De dónde es Carlos?",
          lines: [
            { s: "Frau Weber", de: "Woher kommen Sie, Herr Pérez?" },
            { s: "Carlos", de: "Ich komme aus Spanien, aus Valencia." }
          ],
          options: ["De España, de Valencia", "De México", "De Fráncfort"], answer: 0,
          explain: "„Ich komme <b>aus Spanien, aus Valencia</b>.“ Fráncfort es donde vive ahora."
        },
        {
          type: "mc", q: "¿Dónde vive Carlos ahora?",
          lines: [
            { s: "Frau Weber", de: "Und wo wohnen Sie jetzt?" },
            { s: "Carlos", de: "Ich wohne jetzt in Frankfurt." }
          ],
          options: ["En Valencia", "En Fráncfort", "En Berlín"], answer: 1,
          explain: "„Ich <b>wohne</b> jetzt <b>in Frankfurt</b>.“ wohnen in = vivir en."
        },
        {
          type: "tf", q: "Frau Weber ist die Deutschlehrerin.",
          lines: [
            { s: "Frau Weber", de: "Guten Morgen! Ich bin Frau Weber, die Deutschlehrerin. Wie heißen Sie?" }
          ],
          answer: true,
          explain: "Richtig: „Ich bin Frau Weber, <b>die Deutschlehrerin</b>.“"
        },
        {
          type: "mc", q: "En el diálogo 1, ¿por qué usan Sie?",
          lines: [
            { s: "Frau Weber", de: "Wie heißen Sie?" },
            { s: "Carlos", de: "Ich heiße Carlos Pérez." }
          ],
          options: ["Porque son amigos", "Porque es una situación formal: profesora y alumno adulto que no se conocen", "Porque hablan con varias personas"], answer: 1,
          explain: "<b>Sie</b> es la forma de cortesía entre adultos que no se conocen o en contextos formales."
        },
        {
          type: "tf", q: "Ali kommt aus Österreich.",
          lines: [
            { s: "Jana", de: "Woher kommst du, Ali?" },
            { s: "Ali", de: "Ich komme aus Marokko, aus Casablanca. Und du?" },
            { s: "Jana", de: "Ich komme aus Österreich, aus Wien." }
          ],
          answer: false,
          explain: "Falsch: Ali es de <b>Marruecos</b> (Marokko). Jana es de Austria (Österreich)."
        },
        {
          type: "mc", q: "Woher kommt Jana?",
          lines: [
            { s: "Jana", de: "Ich komme aus Österreich, aus Wien. Wohnst du hier in Leipzig?" }
          ],
          options: ["aus Leipzig", "aus Wien", "aus Casablanca"], answer: 1,
          explain: "„Ich komme aus Österreich, <b>aus Wien</b>.“ Leipzig es la ciudad donde están." 
        },
        {
          type: "mc", q: "Escucha el saludo. ¿Cuándo se dice?",
          audio: "Guten Abend, Frau Klein!",
          options: ["Por la mañana temprano", "Por la tarde-noche, al llegar", "Al irse a dormir"], answer: 1,
          explain: "<b>Guten Abend</b> se usa al llegar a partir de las 18 h aprox. Para irse a dormir: Gute Nacht."
        },
        { type: "dictation", audio: "Wie heißen Sie?", hint: "Pregunta formal por el nombre.", explain: "<b>Wie heißen Sie?</b> – Sie con mayúscula y heißen con ß." },
        { type: "dictation", audio: "Ich komme aus Spanien.", hint: "Una frase sobre el origen.", explain: "<b>Ich komme aus Spanien.</b> Spanien empieza por «shp»." }
      ]
    },
    // ───────────────────────── AUDICIÓN 2 ─────────────────────────
    {
      id: "a1-1-l02",
      section: "listening",
      title: "Números, teléfonos y deletrear nombres",
      summary: "Entiende un nombre deletreado, un número de teléfono, una edad y un aviso con horas.",
      theory: [
        {
          type: "text",
          title: "Estrategia: escribe mientras escuchas",
          html: "Los números y los nombres deletreados son difíciles al principio. Trucos:<br>• Ten <b>papel y bolígrafo</b> y anota mientras escuchas.<br>• Los números de teléfono se dicen normalmente <b>cifra a cifra</b> (o en pares).<br>• En los números del 21 al 99, <b>escribe primero la unidad</b> y deja hueco para la decena: «vierund<b>dreißig</b>» → _4 → 34.<br>• Repasa el alfabeto (lección 1): <b>E</b> = «e», <b>I</b> = «i», <b>J</b> = «yot», <b>V</b> = «fau», <b>W</b> = «ve», <b>Z</b> = «tset»."
        },
        {
          type: "audio",
          title: "Diálogo: una llamada a la escuela de idiomas",
          lines: [
            { s: "Sekretärin", de: "Sprachschule Lingua, guten Tag!" },
            { s: "Frau Morales", de: "Guten Tag! Ich suche einen Deutschkurs." },
            { s: "Sekretärin", de: "Gern. Wie ist Ihr Name, bitte?" },
            { s: "Frau Morales", de: "Morales." },
            { s: "Sekretärin", de: "Wie bitte? Können Sie das bitte buchstabieren?" },
            { s: "Frau Morales", de: "M – O – R – A – L – E – S." },
            { s: "Sekretärin", de: "Danke. Und Ihr Vorname?" },
            { s: "Frau Morales", de: "Inés. I – N – E – S." },
            { s: "Sekretärin", de: "Wie alt sind Sie, Frau Morales?" },
            { s: "Frau Morales", de: "Ich bin vierunddreißig." },
            { s: "Sekretärin", de: "Und wie ist Ihre Telefonnummer?" },
            { s: "Frau Morales", de: "Null – eins – fünf – eins, zwei – drei – vier – acht – neun – sieben – sechs." },
            { s: "Sekretärin", de: "Danke schön! Auf Wiederhören!" },
            { s: "Frau Morales", de: "Auf Wiederhören!" }
          ],
          es: "Secretaria: Escuela de idiomas Lingua, ¡buenos días!\nSra. Morales: ¡Buenos días! Busco un curso de alemán.\nSecretaria: Con gusto. ¿Cómo se llama, por favor?\nSra. Morales: Morales.\nSecretaria: ¿Perdón? ¿Puede deletrearlo, por favor?\nSra. Morales: M – O – R – A – L – E – S.\nSecretaria: Gracias. ¿Y su nombre de pila?\nSra. Morales: Inés. I – N – E – S.\nSecretaria: ¿Cuántos años tiene, señora Morales?\nSra. Morales: Tengo treinta y cuatro.\nSecretaria: ¿Y cuál es su número de teléfono?\nSra. Morales: 0151 2348976.\nSecretaria: ¡Muchas gracias! ¡Adiós! (al teléfono)\nSra. Morales: ¡Adiós!"
        },
        {
          type: "audio",
          title: "Aviso en la escuela",
          text: "Achtung, bitte! Der Deutschkurs A1 ist heute nicht in Raum zwölf. Der Kurs ist heute in Raum dreiundzwanzig. Er beginnt um achtzehn Uhr fünfzehn. Die Lehrerin heißt Frau Kowalski: K – O – W – A – L – S – K – I. Vielen Dank!",
          es: "¡Atención, por favor! Hoy el curso de alemán A1 no es en el aula doce. Hoy el curso es en el aula veintitrés. Empieza a las dieciocho y quince. La profesora se llama señora Kowalski: K – O – W – A – L – S – K – I. ¡Muchas gracias!"
        },
        {
          type: "tip",
          title: "Al teléfono",
          html: "Al teléfono, en lugar de <i>Auf Wiedersehen</i> («hasta volver a vernos») se dice <b>Auf Wiederhören!</b> («hasta volver a oírnos»)."
        }
      ],
      vocab: [
        { de: "die Sprachschule", es: "la escuela de idiomas" },
        { de: "suchen", es: "buscar" },
        { de: "der Name / der Vorname", es: "el nombre, apellido / el nombre de pila" },
        { de: "Wie bitte?", es: "¿Perdón? ¿Cómo dice?" },
        { de: "buchstabieren", es: "deletrear" },
        { de: "Wie ist Ihre Telefonnummer?", es: "¿Cuál es su número de teléfono?" },
        { de: "Auf Wiederhören!", es: "¡Adiós! (al teléfono)" },
        { de: "Achtung!", es: "¡Atención!" },
        { de: "der Raum", es: "el aula, la sala" },
        { de: "Vielen Dank!", es: "¡Muchas gracias!" }
      ],
      exercises: [
        {
          type: "mc", q: "¿Cómo se escribe el apellido de la señora?",
          lines: [
            { s: "Sekretärin", de: "Können Sie das bitte buchstabieren?" },
            { s: "Frau Morales", de: "M – O – R – A – L – E – S." }
          ],
          options: ["Morales", "Moralez", "Morrales"], answer: 0,
          explain: "Deletrea M – O – R – A – L – E – S: <b>Morales</b>. La última letra es «es» (S); la Z sería «tset»."
        },
        {
          type: "mc", q: "¿Cuántos años tiene Inés Morales?",
          lines: [
            { s: "Sekretärin", de: "Wie alt sind Sie, Frau Morales?" },
            { s: "Frau Morales", de: "Ich bin vierunddreißig." }
          ],
          options: ["43", "34", "24"], answer: 1,
          explain: "<b>vierunddreißig</b> = vier (4) und dreißig (30) = 34. ¡Primero se dice la unidad!"
        },
        {
          type: "mc", q: "¿Cuál es su número de teléfono?",
          lines: [
            { s: "Sekretärin", de: "Und wie ist Ihre Telefonnummer?" },
            { s: "Frau Morales", de: "Null – eins – fünf – eins, zwei – drei – vier – acht – neun – sieben – sechs." }
          ],
          options: ["0151 2348976", "0151 2348967", "0115 2348976"], answer: 0,
          explain: "null-eins-fünf-eins (0151), zwei-drei-vier-acht-neun-sieben-sechs (2348976)."
        },
        {
          type: "tf", q: "Frau Morales sucht einen Deutschkurs.",
          lines: [
            { s: "Sekretärin", de: "Sprachschule Lingua, guten Tag!" },
            { s: "Frau Morales", de: "Guten Tag! Ich suche einen Deutschkurs." }
          ],
          answer: true,
          explain: "Richtig: „Ich <b>suche einen Deutschkurs</b>.“ (der Kurs → acusativo einen)."
        },
        {
          type: "mc", q: "¿En qué aula es hoy el curso?",
          audio: "Achtung, bitte! Der Deutschkurs A1 ist heute nicht in Raum zwölf. Der Kurs ist heute in Raum dreiundzwanzig.",
          options: ["En el aula 12", "En el aula 23", "En el aula 32"], answer: 1,
          explain: "Hoy <b>no</b> es en el aula 12 (nicht in Raum zwölf), sino en el <b>23</b> (dreiundzwanzig = 3 + 20)."
        },
        {
          type: "mc", q: "¿A qué hora empieza el curso?",
          audio: "Er beginnt um achtzehn Uhr fünfzehn.",
          options: ["A las 18:50", "A las 8:15", "A las 18:15"], answer: 2,
          explain: "<b>achtzehn Uhr fünfzehn</b> = 18:15. Cuidado: fünfzehn (15) y fünfzig (50) se parecen."
        },
        { type: "dictation", audio: "siebenundfünfzig", answers: ["57", "siebenundfünfzig"], hint: "Escribe el número en cifras.", explain: "sieben (7) und fünfzig (50) = <b>57</b>." },
        { type: "dictation", audio: "B – A – U – E – R", answers: ["Bauer", "B A U E R", "B-A-U-E-R"], hint: "Escribe el apellido que se deletrea.", explain: "B (be) – A (a) – U (u) – E (e) – R (er): <b>Bauer</b>." },
        { type: "dictation", audio: "Können Sie das bitte buchstabieren?", hint: "Una pregunta muy útil para pedir que deletreen.", explain: "<b>Können Sie das bitte buchstabieren?</b> = ¿Puede deletrearlo, por favor?" }
      ]
    },
    // ───────────────────────── EXPRESIÓN ESCRITA 1 ─────────────────────────
    {
      id: "a1-1-w01",
      section: "writing",
      title: "Rellenar un formulario con tus datos",
      summary: "Las palabras de los formularios alemanes y cómo escribir fechas, direcciones y nacionalidad.",
      theory: [
        {
          type: "text",
          title: "Los formularios (Formulare)",
          html: "En Alemania rellenarás muchos formularios: para inscribirte en un curso (<i>Anmeldung</i>), en un hotel, en el ayuntamiento, en el médico… Casi siempre piden los mismos datos. Si conoces las palabras de los campos, ¡es muy fácil!"
        },
        {
          type: "table",
          title: "Campos típicos de un formulario",
          headers: ["Campo", "Significado", "Ejemplo"],
          rows: [
            ["Familienname / Nachname", "apellido(s)", "García López"],
            ["Vorname", "nombre de pila", "Laura"],
            ["Geburtsdatum", "fecha de nacimiento", "12.05.1995"],
            ["Geburtsort", "lugar de nacimiento", "Sevilla"],
            ["Staatsangehörigkeit / Nationalität", "nacionalidad", "spanisch"],
            ["Straße, Hausnummer", "calle, número", "Gartenstraße 8"],
            ["PLZ (Postleitzahl), Wohnort", "código postal, ciudad", "50667 Köln"],
            ["Telefon / Handy", "teléfono / móvil", "0176 1234567"],
            ["E-Mail", "correo electrónico", "laura.garcia@mail.de"],
            ["Familienstand", "estado civil", "ledig / verheiratet / geschieden"],
            ["Beruf", "profesión", "Ingenieurin"],
            ["Sprachen", "idiomas", "Spanisch, Englisch"],
            ["Datum, Unterschrift", "fecha, firma", "16.12.2026, L. García"]
          ]
        },
        {
          type: "tip",
          title: "Formatos alemanes",
          html: "• <b>Fechas</b>: día.mes.año con puntos: <i>12.05.1995</i>.<br>• <b>Direcciones</b>: primero la calle y luego el número: <i>Gartenstraße 8</i>. El código postal va <b>delante</b> de la ciudad: <i>50667 Köln</i>.<br>• Muchas calles terminan en <b>-straße</b>, <b>-weg</b> o <b>-platz</b> y se escriben juntas: <i>Lindenstraße</i>."
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• <b>Land</b> (país) ≠ <b>Staatsangehörigkeit</b> (nacionalidad): Land: <i>Spanien</i>; Staatsangehörigkeit: <i>spanisch</i> (adjetivo, en minúscula).<br>• Si tienes dos apellidos, escribe <b>los dos</b> en <i>Familienname</i>.<br>• No confundas <b>Vorname</b> (nombre) con <b>Nachname</b> (apellido).<br>• Fechas con barras (12/05/1995) no son habituales: usa puntos."
        },
        {
          type: "examples",
          title: "Del formulario a las frases",
          items: [
            { de: "Mein <b>Vorname</b> ist Laura.", es: "Mi nombre es Laura." },
            { de: "Mein <b>Familienname</b> ist García López.", es: "Mi apellido es García López." },
            { de: "Ich komme aus <b>Spanien</b>. Ich bin <b>Spanierin</b>.", es: "Soy de España. Soy española.", note: "Spanier (él) / Spanierin (ella)" },
            { de: "Ich wohne in Köln, in der <b>Gartenstraße</b> 8.", es: "Vivo en Colonia, en la calle Gartenstraße, 8." },
            { de: "Meine <b>Telefonnummer</b> ist 0176 1234567.", es: "Mi número de teléfono es el 0176 1234567." },
            { de: "Ich bin <b>ledig</b>.", es: "Estoy soltera.", note: "Familienstand" },
            { de: "Ich bin Ingenieurin <b>von Beruf</b>.", es: "Soy ingeniera de profesión." },
            { de: "Ich spreche <b>Spanisch</b> und <b>Englisch</b>.", es: "Hablo español e inglés.", note: "idiomas con mayúscula" }
          ]
        }
      ],
      vocab: [
        { de: "das Formular, die Formulare", es: "el formulario" },
        { de: "die Anmeldung", es: "la inscripción, el registro" },
        { de: "der Familienname / der Nachname", es: "el apellido" },
        { de: "der Vorname", es: "el nombre de pila" },
        { de: "das Geburtsdatum", es: "la fecha de nacimiento" },
        { de: "die Staatsangehörigkeit", es: "la nacionalidad" },
        { de: "die Adresse", es: "la dirección" },
        { de: "die Postleitzahl (PLZ)", es: "el código postal" },
        { de: "der Wohnort", es: "el lugar de residencia" },
        { de: "der Familienstand", es: "el estado civil" },
        { de: "geschieden", es: "divorciado/a" },
        { de: "die Unterschrift", es: "la firma" }
      ],
      exercises: [
        {
          type: "fill", q: "Lee el texto y completa el formulario: Vorname: ___",
          text: "Hallo! Ich heiße Laura García López. Ich bin 31 Jahre alt und komme aus Sevilla, Spanien. Ich wohne in Köln. Ich bin Ingenieurin und ich bin ledig.",
          answers: ["Laura"],
          explain: "<b>Vorname</b> = nombre de pila: <b>Laura</b>. García López es el Familienname."
        },
        {
          type: "fill", q: "Completa: Familienname: ___",
          text: "Hallo! Ich heiße Laura García López. Ich bin 31 Jahre alt und komme aus Sevilla, Spanien. Ich wohne in Köln. Ich bin Ingenieurin und ich bin ledig.",
          answers: ["García López", "Garcia Lopez", "García", "Garcia"],
          explain: "<b>Familienname</b> = apellido(s): <b>García López</b> (con dos apellidos, se escriben los dos)."
        },
        {
          type: "fill", q: "Completa: Familienstand: ___ / Beruf: ___",
          text: "Hallo! Ich heiße Laura García López. Ich bin 31 Jahre alt und komme aus Sevilla, Spanien. Ich wohne in Köln. Ich bin Ingenieurin und ich bin ledig.",
          blanks: [["ledig"], ["Ingenieurin"]],
          explain: "Familienstand (estado civil): <b>ledig</b> (soltera). Beruf (profesión): <b>Ingenieurin</b>."
        },
        { type: "match", q: "Relaciona cada campo con su significado.", pairs: [["Vorname", "nombre de pila"], ["Geburtsdatum", "fecha de nacimiento"], ["Wohnort", "lugar de residencia"], ["Familienstand", "estado civil"], ["Unterschrift", "firma"]] },
        { type: "mc", q: "Eres de España. ¿Qué escribes en «Staatsangehörigkeit»?", options: ["spanisch", "Spanien", "Madrid"], answer: 0, explain: "Staatsangehörigkeit es la nacionalidad (adjetivo): <b>spanisch</b>. «Spanien» es el país (Land)." },
        {
          type: "write",
          prompt: "Rellena esta ficha de inscripción (Anmeldung) para un curso de alemán con tus datos o con datos inventados. Escribe cada campo en una línea, por ejemplo «Vorname: …». Incluye: Familienname, Vorname, Geburtsdatum, Staatsangehörigkeit, Straße, PLZ/Wohnort, Telefon o E-Mail, Familienstand, Beruf y Sprachen.",
          minWords: 20,
          checklist: [
            { label: "Apellido y nombre (Familienname / Vorname)", keywords: ["vorname", "familienname", "nachname"] },
            { label: "Fecha de nacimiento (Geburtsdatum)", keywords: ["geburtsdatum", "geboren"] },
            { label: "Nacionalidad (Staatsangehörigkeit)", keywords: ["staatsangeh", "nationalit"] },
            { label: "Dirección (Straße, PLZ, Wohnort)", keywords: ["straß", "strass", "plz", "wohnort"] },
            { label: "Teléfono o correo (Telefon / E-Mail)", keywords: ["telefon", "handy", "mail"] },
            { label: "Estado civil (Familienstand)", keywords: ["familienstand", "ledig", "verheiratet", "geschieden"] },
            { label: "Profesión (Beruf)", keywords: ["beruf"] },
            { label: "Idiomas (Sprachen)", keywords: ["sprache", "spanisch", "englisch"] }
          ],
          model: "Familienname: Ortega Ruiz\nVorname: Daniel\nGeburtsdatum: 03.04.1990\nStaatsangehörigkeit: spanisch\nStraße, Hausnummer: Lindenstraße 14\nPLZ, Wohnort: 10115 Berlin\nTelefon: 0157 3348812\nE-Mail: daniel.ortega@mail.de\nFamilienstand: verheiratet\nBeruf: Koch\nSprachen: Spanisch, Englisch, ein bisschen Deutsch"
        },
        {
          type: "write",
          prompt: "Ahora convierte tu ficha en 5–6 frases completas sobre ti (Ich heiße…, Ich komme aus…, Ich wohne in…, Ich bin … Jahre alt, Ich bin … von Beruf, Ich spreche…).",
          minWords: 25,
          checklist: [
            { label: "Tu nombre (Ich heiße… / Mein Name ist…)", keywords: ["heiße", "heisse", "name"] },
            { label: "Tu origen (Ich komme aus…)", keywords: ["komme aus", "komme"] },
            { label: "Dónde vives (Ich wohne in…)", keywords: ["wohne"] },
            { label: "Tu edad (… Jahre alt)", keywords: ["jahre", "alt"] },
            { label: "Tu profesión", keywords: ["beruf", "arbeite", "bin student", "bin studentin"] },
            { label: "Tus idiomas (Ich spreche…)", keywords: ["spreche", "sprache"] }
          ],
          model: "Ich heiße Daniel Ortega Ruiz. Ich komme aus Spanien, aus Valencia. Ich wohne in Berlin, in der Lindenstraße 14. Ich bin 36 Jahre alt und verheiratet. Ich bin Koch von Beruf. Ich spreche Spanisch, Englisch und ein bisschen Deutsch."
        }
      ]
    },
    // ───────────────────────── EXPRESIÓN ESCRITA 2 ─────────────────────────
    {
      id: "a1-1-w02",
      section: "writing",
      title: "Escribir una presentación o un mensaje corto",
      summary: "Saludo, datos personales, una pregunta y una despedida: tu primer texto en alemán.",
      theory: [
        {
          type: "text",
          title: "La estructura de un mensaje corto",
          html: "Un mensaje o una presentación corta tiene casi siempre tres partes:<br><br>1. <b>Saludo</b>: <i>Hallo!</i> / <i>Hallo Paul,</i> / <i>Liebe Anna,</i> / <i>Lieber Paul,</i><br>2. <b>Cuerpo</b>: tus datos (nombre, origen, residencia, edad, profesión, idiomas, aficiones) y, si quieres, una <b>pregunta</b> para la otra persona.<br>3. <b>Despedida</b>: <i>Viele Grüße</i> (saludos), <i>Liebe Grüße</i> (más cariñoso), <i>Bis bald!</i> (¡hasta pronto!) + tu nombre.<br><br>Tras el saludo con coma (<i>Liebe Anna,</i>) la primera palabra del mensaje empieza en <b>minúscula</b>, salvo que sea un sustantivo o un nombre: <i>ich heiße…</i>"
        },
        {
          type: "table",
          title: "Estructuras útiles",
          headers: ["Para…", "Estructura", "Ejemplo"],
          rows: [
            ["el nombre", "Ich heiße… / Mein Name ist…", "Ich heiße Pablo."],
            ["el origen", "Ich komme aus + país/ciudad", "Ich komme aus Bilbao."],
            ["la residencia", "Ich wohne in + ciudad", "Ich wohne jetzt in Dresden."],
            ["la edad", "Ich bin … Jahre alt.", "Ich bin 24 Jahre alt."],
            ["la profesión", "Ich bin … (von Beruf). / Ich arbeite als…", "Ich bin Kellner von Beruf."],
            ["los idiomas", "Ich spreche… / Ich lerne…", "Ich spreche Spanisch und lerne Deutsch."],
            ["las aficiones", "Ich … gern…", "Ich spiele gern Gitarre."],
            ["preguntar", "Woher kommst du? / Was machst du gern?", "Und du? Wo wohnst du?"]
          ]
        },
        {
          type: "examples",
          title: "Frases para tu presentación",
          items: [
            { de: "<b>Liebe</b> Anna,", es: "Querida Anna:", note: "a una mujer: Liebe" },
            { de: "<b>Lieber</b> Paul,", es: "Querido Paul:", note: "a un hombre: Lieber" },
            { de: "ich heiße Pablo und ich komme <b>aus</b> Bilbao.", es: "me llamo Pablo y soy de Bilbao." },
            { de: "Jetzt <b>wohne ich</b> in Dresden.", es: "Ahora vivo en Dresde.", note: "inversión tras «Jetzt»" },
            { de: "Ich bin Kellner <b>von Beruf</b>.", es: "Soy camarero de profesión." },
            { de: "Ich spreche Spanisch und Englisch, <b>aber</b> mein Deutsch ist noch nicht gut.", es: "Hablo español e inglés, pero mi alemán todavía no es bueno." },
            { de: "Ich spiele <b>gern</b> Gitarre.", es: "Me gusta tocar la guitarra." },
            { de: "Und du? <b>Woher kommst du?</b>", es: "¿Y tú? ¿De dónde eres?" },
            { de: "<b>Viele Grüße</b>, Pablo", es: "Saludos, Pablo" },
            { de: "<b>Bis bald!</b>", es: "¡Hasta pronto!" }
          ]
        },
        {
          type: "tip",
          title: "Que tu texto suene natural",
          html: "• Une frases con <b>und</b> y <b>aber</b>: <i>Ich wohne in Dresden und ich arbeite hier.</i><br>• Varía el principio de algunas frases (¡con inversión!): <i><b>Jetzt wohne ich</b> in Dresden. <b>In der Freizeit spiele ich</b> gern Fußball.</i>"
        },
        {
          type: "warning",
          title: "Errores típicos de hispanohablantes",
          html: "• <b>Liebe</b> + mujer, <b>Lieber</b> + hombre: ✗ <i>Liebe Paul</i> → ✓ <b>Lieber Paul</b>.<br>• Sustantivos con mayúscula: ✗ <i>ich spiele gern fußball</i> → ✓ <b>Fußball</b>.<br>• Verbo en posición 2: ✗ <i>Jetzt ich wohne…</i> → ✓ <b>Jetzt wohne ich…</b><br>• La profesión sin artículo: ✗ <i>Ich bin ein Kellner</i> → ✓ <b>Ich bin Kellner</b>."
        }
      ],
      vocab: [
        { de: "Liebe… / Lieber…", es: "Querida… / Querido…" },
        { de: "Viele Grüße", es: "Saludos" },
        { de: "Liebe Grüße", es: "Un abrazo, besos" },
        { de: "Bis bald!", es: "¡Hasta pronto!" },
        { de: "der Kellner / die Kellnerin", es: "el camarero / la camarera" },
        { de: "als", es: "como (profesión: Ich arbeite als…)" },
        { de: "die Freizeit", es: "el tiempo libre" },
        { de: "die Gitarre", es: "la guitarra" },
        { de: "noch nicht", es: "todavía no" },
        { de: "die Nachricht", es: "el mensaje" }
      ],
      exercises: [
        { type: "fill", q: "Escribes a una compañera: „___ Anna, ich heiße Pablo.“", answers: ["Liebe", "Hallo"], explain: "A una mujer: <b>Liebe</b> Anna (también vale <b>Hallo</b> Anna). A un hombre sería <b>Lieber</b>." },
        { type: "order", q: "Ordena: «Me gusta jugar al tenis.»", words: ["Ich", "spiele", "gern", "Tennis."], explain: "Verbo en posición 2 y <b>gern</b> justo después: <b>Ich spiele gern Tennis.</b>" },
        { type: "order", q: "Ordena empezando por «Jetzt»: «Ahora vivo en Dresde.»", words: ["Jetzt", "wohne", "ich", "in", "Dresden."], answers: ["Ich wohne jetzt in Dresden."], explain: "Tras <b>Jetzt</b> en posición 1, el verbo va en la 2 y el sujeto detrás: <b>Jetzt wohne ich in Dresden.</b>" },
        { type: "translate", q: "Soy camarero de profesión.", answers: ["Ich bin Kellner von Beruf.", "Ich bin Kellner.", "Von Beruf bin ich Kellner.", "Ich arbeite als Kellner."], explain: "<b>Ich bin Kellner (von Beruf).</b> La profesión va sin artículo." },
        { type: "mc", q: "¿Qué despedida es adecuada en un mensaje a un compañero de curso?", options: ["Viele Grüße", "Guten Morgen", "Wie bitte?"], answer: 0, explain: "<b>Viele Grüße</b> (o Liebe Grüße / Bis bald!) cierra un mensaje. Guten Morgen es un saludo." },
        {
          type: "write",
          prompt: "Escribe tu presentación para el foro de tu curso de alemán (mínimo 35 palabras). Incluye: saludo, nombre, origen, dónde vives, edad, profesión, idiomas, una afición (gern) y despedida.",
          minWords: 35,
          checklist: [
            { label: "Saludo (Hallo… / Guten Tag…)", keywords: ["hallo", "guten tag", "liebe"] },
            { label: "Nombre (Ich heiße… / Mein Name ist…)", keywords: ["heiße", "heisse", "name"] },
            { label: "Origen (Ich komme aus…)", keywords: ["komme"] },
            { label: "Residencia (Ich wohne in…)", keywords: ["wohne"] },
            { label: "Edad (… Jahre alt)", keywords: ["jahre", "alt"] },
            { label: "Profesión (… von Beruf / Ich arbeite als…)", keywords: ["beruf", "arbeite", "student"] },
            { label: "Idiomas (Ich spreche…)", keywords: ["spreche", "lerne"] },
            { label: "Afición con gern", keywords: ["gern"] },
            { label: "Despedida (Viele Grüße / Bis bald)", keywords: ["grüße", "gruesse", "grusse", "bis bald", "tschüss", "tschuess"] }
          ],
          model: "Hallo zusammen!\nIch heiße Pablo Martín. Ich komme aus Spanien, aus Bilbao. Jetzt wohne ich in Dresden. Ich bin 24 Jahre alt und ich bin Kellner von Beruf. Ich spreche Spanisch und Englisch. Ich lerne Deutsch, aber mein Deutsch ist noch nicht gut. In der Freizeit spiele ich gern Gitarre und ich tanze gern.\nViele Grüße\nPablo"
        },
        {
          type: "write",
          prompt: "Tu nuevo compañero de curso se llama Paul. Escríbele un mensaje corto (mínimo 25 palabras): salúdale correctamente, preséntate brevemente (nombre, origen, residencia) y hazle dos preguntas. Despídete.",
          minWords: 25,
          checklist: [
            { label: "Saludo a Paul (Lieber Paul / Hallo Paul)", keywords: ["lieber paul", "hallo paul", "hallo"] },
            { label: "Tu nombre", keywords: ["heiße", "heisse", "name", "ich bin"] },
            { label: "Tu origen o residencia", keywords: ["komme", "wohne"] },
            { label: "Una o dos preguntas a Paul (…du?)", keywords: ["kommst du", "wohnst du", "machst du", "bist du", "hast du", "heißt du", "lernst du"] },
            { label: "Despedida", keywords: ["grüße", "gruesse", "grusse", "bis bald", "tschüss", "tschuess", "bis morgen"] }
          ],
          model: "Lieber Paul,\nich heiße Lucía und ich bin auch im Deutschkurs. Ich komme aus Málaga und wohne jetzt in Bremen. Ich bin Studentin. Und du? Woher kommst du? Was machst du gern in der Freizeit?\nBis bald!\nLucía"
        }
      ]
    },
    // ───────────────────────── EXPRESIÓN ORAL 1 ─────────────────────────
    {
      id: "a1-1-s01",
      section: "speaking",
      title: "Presentarse",
      summary: "Di tu nombre, edad, país, ciudad, idiomas, profesión y aficiones.",
      theory: [
        {
          type: "text",
          title: "Un orden fácil para presentarte",
          html: "En los exámenes A1 (y en la vida real) te pedirán a menudo que te presentes. Sigue siempre el mismo orden y no te olvidarás de nada:<br><br><b>Name → Alter → Land → Wohnort → Sprachen → Beruf → Hobby</b><br>(nombre → edad → país → ciudad → idiomas → profesión → afición)<br><br>Habla despacio y con frases cortas. Es mejor decir cinco frases sencillas y correctas que una larga con errores."
        },
        {
          type: "examples",
          title: "Frases útiles para presentarte",
          items: [
            { de: "Guten Tag! Ich heiße Anna Becker.", es: "¡Buenos días! Me llamo Anna Becker.", note: "Name" },
            { de: "Mein Name ist Javier Gil.", es: "Mi nombre es Javier Gil.", note: "Name" },
            { de: "Ich bin 29 Jahre alt.", es: "Tengo 29 años.", note: "Alter" },
            { de: "Ich komme aus Spanien, aus Zaragoza.", es: "Soy de España, de Zaragoza.", note: "Land" },
            { de: "Ich wohne in Madrid.", es: "Vivo en Madrid.", note: "Wohnort" },
            { de: "Ich spreche Spanisch, Englisch und ein bisschen Deutsch.", es: "Hablo español, inglés y un poco de alemán.", note: "Sprachen" },
            { de: "Ich bin Krankenpfleger von Beruf.", es: "Soy enfermero de profesión.", note: "Beruf" },
            { de: "Ich bin Student. / Ich bin Studentin.", es: "Soy estudiante (él / ella).", note: "Beruf" },
            { de: "Ich lese gern und ich spiele gern Fußball.", es: "Me gusta leer y me gusta jugar al fútbol.", note: "Hobby" },
            { de: "Mein Hobby ist Musik.", es: "Mi afición es la música.", note: "Hobby" }
          ]
        },
        {
          type: "table",
          title: "Las preguntas que te harán: du y Sie",
          headers: ["Tema", "Informal (du)", "Formal (Sie)"],
          rows: [
            ["Name", "Wie heißt du?", "Wie heißen Sie?"],
            ["Alter", "Wie alt bist du?", "Wie alt sind Sie?"],
            ["Land", "Woher kommst du?", "Woher kommen Sie?"],
            ["Wohnort", "Wo wohnst du?", "Wo wohnen Sie?"],
            ["Sprachen", "Welche Sprachen sprichst du?", "Welche Sprachen sprechen Sie?"],
            ["Beruf", "Was bist du von Beruf?", "Was sind Sie von Beruf?"],
            ["Hobby", "Was machst du gern?", "Was machen Sie gern?"]
          ],
          note: "sprechen es irregular con du: du sprichst. Lo verás en A1.2; de momento apréndelo como expresión."
        },
        {
          type: "tip",
          title: "Para el reconocimiento de voz",
          html: "Habla a un ritmo normal, sin gritar, y pronuncia bien las terminaciones: «ich wohn<b>e</b>», «ich komm<b>e</b>». Si el sistema no te entiende, repite la frase más despacio."
        }
      ],
      vocab: [
        { de: "der Name", es: "el nombre" },
        { de: "das Alter", es: "la edad" },
        { de: "das Land, die Länder", es: "el país" },
        { de: "der Wohnort", es: "el lugar de residencia" },
        { de: "die Sprache, die Sprachen", es: "el idioma" },
        { de: "der Beruf, die Berufe", es: "la profesión" },
        { de: "das Hobby, die Hobbys", es: "la afición" },
        { de: "der Krankenpfleger / die Krankenpflegerin", es: "el enfermero / la enfermera" },
        { de: "die Musik", es: "la música" },
        { de: "Mich auch!", es: "¡Igualmente! (a «Freut mich»)" }
      ],
      exercises: [
        { type: "speak", prompt: "Lee en voz alta:", target: "Guten Tag, ich heiße Anna Becker." },
        { type: "speak", prompt: "Lee en voz alta:", target: "Ich komme aus Spanien und wohne in Madrid." },
        { type: "speak", prompt: "Lee en voz alta:", target: "Ich spreche Spanisch, Englisch und ein bisschen Deutsch." },
        { type: "speak", prompt: "Lee en voz alta:", target: "Ich bin Lehrerin von Beruf und ich lese gern." },
        {
          type: "speak",
          prompt: "Preséntate: di tu nombre, tu edad, de dónde eres y dónde vives.",
          checklist: [
            { label: "Nombre (Ich heiße…)", keywords: ["heiße", "heisse", "name"] },
            { label: "Edad (… Jahre alt)", keywords: ["jahre", "alt"] },
            { label: "Origen (Ich komme aus…)", keywords: ["komme"] },
            { label: "Residencia (Ich wohne in…)", keywords: ["wohne"] }
          ],
          model: "Hallo! Ich heiße Carmen López. Ich bin 32 Jahre alt. Ich komme aus Spanien, aus Granada. Ich wohne in Sevilla."
        },
        {
          type: "speak",
          prompt: "Ahora habla de tu profesión, de los idiomas que hablas y de una afición.",
          checklist: [
            { label: "Profesión (Ich bin … von Beruf)", keywords: ["beruf", "arbeite", "student"] },
            { label: "Idiomas (Ich spreche…)", keywords: ["spreche"] },
            { label: "Afición (Ich … gern …)", keywords: ["gern", "hobby"] }
          ],
          model: "Ich bin Ärztin von Beruf. Ich spreche Spanisch, Englisch und ein bisschen Deutsch. Ich tanze gern und ich spiele gern Tennis."
        },
        { type: "mc", q: "Alguien te dice: „Freut mich!“ ¿Qué respondes?", options: ["Mich auch!", "Gute Nacht!", "Ich bin müde."], answer: 0, explain: "A <b>Freut mich!</b> (¡Encantado!) se responde <b>Mich auch!</b> o <b>Freut mich auch!</b>" },
        { type: "mc", q: "Tu profesor pregunta: „Woher kommen Sie?“ ¿Qué respondes?", options: ["In Berlin.", "Aus Peru.", "Ich bin 30."], answer: 1, explain: "<b>Woher</b> pregunta por el origen → <b>Aus</b> + país. «In Berlin» respondería a <b>Wo</b> wohnen Sie?" }
      ]
    },
    // ───────────────────────── EXPRESIÓN ORAL 2 ─────────────────────────
    {
      id: "a1-1-s02",
      section: "speaking",
      title: "Pedir que te repitan o te deletreen",
      summary: "Frases de supervivencia: Wie bitte?, Noch einmal, bitte, Können Sie das buchstabieren?",
      theory: [
        {
          type: "text",
          title: "Cuando no entiendes: ¡pregunta!",
          html: "Al principio no lo entenderás todo, y es normal. Lo importante es saber <b>pedir ayuda</b> de forma educada: que te repitan, que hablen más despacio, que te deletreen una palabra o que te expliquen qué significa.<br><br>Estas frases te servirán desde el primer día en clase, en una tienda o al teléfono."
        },
        {
          type: "examples",
          title: "Frases de supervivencia",
          items: [
            { de: "<b>Wie bitte?</b>", es: "¿Perdón? ¿Cómo dice?" },
            { de: "<b>Noch einmal, bitte.</b>", es: "Otra vez, por favor." },
            { de: "Können Sie das bitte <b>wiederholen</b>?", es: "¿Puede repetirlo, por favor?" },
            { de: "<b>Langsam</b>, bitte.", es: "Despacio, por favor." },
            { de: "Können Sie bitte <b>langsamer</b> sprechen?", es: "¿Puede hablar más despacio, por favor?" },
            { de: "Können Sie das bitte <b>buchstabieren</b>?", es: "¿Puede deletrearlo, por favor?" },
            { de: "<b>Wie schreibt man das?</b>", es: "¿Cómo se escribe eso?" },
            { de: "Ich <b>verstehe</b> das nicht.", es: "No lo entiendo." },
            { de: "Was <b>bedeutet</b> „Brötchen“?", es: "¿Qué significa «Brötchen»?" },
            { de: "Wie sagt man „gracias“ <b>auf Deutsch</b>?", es: "¿Cómo se dice «gracias» en alemán?" },
            { de: "Entschuldigung, ich spreche nur <b>ein bisschen</b> Deutsch.", es: "Perdone, solo hablo un poco de alemán." },
            { de: "Mein Name ist Ruiz. Das schreibt man <b>R – U – I – Z</b>.", es: "Me llamo Ruiz. Se escribe R – U – I – Z." }
          ]
        },
        {
          type: "tip",
          title: "Deletrear con palabras",
          html: "Al teléfono, los alemanes a veces deletrean con nombres para evitar confusiones: <i>R wie Richard, U wie Ulrich, I wie Ida, Z wie Zacharias</i>. Si no entiendes una letra, pregunta: <b>„M wie Martha?“</b>"
        },
        {
          type: "warning",
          title: "Error típico de hispanohablantes",
          html: "En español decimos «¿Qué?» sin problema, pero en alemán <b>Was?</b> a secas suena brusco y maleducado. Usa <b>Wie bitte?</b> o <b>Entschuldigung, noch einmal, bitte.</b>"
        }
      ],
      vocab: [
        { de: "Wie bitte?", es: "¿Perdón? ¿Cómo dice?" },
        { de: "noch einmal", es: "otra vez" },
        { de: "wiederholen", es: "repetir" },
        { de: "langsam / langsamer", es: "despacio / más despacio" },
        { de: "buchstabieren", es: "deletrear" },
        { de: "schreiben", es: "escribir" },
        { de: "verstehen", es: "entender" },
        { de: "bedeuten", es: "significar" },
        { de: "auf Deutsch", es: "en alemán" },
        { de: "nur", es: "solo" }
      ],
      exercises: [
        { type: "speak", prompt: "Repite:", target: "Wie bitte? Noch einmal, bitte." },
        { type: "speak", prompt: "Repite:", target: "Können Sie das bitte wiederholen?" },
        { type: "speak", prompt: "Repite:", target: "Können Sie das bitte buchstabieren?" },
        {
          type: "speak",
          prompt: "Te preguntan: „Wie schreibt man Ihren Namen?“ Di tu apellido y deletréalo letra por letra.",
          checklist: [
            { label: "Dices tu nombre (Mein Name ist… / Ich heiße…)", keywords: ["name", "heiße", "heisse"] },
            { label: "Usas «Das schreibt man…» y deletreas", keywords: ["schreibt"] }
          ],
          model: "Mein Name ist Ruiz. Das schreibt man R – U – I – Z."
        },
        {
          type: "speak",
          prompt: "Una persona te dice su nombre muy rápido y no lo entiendes. Reacciona con educación: pide que lo repita y que lo deletree.",
          checklist: [
            { label: "Te disculpas o preguntas con educación (Entschuldigung / Wie bitte?)", keywords: ["entschuldigung", "wie bitte"] },
            { label: "Pides que lo repita (noch einmal / wiederholen)", keywords: ["noch einmal", "wiederholen"] },
            { label: "Pides que lo deletree (buchstabieren)", keywords: ["buchstabieren"] }
          ],
          model: "Entschuldigung, wie bitte? Noch einmal, bitte. Können Sie das bitte buchstabieren?"
        },
        { type: "mc", q: "No entiendes la palabra „Brötchen“. ¿Qué dices?", options: ["Was bedeutet „Brötchen“?", "Wie alt sind Sie?", "Ich heiße Brötchen."], answer: 0, explain: "Para preguntar el significado: <b>Was bedeutet …?</b>" },
        { type: "mc", q: "La persona habla muy rápido. ¿Qué dices?", options: ["Langsam, bitte!", "Gute Nacht!", "Ich bin aus Spanien."], answer: 0, explain: "<b>Langsam, bitte!</b> o <b>Können Sie bitte langsamer sprechen?</b>" },
        { type: "mc", q: "¿Cuál es la forma más educada de pedir que te repitan algo?", options: ["Was?", "Wie bitte?", "Nein!"], answer: 1, explain: "<b>Wie bitte?</b> es lo educado. <b>Was?</b> solo suena brusco." }
      ]
    },
    // ───────────────────────── MEDIACIÓN ─────────────────────────
    {
      id: "a1-1-m01",
      section: "mediation",
      title: "Presentar a otra persona y transmitir información básica",
      summary: "Ayuda a alguien que no habla el idioma: transmite solo lo importante, con frases sencillas.",
      theory: [
        {
          type: "text",
          title: "¿Qué es la mediación?",
          html: "Mediar es <b>ayudar a dos personas que no se entienden</b>: por ejemplo, presentas a tu amiga española a tu vecino alemán, o le explicas en español a un familiar lo que dice un cartel en alemán.<br><br>No es una traducción profesional. Tu objetivo es que la información <b>llegue</b>."
        },
        {
          type: "text",
          title: "Tres estrategias",
          html: "1. <b>Transmite la información clave</b>: ¿qué necesita saber la otra persona? (nombre, origen, hora, lugar, precio…). Lo demás puedes omitirlo.<br>2. <b>Simplifica</b>: convierte frases largas en frases cortas que sí sabes decir. «Lleva tres años viviendo en Múnich» → <i>Sie wohnt in München.</i><br>3. <b>No traduzcas palabra por palabra</b>: usa las estructuras que conoces (sein, haben, kommen aus, wohnen in, gern…)."
        },
        {
          type: "examples",
          title: "Del español complicado al alemán sencillo",
          items: [
            { de: "Das ist Lucía. Sie kommt aus Granada.", es: "Mi amiga Lucía, que es granadina de toda la vida…", note: "solo nombre y origen" },
            { de: "Sie wohnt jetzt in München.", es: "…lleva ya tres años viviendo en Múnich…", note: "simplifica: presente + jetzt" },
            { de: "Sie ist Krankenschwester.", es: "…trabaja de enfermera en un hospital muy grande…", note: "lo esencial: la profesión" },
            { de: "Sie lernt Deutsch.", es: "…y se ha apuntado a clases de alemán porque quiere mejorar.", note: "lo esencial" },
            { de: "Sie tanzt gern.", es: "Le encanta bailar, es lo que más le gusta del mundo.", note: "gern = le gusta" },
            { de: "Der Kurs ist am Montag. Er kostet 150 Euro.", es: "El curso es los lunes y cuesta 150 euros.", note: "datos clave: día y precio" }
          ]
        },
        {
          type: "tip",
          title: "Usa la tercera persona",
          html: "Cuando presentas a otra persona, el verbo va en forma de <b>er/sie</b>: <i>Sie <b>heißt</b>… Sie <b>kommt</b> aus… Sie <b>wohnt</b> in… Sie <b>ist</b>… Sie <b>hat</b>…</i><br>Para los idiomas: <i>sie <b>spricht</b></i> (sprechen es irregular; apréndelo como expresión)."
        },
        {
          type: "warning",
          title: "Error típico",
          html: "Querer traducirlo <b>todo</b> y quedarte bloqueado. Si no sabes decir «lleva tres años viviendo», no lo intentes: di <b>Sie wohnt in München</b>. La información importante llega igual."
        }
      ],
      vocab: [
        { de: "Das ist…", es: "Este/a es…" },
        { de: "die Freundin / der Freund", es: "la amiga / el amigo" },
        { de: "die Krankenschwester", es: "la enfermera" },
        { de: "sie spricht", es: "ella habla" },
        { de: "der Preis", es: "el precio" },
        { de: "die Volkshochschule (VHS)", es: "centro público de formación para adultos" },
        { de: "der Nachbar / die Nachbarin", es: "el vecino / la vecina" },
        { de: "der Techniker", es: "el técnico" }
      ],
      exercises: [
        {
          type: "mc",
          q: "Presentas a tu amigo Javier en una fiesta en Berlín. Te ha contado mucho sobre él. ¿Qué información es la más importante para presentarlo?",
          source: "Javier tiene 30 años, es de Salamanca, vive en Berlín, es arquitecto y su abuela tenía una tienda de ultramarinos en la plaza del pueblo.",
          options: ["Nombre, origen, residencia y profesión", "La tienda de su abuela", "Todo, palabra por palabra"], answer: 0,
          explain: "En una presentación transmites los <b>datos clave</b>: Das ist Javier. Er kommt aus Salamanca. Er wohnt in Berlin. Er ist Architekt. La historia de la abuela no es necesaria."
        },
        {
          type: "write",
          prompt: "Tu amiga Lucía llega a Alemania y quieres presentarla a tu vecina alemana. Lee lo que te cuenta Lucía y preséntala en alemán con frases sencillas (Das ist… / Sie…).",
          source: "¡Hola! Me llamo Lucía Fernández. Soy de Granada, pero llevo tres años viviendo en Múnich. Tengo 27 años y trabajo de enfermera en un hospital. Hablo español e inglés, y estoy aprendiendo alemán. ¡Me encanta bailar salsa!",
          hint: "sprechen → sie spricht",
          minWords: 25,
          checklist: [
            { label: "Presentas a Lucía (Das ist… / Sie heißt…)", keywords: ["das ist", "heißt", "heisst"] },
            { label: "Origen (Sie kommt aus…)", keywords: ["kommt"] },
            { label: "Residencia (Sie wohnt in…)", keywords: ["wohnt"] },
            { label: "Edad (… Jahre alt)", keywords: ["jahre", "alt"] },
            { label: "Profesión", keywords: ["krankenschwester", "pfleger"] },
            { label: "Idiomas o que aprende alemán", keywords: ["spricht", "lernt"] },
            { label: "Afición (tanzt gern)", keywords: ["gern", "tanzt"] }
          ],
          model: "Das ist Lucía Fernández. Sie kommt aus Spanien, aus Granada. Jetzt wohnt sie in München. Sie ist 27 Jahre alt und sie ist Krankenschwester. Sie spricht Spanisch und Englisch und sie lernt Deutsch. Sie tanzt gern Salsa."
        },
        {
          type: "write",
          prompt: "Tu amiga Carmen no habla alemán y quiere apuntarse a este curso. Explícale en español los datos importantes: qué días, a qué hora, dónde y cuánto cuesta.",
          text: "Deutschkurs A1 für Anfänger\nWann? Montag und Mittwoch, 18 bis 20 Uhr\nWo? Volkshochschule, Raum 5\nBeginn: 12. Januar\nPreis: 150 Euro\nAnmeldung: Telefon 0221 447830",
          minWords: 15,
          checklist: [
            { label: "Los días (lunes y miércoles)", keywords: ["lunes", "miércoles", "miercoles"] },
            { label: "El horario (de 18 a 20 h)", keywords: ["18", "seis"] },
            { label: "El lugar (Volkshochschule, aula 5)", keywords: ["aula", "sala", "volkshochschule", "vhs"] },
            { label: "El precio (150 euros)", keywords: ["150"] }
          ],
          model: "Es un curso de alemán para principiantes. Es los lunes y los miércoles, de 18 a 20 h, en la Volkshochschule (un centro de formación para adultos), en el aula 5. Empieza el 12 de enero y cuesta 150 euros. Para apuntarte tienes que llamar al 0221 447830."
        },
        {
          type: "mc",
          q: "Tu compañero de piso no habla alemán. La vecina deja esta nota. ¿Qué le dices?",
          text: "Hallo! Ich bin Frau Krause, Ihre Nachbarin. Morgen um 9 Uhr kommt der Techniker. Haben Sie Zeit?",
          options: ["Es la vecina, la señora Krause: mañana a las 9 viene el técnico y pregunta si tenemos tiempo.", "La vecina dice que hoy a las 9 hay una fiesta.", "La señora Krause es técnica y viene a las 19 h."], answer: 0,
          explain: "Transmites lo esencial: <b>quién</b> (Frau Krause, la vecina), <b>cuándo</b> (morgen um 9 Uhr = mañana a las 9), <b>qué</b> (viene el técnico) y la <b>pregunta</b> (Haben Sie Zeit? = ¿tienen tiempo?)."
        },
        {
          type: "write",
          prompt: "Tu madre está de visita y conoce a tu profesor de alemán. Ella te dice en español lo que quiere comunicarle. Transmítelo en alemán con frases cortas.",
          source: "Dile que me llamo Carmen, que soy de Toledo, que no hablo nada de alemán pero sí un poco de inglés, y que estoy muy cansada del viaje.",
          hint: "sprechen → sie spricht. Negación: kein Deutsch.",
          minWords: 15,
          checklist: [
            { label: "Nombre (Sie heißt Carmen)", keywords: ["heißt", "heisst", "das ist"] },
            { label: "Origen (Sie kommt aus Toledo)", keywords: ["kommt"] },
            { label: "No habla alemán (kein Deutsch)", keywords: ["kein", "nicht"] },
            { label: "Un poco de inglés (ein bisschen Englisch)", keywords: ["englisch"] },
            { label: "Está cansada (Sie ist müde)", keywords: ["müde", "muede"] }
          ],
          model: "Das ist Carmen. Sie kommt aus Toledo. Sie spricht kein Deutsch, aber sie spricht ein bisschen Englisch. Sie ist sehr müde."
        },
        {
          type: "tf",
          q: "Al mediar, lo mejor es traducir todo palabra por palabra para no perder información.",
          answer: false,
          explain: "Falso. Lo importante es <b>transmitir la información clave</b> con frases sencillas que sepas decir. Traducir palabra por palabra suele producir errores y bloqueos."
        }
      ]
    }
  ]
});
