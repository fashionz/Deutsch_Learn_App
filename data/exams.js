window.COURSE = window.COURSE || { levels: [], exams: [] }; COURSE.exams = COURSE.exams || [];

// ===================================================================
// SIMULACRO A1 — formato Goethe-Zertifikat A1: Start Deutsch 1
// ===================================================================
COURSE.exams.push({
  id: "exam-a1",
  code: "A1",
  title: "Simulacro de examen A1 (formato Goethe-Zertifikat A1: Start Deutsch 1)",
  description: "Simulacro NO oficial creado para esta app con contenido original: no es material del Goethe-Institut, pero reproduce la estructura del Goethe-Zertifikat A1: Start Deutsch 1. Tiene los cuatro módulos del examen real: Lesen (leer, 3 partes, 25 min), Hören (escuchar, 3 partes, unos 20 min), Schreiben (escribir, 2 partes, 20 min) y Sprechen (hablar, 3 partes, unos 15 min; en el examen real se hace en grupo). Añade un módulo extra de Mediación, que NO forma parte del examen Goethe: procede del Volumen complementario del MCER y aparece en las pruebas de certificación de las Escuelas Oficiales de Idiomas (EOI) en España. En la app apruebas cada módulo con un 60 % (en el examen oficial A1 necesitas como mínimo 60 de 100 puntos). Antes de presentarte, haz el Modellsatz oficial gratuito del Goethe-Institut (enlace abajo) y, cuando te salga bien, inscríbete en el examen real en un centro examinador (en España, por ejemplo, el Goethe-Institut Madrid o Barcelona).",
  requires: "a1-2",
  officialName: "Goethe-Zertifikat A1: Start Deutsch 1",
  officialUrl: "https://www.goethe.de/de/spr/prf/ueb/pa1.html",
  extraLinks: [
    { label: "Modellsatz oficial A1: Start Deutsch 1 (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf" },
    { label: "Goethe-Institut Madrid: Goethe-Zertifikat A1 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/mad/prf/gzsd1.cfm" },
    { label: "Goethe-Institut Barcelona: Goethe-Zertifikat A1 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/bcn/prf/gzsd1.cfm" },
    { label: "Exámenes de alemán del Goethe-Institut en España", url: "https://www.goethe.de/ins/es/es/spr/prf.html" },
    { label: "Prüfungstrainings: todos los materiales de preparación del Goethe-Institut", url: "https://www.goethe.de/de/spr/prf/ueb.html" },
    { label: "Deutsch für dich: comunidad gratuita para aprender alemán", url: "https://www.goethe.de/prj/dfd/de/home.cfm" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 25,
      description: "3 partes, 15 ítems. En el examen real marcas tus respuestas en una hoja de respuestas.",
      parts: [
        {
          title: "Teil 1 – Zwei kurze Texte",
          instructions: "Lesen Sie die zwei Texte und die Aufgaben 1 bis 5. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Lee los dos textos (un correo y una nota) y decide si las afirmaciones 1–5 son correctas (richtig) o falsas (falsch).</i>",
          blocks: [
            { type: "reading", title: "Text 1 – E-Mail", de: "Liebe Clara,\nam Samstag habe ich Geburtstag und ich mache eine kleine Party. Sie beginnt um 19 Uhr bei mir zu Hause, in der Lindenstraße 12. Mein Bruder Tim kommt auch, er macht die Musik. Kannst du bitte einen Salat mitbringen? Getränke habe ich schon gekauft. Antworte mir bitte bis Donnerstag.\nLiebe Grüße\nJonas", es: "Querida Clara: el sábado es mi cumpleaños y hago una pequeña fiesta. Empieza a las 19:00 en mi casa, en la Lindenstraße 12. Mi hermano Tim también viene, él pone la música. ¿Puedes traer una ensalada, por favor? Las bebidas ya las he comprado. Contéstame antes del jueves, por favor. Un abrazo, Jonas." },
            { type: "reading", title: "Text 2 – Notiz", de: "Hallo Frau Weber,\nich bin heute leider krank und kann nicht ins Büro kommen. Der Termin mit Herrn Brandt um 10 Uhr muss leider ausfallen. Können Sie ihn bitte anrufen? Seine Nummer ist 0171 2345678. Morgen bin ich wieder da.\nViele Grüße\nPeter Koch", es: "Hola, señora Weber: hoy, por desgracia, estoy enfermo y no puedo ir a la oficina. La cita con el señor Brandt a las 10 tiene que cancelarse. ¿Puede llamarle, por favor? Su número es 0171 2345678. Mañana vuelvo a estar. Saludos, Peter Koch." }
          ],
          exercises: [
            { type: "tf", q: "1. Jonas macht am Samstag eine Party.", answer: true, explain: "Richtig: «am Samstag habe ich Geburtstag und ich mache eine kleine Party»." },
            { type: "tf", q: "2. Die Party ist in einem Restaurant.", answer: false, explain: "Falsch: la fiesta es «bei mir zu Hause» (en su casa), no en un restaurante." },
            { type: "tf", q: "3. Clara soll Getränke mitbringen.", answer: false, explain: "Falsch: Clara tiene que llevar una ensalada (einen Salat). Las bebidas (Getränke) ya las ha comprado Jonas." },
            { type: "tf", q: "4. Herr Koch kommt heute nicht ins Büro.", answer: true, explain: "Richtig: «ich bin heute leider krank und kann nicht ins Büro kommen»." },
            { type: "tf", q: "5. Frau Weber soll Herrn Brandt eine E-Mail schreiben.", answer: false, explain: "Falsch: tiene que llamarle por teléfono: «Können Sie ihn bitte anrufen?»." }
          ]
        },
        {
          title: "Teil 2 – Anzeigen und Internetseiten",
          instructions: "Lesen Sie die Texte und die Aufgaben 6 bis 10. Wo finden Sie Informationen? Wählen Sie a oder b.<br><i>Lee cada situación y elige el anuncio o la página web (a o b) donde encuentras la información que necesitas.</i>",
          exercises: [
            { type: "mc", q: "6. Sie möchten am Abend Deutsch lernen.", options: ["a) Volkshochschule: Deutschkurse für alle Niveaus, Montag bis Donnerstag, 18 bis 20 Uhr", "b) Sprachschule Lingua: Intensivkurse Deutsch, Montag bis Freitag, 9 bis 13 Uhr"], answer: 0, explain: "a): los cursos de la Volkshochschule son de 18 a 20 h, es decir, por la tarde-noche (am Abend). La escuela Lingua solo tiene cursos por la mañana." },
            { type: "mc", q: "7. Es ist Sonntag. Sie brauchen Medikamente.", options: ["a) Apotheke am Markt – Öffnungszeiten: Mo–Fr 8–18.30 Uhr, Sa 8–13 Uhr", "b) www.apotheken-notdienst.de – Welche Apotheke hat heute geöffnet? Auch sonntags und an Feiertagen"], answer: 1, explain: "b): la farmacia del mercado no abre el domingo. La web del servicio de urgencias (Notdienst) indica qué farmacia abre también los domingos (sonntags)." },
            { type: "mc", q: "8. Sie möchten ein gebrauchtes Fahrrad kaufen.", options: ["a) www.radhaus-mueller.de – Neue Fahrräder, Reparatur und Zubehör", "b) www.kleinanzeigen-stadt.de – Gebrauchte Fahrräder, Möbel und Kleidung von privat"], answer: 1, explain: "b): «gebraucht» significa de segunda mano. La tienda Müller vende bicicletas nuevas (neue Fahrräder)." },
            { type: "mc", q: "9. Sie suchen für Samstagabend ein Restaurant mit Musik.", options: ["a) Ristorante „Da Marco“ – Italienische Küche, jeden Samstag ab 20 Uhr Live-Musik", "b) „Café Sonne“ – Frühstück und Kuchen, täglich von 7 bis 17 Uhr"], answer: 0, explain: "a): «Da Marco» tiene música en directo los sábados a partir de las 20 h. El café cierra a las 17 h y no tiene música." },
            { type: "mc", q: "10. Sie möchten nach Wien fliegen und ein Ticket kaufen.", options: ["a) www.bahn-reisen.de – Zugtickets für ganz Europa", "b) www.flugpreise24.de – Günstige Flüge, zum Beispiel Berlin–Wien ab 49 €"], answer: 1, explain: "b): «fliegen» = volar; flugpreise24 vende vuelos (Flüge). La otra web vende billetes de tren (Zugtickets)." }
          ]
        },
        {
          title: "Teil 3 – Schilder und Aushänge",
          instructions: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Lee los carteles y avisos y decide si cada afirmación es correcta o falsa.</i>",
          exercises: [
            { type: "tf", text: "Arztpraxis Dr. Haas\nWir haben Urlaub vom 1. bis 14. August.\nVertretung: Dr. Lenz, Bahnhofstraße 5", q: "11. Im August können Sie zu Dr. Lenz gehen.", answer: true, explain: "Richtig: el Dr. Haas está de vacaciones y le sustituye (Vertretung) el Dr. Lenz." },
            { type: "tf", text: "Liebe Kundinnen und Kunden,\nab Montag finden Sie uns in der Goethestraße 20.\nHier in der Marktstraße sind wir nur noch bis Samstag.", q: "12. Das Geschäft ist ab Montag in der Marktstraße.", answer: false, explain: "Falsch: a partir del lunes la tienda está en la Goethestraße. En la Marktstraße solo sigue hasta el sábado." },
            { type: "tf", text: "Hallenbad\nHeute wegen Reparatur geschlossen!\nMorgen ab 8 Uhr wieder geöffnet.", q: "13. Sie können heute schwimmen gehen.", answer: false, explain: "Falsch: hoy la piscina está cerrada (geschlossen) por reparación; abre mañana a las 8." },
            { type: "tf", text: "Sprachschule Babel\nAnmeldung für die Deutschkurse:\nSekretariat, 2. Stock, Zimmer 204", q: "14. Sie melden sich im zweiten Stock an.", answer: true, explain: "Richtig: la inscripción (Anmeldung) se hace en la secretaría del 2.º piso (2. Stock)." },
            { type: "tf", text: "Bitte nicht rauchen!\nRaucherbereich im Hof", q: "15. Im Hof dürfen Sie rauchen.", answer: true, explain: "Richtig: dentro está prohibido fumar, pero la zona de fumadores (Raucherbereich) está en el patio (Hof)." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 20,
      description: "3 partes, 15 ítems. En el examen real oyes los textos de las partes 1 y 3 dos veces y los de la parte 2 una vez. Intenta hacer lo mismo aquí.",
      parts: [
        {
          title: "Teil 1 – Kurze Gespräche",
          instructions: "Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.<br><i>Escucha seis diálogos cortos de la vida diaria (dos veces cada uno) y elige la respuesta correcta.</i>",
          exercises: [
            { type: "mc", lines: [{ s: "Verkäuferin", de: "Guten Tag, kann ich Ihnen helfen?" }, { s: "Kunde", de: "Ja, was kostet der blaue Pullover?" }, { s: "Verkäuferin", de: "Der kostet 39 Euro. Der rote dort ist im Angebot, nur 25 Euro." }, { s: "Kunde", de: "Hm, Rot gefällt mir nicht. Ich nehme den blauen." }], q: "1. Wie viel bezahlt der Mann?", options: ["25 Euro", "39 Euro", "29 Euro"], answer: 1, explain: "El hombre se queda el jersey azul (den blauen), que cuesta 39 euros. El rojo, de 25 €, no le gusta." },
            { type: "mc", lines: [{ s: "Frau", de: "Entschuldigung, wann fährt der nächste Zug nach Köln?" }, { s: "Mann", de: "Um 14.20 Uhr. Aber heute hat er zehn Minuten Verspätung." }, { s: "Frau", de: "Also um 14.30 Uhr. Vielen Dank!" }], q: "2. Wann fährt der Zug heute?", options: ["Um 14.20 Uhr", "Um 14.30 Uhr", "Um 14.10 Uhr"], answer: 1, explain: "El tren sale normalmente a las 14:20, pero hoy lleva diez minutos de retraso (Verspätung): sale a las 14:30." },
            { type: "mc", lines: [{ s: "Lisa", de: "Treffen wir uns um sieben vor dem Kino?" }, { s: "Max", de: "Vor dem Kino ist es so laut. Lieber im Café neben dem Kino." }, { s: "Lisa", de: "Gut, dann um sieben im Café." }], q: "3. Wo treffen sich Lisa und Max?", options: ["Vor dem Kino", "Im Kino", "Im Café"], answer: 2, explain: "Max propone el café que está al lado del cine y Lisa acepta: «dann um sieben im Café»." },
            { type: "mc", lines: [{ s: "Mann", de: "Brauchen wir noch Milch?" }, { s: "Frau", de: "Nein, Milch haben wir. Aber ich kaufe Brot und Eier." }, { s: "Mann", de: "Und Käse?" }, { s: "Frau", de: "Käse ist noch da." }], q: "4. Was kauft die Frau?", options: ["Milch und Käse", "Brot und Eier", "Brot und Käse"], answer: 1, explain: "La mujer compra pan y huevos (Brot und Eier). Leche y queso ya tienen en casa." },
            { type: "mc", lines: [{ s: "Rezeption", de: "Guten Abend. Ihr Zimmer ist im dritten Stock, Nummer 312." }, { s: "Gast", de: "312?" }, { s: "Rezeption", de: "Oh, Entschuldigung, nein: 321. Hier ist Ihr Schlüssel." }], q: "5. Welche Zimmernummer hat der Gast?", options: ["312", "321", "213"], answer: 1, explain: "La recepcionista se corrige: la habitación es la 321 (dreihunderteinundzwanzig). ¡Cuidado con las cifras corregidas, son típicas del examen!" },
            { type: "mc", lines: [{ s: "Frau", de: "Gehen wir morgen wandern?" }, { s: "Mann", de: "Morgen soll es den ganzen Tag regnen. Aber am Sonntag scheint wieder die Sonne." }, { s: "Frau", de: "Dann gehen wir am Sonntag." }], q: "6. Wann gehen die beiden wandern?", options: ["Morgen", "Am Sonntag", "Heute"], answer: 1, explain: "Mañana va a llover (regnen), por eso van a hacer senderismo el domingo, cuando sale el sol." }
          ]
        },
        {
          title: "Teil 2 – Durchsagen",
          instructions: "Sie hören vier Durchsagen. Sie hören jeden Text einmal. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Escucha cuatro avisos por megafonía (solo una vez en el examen real) y decide si cada afirmación es correcta o falsa.</i>",
          exercises: [
            { type: "tf", audio: "Achtung am Gleis 5: Der ICE nach München fährt heute von Gleis 8 ab. Ich wiederhole: Der ICE nach München fährt heute von Gleis 8.", q: "7. Der Zug nach München fährt von Gleis 5.", answer: false, explain: "Falsch: hoy el tren a Múnich sale de la vía 8 (Gleis 8). El aviso se oye en la vía 5." },
            { type: "tf", audio: "Liebe Kundinnen und Kunden, heute gibt es in unserer Obstabteilung Äpfel und Orangen zum halben Preis. Das Angebot gilt nur bis 18 Uhr.", q: "8. Das Obst ist heute billiger.", answer: true, explain: "Richtig: manzanas y naranjas están hoy a mitad de precio (zum halben Preis)." },
            { type: "tf", audio: "Liebe Fluggäste, der Flug LH 245 nach Madrid hat Verspätung. Die neue Abflugzeit ist 16.45 Uhr. Bitte gehen Sie zum Ausgang B 12.", q: "9. Der Flug nach Madrid startet pünktlich.", answer: false, explain: "Falsch: el vuelo tiene retraso (Verspätung); la nueva hora de salida es las 16:45." },
            { type: "tf", audio: "Hier ist die Stadtbibliothek. Am Montag, dem 3. Oktober, ist die Bibliothek wegen des Feiertags geschlossen. Ab Dienstag sind wir wieder für Sie da.", q: "10. Die Bibliothek ist am Dienstag geöffnet.", answer: true, explain: "Richtig: el lunes está cerrada por festivo, pero «ab Dienstag sind wir wieder für Sie da» (desde el martes vuelve a abrir)." }
          ]
        },
        {
          title: "Teil 3 – Nachrichten am Telefon",
          instructions: "Sie hören fünf Nachrichten auf dem Anrufbeantworter. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.<br><i>Escucha cinco mensajes en el contestador (dos veces cada uno) y elige la respuesta correcta.</i>",
          exercises: [
            { type: "mc", audio: "Hallo Sandra, hier ist Mama. Wir kommen am Freitag nicht um drei, sondern erst um fünf Uhr. Wir müssen vorher noch zum Arzt. Bis Freitag!", q: "11. Wann kommt die Mutter am Freitag?", options: ["Um 3 Uhr", "Um 5 Uhr", "Um 4 Uhr"], answer: 1, explain: "«nicht um drei, sondern erst um fünf Uhr»: no a las tres, sino a las cinco. «nicht … sondern» corrige la primera información." },
            { type: "mc", audio: "Guten Tag, Herr Yılmaz, hier ist die Praxis Dr. Schulz. Sie haben morgen um 9 Uhr einen Termin. Bitte bringen Sie Ihre Versichertenkarte mit. Vielen Dank!", q: "12. Was soll Herr Yılmaz mitbringen?", options: ["Seinen Pass", "Seine Versichertenkarte", "Ein Foto"], answer: 1, explain: "Tiene que llevar su tarjeta del seguro médico (Versichertenkarte)." },
            { type: "mc", audio: "Hi Tom, ich bin's, Julia. Ich bin gerade im Supermarkt. Was brauchst du für morgen? Tomaten? Nudeln? Ruf mich bitte zurück!", q: "13. Wo ist Julia?", options: ["Zu Hause", "Im Supermarkt", "Im Büro"], answer: 1, explain: "Julia dice «Ich bin gerade im Supermarkt»: está ahora en el supermercado." },
            { type: "mc", audio: "Guten Tag, hier ist das Autohaus Berger. Ihr Auto ist fertig. Sie können es heute bis 18 Uhr oder morgen ab 8 Uhr abholen. Die Reparatur kostet 230 Euro.", q: "14. Wie viel kostet die Reparatur?", options: ["130 Euro", "320 Euro", "230 Euro"], answer: 2, explain: "La reparación cuesta 230 euros (zweihundertdreißig)." },
            { type: "mc", audio: "Guten Morgen, Frau López, hier ist Klaus Meier von der Sprachschule. Der Kurs ist heute nicht in Raum 5, sondern in Raum 12 im ersten Stock. Bis später!", q: "15. Wo ist der Kurs heute?", options: ["In Raum 5", "In Raum 12", "Im Erdgeschoss"], answer: 1, explain: "Hoy la clase no es en el aula 5, sino en la 12, en el primer piso." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 20,
      description: "2 partes: rellenar un formulario y escribir un mensaje corto de unas 30 palabras.",
      parts: [
        {
          title: "Teil 1 – Ein Formular ausfüllen",
          instructions: "Ihre Freundin Ana Martínez möchte einen Deutschkurs machen. Sie kann noch nicht gut Deutsch. Helfen Sie ihr: Ergänzen Sie im Formular fünf fehlende Informationen.<br><i>Lee la información sobre Ana y completa los cinco huecos del formulario de inscripción.</i>",
          exercises: [
            { type: "fill", text: "Ana Martínez ist 28 Jahre alt und kommt aus Spanien. Sie wohnt jetzt in Köln, in der Rheinstraße 14. Sie arbeitet als Krankenschwester im Krankenhaus und hat nur am Abend Zeit. Sie möchte den Kurs bar bezahlen.", q: "Anmeldung – Volkshochschule Köln\nVorname: Ana\nFamilienname: ___", answers: ["Martínez", "Martinez"], explain: "El apellido (Familienname o Nachname) es Martínez; el nombre de pila (Vorname) es Ana." },
            { type: "fill", text: "Ana Martínez ist 28 Jahre alt und kommt aus Spanien. Sie wohnt jetzt in Köln, in der Rheinstraße 14. Sie arbeitet als Krankenschwester im Krankenhaus und hat nur am Abend Zeit. Sie möchte den Kurs bar bezahlen.", q: "Alter: ___ Jahre", answers: ["28", "achtundzwanzig"], explain: "«Alter» = edad. Ana tiene 28 años («ist 28 Jahre alt»)." },
            { type: "fill", text: "Ana Martínez ist 28 Jahre alt und kommt aus Spanien. Sie wohnt jetzt in Köln, in der Rheinstraße 14. Sie arbeitet als Krankenschwester im Krankenhaus und hat nur am Abend Zeit. Sie möchte den Kurs bar bezahlen.", q: "Wohnort: ___", answers: ["Köln", "Koeln", "Rheinstraße 14, Köln", "Köln, Rheinstraße 14"], explain: "«Wohnort» = lugar de residencia: Köln (Colonia). Ojo: el país de origen (Spanien) no es el Wohnort." },
            { type: "fill", text: "Ana Martínez ist 28 Jahre alt und kommt aus Spanien. Sie wohnt jetzt in Köln, in der Rheinstraße 14. Sie arbeitet als Krankenschwester im Krankenhaus und hat nur am Abend Zeit. Sie möchte den Kurs bar bezahlen.", q: "Beruf: ___", answers: ["Krankenschwester", "Krankenpflegerin", "Pflegefachfrau"], explain: "«Beruf» = profesión: Krankenschwester (enfermera). En el formulario se escribe la profesión sin artículo." },
            { type: "fill", text: "Ana Martínez ist 28 Jahre alt und kommt aus Spanien. Sie wohnt jetzt in Köln, in der Rheinstraße 14. Sie arbeitet als Krankenschwester im Krankenhaus und hat nur am Abend Zeit. Sie möchte den Kurs bar bezahlen.", q: "Kurszeit (Vormittag / Abend): ___", answers: ["Abend", "am Abend", "abends"], explain: "Ana solo tiene tiempo por la tarde-noche («nur am Abend Zeit»), así que elige el curso de Abend." }
          ]
        },
        {
          title: "Teil 2 – Eine kurze Mitteilung schreiben",
          instructions: "Schreiben Sie eine kurze Nachricht (ca. 30 Wörter). Schreiben Sie zu allen drei Punkten. Vergessen Sie Anrede und Gruß nicht.<br><i>Escribe un mensaje de unas 30 palabras tratando los tres puntos. No olvides el saludo y la despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Kursleiterin, Frau Klein, eine E-Mail:\n– Warum kommen Sie nicht?\n– Wann kommen Sie wieder?\n– Bitten Sie um die Hausaufgaben.\n(No puedes ir mañana a clase. Escribe a tu profesora: por qué no vas, cuándo vuelves y pídele los deberes.)",
              minWords: 25,
              checklist: [
                { label: "Anrede (Liebe Frau Klein / Sehr geehrte Frau Klein)", keywords: ["liebe", "geehrte", "hallo"] },
                { label: "Grund: warum Sie nicht kommen", keywords: ["krank", "arzt", "termin", "arbeit", "leider", "weil", "kind"] },
                { label: "Wann Sie wiederkommen", keywords: ["wieder", "montag", "dienstag", "mittwoch", "donnerstag", "freitag", "woche"] },
                { label: "Bitte um die Hausaufgaben", keywords: ["hausaufgabe", "aufgabe", "schicken", "bitte"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse"] }
              ],
              model: "Liebe Frau Klein,\nich kann morgen leider nicht zum Deutschkurs kommen. Ich bin krank und muss zum Arzt. Am Donnerstag komme ich wieder. Können Sie mir bitte die Hausaufgaben schicken?\nViele Grüße\nAna Martínez"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes. En el examen real se hace en grupos de unos cuatro candidatos con tarjetas. Aquí practicas tu parte: grábate o habla en voz alta y compara con el modelo.",
      parts: [
        {
          title: "Teil 1 – Sich vorstellen",
          instructions: "Stellen Sie sich vor: Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby? Danach buchstabieren Sie Ihren Namen und nennen eine Telefonnummer.<br><i>Preséntate con los siete puntos de la tarjeta. Después el examinador te pide que deletrees tu nombre y digas un número de teléfono.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor: Name – Alter – Land – Wohnort – Sprachen – Beruf – Hobby. (Preséntate tratando los siete puntos, unas 7–8 frases.)",
              checklist: [
                { label: "Name", keywords: ["heiße", "heisse", "name"] },
                { label: "Alter", keywords: ["jahre", "alt"] },
                { label: "Land", keywords: ["komme", "aus"] },
                { label: "Wohnort", keywords: ["wohne"] },
                { label: "Sprachen", keywords: ["spreche", "sprache"] },
                { label: "Beruf", keywords: ["beruf", "arbeite", "student", "studiere"] },
                { label: "Hobby", keywords: ["hobby", "hobbys", "gern", "gerne"] }
              ],
              model: "Hallo, ich heiße Ana Martínez. Ich bin 28 Jahre alt. Ich komme aus Spanien, aus Sevilla. Jetzt wohne ich in Köln. Ich spreche Spanisch, Englisch und ein bisschen Deutsch. Ich bin Krankenschwester von Beruf. Meine Hobbys sind Lesen und Tanzen. Am Wochenende gehe ich gern ins Kino."
            },
            {
              type: "speak",
              prompt: "Der Prüfer fragt: „Wie schreibt man Ihren Namen? Und wie ist Ihre Telefonnummer?“ Buchstabieren Sie Ihren Nachnamen und sagen Sie eine Telefonnummer. (Deletrea tu apellido en alemán y di un número de teléfono cifra a cifra o por parejas.)",
              checklist: [
                { label: "Sie buchstabieren den Namen", keywords: ["schreibt", "buchstabier", "name", "nachname"] },
                { label: "Sie nennen die Telefonnummer", keywords: ["nummer", "telefon", "handy", "null"] }
              ],
              model: "Mein Nachname ist Martínez. Man schreibt ihn so: M – A – R – T – I – N – E – Z. Meine Telefonnummer ist null – eins – sieben – sechs, vier – fünf – acht, zweiundzwanzig, neunzehn."
            }
          ]
        },
        {
          title: "Teil 2 – Um Informationen bitten und Informationen geben",
          instructions: "Sie bekommen eine Karte mit einem Thema und einem Wort. Stellen Sie Ihrem Partner eine Frage mit diesem Wort. Ihr Partner antwortet. Dann antworten Sie auf die Frage Ihres Partners.<br><i>Con cada tarjeta formulas una pregunta a tu compañero. Luego respondes tú a su pregunta. Practica ambas cosas.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Thema: Essen und Trinken – Karte: „Frühstück“. Stellen Sie eine Frage mit „Frühstück“. Antworten Sie dann auf die Frage Ihres Partners: „Was trinkst du gern?“",
              checklist: [
                { label: "Frage mit „Frühstück“", keywords: ["frühstück", "fruehstueck", "frühstückst"] },
                { label: "Fragewort oder Verb am Anfang", keywords: ["was", "wann", "wo", "isst", "hast"] },
                { label: "Antwort: Was trinken Sie gern?", keywords: ["trinke", "kaffee", "tee", "wasser", "saft"] }
              ],
              model: "Frage: Was isst du zum Frühstück?\nAntwort auf die Frage meines Partners: Ich trinke gern Kaffee mit Milch. Am Abend trinke ich oft Tee."
            },
            {
              type: "speak",
              prompt: "Thema: Essen und Trinken – Karte: „Obst“. Stellen Sie eine Frage mit „Obst“. Antworten Sie dann: „Kochst du gern?“",
              checklist: [
                { label: "Frage mit „Obst“", keywords: ["obst"] },
                { label: "Antwort: Kochen", keywords: ["koche", "kochen", "nicht", "gern", "ja", "nein"] }
              ],
              model: "Frage: Welches Obst magst du?\nAntwort: Ja, ich koche sehr gern, am liebsten Paella und Nudeln."
            },
            {
              type: "speak",
              prompt: "Thema: Freizeit – Karte: „Wochenende“. Stellen Sie eine Frage mit „Wochenende“. Antworten Sie dann: „Machst du Sport?“",
              checklist: [
                { label: "Frage mit „Wochenende“", keywords: ["wochenende"] },
                { label: "Antwort: Sport", keywords: ["sport", "spiele", "schwimme", "laufe", "fußball", "fussball", "fahrrad"] }
              ],
              model: "Frage: Was machst du am Wochenende?\nAntwort: Ja, ich spiele Fußball. Ich gehe auch oft schwimmen."
            },
            {
              type: "speak",
              prompt: "Thema: Freizeit – Karte: „Kino“. Stellen Sie eine Frage mit „Kino“. Antworten Sie dann: „Wann hast du Zeit?“",
              checklist: [
                { label: "Frage mit „Kino“", keywords: ["kino"] },
                { label: "Antwort: Zeitangabe", keywords: ["montag", "dienstag", "mittwoch", "donnerstag", "freitag", "samstag", "sonntag", "abend", "uhr", "morgen"] }
              ],
              model: "Frage: Gehst du gern ins Kino?\nAntwort: Ich habe am Freitag ab 18 Uhr Zeit."
            }
          ]
        },
        {
          title: "Teil 3 – Bitten formulieren und darauf reagieren",
          instructions: "Sie bekommen Karten mit Bildern. Formulieren Sie mit jeder Karte eine Bitte. Ihr Partner reagiert darauf.<br><i>Cada tarjeta muestra un dibujo. Formula una petición educada (Können Sie…? / Kannst du…? / Ich möchte… / Gib mir bitte…).</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Bildkarte: ein offenes Fenster (Es ist kalt). Bitten Sie Ihren Partner um etwas. (Tarjeta: una ventana abierta y hace frío.)",
              checklist: [
                { label: "Höfliche Bitte (bitte / können / kannst)", keywords: ["bitte", "kannst", "können", "koennen", "könnten"] },
                { label: "Fenster", keywords: ["fenster"] },
                { label: "Verb: zumachen / schließen", keywords: ["zumachen", "schließen", "schliessen", "zu"] }
              ],
              model: "Kannst du bitte das Fenster zumachen? Mir ist kalt."
            },
            {
              type: "speak",
              prompt: "Bildkarte: ein Kugelschreiber. Bitten Sie Ihren Partner um etwas. (Tarjeta: un bolígrafo.)",
              checklist: [
                { label: "Höfliche Bitte", keywords: ["bitte", "kannst", "können", "koennen", "könnten"] },
                { label: "Kugelschreiber / Stift", keywords: ["kugelschreiber", "stift", "kuli"] }
              ],
              model: "Können Sie mir bitte einen Kugelschreiber geben?"
            },
            {
              type: "speak",
              prompt: "Bildkarte: eine Uhr. Bitten Sie Ihren Partner um eine Information. (Tarjeta: un reloj — pregunta la hora de forma educada.)",
              checklist: [
                { label: "Höfliche Frage", keywords: ["entschuldigung", "bitte", "können", "kannst"] },
                { label: "Uhrzeit", keywords: ["uhr", "spät", "spaet", "uhrzeit"] }
              ],
              model: "Entschuldigung, wie spät ist es bitte?"
            },
            {
              type: "speak",
              prompt: "Bildkarte: ein Glas Wasser. Bitten Sie Ihren Partner um etwas. (Tarjeta: un vaso de agua.)",
              checklist: [
                { label: "Bitte (ich möchte / können Sie)", keywords: ["bitte", "möchte", "moechte", "kann", "können"] },
                { label: "Wasser", keywords: ["wasser", "glas"] }
              ],
              model: "Ich möchte bitte ein Glas Wasser. / Kann ich bitte ein Glas Wasser haben?"
            }
          ]
        }
      ]
    }
    ,{
      id: "mediation", section: "mediation", title: "Mediation (Mediación) – módulo extra", minutes: 20,
      description: "Este módulo NO forma parte del Goethe-Zertifikat A1. Se basa en el Volumen complementario del MCER (2020) y en las pruebas de certificación de las Escuelas Oficiales de Idiomas en España, donde la mediación es una actividad evaluada. Practica transmitir información entre el español y el alemán.",
      parts: [
        {
          title: "Aufgabe 1 – Schriftlich: Spanisch → Deutsch",
          instructions: "Lesen Sie die Nachricht auf Spanisch. Schreiben Sie die wichtigsten Informationen auf Deutsch (ca. 25 Wörter). Sie müssen nicht alles übersetzen.<br><i>No es una traducción palabra por palabra: transmite solo lo importante, con frases sencillas.</i>",
          exercises: [
            {
              type: "write",
              source: "Hola, soy Lucía. Llego a Berlín el viernes a las 18:00 en tren. ¿Puedes recogerme en la estación? Tengo una maleta muy grande. ¡Muchas gracias!",
              prompt: "Ihre spanische Freundin Lucía kommt zu Besuch. Ihr Mitbewohner Paul spricht kein Spanisch und holt Lucía ab. Schreiben Sie Paul eine Nachricht auf Deutsch mit allen wichtigen Informationen.",
              minWords: 20,
              checklist: [
                { label: "Wann: Freitag, 18 Uhr", keywords: ["freitag", "18", "achtzehn"] },
                { label: "Wie: mit dem Zug / am Bahnhof", keywords: ["zug", "bahnhof"] },
                { label: "Bitte: abholen", keywords: ["abholen", "holen"] },
                { label: "Großer Koffer", keywords: ["koffer"] }
              ],
              model: "Hallo Paul,\nLucía kommt am Freitag um 18 Uhr mit dem Zug in Berlin an. Kannst du sie bitte am Bahnhof abholen? Sie hat einen sehr großen Koffer. Vielen Dank!\nAna"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Schriftlich: Deutsch → Spanisch",
          instructions: "Lesen Sie den Aushang. Erklären Sie Ihrer spanischen Nachbarin auf Spanisch, was wichtig ist (ca. 25 Wörter).<br><i>Tu vecina española no entiende el aviso del portal. Explícale en español lo más importante.</i>",
          exercises: [
            {
              type: "write",
              text: "Liebe Mieterinnen und Mieter,\nam Mittwoch gibt es von 9 bis 12 Uhr kein Wasser. Ein Techniker repariert die Leitungen. Bitte kaufen Sie vorher Wasserflaschen. Vielen Dank!\nIhre Hausverwaltung",
              prompt: "Escribe en español a tu vecina un mensaje con la información del aviso (unas 25 palabras).",
              minWords: 20,
              checklist: [
                { label: "Cuándo: el miércoles", keywords: ["miércoles", "miercoles"] },
                { label: "Horario: de 9 a 12", keywords: ["9", "12", "nueve", "doce"] },
                { label: "No habrá agua", keywords: ["agua"] },
                { label: "Motivo: un técnico repara las tuberías", keywords: ["técnico", "tecnico", "repar", "tuber"] },
                { label: "Consejo: comprar botellas de agua antes", keywords: ["botella", "comprar", "compra"] }
              ],
              model: "Hola, Carmen: el aviso dice que el miércoles de 9 a 12 no habrá agua porque un técnico va a reparar las tuberías. Recomiendan comprar botellas de agua antes. ¡Un saludo!"
            }
          ]
        },
        {
          title: "Aufgabe 3 – Mündlich: Spanisch → Deutsch",
          instructions: "Sie sind mit Ihrem Onkel in einer Apotheke in Deutschland. Er spricht kein Deutsch. Erklären Sie dem Apotheker auf Deutsch, was Ihr Onkel sagt.<br><i>Haz de intermediario en voz alta: transmite el mensaje de tu tío con frases sencillas.</i>",
          exercises: [
            {
              type: "speak",
              source: "Tu tío dice: «Me duele mucho la cabeza desde ayer y tengo un poco de fiebre. ¿Tienen algo sin receta?»",
              prompt: "Sagen Sie dem Apotheker auf Deutsch, was Ihr Onkel hat und was er möchte.",
              checklist: [
                { label: "Kopfschmerzen", keywords: ["kopf"] },
                { label: "Seit gestern", keywords: ["gestern"] },
                { label: "Fieber", keywords: ["fieber"] },
                { label: "Frage: ohne Rezept", keywords: ["rezept"] }
              ],
              model: "Guten Tag. Mein Onkel spricht kein Deutsch. Er hat seit gestern starke Kopfschmerzen und ein bisschen Fieber. Haben Sie etwas ohne Rezept?"
            }
          ]
        }
      ]
    }
  ]
});
// ===================================================================
// SIMULACRO A2 — formato Goethe-Zertifikat A2
// ===================================================================
COURSE.exams.push({
  id: "exam-a2",
  code: "A2",
  title: "Simulacro de examen A2 (formato Goethe-Zertifikat A2)",
  description: "Simulacro NO oficial creado para esta app con contenido original: no es material del Goethe-Institut, pero sigue la estructura del Goethe-Zertifikat A2 para adultos. Módulos: Lesen (leer, 5 partes, 30 min), Hören (escuchar, 4 partes, unos 30 min), Schreiben (escribir, 2 partes, 30 min) y Sprechen (hablar, 3 partes, unos 15 min, en parejas en el examen real). Incluye además un módulo extra de Mediación, que NO forma parte del examen Goethe: procede del Volumen complementario del MCER y de las pruebas de certificación de las Escuelas Oficiales de Idiomas (EOI) en España. En la app apruebas cada módulo con un 60 % (en el examen oficial también se exige el 60 % de los puntos; consulta los detalles de puntuación en la web del Goethe-Institut). Antes del examen real haz el Modellsatz oficial gratuito (enlace abajo) y, si lo apruebas con margen, inscríbete en un centro examinador, por ejemplo el Goethe-Institut Madrid o Barcelona.",
  requires: "a2-2",
  officialName: "Goethe-Zertifikat A2",
  officialUrl: "https://www.goethe.de/de/spr/prf/ueb/pa2.html",
  extraLinks: [
    { label: "Modellsatz oficial Goethe-Zertifikat A2 para adultos (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf" },
    { label: "Goethe-Institut Madrid: Goethe-Zertifikat A2 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/mad/prf/gzsd2.cfm" },
    { label: "Goethe-Institut Barcelona: Goethe-Zertifikat A2 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/bcn/prf/gzsd2.cfm" },
    { label: "Exámenes de alemán del Goethe-Institut en España", url: "https://www.goethe.de/ins/es/es/spr/prf.html" },
    { label: "Prüfungstrainings: todos los materiales de preparación del Goethe-Institut", url: "https://www.goethe.de/de/spr/prf/ueb.html" },
    { label: "Deutsch für dich: comunidad gratuita para aprender alemán", url: "https://www.goethe.de/prj/dfd/de/home.cfm" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 30,
      description: "5 partes, 25 ítems: artículo de periódico, guía de unos grandes almacenes, correo electrónico, anuncios y texto informativo.",
      parts: [
        {
          title: "Teil 1 – Zeitungsartikel",
          instructions: "Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.<br><i>Lee el artículo de periódico y elige la opción correcta para cada frase.</i>",
          blocks: [
            { type: "reading", title: "Ein Café für Jung und Alt", de: "In der Bergstraße in Freiburg gibt es seit März ein besonderes Café: Im „Treffpunkt Generationen“ kochen jeden Mittwoch ältere Menschen aus dem Stadtteil zusammen mit Studentinnen und Studenten. Die Idee hatte die 24-jährige Medizinstudentin Lea Hartmann. „Meine Großeltern wohnen weit weg und ich habe sie oft vermisst“, erzählt sie. „Viele ältere Menschen sind allein, und viele Studierende haben wenig Geld und keine Zeit zum Kochen. Da habe ich gedacht: Warum machen wir das nicht zusammen?“\nAm Anfang kamen nur acht Personen, heute sind es jede Woche fast dreißig. Die Lebensmittel bezahlt die Stadt, die Räume gehören der Kirchengemeinde. Die Seniorinnen und Senioren bringen alte Familienrezepte mit, die jungen Leute kümmern sich um den Einkauf und den Abwasch. Der 78-jährige Herbert Kunz ist von Anfang an dabei: „Früher habe ich mittwochs allein vor dem Fernseher gegessen. Jetzt habe ich viele neue Freunde.“\nWer mitmachen möchte, muss sich nicht anmelden. Man kann einfach um 17 Uhr vorbeikommen." }
          ],
          exercises: [
            { type: "mc", q: "1. Im „Treffpunkt Generationen“ …", options: ["a) essen nur ältere Menschen.", "b) kochen junge und alte Menschen zusammen.", "c) arbeiten Studierende als Köche."], answer: 1, explain: "b): «kochen … ältere Menschen … zusammen mit Studentinnen und Studenten» — mayores y estudiantes cocinan juntos." },
            { type: "mc", q: "2. Lea Hartmann hatte die Idee, weil …", options: ["a) sie ihre Großeltern vermisst hat.", "b) sie Köchin werden möchte.", "c) sie in einer Kirche arbeitet."], answer: 0, explain: "a): «Meine Großeltern wohnen weit weg und ich habe sie oft vermisst» — echaba de menos a sus abuelos." },
            { type: "mc", q: "3. Heute kommen jeden Mittwoch …", options: ["a) acht Personen.", "b) ungefähr dreißig Personen.", "c) mehr als hundert Personen."], answer: 1, explain: "b): «Am Anfang kamen nur acht Personen, heute sind es … fast dreißig». Ocho eran al principio." },
            { type: "mc", q: "4. Die Lebensmittel …", options: ["a) bezahlen die Studierenden.", "b) bringen die Senioren mit.", "c) bezahlt die Stadt."], answer: 2, explain: "c): «Die Lebensmittel bezahlt die Stadt». Los mayores traen recetas, no la comida." },
            { type: "mc", q: "5. Wer mitmachen möchte, …", options: ["a) muss sich vorher anmelden.", "b) kann ohne Anmeldung kommen.", "c) muss Mitglied der Kirchengemeinde sein."], answer: 1, explain: "b): «muss sich nicht anmelden» — no hace falta inscribirse; basta con ir a las 17 h." }
          ]
        },
        {
          title: "Teil 2 – Wegweiser im Kaufhaus",
          instructions: "Sie sind im Kaufhaus. Lesen Sie die Aufgaben 6 bis 10 und den Wegweiser. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.<br><i>Lee el panel informativo de los grandes almacenes y decide a qué planta vas. La opción c) «anderer Stock» significa «otra planta».</i>",
          blocks: [
            { type: "reading", title: "Kaufhaus Lindner – Wegweiser", de: "4. Stock: Restaurant mit Dachterrasse · Kundentoiletten · Fundbüro · Kundenservice\n3. Stock: Elektrogeräte · Computer · Handys · Fernseher · Fotoservice\n2. Stock: Damenmode · Herrenmode · Sportbekleidung · Bademode\n1. Stock: Kinderabteilung (Mode, Spielwaren, Schulbedarf) · Bücher · Schreibwaren\nErdgeschoss: Kosmetik · Schmuck · Uhren · Taschen · Information\nUntergeschoss: Lebensmittel · Getränke · Haushaltswaren · Reisebüro" }
          ],
          exercises: [
            { type: "mc", q: "6. Sie möchten einen Laptop kaufen.", options: ["a) 1. Stock", "b) 3. Stock", "c) anderer Stock"], answer: 1, explain: "b): los ordenadores (Computer) están en la 3.ª planta, con la electrónica." },
            { type: "mc", q: "7. Sie haben im Kaufhaus Ihren Regenschirm verloren.", options: ["a) Erdgeschoss", "b) 4. Stock", "c) anderer Stock"], answer: 1, explain: "b): los objetos perdidos se recogen en el Fundbüro, en la 4.ª planta." },
            { type: "mc", q: "8. Ihre Tochter braucht Hefte für die Schule.", options: ["a) 1. Stock", "b) Untergeschoss", "c) anderer Stock"], answer: 0, explain: "a): el material escolar (Schulbedarf) y la papelería (Schreibwaren) están en la 1.ª planta." },
            { type: "mc", q: "9. Sie möchten eine Reise buchen.", options: ["a) Erdgeschoss", "b) 4. Stock", "c) anderer Stock"], answer: 2, explain: "c): la agencia de viajes (Reisebüro) está en el sótano (Untergeschoss), que no aparece en a) ni b)." },
            { type: "mc", q: "10. Sie suchen eine Uhr als Geschenk für Ihren Vater.", options: ["a) Erdgeschoss", "b) 2. Stock", "c) anderer Stock"], answer: 0, explain: "a): los relojes (Uhren) están en la planta baja (Erdgeschoss)." }
          ]
        },
        {
          title: "Teil 3 – E-Mail",
          instructions: "Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.<br><i>Lee el correo de Marie a su amiga Sofía y elige la opción correcta.</i>",
          blocks: [
            { type: "reading", title: "Betreff: Dein Besuch in Hamburg", de: "Liebe Sofia,\nvielen Dank für deine Nachricht! Ich freue mich sehr, dass du mich im Juli in Hamburg besuchst. Leider kann ich dich am Freitag nicht vom Flughafen abholen, weil ich bis 18 Uhr arbeiten muss. Aber das ist kein Problem: Vom Flughafen fährt die S-Bahn direkt in die Stadt. Du nimmst die S1 und steigst am Hauptbahnhof aus. Dort wartet mein Freund Ben auf dich, er hat an diesem Tag frei. Er ist groß, hat rote Haare und trägt bestimmt seine grüne Jacke.\nAm Samstag möchte ich dir die Stadt zeigen. Wir können eine Hafenrundfahrt machen und abends gehen wir in ein Konzert. Ich habe schon zwei Karten gekauft. Am Sonntag gibt es einen großen Flohmarkt in meinem Stadtteil, da finden wir bestimmt schöne Sachen.\nBring bitte warme Kleidung mit. In Hamburg ist es auch im Sommer oft kühl.\nBis bald!\nDeine Marie" }
          ],
          exercises: [
            { type: "mc", q: "11. Marie kann Sofia nicht abholen, weil sie …", options: ["a) kein Auto hat.", "b) arbeiten muss.", "c) krank ist."], answer: 1, explain: "b): «weil ich bis 18 Uhr arbeiten muss» — tiene que trabajar hasta las 18 h." },
            { type: "mc", q: "12. Vom Flughafen soll Sofia …", options: ["a) mit der S-Bahn fahren.", "b) ein Taxi nehmen.", "c) mit dem Bus fahren."], answer: 0, explain: "a): «Du nimmst die S1» — debe coger el tren de cercanías (S-Bahn) S1." },
            { type: "mc", q: "13. Am Hauptbahnhof …", options: ["a) wartet Marie.", "b) wartet Ben.", "c) wartet niemand."], answer: 1, explain: "b): «Dort wartet mein Freund Ben auf dich» — la espera Ben, el amigo de Marie." },
            { type: "mc", q: "14. Am Samstagabend …", options: ["a) gehen die beiden auf einen Flohmarkt.", "b) machen sie eine Hafenrundfahrt.", "c) gehen sie in ein Konzert."], answer: 2, explain: "c): «abends gehen wir in ein Konzert». El mercadillo es el domingo y el paseo por el puerto es durante el día." },
            { type: "mc", q: "15. Sofia soll … mitbringen.", options: ["a) Konzertkarten", "b) warme Kleidung", "c) Geld für den Flohmarkt"], answer: 1, explain: "b): «Bring bitte warme Kleidung mit» — en Hamburgo hace fresco también en verano. Las entradas ya las ha comprado Marie." }
          ]
        },
        {
          title: "Teil 4 – Anzeigen",
          instructions: "Sechs Personen suchen im Internet nach Angeboten. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine passende Anzeige. Wählen Sie dann x.<br><i>Relaciona cada persona con un anuncio. Para una persona no hay ningún anuncio adecuado: en ese caso elige x. Lee con atención los detalles (día, hora, condiciones).</i>",
          blocks: [
            { type: "reading", title: "Anzeigen", de: "a) Sprachtandem gesucht! Ich (34, Spanierin) möchte mein Deutsch verbessern und biete dafür Spanisch. Treffen einmal pro Woche im Café.\nb) Kochkurs für Anfänger: Italienische Küche an vier Abenden, jeweils donnerstags von 18 bis 21 Uhr. Volkshochschule, 60 €.\nc) Fahrradwerkstatt zum Mitmachen: Reparieren Sie Ihr Fahrrad selbst – wir helfen Ihnen! Jeden Samstag 10–14 Uhr, kostenlos.\nd) Wohnung zu vermieten: 2 Zimmer, Küche, Bad, Balkon, 55 m², im Zentrum, 780 € warm. Keine Haustiere!\ne) Laufgruppe „Früh fit“: Wir joggen jeden Morgen um 6.30 Uhr im Stadtpark. Alle sind willkommen!\nf) Babysitter gesucht: Familie mit zwei Kindern (3 und 6 Jahre) sucht eine zuverlässige Person für zwei Abende pro Woche. Gute Bezahlung." }
          ],
          exercises: [
            { type: "mc", q: "16. Jonas möchte am Wochenende lernen, wie man ein Fahrrad repariert.", options: ["a", "b", "c", "d", "e", "f", "x (keine Anzeige)"], answer: 2, explain: "c): el taller de bicicletas abre los sábados y te ayudan a repararla tú mismo." },
            { type: "mc", q: "17. Amira sucht eine kleine Wohnung in der Stadtmitte. Sie hat eine Katze.", options: ["a", "b", "c", "d", "e", "f", "x (keine Anzeige)"], answer: 6, explain: "x: el piso d) está en el centro, pero no se admiten animales (Keine Haustiere) y Amira tiene un gato. Ningún anuncio le sirve." },
            { type: "mc", q: "18. Paul ist Deutscher und möchte sein Spanisch üben.", options: ["a", "b", "c", "d", "e", "f", "x (keine Anzeige)"], answer: 0, explain: "a): la española busca un tándem: ella practica alemán y ofrece español." },
            { type: "mc", q: "19. Frau Kaya möchte vor der Arbeit Sport machen, aber nicht allein.", options: ["a", "b", "c", "d", "e", "f", "x (keine Anzeige)"], answer: 4, explain: "e): el grupo de running queda cada mañana a las 6:30, antes del trabajo, y es en grupo." },
            { type: "mc", q: "20. Lukas ist Student und sucht einen Nebenjob am Abend.", options: ["a", "b", "c", "d", "e", "f", "x (keine Anzeige)"], answer: 5, explain: "f): la familia busca canguro dos noches por semana y paga bien: un trabajo extra (Nebenjob) por la tarde-noche." }
          ]
        },
        {
          title: "Teil 5 – Informationstext",
          instructions: "Sie lesen Informationen der Volkshochschule. Wählen Sie für die Aufgaben 21 bis 25 die richtige Lösung a, b oder c.<br><i>Lee las normas de la escuela de adultos y elige la opción correcta.</i>",
          blocks: [
            { type: "reading", title: "Volkshochschule Neustadt – Informationen für Kursteilnehmende", de: "Anmeldung: Sie können sich online, per Post oder persönlich im Büro (Mo–Fr 9–12 Uhr) anmelden. Die Anmeldung gilt erst, wenn Sie die Kursgebühr bezahlt haben.\nBezahlung: Bitte überweisen Sie die Gebühr spätestens eine Woche vor Kursbeginn. Studierende und Rentner bekommen 20 % Ermäßigung, wenn sie einen Ausweis zeigen.\nAbmeldung: Bis zehn Tage vor Kursbeginn können Sie sich kostenlos abmelden. Danach müssen Sie 15 € bezahlen.\nKursausfall: Wenn ein Kurs ausfällt, informieren wir Sie per E-Mail oder SMS. Sie bekommen Ihr Geld zurück.\nTeilnahmebescheinigung: Wenn Sie mindestens 80 % der Termine besucht haben, bekommen Sie am Ende eine Bescheinigung." }
          ],
          exercises: [
            { type: "mc", q: "21. Die Anmeldung ist gültig, wenn …", options: ["a) Sie das Formular abgeschickt haben.", "b) Sie die Kursgebühr bezahlt haben.", "c) Sie im Büro angerufen haben."], answer: 1, explain: "b): «Die Anmeldung gilt erst, wenn Sie die Kursgebühr bezahlt haben» — solo es válida cuando has pagado." },
            { type: "mc", q: "22. Eine Ermäßigung bekommen …", options: ["a) alle Teilnehmenden.", "b) nur Kinder.", "c) Studierende und Rentner mit Ausweis."], answer: 2, explain: "c): estudiantes y jubilados tienen un 20 % de descuento si enseñan un documento acreditativo (Ausweis)." },
            { type: "mc", q: "23. Sie melden sich fünf Tage vor Kursbeginn ab. Dann …", options: ["a) kostet das nichts.", "b) bezahlen Sie 15 Euro.", "c) bezahlen Sie die ganze Gebühr."], answer: 1, explain: "b): solo es gratis hasta diez días antes; después cuesta 15 €. Cinco días es menos de diez." },
            { type: "mc", q: "24. Wenn ein Kurs ausfällt, …", options: ["a) bekommen Sie eine E-Mail oder SMS.", "b) müssen Sie im Büro anrufen.", "c) bekommen Sie einen Brief."], answer: 0, explain: "a): «informieren wir Sie per E-Mail oder SMS»." },
            { type: "mc", q: "25. Eine Teilnahmebescheinigung bekommen Sie, wenn Sie …", options: ["a) eine Prüfung bestehen.", "b) mindestens 80 % der Termine da waren.", "c) online lernen."], answer: 1, explain: "b): hay que asistir al menos al 80 % de las clases para recibir el certificado de asistencia." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 30,
      description: "4 partes, 20 ítems. En el examen real las partes 1, 3 y 4 se oyen dos veces; la parte 2, una vez (compruébalo en el Modellsatz).",
      parts: [
        {
          title: "Teil 1 – Ansagen und Nachrichten",
          instructions: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.<br><i>Escucha mensajes telefónicos y noticias de radio y elige la respuesta correcta.</i>",
          exercises: [
            { type: "mc", audio: "Guten Tag, Herr Fischer, hier ist das Autohaus Seidel. Leider ist das Ersatzteil für Ihr Auto noch nicht da. Es kommt erst am Donnerstag. Sie können Ihren Wagen also am Freitagvormittag abholen. Bei Fragen rufen Sie uns gern an.", q: "1. Wann kann Herr Fischer sein Auto abholen?", options: ["a) Am Donnerstag", "b) Am Freitagvormittag", "c) Am Freitagnachmittag"], answer: 1, explain: "b): la pieza (Ersatzteil) llega el jueves; el coche estará listo el viernes por la mañana (Freitagvormittag)." },
            { type: "mc", audio: "Und nun das Wetter für morgen: Im Norden bleibt es bewölkt und es regnet immer wieder. Im Süden scheint den ganzen Tag die Sonne bei Temperaturen bis 24 Grad.", q: "2. Wie wird das Wetter morgen im Süden?", options: ["a) Regnerisch", "b) Sonnig", "c) Bewölkt"], answer: 1, explain: "b): en el sur hará sol todo el día. La lluvia y las nubes son para el norte." },
            { type: "mc", audio: "Hallo Nina, hier ist Carla. Wir wollten doch heute Abend ins Kino gehen. Leider muss ich länger arbeiten. Können wir stattdessen morgen gehen? Der Film läuft morgen auch um 20 Uhr. Ruf mich kurz an!", q: "3. Was schlägt Carla vor?", options: ["a) Heute Abend ins Kino zu gehen", "b) Morgen ins Kino zu gehen", "c) Zusammen zu arbeiten"], answer: 1, explain: "b): hoy tiene que trabajar más; propone ir mañana («stattdessen morgen»)." },
            { type: "mc", audio: "Eine Verkehrsmeldung: Auf der A3 zwischen Würzburg und Nürnberg gibt es nach einem Unfall zwölf Kilometer Stau. Bitte fahren Sie ab der Ausfahrt Kitzingen über die Bundesstraße 8.", q: "4. Was ist auf der A3 passiert?", options: ["a) Es gibt eine Baustelle.", "b) Es gab einen Unfall.", "c) Es liegt Schnee."], answer: 1, explain: "b): hay un atasco de 12 km «nach einem Unfall» — después de un accidente." },
            { type: "mc", audio: "Guten Tag, hier ist die Zahnarztpraxis Dr. Albers. Sie haben morgen um 10 Uhr einen Termin. Leider ist Frau Dr. Albers krank. Wir können Ihnen einen neuen Termin am Montag um 14 Uhr anbieten. Bitte rufen Sie uns zurück.", q: "5. Was soll der Patient tun?", options: ["a) Morgen um 10 Uhr kommen", "b) Die Praxis zurückrufen", "c) Zu einem anderen Zahnarzt gehen"], answer: 1, explain: "b): la consulta le ofrece otra cita y le pide que devuelva la llamada («Bitte rufen Sie uns zurück»)." }
          ]
        },
        {
          title: "Teil 2 – Gespräch: Was hat Mia wann gemacht?",
          instructions: "Sie hören ein Gespräch. Sie hören den Text einmal. Was hat Mia an welchem Tag gemacht? Wählen Sie für die Aufgaben 6 bis 10 ein passendes Bild/Stichwort aus a bis g. Sie können jeden Buchstaben nur einmal wählen.<br><i>Escucha la conversación entre Luca y Mia y relaciona cada día con la actividad. Dos actividades sobran.</i>",
          blocks: [
            { type: "audio", title: "Gespräch zwischen Luca und Mia", lines: [
              { s: "Luca", de: "Hallo Mia! Wie war deine Woche in Wien?" },
              { s: "Mia", de: "Super! Am Montag sind wir angekommen und haben gleich eine Fahrradtour an der Donau gemacht." },
              { s: "Luca", de: "Und am Dienstag?" },
              { s: "Mia", de: "Am Dienstag hat es den ganzen Tag geregnet. Da waren wir im Kunstmuseum. Das war toll." },
              { s: "Luca", de: "Wart ihr auch schwimmen?" },
              { s: "Mia", de: "Ja, aber erst am Donnerstag, da war es richtig heiß. Am Mittwoch haben wir meine Tante besucht, sie wohnt am Stadtrand." },
              { s: "Luca", de: "Und hast du auch etwas eingekauft?" },
              { s: "Mia", de: "Nein, die Geschäfte waren mir zu teuer. Aber am Freitagabend waren wir in einem Konzert im Park. Und am Samstag sind wir wieder nach Hause gefahren." }
            ], es: "Mia cuenta a Luca su semana en Viena: lunes, ruta en bici por el Danubio; martes, museo de arte (llovía); miércoles, visita a su tía; jueves, piscina (hacía calor); viernes por la noche, concierto en el parque. No fue de compras." }
          ],
          exercises: [
            { type: "mc", q: "6. Montag", options: ["a) Einkaufen", "b) Museum", "c) Fahrradtour", "d) Schwimmen", "e) Konzert", "f) Verwandte besuchen", "g) Zu Hause bleiben"], answer: 2, explain: "c): «Am Montag … haben wir gleich eine Fahrradtour an der Donau gemacht»." },
            { type: "mc", q: "7. Dienstag", options: ["a) Einkaufen", "b) Museum", "c) Fahrradtour", "d) Schwimmen", "e) Konzert", "f) Verwandte besuchen", "g) Zu Hause bleiben"], answer: 1, explain: "b): el martes llovió y fueron al museo de arte (Kunstmuseum)." },
            { type: "mc", q: "8. Mittwoch", options: ["a) Einkaufen", "b) Museum", "c) Fahrradtour", "d) Schwimmen", "e) Konzert", "f) Verwandte besuchen", "g) Zu Hause bleiben"], answer: 5, explain: "f): el miércoles visitaron a la tía de Mia (die Tante = un familiar, Verwandte)." },
            { type: "mc", q: "9. Donnerstag", options: ["a) Einkaufen", "b) Museum", "c) Fahrradtour", "d) Schwimmen", "e) Konzert", "f) Verwandte besuchen", "g) Zu Hause bleiben"], answer: 3, explain: "d): «erst am Donnerstag» fueron a nadar, porque hacía mucho calor. ¡Ojo! Luca pregunta antes de que Mia hable del miércoles." },
            { type: "mc", q: "10. Freitag", options: ["a) Einkaufen", "b) Museum", "c) Fahrradtour", "d) Schwimmen", "e) Konzert", "f) Verwandte besuchen", "g) Zu Hause bleiben"], answer: 4, explain: "e): el viernes por la noche fueron a un concierto en el parque. «Einkaufen» es una trampa: Mia dice que NO compró nada." }
          ]
        },
        {
          title: "Teil 3 – Kurze Gespräche",
          instructions: "Sie hören fünf kurze Gespräche. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.<br><i>Escucha cada diálogo y elige la respuesta correcta. En el examen real las opciones son dibujos.</i>",
          exercises: [
            { type: "mc", lines: [{ s: "Frau", de: "Hast du meine Brille gesehen? Auf dem Schreibtisch ist sie nicht." }, { s: "Mann", de: "Vielleicht im Bad?" }, { s: "Frau", de: "Nein, da habe ich schon gesucht." }, { s: "Mann", de: "Ach, hier ist sie ja – in deiner Jackentasche!" }], q: "11. Wo ist die Brille?", options: ["a) Auf dem Schreibtisch", "b) Im Bad", "c) In der Jacke"], answer: 2, explain: "c): al final aparece en el bolsillo de la chaqueta (Jackentasche). El escritorio y el baño son lugares donde NO estaba." },
            { type: "mc", lines: [{ s: "Frau", de: "Fährst du morgen wieder mit dem Fahrrad zur Arbeit?" }, { s: "Mann", de: "Nein, morgen soll es stürmen. Ich nehme die U-Bahn." }, { s: "Frau", de: "Nicht das Auto?" }, { s: "Mann", de: "Nein, in der Stadt findet man nie einen Parkplatz." }], q: "12. Wie fährt der Mann morgen zur Arbeit?", options: ["a) Mit dem Fahrrad", "b) Mit der U-Bahn", "c) Mit dem Auto"], answer: 1, explain: "b): por la tormenta no va en bici y en coche no encuentra aparcamiento; coge el metro (U-Bahn)." },
            { type: "mc", lines: [{ s: "Kunde", de: "Eine Fahrkarte nach Bonn, bitte. Hin und zurück." }, { s: "Mitarbeiterin", de: "Das macht 34 Euro. Mit BahnCard kostet es nur 25,50 Euro." }, { s: "Kunde", de: "Eine BahnCard habe ich leider nicht." }], q: "13. Wie viel bezahlt der Mann?", options: ["a) 25,50 Euro", "b) 34 Euro", "c) 17 Euro"], answer: 1, explain: "b): no tiene BahnCard (tarjeta de descuento), así que paga el precio normal: 34 €." },
            { type: "mc", lines: [{ s: "Frau", de: "Was machst du eigentlich beruflich, Kemal?" }, { s: "Kemal", de: "Früher habe ich als Koch gearbeitet. Aber seit einem Jahr bin ich Busfahrer." }, { s: "Frau", de: "Und gefällt dir das?" }, { s: "Kemal", de: "Ja, sehr!" }], q: "14. Was ist Kemal jetzt von Beruf?", options: ["a) Koch", "b) Busfahrer", "c) Taxifahrer"], answer: 1, explain: "b): antes era cocinero (früher), pero desde hace un año es conductor de autobús." },
            { type: "mc", lines: [{ s: "Tim", de: "Kommst du am Samstag zu meiner Party?" }, { s: "Eva", de: "Am Samstag? Ich dachte, sie ist am Freitag." }, { s: "Tim", de: "Nein, am Freitag muss ich noch arbeiten. Die Party ist am Samstag, ab acht." }], q: "15. Wann ist die Party?", options: ["a) Am Freitag", "b) Am Samstag ab 20 Uhr", "c) Am Sonntag"], answer: 1, explain: "b): la fiesta es el sábado a partir de las ocho («ab acht»)." }
          ]
        },
        {
          title: "Teil 4 – Interview",
          instructions: "Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20: Ja oder Nein?<br><i>Escucha la entrevista de radio. En la app, «Richtig» = Ja (sí) y «Falsch» = Nein (no).</i>",
          blocks: [
            { type: "audio", title: "Radiointerview: Menschen in der Stadt", lines: [
              { s: "Moderator", de: "Herzlich willkommen bei „Menschen in der Stadt“. Heute ist Frau Brigitte Sommer bei uns. Frau Sommer, Sie arbeiten im Zoo, richtig?" },
              { s: "Frau Sommer", de: "Ja, ich bin Tierpflegerin. Ich arbeite seit fünfzehn Jahren im Zoo, zuerst bei den Vögeln, jetzt bei den Elefanten." },
              { s: "Moderator", de: "Wie sieht Ihr Arbeitstag aus?" },
              { s: "Frau Sommer", de: "Ich fange schon um sechs Uhr morgens an. Zuerst mache ich die Ställe sauber, dann bekommen die Tiere ihr Frühstück. Um zehn Uhr kommen die ersten Besucher." },
              { s: "Moderator", de: "Haben Sie auch am Wochenende Dienst?" },
              { s: "Frau Sommer", de: "Ja, leider oft. Tiere haben ja auch am Sonntag Hunger. Dafür habe ich unter der Woche frei, meistens am Dienstag und Mittwoch." },
              { s: "Moderator", de: "Was gefällt Ihnen an Ihrem Beruf am besten?" },
              { s: "Frau Sommer", de: "Die Arbeit mit den Tieren natürlich. Jedes Tier hat seinen eigenen Charakter. Nicht so schön ist, dass man nicht viel Geld verdient." },
              { s: "Moderator", de: "Und was machen Sie in Ihrer Freizeit?" },
              { s: "Frau Sommer", de: "Ich wandere gern mit meinem Hund in den Bergen. Und ich lerne gerade Italienisch, weil ich im Herbst nach Rom fahre." }
            ], es: "Entrevista a Brigitte Sommer, cuidadora de animales: trabaja en el zoo desde hace 15 años (antes con los pájaros, ahora con los elefantes), empieza a las 6, trabaja a menudo los fines de semana, gana poco y está aprendiendo italiano porque viaja a Roma en otoño." }
          ],
          exercises: [
            { type: "tf", q: "16. Frau Sommer arbeitet seit fünfzehn Jahren im Zoo.", answer: true, explain: "Ja: «Ich arbeite seit fünfzehn Jahren im Zoo»." },
            { type: "tf", q: "17. Sie arbeitet jetzt bei den Vögeln.", answer: false, explain: "Nein: con los pájaros trabajaba al principio (zuerst); ahora está con los elefantes." },
            { type: "tf", q: "18. Sie arbeitet nie am Wochenende.", answer: false, explain: "Nein: trabaja a menudo el fin de semana («Ja, leider oft») y libra entre semana." },
            { type: "tf", q: "19. Frau Sommer verdient in ihrem Beruf gut.", answer: false, explain: "Nein: dice que lo menos bonito es que «man nicht viel Geld verdient» (no se gana mucho)." },
            { type: "tf", q: "20. Sie lernt Italienisch, weil sie eine Reise macht.", answer: true, explain: "Ja: aprende italiano «weil ich im Herbst nach Rom fahre»." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 30,
      description: "2 partes: un SMS informal (20–30 palabras) y un correo electrónico (30–40 palabras). Trata siempre los tres puntos.",
      parts: [
        {
          title: "Teil 1 – SMS",
          instructions: "Schreiben Sie eine SMS. Schreiben Sie zu allen drei Punkten. Schreiben Sie 20–30 Wörter.<br><i>Escribe un SMS informal de 20–30 palabras tratando los tres puntos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Sie sind mit Ihrer Freundin Kathrin um 18 Uhr verabredet, aber Sie kommen zu spät. Schreiben Sie Kathrin eine SMS:\n– Entschuldigen Sie sich und sagen Sie, warum Sie später kommen.\n– Sagen Sie, wann Sie da sind.\n– Schlagen Sie einen anderen Treffpunkt vor.\n(Llegas tarde a una cita: discúlpate y di por qué, di a qué hora llegas y propón otro lugar de encuentro.)",
              minWords: 20,
              checklist: [
                { label: "Entschuldigung", keywords: ["leid", "entschuldig", "sorry", "verzeih"] },
                { label: "Grund für die Verspätung", keywords: ["weil", "denn", "bus", "zug", "stau", "arbeit", "verspät"] },
                { label: "Wann Sie da sind", keywords: ["uhr", "minuten", "halb", "viertel"] },
                { label: "Vorschlag: anderer Treffpunkt", keywords: ["treffen", "café", "cafe", "eingang", "bahnhof", "direkt", "lieber"] }
              ],
              model: "Hallo Kathrin, es tut mir leid, aber ich komme später. Mein Bus hat Verspätung. Ich bin um Viertel nach sechs da. Wollen wir uns lieber direkt im Café treffen? Bis gleich! Ana"
            }
          ]
        },
        {
          title: "Teil 2 – E-Mail",
          instructions: "Schreiben Sie eine E-Mail. Schreiben Sie zu allen drei Punkten. Schreiben Sie 30–40 Wörter. Vergessen Sie Anrede und Gruß nicht.<br><i>Escribe un correo formal de 30–40 palabras. Usa «Sie» y fórmulas formales (Sehr geehrte Frau …, Mit freundlichen Grüßen).</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihre Kursleiterin, Frau Brandt, organisiert am Samstag einen Ausflug für den Deutschkurs. Sie können nicht mitkommen. Schreiben Sie Frau Brandt eine E-Mail:\n– Bedanken Sie sich für die Einladung.\n– Erklären Sie, warum Sie nicht kommen können.\n– Fragen Sie, ob es später noch einen Ausflug gibt.\n(Agradece la invitación, explica por qué no puedes ir y pregunta si habrá otra excursión más adelante.)",
              minWords: 30,
              checklist: [
                { label: "Formelle Anrede", keywords: ["geehrte", "liebe"] },
                { label: "Dank für die Einladung", keywords: ["dank", "danke"] },
                { label: "Grund: warum Sie nicht kommen", keywords: ["leider", "weil", "denn", "muss"] },
                { label: "Frage nach einem anderen Ausflug", keywords: ["ausflug", "später", "spaeter", "sommer", "nächste", "naechste", "wieder"] },
                { label: "Formeller Gruß", keywords: ["freundlich", "grüß", "gruess", "gruss"] }
              ],
              model: "Sehr geehrte Frau Brandt,\nvielen Dank für die Einladung zum Ausflug am Samstag. Leider kann ich nicht mitkommen, weil meine Eltern aus Spanien zu Besuch kommen. Gibt es vielleicht im Sommer noch einen Ausflug? Ich komme sehr gern mit.\nMit freundlichen Grüßen\nAna Martínez"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes, en parejas en el examen real: preguntas personales con tarjetas, hablar de tu vida y planificar algo juntos.",
      parts: [
        {
          title: "Teil 1 – Fragen zur Person",
          instructions: "Sie bekommen vier Karten. Stellen Sie Ihrem Partner mit jeder Karte eine Frage. Ihr Partner antwortet. Dann fragt Ihr Partner und Sie antworten.<br><i>Con cada tarjeta formula una pregunta completa a tu compañero y responde tú también a la misma pregunta.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Karte: „Geburtstag?“ – Stellen Sie die Frage und beantworten Sie sie dann selbst.",
              checklist: [
                { label: "Frage mit „Geburtstag“", keywords: ["geburtstag"] },
                { label: "Fragewort „wann“", keywords: ["wann"] },
                { label: "Antwort mit Datum", keywords: ["am", "im", "januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"] }
              ],
              model: "Frage: Wann hast du Geburtstag?\nAntwort: Ich habe am zwölften Mai Geburtstag. Ich feiere meistens mit meiner Familie."
            },
            {
              type: "speak",
              prompt: "Karte: „Wohnort?“ – Stellen Sie die Frage und beantworten Sie sie dann selbst.",
              checklist: [
                { label: "Frage: Wo wohnst du?", keywords: ["wo", "wohnst", "wohnen"] },
                { label: "Antwort mit Ort und Detail", keywords: ["wohne", "stadt", "dorf", "seit"] }
              ],
              model: "Frage: Wo wohnst du?\nAntwort: Ich wohne in Valencia, in der Nähe vom Strand. Ich wohne dort seit fünf Jahren."
            },
            {
              type: "speak",
              prompt: "Karte: „Lieblingsessen?“ – Stellen Sie die Frage und beantworten Sie sie dann selbst.",
              checklist: [
                { label: "Frage mit „Lieblingsessen“", keywords: ["lieblingsessen", "isst", "gern"] },
                { label: "Antwort mit Begründung", keywords: ["esse", "mag", "weil", "denn", "lecker"] }
              ],
              model: "Frage: Was ist dein Lieblingsessen?\nAntwort: Mein Lieblingsessen ist Tortilla, weil meine Mutter sie sehr gut macht."
            },
            {
              type: "speak",
              prompt: "Karte: „Urlaub?“ – Stellen Sie die Frage und beantworten Sie sie dann selbst.",
              checklist: [
                { label: "Frage mit „Urlaub“", keywords: ["urlaub"] },
                { label: "Antwort im Perfekt oder mit Plan", keywords: ["war", "bin", "habe", "fahre", "möchte", "moechte", "gefahren"] }
              ],
              model: "Frage: Wohin fährst du gern in den Urlaub?\nAntwort: Ich fahre gern ans Meer. Letzten Sommer war ich zwei Wochen in Portugal."
            }
          ]
        },
        {
          title: "Teil 2 – Über das eigene Leben sprechen",
          instructions: "Sie bekommen eine Karte mit einer Frage und vier Stichpunkten. Erzählen Sie etwas über Ihr Leben. Ihr Partner stellt danach eine Frage.<br><i>Habla aproximadamente un minuto sobre el tema de la tarjeta, tocando los cuatro puntos. Después tu compañero te hace una pregunta.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Karte: „Wie wohnen Sie?“ – Stichpunkte: Wo? · Wie viele Zimmer? · Mit wem? · Was gefällt Ihnen (nicht)?",
              checklist: [
                { label: "Wo Sie wohnen", keywords: ["wohne", "wohnung", "haus", "stadt"] },
                { label: "Zimmer", keywords: ["zimmer", "küche", "kueche", "bad", "balkon"] },
                { label: "Mit wem", keywords: ["mit", "allein", "familie", "freund", "partner", "mitbewohner"] },
                { label: "Was gefällt / gefällt nicht", keywords: ["gefällt", "gefaellt", "finde", "leider", "schön", "schoen", "laut"] }
              ],
              model: "Ich wohne in einer Wohnung in Madrid, im dritten Stock. Die Wohnung hat drei Zimmer, eine kleine Küche, ein Bad und einen Balkon. Ich wohne dort mit meinem Partner und unserer Katze. Mir gefällt besonders der Balkon, weil ich dort im Sommer frühstücke. Nicht so schön ist, dass die Straße sehr laut ist und es keinen Aufzug gibt."
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Möchtest du später in einer anderen Wohnung wohnen? Warum?“ Antworten Sie.",
              checklist: [
                { label: "Antwort ja/nein", keywords: ["ja", "nein", "möchte", "moechte", "gern"] },
                { label: "Begründung", keywords: ["weil", "denn", "größer", "groesser", "garten", "ruhig"] }
              ],
              model: "Ja, später möchte ich gern in einem Haus mit Garten wohnen, weil es dort ruhiger ist."
            }
          ]
        },
        {
          title: "Teil 3 – Gemeinsam etwas planen",
          instructions: "Sie möchten mit Ihrem Partner etwas zusammen machen. Sie haben beide einen Terminkalender. Finden Sie einen Termin, an dem Sie beide Zeit haben.<br><i>Mira tu agenda, propón horas, reacciona a las propuestas de tu compañero y poneos de acuerdo.</i>",
          exercises: [
            {
              type: "speak",
              text: "Aufgabe: Eine Kollegin hat bald Geburtstag. Sie möchten am Samstag zusammen ein Geschenk kaufen. Wann haben Sie beide Zeit?\nIhr Kalender – Samstag:\n8–9 Uhr: joggen\n9–11 Uhr: Frühstück mit Eltern\n11–12 Uhr: frei\n12–14 Uhr: Wohnung putzen\n14–16 Uhr: frei\n16–18 Uhr: Fußballspiel von Ihrem Sohn\nab 19 Uhr: Kino mit Freunden\n(Ihr Partner hat Zeit: 11–12 Uhr und 15–17 Uhr.)",
              prompt: "Machen Sie Vorschläge, reagieren Sie auf die Vorschläge Ihres Partners und einigen Sie sich auf einen Termin und einen Ort. (Haz al menos dos propuestas y acordad hora y lugar.)",
              checklist: [
                { label: "Vorschlag machen", keywords: ["können", "koennen", "wollen", "wie wäre", "hast du", "vielleicht"] },
                { label: "Uhrzeit nennen", keywords: ["uhr", "elf", "drei", "vierzehn", "fünfzehn", "fuenfzehn"] },
                { label: "Ablehnen mit Grund", keywords: ["leider", "geht nicht", "kann nicht", "keine zeit", "muss"] },
                { label: "Zustimmen / sich einigen", keywords: ["gut", "super", "einverstanden", "passt", "okay", "prima"] },
                { label: "Ort / Geschenk", keywords: ["geschenk", "kaufhaus", "stadt", "treffen", "buch"] }
              ],
              model: "A: Hast du am Samstag um zwölf Uhr Zeit?\nB: Nein, leider nicht. Da muss ich die Wohnung putzen. Geht es um elf Uhr?\nA: Um elf habe ich Zeit, aber das ist nur eine Stunde. Wie wäre es um drei Uhr am Nachmittag?\nB: Um drei? Ja, das passt gut. Bis vier Uhr habe ich Zeit.\nA: Super. Treffen wir uns vor dem Kaufhaus? Wir können ein Buch oder einen Schal kaufen.\nB: Gute Idee! Also am Samstag um drei vor dem Kaufhaus."
            }
          ]
        }
      ]
    }
    ,{
      id: "mediation", section: "mediation", title: "Mediation (Mediación) – módulo extra", minutes: 25,
      description: "Este módulo NO forma parte del Goethe-Zertifikat A2. Se basa en el Volumen complementario del MCER (2020) y en las pruebas de certificación de las Escuelas Oficiales de Idiomas en España, que evalúan la mediación escrita y oral.",
      parts: [
        {
          title: "Aufgabe 1 – Schriftlich: Spanisch → Deutsch",
          instructions: "Lesen Sie die Nachricht Ihres spanischen Kollegen. Schreiben Sie Ihrer Chefin eine E-Mail auf Deutsch mit allen wichtigen Informationen (ca. 40 Wörter).<br><i>Transmite el mensaje de Javier en alemán, con registro formal. No traduzcas palabra por palabra.</i>",
          exercises: [
            {
              type: "write",
              source: "Hola, soy Javier. Mañana no puedo ir a la reunión de las 9 porque tengo cita con el médico. Llegaré a la oficina hacia las 11. ¿Puedes decirle a la jefa que la presentación está en la carpeta compartida? ¡Gracias!",
              prompt: "Ihr Kollege Javier spricht noch wenig Deutsch. Schreiben Sie Ihrer Chefin, Frau Neumann, eine E-Mail.",
              minWords: 30,
              checklist: [
                { label: "Formelle Anrede", keywords: ["geehrte", "liebe"] },
                { label: "Javier kommt nicht zur Besprechung um 9 Uhr", keywords: ["besprechung", "meeting", "sitzung", "9", "neun"] },
                { label: "Grund: Arzttermin", keywords: ["arzt"] },
                { label: "Er kommt gegen 11 Uhr", keywords: ["11", "elf"] },
                { label: "Präsentation im gemeinsamen Ordner", keywords: ["präsentation", "praesentation", "ordner"] }
              ],
              model: "Sehr geehrte Frau Neumann,\nJavier kann morgen leider nicht zur Besprechung um 9 Uhr kommen, weil er einen Arzttermin hat. Er ist gegen 11 Uhr im Büro. Die Präsentation finden Sie im gemeinsamen Ordner.\nMit freundlichen Grüßen\nAna Martínez"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Schriftlich: Deutsch → Spanisch",
          instructions: "Lesen Sie den Aushang in Ihrem Haus. Ihre Eltern wohnen einen Monat in Ihrer Wohnung in Deutschland. Erklären Sie ihnen auf Spanisch, wie man den Müll trennt (ca. 50 Wörter).<br><i>Resume en español la información esencial del aviso sobre el reciclaje.</i>",
          exercises: [
            {
              type: "write",
              text: "Mülltrennung in unserem Haus\nGelbe Tonne: Verpackungen aus Plastik und Metall\nBlaue Tonne: Papier und Karton\nBraune Tonne: Essensreste und Gartenabfälle\nGlas bringen Sie bitte zu den Containern an der Bushaltestelle – nur werktags zwischen 8 und 20 Uhr.\nDie Tonnen werden jeden zweiten Dienstag geleert.",
              prompt: "Escribe a tus padres un mensaje en español explicando cómo se separa la basura en tu edificio (unas 50 palabras).",
              minWords: 35,
              checklist: [
                { label: "Contenedor amarillo: envases de plástico y metal", keywords: ["amarill", "plástico", "plastico", "envase"] },
                { label: "Contenedor azul: papel y cartón", keywords: ["azul", "papel", "cartón", "carton"] },
                { label: "Contenedor marrón: restos de comida y del jardín", keywords: ["marrón", "marron", "restos", "comida", "orgánic", "organic"] },
                { label: "Vidrio: a los contenedores de la parada del autobús", keywords: ["vidrio", "parada", "contenedores"] },
                { label: "Horario del vidrio: días laborables de 8 a 20 h", keywords: ["laborable", "8", "20", "domingo"] }
              ],
              model: "Hola, papá y mamá: en el edificio se separa la basura así: en el cubo amarillo van los envases de plástico y metal; en el azul, el papel y el cartón; en el marrón, los restos de comida y del jardín. El vidrio se lleva a los contenedores de la parada del autobús, solo los días laborables de 8 a 20 h. Los cubos se vacían cada dos martes. ¡Besos!"
            }
          ]
        },
        {
          title: "Aufgabe 3 – Mündlich: Spanisch → Deutsch",
          instructions: "Sie sind mit Ihrer Freundin Carmen an der Rezeption eines Hotels in Dresden. Carmen spricht kein Deutsch. Erklären Sie der Rezeptionistin auf Deutsch, was Carmen sagt.<br><i>Haz de intermediaria en voz alta. Sé educado/a y transmite todas las ideas.</i>",
          exercises: [
            {
              type: "speak",
              source: "Carmen dice: «La habitación es muy ruidosa porque da a la calle, y la ducha no tiene agua caliente. ¿Nos pueden dar otra habitación? Si no es posible, queremos hablar del precio.»",
              prompt: "Erklären Sie der Rezeptionistin die Probleme und Wünsche Ihrer Freundin.",
              checklist: [
                { label: "Zimmer ist laut (zur Straße)", keywords: ["laut", "straße", "strasse"] },
                { label: "Dusche: kein warmes Wasser", keywords: ["dusche", "warm"] },
                { label: "Bitte um ein anderes Zimmer", keywords: ["anderes", "anderen", "zimmer"] },
                { label: "Sonst: über den Preis sprechen", keywords: ["preis", "billiger", "günstiger", "guenstiger", "rabatt"] }
              ],
              model: "Entschuldigung, meine Freundin spricht leider kein Deutsch. Sie sagt, das Zimmer ist sehr laut, weil es zur Straße liegt. Außerdem gibt es in der Dusche kein warmes Wasser. Können Sie uns bitte ein anderes Zimmer geben? Wenn das nicht möglich ist, möchten wir über den Preis sprechen."
            }
          ]
        }
      ]
    }
  ]
});
// ===================================================================
// SIMULACRO B1 — formato Goethe-Zertifikat B1
// ===================================================================
COURSE.exams.push({
  id: "exam-b1",
  code: "B1",
  title: "Simulacro de examen B1 (formato Goethe-Zertifikat B1)",
  description: "Simulacro NO oficial creado para esta app con contenido original: no es material del Goethe-Institut, pero reproduce la estructura del Goethe-Zertifikat B1 para adultos. Módulos: Lesen (leer, 5 partes, 65 min), Hören (escuchar, 4 partes, unos 40 min), Schreiben (escribir, 3 partes, 60 min) y Sprechen (hablar, 3 partes, unos 15 min, en parejas, con 15 min de preparación en el examen real). Incluye además un módulo extra de Mediación, que NO forma parte del examen Goethe: procede del Volumen complementario del MCER y de las pruebas de certificación de las Escuelas Oficiales de Idiomas (EOI) en España. Para aprobar necesitas un 60 % en cada módulo; el examen oficial B1 es modular, así que puedes presentarte a todos los módulos o solo a algunos. Antes de inscribirte, haz el Modellsatz oficial gratuito (enlace abajo) cronometrándote y, si apruebas todos los módulos con margen, regístrate en un centro examinador (por ejemplo, el Goethe-Institut Madrid o Barcelona).",
  requires: "b1-2",
  officialName: "Goethe-Zertifikat B1",
  officialUrl: "https://www.goethe.de/de/spr/prf/ueb/pb1.html",
  extraLinks: [
    { label: "Modellsatz oficial Goethe-Zertifikat B1 para adultos (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf" },
    { label: "Goethe-Institut Madrid: Goethe-Zertifikat B1 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/mad/prf/gzb1.cfm" },
    { label: "Goethe-Institut Barcelona: Goethe-Zertifikat B1 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/bcn/prf/gzb1.cfm" },
    { label: "Exámenes de alemán del Goethe-Institut en España", url: "https://www.goethe.de/ins/es/es/spr/prf.html" },
    { label: "Prüfungstrainings: todos los materiales de preparación del Goethe-Institut", url: "https://www.goethe.de/de/spr/prf/ueb.html" },
    { label: "Deutsch für dich: comunidad gratuita para aprender alemán", url: "https://www.goethe.de/prj/dfd/de/home.cfm" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 65,
      description: "5 partes, 30 ítems: blog, artículos de prensa, anuncios, opiniones de lectores y un reglamento.",
      parts: [
        {
          title: "Teil 1 – Blogeintrag",
          instructions: "Lesen Sie den Text und die Aufgaben 1 bis 6. Wählen Sie: Sind die Aussagen richtig oder falsch?<br><i>Lee la entrada del blog y decide si las afirmaciones son correctas o falsas. Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Mein Jahr ohne Auto – gepostet von Sandra", de: "Vor genau einem Jahr habe ich mein Auto verkauft. Ehrlich gesagt war das zuerst keine bewusste Entscheidung für die Umwelt: Mein alter Golf hätte eine teure Reparatur gebraucht, und ich hatte einfach keine Lust, so viel Geld auszugeben. Also habe ich beschlossen, es einmal ohne Auto zu versuchen – zunächst nur für drei Monate.\nAm Anfang war es ziemlich anstrengend. Zur Arbeit fahre ich seitdem mit dem Fahrrad, das sind jeden Tag zwölf Kilometer hin und zwölf zurück. In den ersten Wochen war ich abends total müde, aber inzwischen bin ich so fit wie nie. Wenn es stark regnet oder schneit, nehme ich die Straßenbahn. Die braucht zwar zwanzig Minuten länger, aber dafür kann ich unterwegs lesen.\nSchwieriger war der Wocheneinkauf. Früher bin ich einmal pro Woche zum großen Supermarkt am Stadtrand gefahren. Heute kaufe ich öfter und in kleineren Mengen im Bioladen um die Ecke ein. Das ist etwas teurer, aber ich werfe viel weniger Lebensmittel weg als früher.\nFür längere Fahrten, zum Beispiel zu meinen Eltern aufs Land, nutze ich Carsharing. Das klappt meistens gut, nur an Feiertagen sind die Autos oft schon lange vorher reserviert. Letztes Weihnachten musste ich deshalb mit dem Bus fahren und war fast fünf Stunden unterwegs.\nMein Fazit: Ich spare jeden Monat ungefähr 250 Euro und fühle mich gesünder. Aus den drei Monaten ist ein ganzes Jahr geworden – und ein eigenes Auto möchte ich so schnell nicht wieder haben." }
          ],
          exercises: [
            { type: "tf", q: "1. Sandra hat ihr Auto vor allem aus Umweltgründen verkauft.", answer: false, explain: "Falsch: «zuerst keine bewusste Entscheidung für die Umwelt» — lo vendió porque la reparación era cara." },
            { type: "tf", q: "2. Sie wollte zuerst nur für eine begrenzte Zeit ohne Auto leben.", answer: true, explain: "Richtig: «zunächst nur für drei Monate» — al principio solo quería probar tres meses." },
            { type: "tf", q: "3. Mit der Straßenbahn kommt Sandra schneller zur Arbeit als mit dem Fahrrad.", answer: false, explain: "Falsch: el tranvía tarda veinte minutos más («braucht zwar zwanzig Minuten länger»)." },
            { type: "tf", q: "4. Sandra kauft heute häufiger, aber weniger auf einmal ein.", answer: true, explain: "Richtig: «Heute kaufe ich öfter und in kleineren Mengen … ein»." },
            { type: "tf", q: "5. An Feiertagen ist es schwierig, ein Carsharing-Auto zu bekommen.", answer: true, explain: "Richtig: en festivos los coches están reservados con mucha antelación; por eso en Navidad tuvo que ir en autobús." },
            { type: "tf", q: "6. Sandra möchte sich bald wieder ein eigenes Auto kaufen.", answer: false, explain: "Falsch: «ein eigenes Auto möchte ich so schnell nicht wieder haben» — no quiere volver a tener coche pronto." }
          ]
        },
        {
          title: "Teil 2 – Zwei Pressetexte",
          instructions: "Lesen Sie den Text aus der Presse und die Aufgaben 7 bis 12. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c.<br><i>Lee los dos artículos de prensa y elige la opción correcta. Tiempo recomendado: 20 minutos.</i>",
          blocks: [
            { type: "reading", title: "Text A – Homeoffice: Beliebt, aber nicht ohne Nachteile", de: "Seit der Pandemie hat sich die Arbeitswelt stark verändert. Nach einer aktuellen Umfrage arbeitet heute fast jeder vierte Beschäftigte in Deutschland mindestens einen Tag pro Woche von zu Hause aus. Besonders beliebt ist das Modell bei Eltern kleiner Kinder und bei Menschen, die einen langen Weg zur Arbeit haben.\nDoch die Studie zeigt auch Schattenseiten. Viele Befragte klagen darüber, dass sie im Homeoffice länger arbeiten als im Büro und abends schlechter abschalten können. Außerdem fehlt vielen der persönliche Kontakt zu den Kolleginnen und Kollegen. „Der kurze Austausch in der Kaffeeküche ist wichtiger, als viele denken“, sagt die Arbeitspsychologin Dr. Miriam Oswald. Sie empfiehlt eine Mischung: zwei bis drei Tage im Büro, die restlichen Tage zu Hause. Wichtig sei außerdem ein eigener Arbeitsplatz in der Wohnung – „der Küchentisch ist auf Dauer keine Lösung“.\nAuch die Unternehmen reagieren: Einige verkleinern ihre Büroflächen, andere investieren in gemütliche Gemeinschaftsräume, damit die Mitarbeitenden wieder gern ins Büro kommen." },
            { type: "reading", title: "Text B – Lüneburg verschenkt Bäume", de: "Wer einen Garten hat und etwas für das Klima tun möchte, kann sich in Lüneburg in diesem Herbst einen Baum schenken lassen. Die Stadt verteilt im Rahmen der Aktion „Grüne Nachbarschaft“ 500 junge Obst- und Laubbäume an Privatpersonen. Die einzige Bedingung: Der Baum muss auf einem Grundstück im Stadtgebiet gepflanzt werden und mindestens zehn Jahre stehen bleiben.\n„Wir wollen nicht nur in Parks, sondern auch in privaten Gärten mehr Grün schaffen“, erklärt Umweltdezernentin Katrin Möller. Bäume spendeten im Sommer Schatten, verbesserten die Luft und seien Lebensraum für Vögel und Insekten. Die Nachfrage ist groß: Bereits in der ersten Woche gingen über 300 Anmeldungen ein.\nInteressierte können sich bis zum 15. Oktober online oder im Bürgerbüro anmelden. Die Bäume werden Anfang November auf dem Wochenmarkt ausgegeben. Wer keinen eigenen Garten hat, kann eine Patenschaft für einen Straßenbaum übernehmen und ihn im Sommer regelmäßig gießen." }
          ],
          exercises: [
            { type: "mc", q: "7. (Text A) In dem Text geht es darum, …", options: ["a) dass Homeoffice in Deutschland verboten werden soll.", "b) welche Vor- und Nachteile das Arbeiten zu Hause hat.", "c) dass alle Firmen ihre Büros schließen."], answer: 1, explain: "b): el texto presenta ventajas (popular entre padres y quien vive lejos) y desventajas (más horas, falta de contacto)." },
            { type: "mc", q: "8. (Text A) Viele Menschen im Homeoffice …", options: ["a) arbeiten weniger als im Büro.", "b) haben mehr Kontakt zu ihren Kollegen.", "c) können nach der Arbeit schlecht abschalten."], answer: 2, explain: "c): «abends schlechter abschalten können» — les cuesta desconectar por la noche. Además trabajan MÁS, no menos." },
            { type: "mc", q: "9. (Text A) Dr. Oswald empfiehlt, …", options: ["a) nur noch zu Hause zu arbeiten.", "b) Büro und Homeoffice zu kombinieren.", "c) am Küchentisch zu arbeiten."], answer: 1, explain: "b): recomienda una mezcla («eine Mischung»): dos o tres días en la oficina y el resto en casa." },
            { type: "mc", q: "10. (Text B) Die Stadt Lüneburg …", options: ["a) verkauft Bäume zu einem günstigen Preis.", "b) schenkt Bürgern Bäume für ihre Gärten.", "c) pflanzt 500 Bäume im Stadtpark."], answer: 1, explain: "b): «sich einen Baum schenken lassen» — la ciudad regala árboles a particulares para sus jardines." },
            { type: "mc", q: "11. (Text B) Wer einen Baum bekommt, muss ihn …", options: ["a) mindestens zehn Jahre stehen lassen.", "b) in einem öffentlichen Park pflanzen.", "c) bis zum 15. Oktober pflanzen."], answer: 0, explain: "a): la única condición es plantarlo en la ciudad y no quitarlo en al menos diez años. El 15 de octubre es el plazo de inscripción." },
            { type: "mc", q: "12. (Text B) Menschen ohne eigenen Garten …", options: ["a) können bei der Aktion nicht mitmachen.", "b) bekommen einen kleinen Baum für den Balkon.", "c) können sich um einen Straßenbaum kümmern."], answer: 2, explain: "c): pueden «apadrinar» (Patenschaft) un árbol de la calle y regarlo en verano." }
          ]
        },
        {
          title: "Teil 3 – Anzeigen",
          instructions: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis h. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Für eine Situation gibt es keine passende Anzeige. Wählen Sie dann x.<br><i>Relaciona cada situación con un anuncio. Dos anuncios sobran y una situación no tiene solución (x). Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Anzeigen", de: "a) Kreativ am Wochenende: Töpferkurs für Erwachsene ohne Vorkenntnisse. Samstag und Sonntag, 10–16 Uhr, Material inklusive. Atelier Lehmann.\nb) Deutsch für den Beruf (B1/B2): Abendkurs zur Vorbereitung auf Bewerbungsgespräche und den Arbeitsalltag. Di + Do, 18.30–20.45 Uhr. Kostenlos für Arbeitssuchende.\nc) Kinderbetreuung „Kleine Füchse“: Wir betreuen Ihre Kinder (2–6 Jahre) auch spontan stundenweise – ideal für Arzttermine oder Behördengänge. Mo–Sa, 8–19 Uhr.\nd) Second-Hand-Markt im Gemeindezentrum: Baby- und Kinderkleidung, Spielzeug, Kinderwagen. Jeden ersten Sonntag im Monat, 9–13 Uhr.\ne) Wanderfreunde Taunus: Wir suchen neue Mitglieder für unsere Tagestouren (15–20 km). Treffpunkt: jeden zweiten Sonntag, 8 Uhr, Hauptbahnhof.\nf) Umzugshilfe „Schnell & Sicher“: Wir transportieren Möbel, bauen Küchen ab und auf und entsorgen Sperrmüll. Auch am Wochenende. Kostenloses Angebot unter 069 445566.\ng) Repair-Café: Kaputter Toaster? Loch in der Hose? Ehrenamtliche Helferinnen und Helfer reparieren mit Ihnen zusammen. Jeden letzten Freitag im Monat, 16–20 Uhr, Stadtteilhaus.\nh) Laufschule für Einsteiger: In zehn Wochen von 0 auf 5 Kilometer! Eine Trainerin begleitet Sie. Treffpunkt Mainufer, montags um 19 Uhr." }
          ],
          exercises: [
            { type: "mc", q: "13. Ihr Kollege möchte sein Deutsch verbessern, weil er bald eine neue Stelle sucht.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 1, explain: "b): curso de alemán profesional que prepara para entrevistas de trabajo (Bewerbungsgespräche)." },
            { type: "mc", q: "14. Ihre Nachbarin braucht nächste Woche für zwei Stunden jemanden, der auf ihren dreijährigen Sohn aufpasst.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 2, explain: "c): la guardería cuida niños de 2 a 6 años también por horas (stundenweise)." },
            { type: "mc", q: "15. Ein Freund zieht um und braucht Hilfe beim Transport seines Sofas.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 5, explain: "f): la empresa de mudanzas transporta muebles (Möbel)." },
            { type: "mc", q: "16. Ihre Schwester sucht günstige gebrauchte Kleidung für ihr Baby.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 3, explain: "d): mercadillo de segunda mano (Second-Hand) con ropa de bebé y de niño." },
            { type: "mc", q: "17. Sie möchten am Wochenende lange Touren in der Natur machen und dabei neue Leute kennenlernen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 4, explain: "e): el club de senderismo hace rutas de 15–20 km los domingos y busca nuevos miembros. h) es los lunes y para correr distancias cortas." },
            { type: "mc", q: "18. Ihre Kaffeemaschine funktioniert nicht mehr, aber Sie möchten keine neue kaufen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 6, explain: "g): en el Repair-Café te ayudan gratis a reparar aparatos rotos." },
            { type: "mc", q: "19. Ein Bekannter möchte unter der Woche abends einen Malkurs besuchen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige)"], answer: 8, explain: "x: no hay ningún curso de pintura entre semana por la tarde. a) es de cerámica (Töpfern) y el fin de semana." }
          ]
        },
        {
          title: "Teil 4 – Meinungen",
          instructions: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein Handyverbot an Schulen? In der Zeitung lesen Sie Kommentare zu einem Artikel über Smartphones in der Schule.<br><i>Lee las opiniones de los lectores. Decide si cada persona está a favor de prohibir los móviles en los colegios: «Richtig» = Ja (a favor), «Falsch» = Nein (en contra). Tiempo recomendado: 15 minutos.</i>",
          blocks: [
            { type: "reading", title: "Leserkommentare: Sollen Handys an Schulen verboten werden?", de: "20 Markus, 45: Als Lehrer erlebe ich jeden Tag, wie sehr Smartphones vom Unterricht ablenken. Selbst in den Pausen sprechen die Kinder kaum noch miteinander, sondern starren auf ihre Bildschirme. Ein klares Verbot wäre für alle eine Erleichterung.\n21 Leonie, 17: Ich verstehe, dass Handys im Unterricht stören können. Aber wir brauchen sie auch, um Informationen zu recherchieren oder unsere Eltern zu erreichen. Statt Verbote auszusprechen, sollte man uns beibringen, verantwortungsvoll damit umzugehen.\n22 Petra, 39: Meine Tochter war früher bis spät in die Nacht am Handy. Seit ihre Schule die Geräte morgens einsammelt, sind ihre Noten deutlich besser geworden. Ich kann so eine Regel nur empfehlen.\n23 Yusuf, 52: Verbote haben noch nie funktioniert. Die Jugendlichen finden immer einen Weg. Die Schulen sollten lieber Medienkompetenz unterrichten, denn ohne digitale Geräte kommt im Berufsleben ohnehin niemand mehr aus.\n24 Claudia, 28: Ich arbeite als Schulsozialarbeiterin. Viele Fälle von Mobbing beginnen in Chatgruppen während der Schulzeit. Wenn die Handys ausgeschaltet im Schrank liegen, haben die Kinder wenigstens in der Schule ihre Ruhe.\n25 Tobias, 16: Bei uns sind Handys seit einem Jahr verboten, und ehrlich gesagt finde ich das gar nicht so schlecht. Wir spielen in der Pause wieder Fußball und reden mehr miteinander.\n26 Elena, 61: Ich bin Großmutter von drei Enkeln. Für mich ist es beruhigend, dass ich sie jederzeit anrufen kann. Ein komplettes Verbot geht mir zu weit – im Unterricht ausschalten reicht völlig." }
          ],
          exercises: [
            { type: "tf", q: "20. Markus ist für ein Handyverbot.", answer: true, explain: "Ja: «Ein klares Verbot wäre für alle eine Erleichterung» — una prohibición sería un alivio." },
            { type: "tf", q: "21. Leonie ist für ein Handyverbot.", answer: false, explain: "Nein: entiende el problema, pero prefiere aprender a usarlo con responsabilidad en lugar de prohibir («Statt Verbote …»)." },
            { type: "tf", q: "22. Petra ist für ein Handyverbot.", answer: true, explain: "Ja: desde que el colegio recoge los móviles, las notas de su hija han mejorado; recomienda la norma." },
            { type: "tf", q: "23. Yusuf ist für ein Handyverbot.", answer: false, explain: "Nein: «Verbote haben noch nie funktioniert»; prefiere enseñar competencia mediática." },
            { type: "tf", q: "24. Claudia ist für ein Handyverbot.", answer: true, explain: "Ja: con los móviles guardados en el armario se reduce el acoso (Mobbing) en el colegio." },
            { type: "tf", q: "25. Tobias ist für ein Handyverbot.", answer: true, explain: "Ja: «finde ich das gar nicht so schlecht» — la doble negación con «gar nicht so schlecht» expresa una valoración positiva." },
            { type: "tf", q: "26. Elena ist für ein Handyverbot.", answer: false, explain: "Nein: «Ein komplettes Verbot geht mir zu weit» — una prohibición total le parece excesiva; basta con apagarlo en clase." }
          ]
        },
        {
          title: "Teil 5 – Hausordnung",
          instructions: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c. Sie informieren sich über die Hausordnung Ihrer neuen Wohnanlage.<br><i>Lee el reglamento de la comunidad de vecinos y elige la opción correcta. Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Hausordnung – Wohnanlage Am Lindenhof", de: "1. Ruhezeiten: Von 22 bis 6 Uhr sowie sonntags und an Feiertagen ganztägig ist Rücksicht auf die Nachbarn zu nehmen. Laute Musik und Bohren sind in dieser Zeit nicht gestattet. Feiern sind mindestens drei Tage vorher durch einen Aushang im Treppenhaus anzukündigen.\n2. Waschküche: Die Waschmaschinen im Keller können täglich von 7 bis 21 Uhr benutzt werden. Bitte tragen Sie sich vorher in den Plan an der Tür ein. Nach der Benutzung ist die Maschine zu reinigen.\n3. Treppenhaus und Eingang: Fahrräder, Kinderwagen und Schuhe dürfen aus Sicherheitsgründen nicht im Treppenhaus abgestellt werden. Für Fahrräder steht der Fahrradkeller zur Verfügung; Kinderwagen können im Raum neben dem Eingang abgestellt werden.\n4. Müll: Der Müll ist nach den Vorgaben der Stadt zu trennen. Sperrmüll darf nicht im Hof abgestellt werden; Abholtermine vereinbaren Sie bitte direkt mit der Stadtreinigung.\n5. Schäden: Schäden in der Wohnung oder im Haus melden Sie bitte umgehend der Hausverwaltung (Tel. 0221 98 76 54, Mo–Fr 8–16 Uhr). In Notfällen außerhalb der Bürozeiten erreichen Sie den Hausmeisterdienst unter 0221 12 34 56." }
          ],
          exercises: [
            { type: "mc", q: "27. Wer eine Party machen möchte, …", options: ["a) braucht eine Erlaubnis der Hausverwaltung.", "b) muss die Nachbarn vorher mit einem Aushang informieren.", "c) darf nur sonntags feiern."], answer: 1, explain: "b): las fiestas se anuncian con al menos tres días de antelación con un aviso (Aushang) en la escalera. No hace falta permiso." },
            { type: "mc", q: "28. Die Waschmaschinen …", options: ["a) darf man jederzeit benutzen.", "b) muss man vorher reservieren.", "c) werden vom Hausmeister gereinigt."], answer: 1, explain: "b): hay que apuntarse antes en el plan de la puerta («tragen Sie sich vorher … ein»). Además, cada usuario limpia la máquina." },
            { type: "mc", q: "29. Kinderwagen …", options: ["a) kann man im Treppenhaus abstellen.", "b) gehören in den Fahrradkeller.", "c) stellt man in den Raum neben dem Eingang."], answer: 2, explain: "c): los cochecitos van en el cuarto junto a la entrada; en la escalera está prohibido por seguridad." },
            { type: "mc", q: "30. Am Samstagabend ist die Heizung kaputt. Was tun Sie?", options: ["a) Sie rufen den Hausmeisterdienst an.", "b) Sie warten bis Montag.", "c) Sie schreiben der Stadtreinigung."], answer: 0, explain: "a): fuera del horario de oficina (lunes a viernes de 8 a 16) se llama al servicio de conserjería para urgencias (Hausmeisterdienst)." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 40,
      description: "4 partes, 30 ítems: textos cortos, una visita guiada, una conversación y un debate de radio.",
      parts: [
        {
          title: "Teil 1 – Kurze Texte",
          instructions: "Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.<br><i>Escucha cinco textos breves (mensajes de contestador, avisos, radio). Para cada texto hay dos tareas: primero «richtig/falsch» y después a, b o c.</i>",
          exercises: [
            { type: "tf", audio: "Guten Tag, Frau Berger, hier spricht Herr Kraus von der Firma Elektro Kraus. Sie hatten uns wegen Ihrer Waschmaschine angerufen. Leider kann unser Techniker morgen doch nicht kommen, er ist krank geworden. Wir könnten Ihnen aber einen neuen Termin am Freitag zwischen 8 und 10 Uhr anbieten. Bitte rufen Sie uns kurz zurück, ob das für Sie passt. Unsere Nummer ist 0711 23 45 67.", q: "1. Der Techniker kommt wie geplant morgen.", answer: false, explain: "Falsch: el técnico se ha puesto enfermo y mañana no puede ir («doch nicht kommen»)." },
            { type: "mc", audio: "Guten Tag, Frau Berger, hier spricht Herr Kraus von der Firma Elektro Kraus. Sie hatten uns wegen Ihrer Waschmaschine angerufen. Leider kann unser Techniker morgen doch nicht kommen, er ist krank geworden. Wir könnten Ihnen aber einen neuen Termin am Freitag zwischen 8 und 10 Uhr anbieten. Bitte rufen Sie uns kurz zurück, ob das für Sie passt. Unsere Nummer ist 0711 23 45 67.", q: "2. Was soll Frau Berger tun?", options: ["a) Die Waschmaschine selbst reparieren.", "b) Den neuen Termin bestätigen.", "c) Am Freitag ins Geschäft kommen."], answer: 1, explain: "b): debe devolver la llamada para confirmar si le va bien la nueva cita del viernes («ob das für Sie passt»)." },
            { type: "tf", audio: "Liebe Fahrgäste, wegen Bauarbeiten fahren zwischen Hannover und Göttingen am kommenden Wochenende keine Züge. Es gibt einen Ersatzverkehr mit Bussen. Bitte beachten Sie: Die Fahrt dauert etwa 45 Minuten länger, und in den Bussen können keine Fahrräder mitgenommen werden. Wir bitten um Ihr Verständnis.", q: "3. Am Wochenende fahren zwischen Hannover und Göttingen Busse statt Züge.", answer: true, explain: "Richtig: por obras no hay trenes; hay un servicio sustitutorio de autobuses (Ersatzverkehr mit Bussen)." },
            { type: "mc", audio: "Liebe Fahrgäste, wegen Bauarbeiten fahren zwischen Hannover und Göttingen am kommenden Wochenende keine Züge. Es gibt einen Ersatzverkehr mit Bussen. Bitte beachten Sie: Die Fahrt dauert etwa 45 Minuten länger, und in den Bussen können keine Fahrräder mitgenommen werden. Wir bitten um Ihr Verständnis.", q: "4. Was ist für Reisende wichtig?", options: ["a) Fahrräder darf man nicht mitnehmen.", "b) Die Fahrkarten sind billiger.", "c) Die Busse fahren nur am Samstag."], answer: 0, explain: "a): en los autobuses no se pueden llevar bicicletas. El viaje dura 45 minutos más, pero no se dice nada de precios." },
            { type: "tf", audio: "Hallo Jana, hier ist Mehmet. Du, wegen Samstag: Das Grillfest im Garten müssen wir leider absagen, für das ganze Wochenende ist Regen angesagt. Wir treffen uns stattdessen bei mir in der Wohnung, um sieben wie geplant. Kannst du vielleicht einen Nachtisch mitbringen? Um die Getränke kümmert sich schon Lukas. Bis dann!", q: "5. Das Treffen am Samstag fällt ganz aus.", answer: false, explain: "Falsch: solo se cancela la barbacoa en el jardín; se reúnen igualmente en casa de Mehmet a las siete." },
            { type: "mc", audio: "Hallo Jana, hier ist Mehmet. Du, wegen Samstag: Das Grillfest im Garten müssen wir leider absagen, für das ganze Wochenende ist Regen angesagt. Wir treffen uns stattdessen bei mir in der Wohnung, um sieben wie geplant. Kannst du vielleicht einen Nachtisch mitbringen? Um die Getränke kümmert sich schon Lukas. Bis dann!", q: "6. Was soll Jana mitbringen?", options: ["a) Getränke", "b) Etwas zum Grillen", "c) Einen Nachtisch"], answer: 2, explain: "c): Mehmet le pide un postre (Nachtisch). Las bebidas las lleva Lukas." },
            { type: "tf", audio: "Und nun unsere Kulturtipps für die Woche: Das Stadtmuseum zeigt ab Dienstag die Ausstellung „Hundert Jahre Kino“. Das Museum ist dienstags bis sonntags von 10 bis 18 Uhr geöffnet, donnerstags sogar bis 21 Uhr. Der Eintritt kostet 8 Euro, ermäßigt 5 Euro. Am ersten Sonntag im Monat ist der Eintritt für alle frei.", q: "7. Am Donnerstag ist das Museum länger geöffnet.", answer: true, explain: "Richtig: los jueves abre hasta las 21 h («donnerstags sogar bis 21 Uhr»)." },
            { type: "mc", audio: "Und nun unsere Kulturtipps für die Woche: Das Stadtmuseum zeigt ab Dienstag die Ausstellung „Hundert Jahre Kino“. Das Museum ist dienstags bis sonntags von 10 bis 18 Uhr geöffnet, donnerstags sogar bis 21 Uhr. Der Eintritt kostet 8 Euro, ermäßigt 5 Euro. Am ersten Sonntag im Monat ist der Eintritt für alle frei.", q: "8. Wann muss man keinen Eintritt bezahlen?", options: ["a) Jeden Dienstag", "b) Am ersten Sonntag im Monat", "c) Donnerstags ab 18 Uhr"], answer: 1, explain: "b): el primer domingo de cada mes la entrada es gratuita para todos." },
            { type: "tf", audio: "Hier ist Ihr Gesundheitstipp am Morgen: Viele Menschen trinken im Alltag zu wenig. Erwachsene sollten jeden Tag mindestens anderthalb Liter trinken, an heißen Tagen oder beim Sport sogar mehr. Am besten sind Wasser oder ungesüßter Tee. Limonaden und Säfte enthalten dagegen viel Zucker und sind keine gute Wahl. Ein Tipp: Stellen Sie sich morgens eine Flasche Wasser auf den Schreibtisch.", q: "9. Erwachsene sollten täglich mindestens eineinhalb Liter trinken.", answer: true, explain: "Richtig: «mindestens anderthalb Liter» = al menos litro y medio (anderthalb = eineinhalb)." },
            { type: "mc", audio: "Hier ist Ihr Gesundheitstipp am Morgen: Viele Menschen trinken im Alltag zu wenig. Erwachsene sollten jeden Tag mindestens anderthalb Liter trinken, an heißen Tagen oder beim Sport sogar mehr. Am besten sind Wasser oder ungesüßter Tee. Limonaden und Säfte enthalten dagegen viel Zucker und sind keine gute Wahl. Ein Tipp: Stellen Sie sich morgens eine Flasche Wasser auf den Schreibtisch.", q: "10. Was wird empfohlen?", options: ["a) Viel Saft zu trinken.", "b) Wasser oder Tee ohne Zucker zu trinken.", "c) Nur beim Sport zu trinken."], answer: 1, explain: "b): lo mejor es agua o té sin azúcar (ungesüßt). Zumos y refrescos llevan mucho azúcar." }
          ]
        },
        {
          title: "Teil 2 – Führung",
          instructions: "Sie hören einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c. Sie nehmen an einer Führung durch eine Schokoladenfabrik teil.<br><i>Escucha la visita guiada (una sola vez) y elige la respuesta correcta. Lee antes las preguntas.</i>",
          blocks: [
            { type: "audio", title: "Führung durch die Schokoladenfabrik Brandner", text: "Herzlich willkommen in der Schokoladenfabrik Brandner! Mein Name ist Ulrike Haas, und ich begleite Sie heute durch unser Haus. Die Führung dauert ungefähr eine Stunde. Bitte bleiben Sie in der Gruppe, und denken Sie daran: In der Produktion dürfen Sie aus hygienischen Gründen keine Fotos machen. Im Museum und im Laden ist Fotografieren aber kein Problem.\nUnsere Firma wurde 1896 von Josef Brandner gegründet. Am Anfang war das eine kleine Konditorei mitten in der Altstadt. Erst sein Enkel hat in den Sechzigerjahren diese große Fabrik am Stadtrand gebaut. Heute arbeiten hier etwa 180 Menschen.\nWir beginnen gleich im Rohstofflager. Dort sehen Sie die Kakaobohnen, die wir vor allem aus Ghana und Ecuador bekommen. Danach gehen wir in die Produktion. Dort ist es ziemlich warm und laut, deshalb bekommen Sie gleich am Eingang Kopfhörer, damit Sie mich gut verstehen.\nZum Schluss kommen wir in unseren Laden. Dort dürfen Sie alle Sorten kostenlos probieren. Und noch ein Tipp: Mit Ihrer Eintrittskarte bekommen Sie heute zehn Prozent Rabatt auf alle Produkte. Gibt es noch Fragen? Nein? Dann folgen Sie mir bitte!", es: "La guía Ulrike Haas presenta la fábrica de chocolate Brandner: visita de una hora; no se puede fotografiar en la producción; fundada en 1896 como pastelería en el casco antiguo; el nieto construyó la fábrica en los años 60; cacao de Ghana y Ecuador; auriculares por el ruido; degustación gratis y 10 % de descuento con la entrada." }
          ],
          exercises: [
            { type: "mc", q: "11. Fotografieren ist …", options: ["a) in der ganzen Fabrik verboten.", "b) in der Produktion nicht erlaubt.", "c) nur im Rohstofflager erlaubt."], answer: 1, explain: "b): por higiene no se puede fotografiar en la producción; en el museo y la tienda sí." },
            { type: "mc", q: "12. Josef Brandner …", options: ["a) hat die große Fabrik am Stadtrand gebaut.", "b) hat mit einer kleinen Konditorei angefangen.", "c) arbeitet heute noch in der Firma."], answer: 1, explain: "b): fundó en 1896 una pequeña pastelería en el casco antiguo. La fábrica la construyó su nieto (Enkel)." },
            { type: "mc", q: "13. Die Kakaobohnen kommen …", options: ["a) hauptsächlich aus Ghana und Ecuador.", "b) aus der Region.", "c) nur aus Südamerika."], answer: 0, explain: "a): «vor allem aus Ghana und Ecuador» (vor allem = sobre todo, hauptsächlich)." },
            { type: "mc", q: "14. Warum bekommen die Besucher Kopfhörer?", options: ["a) Weil die Führung auf Englisch ist.", "b) Weil es in der Produktion laut ist.", "c) Weil sie Musik hören sollen."], answer: 1, explain: "b): en la producción hace calor y hay mucho ruido; los auriculares sirven para oír bien a la guía." },
            { type: "mc", q: "15. Im Laden können die Besucher heute …", options: ["a) Schokolade billiger kaufen.", "b) eine eigene Schokolade herstellen.", "c) kostenlos Schokolade mitnehmen."], answer: 0, explain: "a): con la entrada tienen hoy un 10 % de descuento. Probar es gratis, pero llevarse chocolate gratis no." }
          ]
        },
        {
          title: "Teil 3 – Gespräch",
          instructions: "Sie hören ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch? Sie sitzen im Zug und hören, wie sich zwei Bekannte über ein Wochenende in Leipzig unterhalten.<br><i>Escucha la conversación (una sola vez) y decide si las afirmaciones son correctas o falsas.</i>",
          blocks: [
            { type: "audio", title: "Gespräch zwischen Paula und Stefan", lines: [
              { s: "Stefan", de: "Paula! So ein Zufall! Fährst du auch nach Hause?" },
              { s: "Paula", de: "Hallo Stefan! Ja, ich war übers Wochenende in Leipzig. Meine Freundin Carla hat dort gerade eine Stelle an der Uni bekommen." },
              { s: "Stefan", de: "Ach, schön. Und, wie hat es dir gefallen?" },
              { s: "Paula", de: "Ehrlich gesagt besser als erwartet. Ich dachte immer, Leipzig ist eher grau, aber es gibt unglaublich viele Parks und Kanäle. Am Samstag haben wir sogar eine Kanutour gemacht." },
              { s: "Stefan", de: "Bei dem Wetter? Hier hat es das ganze Wochenende geregnet." },
              { s: "Paula", de: "In Leipzig zum Glück nicht. Am Sonntag war es ein bisschen kühler, da waren wir im Museum der bildenden Künste. Und abends wollten wir eigentlich in die Oper, aber die Karten waren leider schon ausverkauft." },
              { s: "Stefan", de: "Schade. Und wo hast du übernachtet? Bei Carla?" },
              { s: "Paula", de: "Nein, ihre Wohnung ist noch voller Umzugskartons. Ich war in einer kleinen Pension direkt in der Innenstadt. Nicht billig, aber sehr gemütlich." },
              { s: "Stefan", de: "Würdest du denn auch gern dort wohnen?" },
              { s: "Paula", de: "Vielleicht schon. Die Mieten sind günstiger als bei uns, und Carla meint, an ihrem Institut werden bald noch Leute gesucht. Ich schaue mir die Stellenanzeigen auf jeden Fall mal an." },
              { s: "Stefan", de: "Na, dann viel Glück! Ich würde dich aber vermissen." }
            ], es: "Paula vuelve en tren de un fin de semana en Leipzig, donde visitó a su amiga Carla (nuevo trabajo en la universidad). Le gustó más de lo esperado: parques, canales, excursión en canoa el sábado (no llovió), museo el domingo; la ópera estaba agotada. Durmió en una pensión céntrica porque el piso de Carla está lleno de cajas. Se plantea mudarse: alquileres más baratos y posibles ofertas de trabajo en el instituto de Carla." }
          ],
          exercises: [
            { type: "tf", q: "16. Paulas Freundin arbeitet seit Kurzem in Leipzig.", answer: true, explain: "Richtig: Carla «hat dort gerade eine Stelle an der Uni bekommen» (acaba de conseguir un puesto)." },
            { type: "tf", q: "17. Paula fand Leipzig so, wie sie es erwartet hatte.", answer: false, explain: "Falsch: le gustó «besser als erwartet» (más de lo que esperaba); pensaba que era una ciudad gris." },
            { type: "tf", q: "18. In Leipzig hat es am Wochenende viel geregnet.", answer: false, explain: "Falsch: llovió donde vive Stefan; en Leipzig, por suerte, no («zum Glück nicht»)." },
            { type: "tf", q: "19. Paula und Carla konnten nicht in die Oper gehen.", answer: true, explain: "Richtig: las entradas ya estaban agotadas (ausverkauft)." },
            { type: "tf", q: "20. Paula hat bei Carla übernachtet.", answer: false, explain: "Falsch: el piso de Carla está lleno de cajas de mudanza; Paula durmió en una pensión." },
            { type: "tf", q: "21. Die Wohnungen in Leipzig sind billiger als in Paulas Stadt.", answer: true, explain: "Richtig: «Die Mieten sind günstiger als bei uns» (los alquileres son más baratos)." },
            { type: "tf", q: "22. Paula möchte sich über Stellen in Leipzig informieren.", answer: true, explain: "Richtig: «Ich schaue mir die Stellenanzeigen auf jeden Fall mal an» — va a mirar las ofertas de empleo." }
          ]
        },
        {
          title: "Teil 4 – Diskussion: Wer sagt was?",
          instructions: "Sie hören eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was? Die Moderatorin der Radiosendung „Thema Arbeit“ diskutiert mit Martin Vogel, Bäckermeister, und Dr. Selin Arslan, Arbeitsmarktforscherin, über das Thema „Vier-Tage-Woche – ein Modell für alle?“.<br><i>Escucha el debate y decide quién dice cada cosa: la moderadora (Anja Krüger), Martin Vogel o Selin Arslan.</i>",
          blocks: [
            { type: "audio", title: "Radiosendung „Thema Arbeit“: Vier-Tage-Woche – ein Modell für alle?", lines: [
              { s: "Anja Krüger (Moderatorin)", de: "Guten Abend und willkommen bei „Thema Arbeit“. Immer mehr Firmen testen die Vier-Tage-Woche. Ich freue mich, dass Martin Vogel und Dr. Selin Arslan heute bei mir im Studio sind. Frau Arslan, was sagen die Studien?" },
              { s: "Selin Arslan", de: "Die Ergebnisse sind ziemlich positiv. In den Testfirmen waren die Beschäftigten seltener krank und deutlich zufriedener. Und das Interessante ist: Die Produktivität ist meistens nicht gesunken, weil die Leute konzentrierter arbeiten." },
              { s: "Anja Krüger (Moderatorin)", de: "Herr Vogel, Sie haben eine Bäckerei mit zwölf Angestellten. Wäre das für Sie denkbar?" },
              { s: "Martin Vogel", de: "Ehrlich gesagt kaum. Unsere Kunden wollen sechs Tage die Woche frische Brötchen. Wenn meine Leute nur noch vier Tage arbeiten, bräuchte ich mehr Personal – und das finde ich schon jetzt nicht." },
              { s: "Selin Arslan", de: "Das Problem verstehe ich. Aber gerade die Vier-Tage-Woche könnte Ihnen helfen, neue Fachkräfte zu finden. Viele junge Leute achten bei der Jobsuche heute stärker auf Freizeit als auf ein hohes Gehalt." },
              { s: "Martin Vogel", de: "Mag sein. Aber dann müsste ich die Preise erhöhen, und ob meine Kunden das mitmachen, bezweifle ich." },
              { s: "Anja Krüger (Moderatorin)", de: "Viele Hörerinnen und Hörer haben uns geschrieben, dass sie Angst vor zehn Stunden Arbeit am Tag haben. Ist das nicht viel zu anstrengend?" },
              { s: "Selin Arslan", de: "Das muss man genau unterscheiden. Es gibt Modelle, bei denen man die gleiche Stundenzahl auf vier Tage verteilt. Ich halte aber das Modell mit weniger Stunden bei gleichem Lohn für sinnvoller." },
              { s: "Martin Vogel", de: "Wir haben im letzten Sommer etwas anderes ausprobiert: Jeder Mitarbeiter durfte selbst wählen, wann er frei hat. Das hat gut funktioniert, und die Stimmung im Team ist viel besser geworden." },
              { s: "Anja Krüger (Moderatorin)", de: "Flexible Lösungen statt einer Regel für alle also. Ein gutes Schlusswort – vielen Dank Ihnen beiden!" }
            ], es: "Debate sobre la semana laboral de cuatro días. La investigadora Selin Arslan cita estudios positivos (menos bajas, más satisfacción, igual productividad), cree que ayuda a encontrar personal y prefiere menos horas con el mismo sueldo. El panadero Martin Vogel ve problemas (abre seis días, falta personal, tendría que subir precios) pero cuenta que probó turnos libres elegidos por cada empleado y mejoró el ambiente. La moderadora Anja Krüger transmite el miedo de los oyentes a jornadas de 10 horas y concluye con «soluciones flexibles»." }
          ],
          exercises: [
            { type: "mc", q: "23. Mitarbeiter mit einer Vier-Tage-Woche sind weniger oft krank.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 2, explain: "Selin Arslan: «waren die Beschäftigten seltener krank» (con menos frecuencia enfermos)." },
            { type: "mc", q: "24. Es ist schon heute schwierig, neue Mitarbeiter zu finden.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 1, explain: "Martin Vogel: necesitaría más personal «und das finde ich schon jetzt nicht» (ya ahora no lo encuentra)." },
            { type: "mc", q: "25. Die Kunden würden höhere Preise vielleicht nicht akzeptieren.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 1, explain: "Martin Vogel: «ob meine Kunden das mitmachen, bezweifle ich» — duda que los clientes acepten subir precios." },
            { type: "mc", q: "26. Für junge Menschen ist Freizeit oft wichtiger als viel Geld.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 2, explain: "Selin Arslan: muchos jóvenes valoran más el tiempo libre que un sueldo alto." },
            { type: "mc", q: "27. Viele Menschen befürchten sehr lange Arbeitstage.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 0, explain: "La moderadora: transmite que muchos oyentes temen trabajar diez horas al día (Angst vor zehn Stunden)." },
            { type: "mc", q: "28. Eine flexible Lösung hat das Arbeitsklima verbessert.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 1, explain: "Martin Vogel: cada empleado elegía su día libre y «die Stimmung im Team ist viel besser geworden»." },
            { type: "mc", q: "29. Weniger Arbeitsstunden mit gleichem Gehalt sind die bessere Variante.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 2, explain: "Selin Arslan: «Ich halte … das Modell mit weniger Stunden bei gleichem Lohn für sinnvoller»." },
            { type: "mc", q: "30. Es gibt keine Regel, die für alle passt.", options: ["Moderatorin (Anja Krüger)", "Martin Vogel", "Selin Arslan"], answer: 0, explain: "La moderadora resume al final: «Flexible Lösungen statt einer Regel für alle»." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 60,
      description: "3 partes: correo informal (unas 80 palabras, 25 min), opinión en un foro (unas 80 palabras, 25 min) y mensaje formal (unas 40 palabras, 15 min). Trata siempre todos los puntos y cuida la cohesión (weil, deshalb, außerdem, trotzdem…).",
      parts: [
        {
          title: "Teil 1 – Persönliche E-Mail",
          instructions: "Sie haben vor einer Woche Ihren Geburtstag gefeiert. Eine Freundin / Ein Freund konnte nicht kommen. Schreiben Sie eine E-Mail (circa 80 Wörter). Schreiben Sie etwas zu allen drei Punkten. Überlegen Sie sich eine passende Reihenfolge der Inhaltspunkte. Vergessen Sie nicht Anrede und Gruß am Schluss.<br><i>Escribe un correo informal de unas 80 palabras con los tres puntos, en el orden que quieras. Tiempo recomendado: 20 minutos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihre Freundin Johanna konnte nicht zu Ihrer Geburtstagsfeier kommen, hat Ihnen aber ein Geschenk geschickt. Schreiben Sie Johanna eine E-Mail:\n– Beschreiben Sie, wie die Feier war.\n– Bedanken Sie sich für das Geschenk und sagen Sie, was Ihnen daran gefällt.\n– Schlagen Sie ein Treffen vor.\n(Describe cómo fue la fiesta, agradece el regalo diciendo qué te gusta de él y propón quedar.)",
              minWords: 70,
              checklist: [
                { label: "Informelle Anrede", keywords: ["liebe", "hallo", "hi"] },
                { label: "Wie die Feier war", keywords: ["feier", "party", "gefeiert", "gäste", "gaeste", "getanzt", "gegessen", "war"] },
                { label: "Dank für das Geschenk", keywords: ["dank", "danke", "geschenk"] },
                { label: "Was Ihnen am Geschenk gefällt", keywords: ["gefällt", "gefaellt", "schön", "schoen", "toll", "praktisch", "weil"] },
                { label: "Vorschlag für ein Treffen", keywords: ["treffen", "sehen", "vorschlag", "wochenende", "hast du lust", "lust", "wollen wir", "können wir", "koennen wir"] },
                { label: "Gruß am Schluss", keywords: ["grüße", "gruesse", "liebe grüße", "bis bald", "viele"] }
              ],
              model: "Liebe Johanna,\nvielen Dank für dein tolles Geschenk! Das Buch über Lissabon gefällt mir sehr, weil ich im Sommer dorthin fahren möchte. Jetzt kann ich meine Reise schon planen.\nSchade, dass du nicht kommen konntest. Die Feier war wirklich schön: Wir waren ungefähr zwanzig Leute, mein Bruder hat gekocht und wir haben bis zwei Uhr nachts getanzt. Alle haben nach dir gefragt.\nHast du nächsten Samstag Zeit? Dann könnten wir zusammen frühstücken gehen und ich erzähle dir alles.\nLiebe Grüße\nLucía"
            }
          ]
        },
        {
          title: "Teil 2 – Meinung im Forum",
          instructions: "Sie haben im Fernsehen eine Diskussionssendung zum Thema „Sollen Geschäfte auch sonntags öffnen?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung. Schreiben Sie nun Ihre Meinung (circa 80 Wörter).<br><i>Escribe tu opinión en el foro (unas 80 palabras): puedes reaccionar al comentario de Jan, dar argumentos y ejemplos de tu experiencia (por ejemplo, de España). Tiempo recomendado: 25 minutos.</i>",
          blocks: [
            { type: "reading", title: "Gästebuch – Kommentar von Jan", de: "Ich arbeite die ganze Woche bis 19 Uhr und habe oft keine Zeit zum Einkaufen. Am Sonntag hätte ich endlich Ruhe dafür. Deshalb bin ich klar dafür, dass die Geschäfte auch sonntags öffnen. In anderen Ländern ist das doch längst normal!" }
          ],
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie Ihre Meinung zum Thema „Sollen Geschäfte auch sonntags öffnen?“ (circa 80 Wörter). Reagieren Sie auf Jans Kommentar, nennen Sie Argumente und, wenn möglich, ein Beispiel.\n(Da tu opinión sobre la apertura de las tiendas en domingo, reacciona al comentario de Jan y aporta argumentos y un ejemplo.)",
              text: "Jan: „Ich arbeite die ganze Woche bis 19 Uhr und habe oft keine Zeit zum Einkaufen. Am Sonntag hätte ich endlich Ruhe dafür. Deshalb bin ich klar dafür, dass die Geschäfte auch sonntags öffnen.“",
              minWords: 70,
              checklist: [
                { label: "Eigene Meinung", keywords: ["meiner meinung", "ich finde", "ich denke", "ich bin", "ich glaube", "meinung"] },
                { label: "Reaktion auf Jan", keywords: ["jan"] },
                { label: "Argument(e) mit Begründung", keywords: ["weil", "denn", "deshalb", "deswegen", "außerdem", "ausserdem"] },
                { label: "Sonntag / Geschäfte", keywords: ["sonntag", "geschäft", "geschaeft", "laden", "läden", "laeden", "einkaufen"] },
                { label: "Beispiel oder Erfahrung", keywords: ["zum beispiel", "beispiel", "in spanien", "bei uns", "erfahrung"] },
                { label: "Gegenargument abwägen", keywords: ["aber", "trotzdem", "einerseits", "andererseits", "zwar"] }
              ],
              model: "Ich kann Jan gut verstehen, denn viele Menschen haben unter der Woche wenig Zeit. Trotzdem bin ich gegen die Sonntagsöffnung. Meiner Meinung nach brauchen alle Menschen einen Tag, an dem sie sich ausruhen und Zeit mit der Familie verbringen können. Das gilt auch für die Verkäuferinnen und Verkäufer! In Spanien sind in manchen Städten viele Geschäfte sonntags offen. Zum Beispiel muss meine Cousine fast jeden Sonntag im Supermarkt arbeiten und sieht ihre Kinder kaum. Außerdem kann man heute ja auch online einkaufen."
            }
          ]
        },
        {
          title: "Teil 3 – Formelle Nachricht",
          instructions: "Sie haben eine Einladung zu einem Elternabend bekommen, können aber nicht hingehen. Schreiben Sie an die Klassenlehrerin, Frau Schuster. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können. Schreiben Sie eine E-Mail (circa 40 Wörter). Vergessen Sie nicht die Anrede und den Gruß am Schluss.<br><i>Escribe un correo formal de unas 40 palabras: discúlpate educadamente y explica por qué no puedes ir a la reunión de padres. Tiempo recomendado: 15 minutos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie Frau Schuster, der Klassenlehrerin Ihres Sohnes, eine E-Mail (circa 40 Wörter): Entschuldigen Sie sich höflich, dass Sie nicht zum Elternabend am Donnerstag kommen können, und nennen Sie den Grund. Sie können auch fragen, wie Sie die Informationen bekommen.\n(Discúlpate formalmente por no poder asistir a la reunión de padres del jueves, explica el motivo y, si quieres, pregunta cómo puedes recibir la información.)",
              minWords: 35,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrte", "geehrte", "liebe frau"] },
                { label: "Höfliche Entschuldigung", keywords: ["leider", "entschuldig", "leid", "bedauer"] },
                { label: "Elternabend", keywords: ["elternabend"] },
                { label: "Grund", keywords: ["weil", "denn", "da ich", "muss", "termin", "dienstreise", "arbeit"] },
                { label: "Formeller Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "freundlich", "grüß", "gruess"] }
              ],
              model: "Sehr geehrte Frau Schuster,\nleider kann ich am Donnerstag nicht zum Elternabend kommen, weil ich an diesem Tag eine Dienstreise nach Hamburg habe. Das tut mir sehr leid. Könnten Sie mir bitte die wichtigsten Informationen per E-Mail schicken?\nMit freundlichen Grüßen\nCarmen López"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes, en parejas en el examen real (15 minutos de preparación previa): planificar algo juntos, presentar un tema con 5 diapositivas y reaccionar a las preguntas y comentarios de tu compañero/a.",
      parts: [
        {
          title: "Teil 1 – Gemeinsam etwas planen",
          instructions: "Ein Kollege aus Ihrem Team verlässt die Firma. Sie möchten zusammen mit Ihrer Partnerin / Ihrem Partner eine kleine Abschiedsfeier organisieren. Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners. Planen und entscheiden Sie gemeinsam, was Sie tun möchten. (circa 3 Minuten)<br><i>Planificáis juntos una fiesta de despedida para un compañero de trabajo. Propón, reacciona a las propuestas (aceptar, rechazar con argumento, alternativa) y llegad a acuerdos.</i>",
          blocks: [
            { type: "reading", title: "Abschiedsfeier für Herrn Roth planen", de: "– Wann feiern?\n– Wo feiern?\n– Essen und Getränke?\n– Geschenk?\n– Wer kümmert sich um was?" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Beginnen Sie das Gespräch: Machen Sie Vorschläge zu Zeit und Ort der Feier und begründen Sie sie. Fragen Sie nach der Meinung Ihres Partners.\n(Abre la conversación proponiendo cuándo y dónde celebrar la fiesta, justifica tus propuestas y pregunta la opinión de tu compañero/a.)",
              checklist: [
                { label: "Vorschlag zur Zeit", keywords: ["freitag", "donnerstag", "nach der arbeit", "mittag", "uhr", "nächste woche", "naechste woche", "letzten tag"] },
                { label: "Vorschlag zum Ort", keywords: ["im büro", "im buero", "restaurant", "kantine", "besprechungsraum", "terrasse", "garten"] },
                { label: "Vorschlag-Redemittel", keywords: ["wie wäre", "wie waere", "wir könnten", "wir koennten", "ich schlage", "was hältst", "was haeltst", "lass uns"] },
                { label: "Begründung", keywords: ["weil", "denn", "dann", "deshalb"] },
                { label: "Partner nach Meinung fragen", keywords: ["was meinst", "was denkst", "einverstanden", "oder", "findest du"] }
              ],
              model: "Also, Herr Roth hört ja Ende des Monats auf. Wie wäre es, wenn wir am Freitag vor seinem letzten Tag feiern, so gegen 15 Uhr? Freitags gehen viele früher nach Hause, deshalb sollten wir nicht zu spät anfangen. Wir könnten im Besprechungsraum im dritten Stock feiern, der ist groß genug und hat eine Terrasse. Was meinst du dazu? Oder hast du eine bessere Idee?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner schlägt vor: „Wir gehen alle zusammen in ein teures Restaurant, und jeder bezahlt selbst.“ Reagieren Sie (Zustimmung oder Ablehnung mit Gegenvorschlag) und klären Sie Essen, Geschenk und wer was macht.\n(Tu compañero/a propone un restaurante caro y que cada uno pague lo suyo. Reacciona y acordad comida, regalo y reparto de tareas.)",
              checklist: [
                { label: "Reaktion auf den Vorschlag", keywords: ["gute idee", "ich weiß nicht", "ich weiss nicht", "lieber", "das finde ich", "einverstanden", "nicht so gut"] },
                { label: "Gegenvorschlag mit Grund", keywords: ["lieber", "stattdessen", "besser", "weil", "denn", "zu teuer", "teuer"] },
                { label: "Essen und Getränke", keywords: ["kuchen", "essen", "buffet", "pizza", "getränke", "getraenke", "sekt", "salat"] },
                { label: "Geschenk", keywords: ["geschenk", "gutschein", "sammeln", "karte", "euro"] },
                { label: "Aufgaben verteilen / Einigung", keywords: ["ich kümmere", "ich kuemmere", "kannst du", "übernimmst", "uebernimmst", "machen wir", "also", "abgemacht"] }
              ],
              model: "Hm, ein Restaurant ist eine nette Idee, aber ich glaube, das ist für einige Kollegen zu teuer. Ich würde lieber im Büro feiern und ein kleines Buffet machen: Jeder bringt etwas mit, zum Beispiel Salat oder Kuchen. Getränke kaufen wir von der Teamkasse. Als Geschenk könnten wir Geld sammeln und einen Gutschein kaufen – Herr Roth wandert doch so gern, vielleicht für ein Sportgeschäft? Ich kümmere mich um den Gutschein und die Karte. Kannst du die Einladung an alle schicken? Gut, dann machen wir es so!"
            }
          ]
        },
        {
          title: "Teil 2 – Ein Thema präsentieren",
          instructions: "Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien. Folgen Sie den Anweisungen links und schreiben Sie Ihre Notizen und Ideen rechts daneben. (circa 3–4 Minuten)<br><i>Presenta el tema «¿Un año en el extranjero después del colegio?» siguiendo las cinco diapositivas. En la app, grábate una parte por diapositiva; en el examen hablas de seguido unos 3–4 minutos.</i>",
          blocks: [
            { type: "reading", title: "Thema: Ein Jahr im Ausland nach der Schule?", de: "Folie 1: Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.\nFolie 2: Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.\nFolie 3: Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.\nFolie 4: Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.\nFolie 5: Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Folie 1: Stellen Sie Ihr Thema „Ein Jahr im Ausland nach der Schule?“ vor und erklären Sie die Struktur Ihrer Präsentation.\n(Presenta el tema y explica la estructura de tu presentación.)",
              checklist: [
                { label: "Thema nennen", keywords: ["thema", "ausland", "präsentation", "praesentation", "vortrag"] },
                { label: "Struktur erklären", keywords: ["zuerst", "dann", "danach", "anschließend", "anschliessend", "zum schluss", "am ende"] }
              ],
              model: "Guten Tag, in meiner Präsentation geht es um das Thema „Ein Jahr im Ausland nach der Schule?“. Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach berichte ich, wie die Situation in Spanien ist. Anschließend spreche ich über die Vor- und Nachteile, und zum Schluss sage ich Ihnen meine Meinung."
            },
            {
              type: "speak",
              prompt: "Folie 2: Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.\n(Cuenta tu situación o una experiencia personal relacionada con el tema.)",
              checklist: [
                { label: "Persönliches Erlebnis", keywords: ["ich", "meine", "mein", "erfahrung", "erlebnis"] },
                { label: "Vergangenheit (Perfekt/Präteritum)", keywords: ["habe", "bin", "war", "hatte", "gemacht", "gewohnt", "gelernt", "gearbeitet"] },
                { label: "Ort / Zeit", keywords: ["nach der schule", "abitur", "jahr", "monate", "damals"] }
              ],
              model: "Nach dem Abitur war ich selbst sechs Monate als Au-pair in Irland. Ich habe bei einer Familie mit zwei kleinen Kindern gewohnt und nachmittags einen Englischkurs besucht. Am Anfang hatte ich oft Heimweh, aber mit der Zeit bin ich viel selbstständiger geworden."
            },
            {
              type: "speak",
              prompt: "Folie 3: Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.\n(Explica cómo es la situación en tu país y da ejemplos.)",
              checklist: [
                { label: "Heimatland nennen", keywords: ["spanien", "in meinem land", "heimatland", "bei uns"] },
                { label: "Situation beschreiben", keywords: ["viele", "wenige", "die meisten", "normalerweise", "oft", "selten"] },
                { label: "Beispiel", keywords: ["zum beispiel", "beispiel", "erasmus", "studium", "universität", "universitaet"] }
              ],
              model: "In Spanien machen nur wenige junge Leute direkt nach der Schule ein Jahr im Ausland. Die meisten beginnen sofort mit dem Studium oder einer Ausbildung. Ins Ausland gehen viele erst später, zum Beispiel mit dem Erasmus-Programm während des Studiums. Ein Grund ist auch das Geld: Für viele Familien ist ein Jahr im Ausland zu teuer."
            },
            {
              type: "speak",
              prompt: "Folie 4: Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.\n(Nombra ventajas e inconvenientes, da tu opinión y pon ejemplos.)",
              checklist: [
                { label: "Vorteile", keywords: ["vorteil", "positiv", "lernt man", "sprache", "selbstständig", "selbststaendig"] },
                { label: "Nachteile", keywords: ["nachteil", "negativ", "teuer", "heimweh", "verliert", "zeit"] },
                { label: "Eigene Meinung", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "meiner ansicht"] },
                { label: "Konnektoren", keywords: ["einerseits", "andererseits", "aber", "außerdem", "ausserdem", "deshalb", "trotzdem"] }
              ],
              model: "Einerseits hat ein Jahr im Ausland viele Vorteile: Man lernt eine Sprache sehr schnell, lernt eine andere Kultur kennen und wird selbstständiger. Andererseits gibt es auch Nachteile. Es ist oft teuer, und manche verlieren ein Jahr, bevor sie mit dem Studium anfangen. Meiner Meinung nach überwiegen aber die Vorteile, denn die Erfahrungen helfen später auch im Beruf. Zum Beispiel suchen viele Firmen Mitarbeiter mit Auslandserfahrung."
            },
            {
              type: "speak",
              prompt: "Folie 5: Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.\n(Termina la presentación con una breve conclusión y da las gracias al público.)",
              checklist: [
                { label: "Zusammenfassung / Schluss", keywords: ["zum schluss", "zusammenfassend", "abschließend", "abschliessend", "insgesamt", "am ende"] },
                { label: "Dank", keywords: ["danke", "vielen dank", "aufmerksamkeit"] },
                { label: "Fragen anbieten", keywords: ["fragen"] }
              ],
              model: "Zusammenfassend kann ich sagen: Ein Jahr im Ausland ist nicht für jeden die richtige Entscheidung, aber für mich war es eine wichtige Erfahrung. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?"
            }
          ]
        },
        {
          title: "Teil 3 – Über ein Thema sprechen",
          instructions: "Nach Ihrer Präsentation: Reagieren Sie auf die Rückmeldung und Fragen der Prüfer/-innen und Ihrer Gesprächspartnerin / Ihres Gesprächspartners. Nach der Präsentation Ihres Partners: Geben Sie eine Rückmeldung zur Präsentation und stellen Sie auch eine Frage.<br><i>Responde a una pregunta sobre tu presentación y, después, comenta la presentación de tu compañero/a (algo positivo) y hazle una pregunta.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Würdest du jungen Leuten heute empfehlen, ein Jahr ins Ausland zu gehen? Und welches Land würdest du wählen?“ Antworten Sie ausführlich.\n(Tu compañero/a pregunta si recomendarías a los jóvenes un año en el extranjero y qué país elegirías. Responde con detalle.)",
              checklist: [
                { label: "Auf die Frage eingehen", keywords: ["gute frage", "ja", "nein", "empfehlen", "würde", "wuerde"] },
                { label: "Konjunktiv II", keywords: ["würde", "wuerde", "wäre", "waere", "hätte", "haette", "könnte", "koennte"] },
                { label: "Land nennen und begründen", keywords: ["weil", "denn", "deutschland", "kanada", "irland", "österreich", "oesterreich", "land"] }
              ],
              model: "Danke für die Frage. Ja, ich würde es auf jeden Fall empfehlen, aber nur, wenn man gut vorbereitet ist und weiß, was man dort machen möchte. Ich persönlich würde heute nach Deutschland gehen, weil ich meine Deutschkenntnisse verbessern möchte und es dort viele Angebote für Freiwilligendienste gibt. Außerdem ist es nicht so weit weg von meiner Familie."
            },
            {
              type: "speak",
              prompt: "Ihr Partner hat zum Thema „Sollte man im Alltag auf das Auto verzichten?“ präsentiert. Geben Sie eine Rückmeldung (was Ihnen gefallen hat, was neu oder interessant war) und stellen Sie eine Frage.\n(Tu compañero/a ha presentado «¿Deberíamos renunciar al coche en el día a día?». Comenta qué te gustó o te pareció interesante y hazle una pregunta.)",
              checklist: [
                { label: "Positive Rückmeldung", keywords: ["gefallen", "interessant", "gut", "toll", "spannend", "danke"] },
                { label: "Konkreter Inhalt", keywords: ["auto", "fahrrad", "beispiel", "erfahrung", "nachteil", "vorteil"] },
                { label: "Frage stellen", keywords: ["frage", "möchte wissen", "moechte wissen", "wie", "warum", "was", "würdest du", "wuerdest du"] }
              ],
              model: "Vielen Dank für deine Präsentation, sie hat mir sehr gut gefallen. Besonders interessant fand ich dein Beispiel mit dem Carsharing, das kannte ich noch nicht. Ich habe aber eine Frage: Glaubst du, dass man auch auf dem Land ohne Auto leben kann? Dort fahren die Busse doch oft nur zweimal am Tag."
            }
          ]
        }
      ]
    }
    ,{
      id: "mediation", section: "mediation", title: "Mediation (Mediación) – módulo extra", minutes: 30,
      description: "Módulo extra que NO forma parte del Goethe-Zertifikat B1: la mediación aparece en el Volumen complementario del MCER (2020) y se evalúa en las pruebas de certificación de las EOI en España. Transmitirás información entre español y alemán (por escrito y oralmente), adaptándola al destinatario: no se trata de traducir palabra por palabra.",
      parts: [
        {
          title: "Aufgabe 1 – Informationen weitergeben (Spanisch → Deutsch, schriftlich)",
          instructions: "Lesen Sie die Nachricht auf Spanisch. Schreiben Sie dann eine E-Mail auf Deutsch an das Studentenwerk (circa 80–100 Wörter). Geben Sie alle wichtigen Informationen weiter.<br><i>Tu primo Daniel va a estudiar un semestre en Friburgo y quiere alojarse en una familia, pero no habla alemán. Escribe en su nombre un correo formal al Studentenwerk transmitiendo todas sus peticiones y preguntas.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie für Daniel eine formelle E-Mail an das Studentenwerk Freiburg (circa 80–100 Wörter). Nennen Sie seine Wünsche und stellen Sie seine Fragen.\n(Escribe el correo formal para Daniel: sus necesidades y sus preguntas.)",
              source: "Hola, ¿me ayudas? En septiembre empiezo el semestre de Erasmus en Friburgo y he visto que el Studentenwerk busca familias que alojan a estudiantes («Wohnen für Hilfe»). Me interesa mucho, pero no sé escribir bien en alemán. Diles por favor que soy vegetariano y que tengo alergia a los gatos, así que no puedo vivir en una casa con gatos. Me gustaría ayudar en casa (hacer la compra, cuidar el jardín o ayudar a los niños con los deberes de inglés) para pagar menos alquiler. Pregúntales también cuánto cuesta una habitación con media pensión y si las casas tienen buena conexión con la universidad en transporte público. ¡Mil gracias! Daniel",
              minWords: 70,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrte", "geehrte"] },
                { label: "Wer und warum (Erasmus, Freiburg, September)", keywords: ["erasmus", "september", "semester", "cousin", "student", "freiburg"] },
                { label: "Vegetarier", keywords: ["vegetarier", "vegetarisch", "fleisch"] },
                { label: "Allergie gegen Katzen", keywords: ["allergie", "allergisch", "katze"] },
                { label: "Hilfe im Haushalt für weniger Miete", keywords: ["helfen", "hilfe", "einkaufen", "garten", "hausaufgaben", "miete", "weniger"] },
                { label: "Frage: Preis mit Halbpension", keywords: ["halbpension", "kostet", "kosten", "preis"] },
                { label: "Frage: Verbindung zur Uni", keywords: ["verbindung", "bus", "straßenbahn", "strassenbahn", "öffentlich", "oeffentlich", "universität", "universitaet", "uni"] },
                { label: "Formeller Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "freundlich"] }
              ],
              model: "Sehr geehrte Damen und Herren,\nich schreibe Ihnen für meinen Cousin Daniel García, der ab September ein Erasmus-Semester in Freiburg macht. Er interessiert sich für Ihr Programm „Wohnen für Hilfe“. Daniel ist Vegetarier und hat eine Allergie gegen Katzen, deshalb kann er nicht in einem Haushalt mit Katzen wohnen. Um weniger Miete zu bezahlen, würde er gern im Haushalt helfen, zum Beispiel beim Einkaufen, im Garten oder bei den Englisch-Hausaufgaben der Kinder. Könnten Sie uns bitte mitteilen, wie viel ein Zimmer mit Halbpension kostet und ob die Familien gut mit öffentlichen Verkehrsmitteln zur Universität kommen?\nMit freundlichen Grüßen\nLaura García"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Informationen weitergeben (Deutsch → Spanisch, schriftlich)",
          instructions: "Lesen Sie den Informationstext auf Deutsch. Eine spanische Kollegin, die gerade in Deutschland zu arbeiten begonnen hat, fragt Sie, was sie tun muss, wenn sie krank ist. Fassen Sie die wichtigsten Informationen auf Spanisch zusammen (circa 60–80 Wörter).<br><i>Resume en español para tu compañera los puntos clave: no traduzcas palabra por palabra.</i>",
          blocks: [
            { type: "reading", title: "Krank – was nun? Informationen für Beschäftigte", de: "Wenn Sie krank sind und nicht arbeiten können, müssen Sie Ihren Arbeitgeber sofort informieren, am besten noch vor Arbeitsbeginn am ersten Tag. Das kann telefonisch oder per E-Mail geschehen. Dauert die Krankheit länger als drei Kalendertage, brauchen Sie eine Arbeitsunfähigkeitsbescheinigung (AU) von einer Ärztin oder einem Arzt. Seit 2023 übermittelt die Praxis diese Bescheinigung elektronisch an Ihre Krankenkasse; Ihr Arbeitgeber ruft sie dort ab. Achtung: In Ihrem Arbeitsvertrag kann stehen, dass Sie schon ab dem ersten Krankheitstag eine Bescheinigung brauchen. Während einer Krankheit zahlt Ihr Arbeitgeber Ihr Gehalt bis zu sechs Wochen weiter. Danach bekommen Sie Krankengeld von der Krankenkasse." }
          ],
          exercises: [
            {
              type: "write",
              prompt: "Erklären Sie Ihrer Kollegin auf Spanisch, was sie tun muss, wenn sie krank ist (circa 60–80 Wörter).\n(Explica en español a tu compañera qué tiene que hacer si se pone enferma: aviso, baja médica, plazos y sueldo.)",
              minWords: 50,
              checklist: [
                { label: "Avisar a la empresa el primer día", keywords: ["avisar", "avisa", "informar", "primer día", "primer dia", "antes de", "empresa", "jefe"] },
                { label: "Baja médica a partir del cuarto día", keywords: ["tres días", "tres dias", "más de tres", "mas de tres", "baja", "certificado", "justificante", "médico", "medico"] },
                { label: "Envío electrónico a la Krankenkasse", keywords: ["electrónica", "electronica", "seguro", "krankenkasse", "caja"] },
                { label: "Contrato: posible baja desde el primer día", keywords: ["contrato"] },
                { label: "Sueldo 6 semanas y luego Krankengeld", keywords: ["seis semanas", "6 semanas", "sueldo", "salario", "krankengeld", "prestación", "prestacion"] }
              ],
              model: "Si estás enferma, tienes que avisar a la empresa enseguida, mejor antes de empezar a trabajar el primer día, por teléfono o por correo. Si la enfermedad dura más de tres días, necesitas una baja médica. El médico la envía de forma electrónica a tu seguro médico (Krankenkasse) y la empresa la consulta allí. Ojo: mira tu contrato, porque a veces piden la baja desde el primer día. La empresa te paga el sueldo hasta seis semanas; después cobras una prestación (Krankengeld) del seguro."
            }
          ]
        },
        {
          title: "Aufgabe 3 – Mündlich vermitteln (Spanisch → Deutsch)",
          instructions: "Sie begleiten Ihre Schwester Marta, die kaum Deutsch spricht, zu einem Gespräch mit der Klassenlehrerin ihres Sohnes Hugo (9 Jahre). Marta erzählt Ihnen auf Spanisch, was sie sagen möchte. Vermitteln Sie ihre Anliegen auf Deutsch an die Lehrerin, Frau Albrecht. Sprechen Sie circa 1–2 Minuten.<br><i>Haces de intermediario/a oral: transmite a la profesora, en alemán y de forma educada, lo que dice tu hermana. Puedes reformular, no hace falta traducir literalmente.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Marta sagt: „Dile que Hugo lleva tres semanas muy triste y que no quiere ir al colegio. Nos ha contado que en el recreo algunos compañeros se ríen de él porque todavía habla mal alemán. Pregúntale si ella ha notado algo en clase y qué podemos hacer juntas para ayudarle. También me gustaría saber si el colegio tiene clases de apoyo de alemán.“ – Vermitteln Sie das auf Deutsch an Frau Albrecht.\n(Transmite a la profesora las preocupaciones y preguntas de tu hermana.)",
              checklist: [
                { label: "Höfliche Einleitung", keywords: ["frau albrecht", "danke", "dass sie", "schwester", "zeit"] },
                { label: "Hugo ist seit drei Wochen traurig", keywords: ["traurig", "drei wochen", "seit"] },
                { label: "Will nicht in die Schule", keywords: ["nicht in die schule", "schule", "möchte nicht", "moechte nicht", "will nicht"] },
                { label: "In der Pause lachen Mitschüler über ihn", keywords: ["pause", "lachen", "mitschüler", "mitschueler", "kinder", "auslachen"] },
                { label: "Frage: Hat die Lehrerin etwas bemerkt?", keywords: ["bemerkt", "gemerkt", "aufgefallen", "gesehen", "im unterricht"] },
                { label: "Frage: Was können wir zusammen tun?", keywords: ["was können", "was koennen", "zusammen", "gemeinsam", "helfen"] },
                { label: "Frage: Förderunterricht Deutsch", keywords: ["förderunterricht", "foerderunterricht", "förderkurs", "foerderkurs", "zusätzlich", "zusaetzlich", "unterstützung", "unterstuetzung", "deutschkurs"] }
              ],
              model: "Frau Albrecht, vielen Dank, dass Sie sich Zeit für uns nehmen. Meine Schwester macht sich große Sorgen um Hugo. Er ist seit ungefähr drei Wochen sehr traurig und möchte morgens nicht mehr in die Schule gehen. Er hat erzählt, dass einige Mitschüler in der Pause über ihn lachen, weil er noch nicht so gut Deutsch spricht. Meine Schwester möchte gern wissen, ob Ihnen im Unterricht auch etwas aufgefallen ist und was wir gemeinsam tun können, um ihm zu helfen. Außerdem fragt sie, ob die Schule Förderunterricht in Deutsch anbietet."
            }
          ]
        }
      ]
    }
  ]
});
