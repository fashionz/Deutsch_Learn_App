window.COURSE = window.COURSE || { levels: [], exams: [] }; COURSE.exams = COURSE.exams || [];

// ===================================================================
// SIMULACRO telc Deutsch A1 (Start Deutsch 1) — contenido original
// ===================================================================
COURSE.exams.push({
  id: "exam-a1-telc",
  code: "A1",
  provider: "telc",
  order: 2,
  title: "Simulacro de examen A1 (formato telc Deutsch A1)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales de telc son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura de telc Deutsch A1 (Start Deutsch 1). El examen real tiene una parte escrita y una oral: Hören (escuchar, 3 partes, unos 20 min), Lesen (leer, 3 partes, 25 min) y Schreiben (escribir, 2 partes, 20 min; Lesen y Schreiben se hacen seguidos en 45 min) y Sprechen (hablar, 3 partes, unos 15 min, normalmente con otros candidatos y sin tiempo de preparación). Además, al empezar, 10 minutos de «Formalitäten» (datos personales en la hoja de respuestas). Puntuación oficial: 60 puntos (15 por cada una de las cuatro destrezas); se aprueba con 36 puntos (60 %) y hay que alcanzar al menos el 40 % en cada destreza. En la app apruebas cada módulo con un 60 %. Antes de presentarte, haz el Übungstest oficial gratuito de telc (enlaces abajo) y, cuando te salga bien, inscríbete en un centro examinador telc.",
  requires: "a1-2",
  officialName: "telc Deutsch A1 (Start Deutsch 1)",
  officialUrl: "https://www.telc.net/pruefungsteilnehmende/sprachpruefungen/pruefungen/detail/telc-deutsch-a1.html",
  extraLinks: [
    { label: "Übungstest oficial telc Deutsch A1 con audios (ZIP)", url: "https://www.telc.net/fileadmin/user_upload/mock_exams/Deutsch/telc_deutsch_a1.zip" },
    { label: "Übungstest oficial telc Deutsch A1 (PDF)", url: "https://shop.telc.net/media/catalog/product/file/5070B00020105BiB.pdf" },
    { label: "telc: materiales de preparación gratuitos", url: "https://www.telc.net/en/teaching-materials/free-downloads/" },
    { label: "telc: buscar centro examinador e inscribirse", url: "https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 25,
      description: "3 partes, 15 ítems: dos textos cortos (richtig/falsch), anuncios y páginas web (elegir a o b) y carteles y avisos (richtig/falsch). En telc, Lesen y Schreiben se hacen seguidos en 45 minutos.",
      parts: [
        {
          title: "Teil 1 – Zwei kurze Texte",
          instructions: "Lesen Sie die Texte 1 und 2 und die Aufgaben 1 bis 5. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Lee los dos textos (una postal y una nota) y decide si las afirmaciones 1–5 son richtig (correctas) o falsch (falsas).</i>",
          blocks: [
            { type: "reading", title: "Text 1 – Postkarte", de: "Liebe Oma, liebe Opa,\nviele Grüße aus Hamburg! Wir sind seit Montag hier und das Wetter ist super. Heute machen wir eine Bootsfahrt auf dem Hafen. Das Hotel ist klein, aber sehr nett, und das Frühstück ist lecker. Am Samstag fahren wir mit dem Zug nach Hause und sind um 18 Uhr in Dresden.\nEure Mia und Paul", es: "Queridos abuelos: ¡saludos desde Hamburgo! Estamos aquí desde el lunes y hace un tiempo estupendo. Hoy hacemos un paseo en barco por el puerto. El hotel es pequeño pero muy agradable y el desayuno está rico. El sábado volvemos a casa en tren y estamos a las 18 h en Dresde. Vuestros Mia y Paul." },
            { type: "reading", title: "Text 2 – Nachricht an der Wohnungstür", de: "Hallo Frau Kaya,\nich war um 16 Uhr bei Ihnen, aber Sie waren nicht da. Ihr Paket ist angekommen. Ich habe es bei Herrn Okafor, Wohnung 7, abgegeben. Er ist heute bis 20 Uhr zu Hause. Sie können es dort abholen.\nViele Grüße\nIhr Paketbote", es: "Hola, señora Kaya: estuve en su casa a las 16 h, pero no estaba. Le ha llegado un paquete. Lo he dejado con el señor Okafor, piso 7. Hoy está en casa hasta las 20 h. Puede recogerlo allí. Saludos, su repartidor." }
          ],
          exercises: [
            { type: "tf", q: "1. Mia und Paul sind zurzeit in Hamburg.", answer: true, explain: "Richtig: escriben «Grüße aus Hamburg» y están allí desde el lunes." },
            { type: "tf", q: "2. Das Wetter ist schlecht.", answer: false, explain: "Falsch: dicen que el tiempo es «super» (estupendo)." },
            { type: "tf", q: "3. Mia und Paul fahren am Samstag mit dem Auto nach Hause.", answer: false, explain: "Falsch: vuelven en tren («mit dem Zug»), no en coche." },
            { type: "tf", q: "4. Frau Kaya war um 16 Uhr nicht zu Hause.", answer: true, explain: "Richtig: el repartidor dice «Sie waren nicht da»: no estaba en casa a las 16 h." },
            { type: "tf", q: "5. Frau Kaya kann ihr Paket bei Herrn Okafor abholen.", answer: true, explain: "Richtig: el paquete está con el señor Okafor y puede recogerlo allí («Sie können es dort abholen»)." }
          ]
        },
        {
          title: "Teil 2 – Anzeigen und Internetseiten",
          instructions: "Lesen Sie die Situationen 6 bis 10 und die Anzeigen. Wo finden Sie Informationen? Kreuzen Sie a oder b an.<br><i>Lee cada situación y elige el anuncio o la página web (a o b) donde encuentras lo que necesitas.</i>",
          exercises: [
            { type: "mc", q: "6. Sie wollen mit Ihrem Hund zum Tierarzt gehen.", options: ["a) Tierklinik Dr. Roth – Sprechzeiten für Hunde, Katzen und Vögel: Mo–Fr 9–12 und 15–18 Uhr", "b) Zoohandlung Bunt – Futter, Spielzeug und Betten für Ihr Haustier"], answer: 0, explain: "a): una clínica veterinaria (Tierklinik) con horario de consulta (Sprechzeiten) para perros. b) es una tienda de animales: vende comida y juguetes, pero no hay veterinario." },
            { type: "mc", q: "7. Sie möchten sich am Wochenende fit halten und schwimmen.", options: ["a) Fitnessstudio Aktiv – Geräte, Yoga und Laufband, täglich 7–22 Uhr", "b) Stadtbad Nord – Schwimmen für alle, Sa und So 8–18 Uhr, Eintritt 4 €"], answer: 1, explain: "b): «Schwimmen» aparece en el Stadtbad (piscina municipal), abierto sábado y domingo. El gimnasio no ofrece natación." },
            { type: "mc", q: "8. Sie suchen eine kleine Wohnung in der Stadt.", options: ["a) www.wohnung-finden.de – 1–2 Zimmer in Zentrum und Umgebung, ab 380 € Miete", "b) www.moebelmarkt24.de – Sofas, Tische und Schränke zu kleinen Preisen"], answer: 0, explain: "a): «Wohnung» = piso, «Miete» = alquiler. La segunda web vende muebles (Möbel), no pisos." },
            { type: "mc", q: "9. Sie haben morgen Geburtstag und brauchen einen Kuchen.", options: ["a) Bäckerei Hofmann – Brot und Brötchen frisch, Kuchen auf Bestellung, Mo–Sa 6–18 Uhr", "b) Blumenhaus Rosa – Blumen für jeden Anlass, auch Lieferung nach Hause"], answer: 0, explain: "a): una panadería (Bäckerei) vende pasteles (Kuchen). b) es una floristería." },
            { type: "mc", q: "10. Sie wollen Ihre Freundin in Salzburg besuchen und suchen Zugverbindungen.", options: ["a) www.bahn-auskunft.de – Abfahrt, Ankunft, Preise: Alle Züge in Deutschland und Österreich", "b) www.kino-heute.de – Das Programm aller Kinos in Ihrer Stadt"], answer: 0, explain: "a): «Abfahrt, Ankunft» (salida, llegada) y «Züge» (trenes) incluyen Austria, donde está Salzburgo. b) es una web de cartelera de cine." }
          ]
        },
        {
          title: "Teil 3 – Schilder und Hinweise",
          instructions: "Lesen Sie die Hinweise und die Aufgaben 11 bis 15. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Lee los carteles y avisos y decide si cada afirmación es correcta o falsa.</i>",
          exercises: [
            { type: "tf", text: "Stadtbibliothek\nAm Dienstag, 7. Mai, wegen Fortbildung geschlossen.\nAb Mittwoch wieder wie immer geöffnet.", q: "11. Am Mittwoch können Sie in die Bibliothek gehen.", answer: true, explain: "Richtig: el martes cierra por formación (Fortbildung), pero a partir del miércoles vuelve a abrir como siempre." },
            { type: "tf", text: "Café Linde\nWir suchen eine Kellnerin für Samstag und Sonntag.\nBitte melden Sie sich direkt im Café.", q: "12. Das Café sucht einen Koch.", answer: false, explain: "Falsch: busca una camarera (Kellnerin), no un cocinero (Koch)." },
            { type: "tf", text: "Hunde bitte an die Leine nehmen!\nIm Park ist Radfahren verboten.", q: "13. Im Park dürfen Sie Rad fahren.", answer: false, explain: "Falsch: «Radfahren ist verboten» = está prohibido ir en bici." },
            { type: "tf", text: "Zahnarzt Dr. Berg\nUrlaub bis 20. Juni.\nIn dringenden Fällen: Dr. Maier, Tel. 0351 445566", q: "14. Bei einem Notfall können Sie Dr. Maier anrufen.", answer: true, explain: "Richtig: «in dringenden Fällen» (en casos urgentes) hay que llamar al Dr. Maier." },
            { type: "tf", text: "Neu im Supermarkt!\nBio-Äpfel nur 1,99 € pro Kilo – bis Freitag.", q: "15. Die Äpfel kosten auch nach Freitag 1,99 €.", answer: false, explain: "Falsch: la oferta solo vale hasta el viernes («bis Freitag»)." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 20,
      description: "3 partes, 15 ítems. En telc oyes los textos de las partes 1 y 3 dos veces y los de la parte 2 una sola vez. Intenta hacer lo mismo aquí.",
      parts: [
        {
          title: "Teil 1 – Kurze Alltagstexte",
          instructions: "Sie hören sechs kurze Texte. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.<br><i>Escucha seis textos breves (dos veces cada uno) y marca la respuesta correcta.</i>",
          exercises: [
            { type: "mc", audio: "Guten Tag, hier ist die Zahnarztpraxis Dr. Berg. Ihr Termin am Dienstag um acht Uhr muss leider ausfallen. Sie haben jetzt einen neuen Termin: Donnerstag, halb neun. Bitte rufen Sie zurück, wenn das nicht geht.", q: "1. Wann ist der neue Termin?", options: ["Dienstag um 8 Uhr", "Donnerstag um 8.30 Uhr", "Donnerstag um 9.30 Uhr"], answer: 1, explain: "La nueva cita es «Donnerstag, halb neun» = jueves a las 8:30 (halb neun = media hora hacia las nueve)." },
            { type: "mc", lines: [{ s: "Mann", de: "Entschuldigung, wo ist hier die Post?" }, { s: "Frau", de: "Gehen Sie hier geradeaus bis zur Ampel und dann links. Die Post ist neben der Bank." }], q: "2. Wo ist die Post?", options: ["Hinter dem Bahnhof", "Neben der Bank", "Vor der Ampel"], answer: 1, explain: "La mujer dice «neben der Bank» (al lado del banco), después del semáforo a la izquierda." },
            { type: "mc", lines: [{ s: "Verkäufer", de: "Das macht zusammen 12 Euro 50." }, { s: "Frau", de: "Hier sind 20 Euro." }, { s: "Verkäufer", de: "Danke. Und 7 Euro 50 zurück." }], q: "3. Wie viel Geld bekommt die Frau zurück?", options: ["7,50 Euro", "12,50 Euro", "8 Euro"], answer: 0, explain: "20 − 12,50 = 7,50 euros: «sieben Euro fünfzig»." },
            { type: "mc", audio: "Liebe Gäste, das Frühstück gibt es im Hotel von halb sieben bis zehn Uhr. Am Sonntag ist das Frühstück bis elf Uhr. Das Restaurant ist im Erdgeschoss.", q: "4. Bis wann gibt es am Sonntag Frühstück?", options: ["Bis 10 Uhr", "Bis 11 Uhr", "Bis 6.30 Uhr"], answer: 1, explain: "De lunes a sábado hasta las 10, pero «am Sonntag … bis elf Uhr»: el domingo hasta las 11." },
            { type: "mc", lines: [{ s: "Emre", de: "Hast du am Samstag Zeit? Wir spielen Fußball im Park." }, { s: "Lena", de: "Samstag kann ich nicht, ich arbeite. Aber Sonntag habe ich Zeit." }, { s: "Emre", de: "Super, dann spielen wir am Sonntag." }], q: "5. Wann spielen Emre und Lena Fußball?", options: ["Am Samstag", "Am Sonntag", "Am Freitag"], answer: 1, explain: "Lena trabaja el sábado, así que quedan el domingo («dann spielen wir am Sonntag»)." },
            { type: "mc", audio: "Hallo Anna, hier ist Tobias. Ich bin schon am Bahnhof, aber der Zug hat zwanzig Minuten Verspätung. Ich komme erst um Viertel nach vier. Bis später!", q: "6. Wann kommt Tobias an?", options: ["Um 4.15 Uhr", "Um 4.20 Uhr", "Um 3.45 Uhr"], answer: 0, explain: "«Viertel nach vier» = 4:15. El retraso de veinte minutos no es la hora de llegada." }
          ]
        },
        {
          title: "Teil 2 – Durchsagen",
          instructions: "Sie hören vier Durchsagen. Sie hören jede Durchsage nur einmal. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Escucha cuatro avisos (solo una vez) y decide si las afirmaciones son richtig o falsch.</i>",
          exercises: [
            { type: "tf", audio: "Achtung, eine Durchsage für Autofahrer. Auf der Autobahn A 4 zwischen Dresden und Chemnitz gibt es zwei Kilometer Stau. Bitte fahren Sie langsam.", q: "7. Auf der A 4 gibt es einen Stau.", answer: true, explain: "Richtig: «gibt es zwei Kilometer Stau» = hay dos kilómetros de atasco." },
            { type: "tf", audio: "Liebe Kunden, in zehn Minuten schließt unser Markt. Bitte gehen Sie jetzt zur Kasse. Wir sind morgen ab acht Uhr wieder für Sie da.", q: "8. Der Markt schließt in zehn Minuten.", answer: true, explain: "Richtig: «in zehn Minuten schließt unser Markt»." },
            { type: "tf", audio: "Willkommen im Schwimmbad Sonnenbad. Heute ist das Kinderbecken wegen eines Festes geschlossen. Das große Becken ist normal geöffnet.", q: "9. Das große Becken ist heute geschlossen.", answer: false, explain: "Falsch: está cerrada la piscina infantil (Kinderbecken); la grande está abierta como siempre." },
            { type: "tf", audio: "Hier spricht der Flughafen. Fluggäste nach London, bitte kommen Sie zum Schalter vier. Der Flug beginnt in dreißig Minuten.", q: "10. Die Fluggäste nach London sollen zum Schalter vier gehen.", answer: true, explain: "Richtig: «bitte kommen Sie zum Schalter vier» (venga a la ventanilla cuatro)." }
          ]
        },
        {
          title: "Teil 3 – Gespräche und Nachrichten",
          instructions: "Sie hören fünf Texte. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.<br><i>Escucha cinco textos (dos veces cada uno) y elige la opción correcta.</i>",
          exercises: [
            { type: "mc", lines: [{ s: "Frau", de: "Was möchten Sie trinken?" }, { s: "Mann", de: "Einen Tee, bitte. Mit Zitrone." }, { s: "Frau", de: "Und zum Essen?" }, { s: "Mann", de: "Ein Stück Apfelkuchen, bitte." }], q: "11. Was bestellt der Mann?", options: ["Kaffee und Kuchen", "Tee und Apfelkuchen", "Tee und Brot"], answer: 1, explain: "Pide té con limón y un trozo de tarta de manzana (Apfelkuchen)." },
            { type: "mc", audio: "Hallo Frau Weiß, hier ist Herr Lang von der Autowerkstatt. Ihr Auto ist fertig. Sie können es ab 16 Uhr abholen. Wir haben bis 18 Uhr geöffnet.", q: "12. Von wann kann Frau Weiß ihr Auto abholen?", options: ["Ab 16 Uhr", "Ab 18 Uhr", "Ab 14 Uhr"], answer: 0, explain: "«Sie können es ab 16 Uhr abholen»: puede recogerlo a partir de las 16 h. Las 18 h es la hora de cierre." },
            { type: "mc", lines: [{ s: "Junge", de: "Mama, ich habe Hunger." }, { s: "Mutter", de: "Wir essen gleich. Es gibt Nudeln mit Tomatensoße." }, { s: "Junge", de: "Oh, ich mag lieber Reis." }, { s: "Mutter", de: "Heute gibt es Nudeln. Reis gibt es morgen." }], q: "13. Was gibt es heute zu essen?", options: ["Reis", "Nudeln", "Brot"], answer: 1, explain: "Hoy hay pasta con salsa de tomate; el arroz es para mañana («Reis gibt es morgen»)." },
            { type: "mc", audio: "Guten Tag, hier ist Familie Demir. Wir möchten für Samstag einen Tisch für vier Personen reservieren, um 19 Uhr. Bitte rufen Sie uns zurück: 0176 5551234.", q: "14. Für wie viele Personen reserviert Familie Demir einen Tisch?", options: ["Für drei Personen", "Für vier Personen", "Für sechs Personen"], answer: 1, explain: "Reservan «für vier Personen» (cuatro personas) a las 19 h." },
            { type: "mc", lines: [{ s: "Kollegin", de: "Wie kommst du zur Arbeit?" }, { s: "Kollege", de: "Früher mit dem Auto. Aber jetzt fahre ich mit dem Fahrrad. Das ist gesund und billig." }], q: "15. Wie fährt der Kollege jetzt zur Arbeit?", options: ["Mit dem Auto", "Mit dem Bus", "Mit dem Fahrrad"], answer: 2, explain: "«Früher» = antes (coche); «jetzt» = ahora, en bicicleta. Atención a las palabras früher/jetzt." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 20,
      description: "2 partes: rellenar un formulario con 5 datos (5 puntos) y escribir un correo corto de unas 30 palabras (10 puntos). Aquí tienes dos formularios y dos correos para practicar.",
      parts: [
        {
          title: "Teil 1 – Ein Formular ausfüllen",
          instructions: "Sie lesen eine Information und ergänzen das Formular. Schreiben Sie Stichwörter in die Lücken.<br><i>Lee la información y completa los huecos del formulario con palabras clave.</i>",
          exercises: [
            { type: "fill", text: "Lukas Brandt ist 34 Jahre alt. Er wohnt in Leipzig, in der Gartenstraße 8. Er möchte im Fitnessstudio „Aktiv“ Mitglied werden. Er kann ab dem 1. März kommen und möchte am Abend trainieren. Seine E-Mail-Adresse ist l.brandt@mail.de.", q: "Anmeldung Fitnessstudio\nFamilienname: ___", answers: ["Brandt"], explain: "El apellido (Familienname) es Brandt; Lukas es el nombre (Vorname)." },
            { type: "fill", text: "Lukas Brandt ist 34 Jahre alt. Er wohnt in Leipzig, in der Gartenstraße 8. Er möchte im Fitnessstudio „Aktiv“ Mitglied werden. Er kann ab dem 1. März kommen und möchte am Abend trainieren. Seine E-Mail-Adresse ist l.brandt@mail.de.", q: "Alter: ___", answers: ["34", "vierunddreißig", "vierunddreissig"], explain: "«ist 34 Jahre alt»: la edad es 34." },
            { type: "fill", text: "Lukas Brandt ist 34 Jahre alt. Er wohnt in Leipzig, in der Gartenstraße 8. Er möchte im Fitnessstudio „Aktiv“ Mitglied werden. Er kann ab dem 1. März kommen und möchte am Abend trainieren. Seine E-Mail-Adresse ist l.brandt@mail.de.", q: "Straße: ___", answers: ["Gartenstraße 8", "Gartenstrasse 8", "Gartenstraße", "Gartenstrasse"], explain: "La calle (Straße) es Gartenstraße 8; Leipzig es la ciudad (Ort)." },
            { type: "fill", text: "Lukas Brandt ist 34 Jahre alt. Er wohnt in Leipzig, in der Gartenstraße 8. Er möchte im Fitnessstudio „Aktiv“ Mitglied werden. Er kann ab dem 1. März kommen und möchte am Abend trainieren. Seine E-Mail-Adresse ist l.brandt@mail.de.", q: "Beginn am: ___", answers: ["1. März", "1.3.", "1. 3.", "01.03.", "1.März", "1 März", "erster März"], explain: "«ab dem 1. März»: empieza el 1 de marzo." },
            { type: "fill", text: "Lukas Brandt ist 34 Jahre alt. Er wohnt in Leipzig, in der Gartenstraße 8. Er möchte im Fitnessstudio „Aktiv“ Mitglied werden. Er kann ab dem 1. März kommen und möchte am Abend trainieren. Seine E-Mail-Adresse ist l.brandt@mail.de.", q: "Trainingszeit (Morgen / Abend): ___", answers: ["Abend", "am Abend", "abends"], explain: "Quiere entrenar «am Abend» (por la tarde-noche)." },
            { type: "fill", text: "Sara Petrović kommt aus Serbien und wohnt seit einem Jahr in Wien. Sie ist Köchin von Beruf. Ihre Handynummer ist 0660 123456. Sie möchte einen Deutschkurs für Anfänger machen und braucht den Kurs am Vormittag, weil sie am Nachmittag arbeitet.", q: "Anmeldung Deutschkurs\nVorname: Sara\nNachname: ___", answers: ["Petrović", "Petrovic"], explain: "El apellido es Petrović." },
            { type: "fill", text: "Sara Petrović kommt aus Serbien und wohnt seit einem Jahr in Wien. Sie ist Köchin von Beruf. Ihre Handynummer ist 0660 123456. Sie möchte einen Deutschkurs für Anfänger machen und braucht den Kurs am Vormittag, weil sie am Nachmittag arbeitet.", q: "Land: ___", answers: ["Serbien"], explain: "«kommt aus Serbien»: el país de origen es Serbia (Wien es dónde vive)." },
            { type: "fill", text: "Sara Petrović kommt aus Serbien und wohnt seit einem Jahr in Wien. Sie ist Köchin von Beruf. Ihre Handynummer ist 0660 123456. Sie möchte einen Deutschkurs für Anfänger machen und braucht den Kurs am Vormittag, weil sie am Nachmittag arbeitet.", q: "Beruf: ___", answers: ["Köchin", "Koechin", "Koch"], explain: "«Köchin von Beruf»: su profesión es cocinera." },
            { type: "fill", text: "Sara Petrović kommt aus Serbien und wohnt seit einem Jahr in Wien. Sie ist Köchin von Beruf. Ihre Handynummer ist 0660 123456. Sie möchte einen Deutschkurs für Anfänger machen und braucht den Kurs am Vormittag, weil sie am Nachmittag arbeitet.", q: "Handynummer: ___", answers: ["0660 123456", "0660123456", "0660-123456"], explain: "Copia el número tal cual: 0660 123456. Los números se copian sin cambiar ni una cifra." },
            { type: "fill", text: "Sara Petrović kommt aus Serbien und wohnt seit einem Jahr in Wien. Sie ist Köchin von Beruf. Ihre Handynummer ist 0660 123456. Sie möchte einen Deutschkurs für Anfänger machen und braucht den Kurs am Vormittag, weil sie am Nachmittag arbeitet.", q: "Kurszeit (Vormittag / Nachmittag): ___", answers: ["Vormittag", "am Vormittag", "vormittags"], explain: "Necesita el curso por la mañana (Vormittag), porque por la tarde trabaja." }
          ]
        },
        {
          title: "Teil 2 – Eine E-Mail schreiben",
          instructions: "Schreiben Sie eine E-Mail (ca. 30 Wörter). Schreiben Sie zu allen drei Punkten. Vergessen Sie Anrede und Gruß nicht.<br><i>Escribe un correo de unas 30 palabras tratando los tres puntos. No olvides el saludo y la despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihr Freund Daniel hat nächsten Samstag Geburtstag und lädt Sie ein. Schreiben Sie Daniel eine E-Mail:\n– Danken Sie für die Einladung.\n– Sagen Sie, ob Sie kommen können.\n– Fragen Sie: Was soll ich mitbringen?\n(Tu amigo Daniel te invita a su cumpleaños. Agradece, di si puedes ir y pregunta qué debes llevar.)",
              minWords: 25,
              checklist: [
                { label: "Anrede (Lieber Daniel / Hallo Daniel)", keywords: ["lieber", "hallo", "hi"] },
                { label: "Dank für die Einladung", keywords: ["danke", "dank", "einladung"] },
                { label: "Zusage oder Absage (ich kann / ich komme / leider nicht)", keywords: ["komme", "kann", "gern", "leider", "nicht"] },
                { label: "Frage: Was soll ich mitbringen?", keywords: ["mitbringen", "bringe", "mitnehmen"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "tschüss", "tschuess", "bis"] }
              ],
              model: "Lieber Daniel,\nvielen Dank für die Einladung! Ich komme gern zu deiner Party. Was soll ich mitbringen? Soll ich Getränke kaufen?\nViele Grüße\nSara"
            },
            {
              type: "write",
              prompt: "Sie wohnen in einer WG. Ihre Mitbewohnerin Hanna ist heute zu Hause. Schreiben Sie ihr einen Zettel:\n– Sagen Sie, wo Sie heute Abend sind.\n– Sagen Sie, wann Sie nach Hause kommen.\n– Bitten Sie Hanna, die Blumen zu gießen.\n(Escribe una nota a tu compañera de piso: dónde estás esta noche, cuándo vuelves y pídele que riegue las plantas.)",
              minWords: 25,
              checklist: [
                { label: "Anrede (Liebe Hanna / Hallo Hanna)", keywords: ["liebe", "hallo", "hi"] },
                { label: "Wo Sie heute Abend sind", keywords: ["bin", "kino", "freund", "freundin", "arbeit", "abend", "besuche"] },
                { label: "Wann Sie nach Hause kommen", keywords: ["uhr", "komme", "spät", "zurück"] },
                { label: "Bitte: Blumen gießen", keywords: ["blumen", "gieß", "giess", "bitte"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "danke", "tschüss", "tschuess", "bis"] }
              ],
              model: "Liebe Hanna,\nich bin heute Abend im Kino mit einer Freundin. Ich komme gegen 22 Uhr nach Hause. Kannst du bitte die Blumen gießen? Danke!\nLiebe Grüße\nAna"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes. En el examen real hablas con otros candidatos y con tarjetas, sin tiempo de preparación. Aquí practicas tu parte: grábate o habla en voz alta y compara con el modelo.",
      parts: [
        {
          title: "Teil 1 – Sich vorstellen",
          instructions: "Stellen Sie sich vor. Sie bekommen Stichwörter: Name, Land, Wohnort, Sprachen, Beruf, Hobby. Dann buchstabieren Sie ein Wort und nennen eine Zahl.<br><i>Preséntate con las palabras clave. Luego deletreas una palabra y dices un número.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor: Name – Land – Wohnort – Sprachen – Beruf – Hobby. (Preséntate con los seis puntos: unas 6–8 frases.)",
              checklist: [
                { label: "Name", keywords: ["heiße", "heisse", "name"] },
                { label: "Land", keywords: ["komme", "aus"] },
                { label: "Wohnort", keywords: ["wohne"] },
                { label: "Sprachen", keywords: ["spreche", "sprache"] },
                { label: "Beruf", keywords: ["beruf", "arbeite", "student", "studiere"] },
                { label: "Hobby", keywords: ["hobby", "hobbys", "gern", "gerne"] }
              ],
              model: "Guten Tag, mein Name ist Carlos Ruiz. Ich komme aus Argentinien, aus Córdoba. Jetzt wohne ich in München. Ich spreche Spanisch, ein bisschen Englisch und Deutsch. Ich arbeite als Elektriker. Mein Hobby ist Fußball. Ich spiele gern am Wochenende."
            },
            {
              type: "speak",
              prompt: "Der Prüfer sagt: „Buchstabieren Sie bitte Ihren Vornamen. Und nennen Sie Ihre Hausnummer oder Ihr Alter.“ (Deletrea tu nombre de pila y di un número.)",
              checklist: [
                { label: "Sie buchstabieren den Namen", keywords: ["name", "vorname", "buchstabier", "schreibt", "schreibe"] },
                { label: "Sie nennen eine Zahl", keywords: ["jahre", "nummer", "hausnummer", "alt", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"] }
              ],
              model: "Mein Vorname ist Carlos. Man schreibt ihn C – A – R – L – O – S. Ich bin 29 Jahre alt, neunundzwanzig."
            }
          ]
        },
        {
          title: "Teil 2 – Um Informationen bitten und Informationen geben",
          instructions: "Sie bekommen Karten mit einem Thema und Stichwörtern. Stellen Sie eine Frage zum Stichwort. Ihr Partner antwortet. Dann antworten Sie auf seine Frage.<br><i>Con cada tarjeta formulas una pregunta sobre la palabra clave y después respondes a la pregunta de tu compañero.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Thema: Freizeit – Karte: „Sport“. Stellen Sie eine Frage mit dem Wort „Sport“. (Formula una pregunta con «Sport».)",
              checklist: [
                { label: "Sie stellen eine Frage mit Fragewort oder Verb am Anfang", keywords: ["welchen", "welche", "was", "wann", "wo", "wie", "machst", "treibst", "?"] },
                { label: "Das Wort „Sport“ kommt vor", keywords: ["sport"] }
              ],
              model: "Welchen Sport machst du gern? / Wie oft machst du Sport?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Wann hast du am Wochenende Zeit für Sport?“ Antworten Sie. (Responde a la pregunta de tu compañero.)",
              checklist: [
                { label: "Eine Zeitangabe (am Samstag, am Sonntag, am Morgen …)", keywords: ["samstag", "sonntag", "morgen", "abend", "nachmittag", "vormittag", "wochenende", "uhr"] },
                { label: "Ein ganzer Satz mit Verb", keywords: ["habe", "kann", "mache", "spiele", "gehe", "treibe", "laufe", "schwimme"] }
              ],
              model: "Am Samstag am Vormittag habe ich Zeit. Dann gehe ich schwimmen. Am Sonntag habe ich keine Zeit."
            },
            {
              type: "speak",
              prompt: "Thema: Wohnen – Karte: „Küche“. Stellen Sie eine Frage mit dem Wort „Küche“. (Formula una pregunta con «Küche».)",
              checklist: [
                { label: "Sie stellen eine Frage", keywords: ["hast", "haben", "ist", "wie", "wo", "was", "?"] },
                { label: "Das Wort „Küche“ kommt vor", keywords: ["küche", "kueche"] }
              ],
              model: "Wie groß ist deine Küche? / Hast du eine Küche in deiner Wohnung?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Kochst du gern?“ Antworten Sie mit einem ganzen Satz und nennen Sie ein Beispiel. (Responde y da un ejemplo.)",
              checklist: [
                { label: "Ja/Nein-Antwort", keywords: ["ja", "nein", "gern", "gerne", "nicht"] },
                { label: "Ein Beispiel (Essen)", keywords: ["koche", "nudeln", "suppe", "reis", "fleisch", "salat", "pizza", "kuchen"] }
              ],
              model: "Ja, ich koche sehr gern. Am Wochenende koche ich oft Nudeln oder Suppe für meine Freunde."
            },
            {
              type: "speak",
              prompt: "Thema: Einkaufen – Karte: „Geschäft“. Stellen Sie eine Frage mit dem Wort „Geschäft“. (Pregunta con «Geschäft».)",
              checklist: [
                { label: "Sie stellen eine Frage", keywords: ["wann", "wo", "wie", "was", "ist", "hat", "?"] },
                { label: "Das Wort „Geschäft“ kommt vor", keywords: ["geschäft", "geschaeft", "geschäfte"] }
              ],
              model: "Wann öffnet das Geschäft? / Wo ist das Geschäft?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Wie oft gehst du einkaufen?“ Antworten Sie. (Responde con una frecuencia.)",
              checklist: [
                { label: "Eine Häufigkeitsangabe (einmal, zweimal, jeden Tag, oft, selten)", keywords: ["einmal", "zweimal", "jeden", "oft", "selten", "woche", "tag"] },
                { label: "Ein ganzer Satz", keywords: ["gehe", "kaufe", "ich"] }
              ],
              model: "Ich gehe zweimal pro Woche einkaufen, am Dienstag und am Samstag."
            }
          ]
        },
        {
          title: "Teil 3 – Bitten formulieren und darauf reagieren",
          instructions: "Sie bekommen Bildkarten. Formulieren Sie eine Bitte zum Bild (z. B. „Können Sie bitte …?“). Ihr Partner reagiert. Dann reagieren Sie auf seine Bitte.<br><i>Con cada imagen formulas una petición educada. Después reaccionas tú a la petición de tu compañero (aceptas o te disculpas).</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Bild: Ein Fenster ist offen, es ist kalt. Formulieren Sie eine Bitte. (Imagen: una ventana abierta y hace frío. Pide que la cierren.)",
              checklist: [
                { label: "Höfliche Bitte (Können Sie / Kannst du / Machen Sie bitte)", keywords: ["können", "kannst", "bitte", "machen", "mach", "würden", "würdest"] },
                { label: "Das Fenster zumachen", keywords: ["fenster", "zu"] }
              ],
              model: "Entschuldigung, können Sie bitte das Fenster zumachen? Es ist kalt."
            },
            {
              type: "speak",
              prompt: "Ihr Partner bittet: „Kannst du mir bitte deinen Stift geben?“ Reagieren Sie. (Reacciona: aceptas o te disculpas.)",
              checklist: [
                { label: "Zusage oder Absage", keywords: ["ja", "gern", "gerne", "natürlich", "klar", "leider", "nein", "hier"] }
              ],
              model: "Ja, natürlich. Hier ist mein Stift. / Leider habe ich nur einen Stift."
            },
            {
              type: "speak",
              prompt: "Bild: Ein Kunde im Restaurant. Formulieren Sie eine Bitte an den Kellner. (Imagen: un cliente en un restaurante. Pide la cuenta.)",
              checklist: [
                { label: "Höfliche Bitte", keywords: ["können", "kann", "bitte", "möchte", "moechte", "zahlen", "rechnung"] },
                { label: "Die Rechnung / zahlen", keywords: ["rechnung", "zahlen", "bezahlen"] }
              ],
              model: "Entschuldigung, die Rechnung bitte. / Können wir bitte zahlen?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner bittet: „Entschuldigung, können Sie mir bitte helfen? Ich verstehe den Fahrplan nicht.“ Reagieren Sie. (Reacciona.)",
              checklist: [
                { label: "Zusage oder Absage", keywords: ["ja", "gern", "gerne", "natürlich", "klar", "leider", "nein", "moment"] },
                { label: "Ein weiterer Satz (Frage oder Hilfe)", keywords: ["wohin", "wann", "wo", "fahren", "zeigen", "sehen", "schauen", "zeit"] }
              ],
              model: "Ja, gern. Wohin möchten Sie fahren? Ich schaue mit Ihnen auf den Fahrplan."
            },
            {
              type: "speak",
              prompt: "Bild: Eine Person mit vielen Taschen vor der Tür. Formulieren Sie eine Bitte. (Imagen: una persona con muchas bolsas ante una puerta. Pide que te abran la puerta o que te ayuden.)",
              checklist: [
                { label: "Höfliche Bitte", keywords: ["können", "kannst", "bitte", "helfen", "hilf"] },
                { label: "Tür / Taschen", keywords: ["tür", "tuer", "taschen", "tasche", "aufmachen", "öffnen"] }
              ],
              model: "Können Sie mir bitte helfen? Können Sie bitte die Tür aufmachen? Meine Taschen sind schwer."
            },
            {
              type: "speak",
              prompt: "Ihr Partner bittet: „Können Sie bitte das Radio leiser machen?“ Reagieren Sie. (Reacciona: aceptas o te disculpas.)",
              checklist: [
                { label: "Reaktion (Entschuldigung / ja / klar)", keywords: ["entschuldigung", "ja", "klar", "gern", "gerne", "natürlich", "sofort", "leider"] }
              ],
              model: "Entschuldigung, ja, natürlich. Ich mache es sofort leiser."
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO ÖSD Zertifikat A1 (ZA1) — contenido original
// ===================================================================
COURSE.exams.push({
  id: "exam-a1-osd",
  code: "A1",
  provider: "ÖSD",
  order: 3,
  title: "Simulacro de examen A1 (formato ÖSD Zertifikat A1)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales del ÖSD son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura del ÖSD Zertifikat A1 (ZA1). El examen real tiene dos módulos que se pueden hacer por separado: el escrito (Lesen 25 min con 3 tareas, Hören unos 10 min con 3 tareas y Schreiben 20 min con 2 tareas) y el oral (Sprechen, unos 10 min, 3 tareas: presentarse, describir una imagen y una pequeña situación comunicativa). Puntuación oficial: 100 puntos (Lesen 30, Hören 30, Schreiben 15, Sprechen 25); se aprueba con 50 puntos, con un mínimo de 38 de 75 en el módulo escrito y de 12 de 25 en el oral, y con un mínimo en cada destreza (Lesen 6/30, Hören 6/30, Schreiben 4/15). En el examen real las imágenes de las tareas aquí se describen con palabras. En la app apruebas cada módulo con un 60 %. Antes de presentarte, haz el Modellsatz oficial gratuito del ÖSD (enlaces abajo) y, cuando te salga bien, inscríbete en un centro examinador ÖSD.",
  requires: "a1-2",
  officialName: "ÖSD Zertifikat A1 (ZA1)",
  officialUrl: "https://osd.at/portfolio-item/osd-zertifikat-a1-za1/",
  extraLinks: [
    { label: "Modellsatz oficial ÖSD Zertifikat A1 (ZIP con audios)", url: "https://osd.at/wp-content/uploads/2026/08/ZA1_Modellsatz.zip" },
    { label: "ÖSD: descargas de modelos de examen (A1–B2)", url: "https://osd.at/downloads/" },
    { label: "ÖSD: Probeprüfung (examen de prueba)", url: "https://osd.at/probepruefung/" },
    { label: "ÖSD: Test-Training digital", url: "https://test-training-digital.osd.at/test" },
    { label: "ÖSD: centros examinadores", url: "https://osd.at/pruefungszentren/" },
    { label: "ÖSD: fechas de examen", url: "https://osd.at/pruefungstermine/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 25,
      description: "3 tareas (Aufgaben), 16 ítems: asignar anuncios a situaciones, decidir JA/NEIN sobre tres anuncios y entender carteles y notas cortas.",
      parts: [
        {
          title: "Aufgabe 1 – Situationen und Anzeigen",
          instructions: "Lesen Sie die Situationen 1 bis 5 und die Anzeigen A bis F. Welche Anzeige passt zu welcher Situation? Eine Anzeige passt nicht.<br><i>Lee las cinco situaciones y los anuncios A–F. Elige para cada situación el anuncio que encaja. Un anuncio sobra.</i>",
          blocks: [
            { type: "reading", title: "Anzeige A", de: "Musikschule Klang\nGitarre, Klavier und Geige für Kinder und Erwachsene.\nProbestunde gratis! Tel. 0732 884411", es: "Escuela de música Klang: guitarra, piano y violín para niños y adultos. ¡Clase de prueba gratis!" },
            { type: "reading", title: "Anzeige B", de: "Zu verkaufen: Kinderfahrrad, rot, 6–8 Jahre, sehr gut, 40 Euro.\nAnruf bitte nach 17 Uhr: 0664 220033", es: "Se vende bicicleta infantil roja para 6–8 años, muy buena, 40 euros. Llamar después de las 17 h." },
            { type: "reading", title: "Anzeige C", de: "Café Mozart\nGroßes Frühstücksbuffet jeden Sonntag von 9 bis 13 Uhr.\nFür Kinder unter 6 Jahren kostenlos!", es: "Café Mozart: gran buffet de desayuno todos los domingos de 9 a 13 h. ¡Gratis para menores de 6 años!" },
            { type: "reading", title: "Anzeige D", de: "Suche Nachhilfe in Mathematik für meinen Sohn (14).\n2-mal pro Woche, am Nachmittag. Bezahlung: 15 Euro pro Stunde.\nFamilie Huber, huber.familie@mail.at", es: "Busco clases particulares de matemáticas para mi hijo (14). Dos veces por semana, por la tarde. Pago: 15 € por hora." },
            { type: "reading", title: "Anzeige E", de: "Stadtpark-Lauftreff\nJeden Mittwoch um 18.30 Uhr am Eingang Nord.\nFür Anfänger und Fortgeschrittene. Kosten: nichts!", es: "Grupo de correr del Stadtpark: todos los miércoles a las 18:30 en la entrada norte. Para principiantes y avanzados. Gratis." },
            { type: "reading", title: "Anzeige F", de: "Umzug? Wir helfen!\nTransporter mit Fahrer ab 35 Euro pro Stunde.\nwww.umzug-schnell.at", es: "¿Mudanza? ¡Te ayudamos! Furgoneta con conductor desde 35 € por hora." }
          ],
          exercises: [
            { type: "mc", q: "1. Sie möchten Gitarre lernen.", options: ["A", "B", "C", "D", "E", "F"], answer: 0, explain: "A: la escuela de música ofrece guitarra y una clase de prueba gratuita." },
            { type: "mc", q: "2. Sie ziehen nächste Woche in eine neue Wohnung und haben viele Möbel.", options: ["A", "B", "C", "D", "E", "F"], answer: 5, explain: "F: «Umzug» = mudanza; ofrecen furgoneta con conductor." },
            { type: "mc", q: "3. Sie wollen am Sonntag mit Ihrer Tochter (4 Jahre) frühstücken gehen.", options: ["A", "B", "C", "D", "E", "F"], answer: 2, explain: "C: buffet de desayuno los domingos y los niños menores de 6 años no pagan." },
            { type: "mc", q: "4. Sie möchten für Ihre Tochter (7 Jahre) ein Fahrrad kaufen. Es soll nicht teuer sein.", options: ["A", "B", "C", "D", "E", "F"], answer: 1, explain: "B: bicicleta infantil para 6–8 años por solo 40 euros." },
            { type: "mc", q: "5. Sie möchten abends mit anderen Leuten Sport machen und wollen nichts bezahlen.", options: ["A", "B", "C", "D", "E", "F"], answer: 4, explain: "E: quedada para correr el miércoles por la tarde-noche y «Kosten: nichts». D sobra." }
          ]
        },
        {
          title: "Aufgabe 2 – Drei Anzeigen: Ja oder Nein?",
          instructions: "Lesen Sie die Anzeigen und die Aufgaben 6 bis 11. Stimmt das? Kreuzen Sie JA oder NEIN an.<br><i>Lee los tres anuncios y decide para cada afirmación si es JA (verdadera) o NEIN (falsa).</i>",
          exercises: [
            { type: "tf", text: "Pizzeria Napoli – Wir liefern!\nMontag bis Sonntag von 11 bis 23 Uhr.\nLieferung gratis ab 15 Euro. Tel. 01 5551234", q: "6. Die Pizzeria liefert auch am Sonntag.", answer: true, explain: "JA: abre «Montag bis Sonntag», es decir, también el domingo." },
            { type: "tf", text: "Pizzeria Napoli – Wir liefern!\nMontag bis Sonntag von 11 bis 23 Uhr.\nLieferung gratis ab 15 Euro. Tel. 01 5551234", q: "7. Die Lieferung ist immer gratis.", answer: false, explain: "NEIN: es gratis solo a partir de 15 euros («ab 15 Euro»)." },
            { type: "tf", text: "Sprachcafé International\nJeden Freitag um 19 Uhr: Deutsch sprechen mit Muttersprachlern.\nAnmeldung nicht nötig. Eintritt 3 Euro, Getränke extra.", q: "8. Man muss sich für das Sprachcafé anmelden.", answer: false, explain: "NEIN: «Anmeldung nicht nötig» = no hace falta inscribirse." },
            { type: "tf", text: "Sprachcafé International\nJeden Freitag um 19 Uhr: Deutsch sprechen mit Muttersprachlern.\nAnmeldung nicht nötig. Eintritt 3 Euro, Getränke extra.", q: "9. Das Sprachcafé findet am Abend statt.", answer: true, explain: "JA: empieza a las 19 h, es decir, por la tarde-noche." },
            { type: "tf", text: "Zimmer frei in netter WG\nGroßes Zimmer (18 m²) in 3-Zimmer-Wohnung, 5 Minuten zur U-Bahn.\n320 Euro warm. Ab 1. Juni. Nur für Nichtraucher.", q: "10. Das Zimmer ist ab 1. Juni frei.", answer: true, explain: "JA: «Ab 1. Juni»." },
            { type: "tf", text: "Zimmer frei in netter WG\nGroßes Zimmer (18 m²) in 3-Zimmer-Wohnung, 5 Minuten zur U-Bahn.\n320 Euro warm. Ab 1. Juni. Nur für Nichtraucher.", q: "11. In der WG dürfen alle rauchen.", answer: false, explain: "NEIN: «nur für Nichtraucher» = solo para no fumadores." }
          ]
        },
        {
          title: "Aufgabe 3 – Kurze Schilder und Notizen",
          instructions: "Lesen Sie die kurzen Texte 12 bis 16. Wo steht der Text? Wählen Sie das passende Bild. Beschreibung der Bilder: A = Bibliothek, B = Schwimmbad, C = Supermarkt, D = Bahnhof, E = Arztpraxis, F = Schule.<br><i>Lee cada texto breve y decide dónde puede estar. Las imágenes del examen real aquí se describen con palabras: A = biblioteca, B = piscina, C = supermercado, D = estación, E = consulta médica, F = escuela. Una opción sobra.</i>",
          exercises: [
            { type: "mc", text: "Bitte leise sein!\nHier lernen und lesen viele Leute.", q: "12. Wo steht der Text?", options: ["A (Bibliothek)", "B (Schwimmbad)", "C (Supermarkt)", "D (Bahnhof)", "E (Arztpraxis)", "F (Schule)"], answer: 0, explain: "A: en una biblioteca hay que guardar silencio porque la gente estudia y lee." },
            { type: "mc", text: "Nur für Kunden mit Termin.\nBitte warten Sie im Wartezimmer.", q: "13. Wo steht der Text?", options: ["A (Bibliothek)", "B (Schwimmbad)", "C (Supermarkt)", "D (Bahnhof)", "E (Arztpraxis)", "F (Schule)"], answer: 4, explain: "E: «Termin» (cita) y «Wartezimmer» (sala de espera) son típicos de una consulta médica." },
            { type: "mc", text: "Zug nach Salzburg: Gleis 3, Abfahrt 10.14 Uhr.\nBitte Zurückbleiben!", q: "14. Wo steht der Text?", options: ["A (Bibliothek)", "B (Schwimmbad)", "C (Supermarkt)", "D (Bahnhof)", "E (Arztpraxis)", "F (Schule)"], answer: 3, explain: "D: «Gleis» (vía), «Abfahrt» (salida) y «Zug» (tren) indican una estación." },
            { type: "mc", text: "Angebot der Woche:\nMilch 0,99 €, Eier 1,49 €, Brot 1,29 €", q: "15. Wo steht der Text?", options: ["A (Bibliothek)", "B (Schwimmbad)", "C (Supermarkt)", "D (Bahnhof)", "E (Arztpraxis)", "F (Schule)"], answer: 2, explain: "C: ofertas de leche, huevos y pan: un supermercado." },
            { type: "mc", text: "Duschen vor dem Schwimmen ist Pflicht!\nKein Essen im Wasser.", q: "16. Wo steht der Text?", options: ["A (Bibliothek)", "B (Schwimmbad)", "C (Supermarkt)", "D (Bahnhof)", "E (Arztpraxis)", "F (Schule)"], answer: 1, explain: "B: «Schwimmen» y «Wasser» indican una piscina. F sobra." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 10,
      description: "3 tareas, 15 ítems: asignar textos a fotos (descritas con palabras), completar un bloc de notas a partir de un mensaje y entender cinco personas entrevistadas. En el examen real oyes la tarea 1 y la 3 una vez y la 2 dos veces.",
      parts: [
        {
          title: "Aufgabe 1 – Kurze Texte und Bilder",
          instructions: "Sie hören fünf kurze Texte. Sie hören jeden Text einmal. Welches Bild passt? Beschreibung: A = ein Mann mit einem Regenschirm im Regen, B = eine Frau am Fahrkartenautomaten, C = Kinder auf dem Spielplatz, D = ein Kellner mit zwei Tellern, E = eine Frau am Computer im Büro, F = ein Hund im Park.<br><i>Escucha cinco textos cortos (una sola vez) y elige la imagen que corresponde. Imágenes: A = hombre con paraguas bajo la lluvia, B = mujer en una máquina de billetes, C = niños en el parque infantil, D = camarero con dos platos, E = mujer en el ordenador en la oficina, F = perro en el parque. Una sobra.</i>",
          exercises: [
            { type: "mc", audio: "Heute Nachmittag regnet es in ganz Österreich. Nehmen Sie bitte einen Regenschirm mit.", q: "1. Welches Bild passt?", options: ["A", "B", "C", "D", "E", "F"], answer: 0, explain: "A: el texto es la previsión del tiempo; llueve y recomiendan llevar paraguas (Regenschirm)." },
            { type: "mc", audio: "Eine Fahrkarte nach Graz, bitte. Ich möchte mit der Karte bezahlen. Wo muss ich hier drücken?", q: "2. Welches Bild passt?", options: ["A", "B", "C", "D", "E", "F"], answer: 1, explain: "B: «Fahrkarte» (billete) y «Wo muss ich hier drücken?» sugieren una máquina expendedora." },
            { type: "mc", audio: "Bitte schön, zweimal Schnitzel mit Pommes. Guten Appetit! Möchten Sie noch etwas trinken?", q: "3. Welches Bild passt?", options: ["A", "B", "C", "D", "E", "F"], answer: 3, explain: "D: un camarero sirve dos platos de «Schnitzel mit Pommes» y pregunta por bebidas." },
            { type: "mc", audio: "Kinder, kommt bitte! Wir gehen nach Hause. Es ist schon sechs Uhr, und ihr müsst noch essen.", q: "4. Welches Bild passt?", options: ["A", "B", "C", "D", "E", "F"], answer: 2, explain: "C: un adulto llama a los niños (Kinder) para volver a casa; se entiende que están jugando fuera." },
            { type: "mc", audio: "Mein Computer geht nicht. Ich kann den Brief nicht schreiben. Können Sie mir bitte helfen? Der Chef braucht ihn bis zwölf Uhr.", q: "5. Welches Bild passt?", options: ["A", "B", "C", "D", "E", "F"], answer: 4, explain: "E: problema con el ordenador y una carta que necesita el jefe (Chef): ambiente de oficina. F sobra." }
          ]
        },
        {
          title: "Aufgabe 2 – Eine Nachricht und ein Notizblatt",
          instructions: "Sie hören eine Nachricht auf dem Anrufbeantworter. Sie hören sie zweimal. Ergänzen Sie das Notizblatt: Schreiben Sie Stichwörter oder Zahlen.<br><i>Escucha un mensaje (dos veces) y completa el bloc de notas con palabras clave o números.</i>",
          exercises: [
            { type: "fill", audio: "Hallo Michael, hier ist Julia. Ich schreibe dir wegen des Ausflugs am Samstag. Wir treffen uns um halb neun am Hauptbahnhof, bei der Information. Wir fahren nach Salzburg, die Fahrt dauert zwei Stunden. Bring bitte etwas zum Essen mit. Die Fahrkarte kostet 18 Euro. Ruf mich an, wenn du Fragen hast, meine Nummer ist 0680 778899. Bis Samstag!", q: "Notizblatt von Michael\nTag: ___", answers: ["Samstag", "am Samstag"], explain: "Julia habla de la excursión «am Samstag»." },
            { type: "fill", audio: "Hallo Michael, hier ist Julia. Ich schreibe dir wegen des Ausflugs am Samstag. Wir treffen uns um halb neun am Hauptbahnhof, bei der Information. Wir fahren nach Salzburg, die Fahrt dauert zwei Stunden. Bring bitte etwas zum Essen mit. Die Fahrkarte kostet 18 Euro. Ruf mich an, wenn du Fragen hast, meine Nummer ist 0680 778899. Bis Samstag!", q: "Treffpunkt: ___", answers: ["Hauptbahnhof", "am Hauptbahnhof", "Information", "Hauptbahnhof Information", "Hauptbahnhof, Information", "Information am Hauptbahnhof"], explain: "Quedan «am Hauptbahnhof, bei der Information»." },
            { type: "fill", audio: "Hallo Michael, hier ist Julia. Ich schreibe dir wegen des Ausflugs am Samstag. Wir treffen uns um halb neun am Hauptbahnhof, bei der Information. Wir fahren nach Salzburg, die Fahrt dauert zwei Stunden. Bring bitte etwas zum Essen mit. Die Fahrkarte kostet 18 Euro. Ruf mich an, wenn du Fragen hast, meine Nummer ist 0680 778899. Bis Samstag!", q: "Uhrzeit: ___", answers: ["8.30", "8:30", "8.30 Uhr", "8:30 Uhr", "halb neun", "20.30"], explain: "«halb neun» = 8:30 (media hora antes de las nueve), no las 9:30." },
            { type: "fill", audio: "Hallo Michael, hier ist Julia. Ich schreibe dir wegen des Ausflugs am Samstag. Wir treffen uns um halb neun am Hauptbahnhof, bei der Information. Wir fahren nach Salzburg, die Fahrt dauert zwei Stunden. Bring bitte etwas zum Essen mit. Die Fahrkarte kostet 18 Euro. Ruf mich an, wenn du Fragen hast, meine Nummer ist 0680 778899. Bis Samstag!", q: "Fahrkarte kostet: ___ Euro", answers: ["18", "achtzehn", "18 Euro"], explain: "«Die Fahrkarte kostet 18 Euro». Cuidado: achtzehn (18) ≠ achtzig (80)." },
            { type: "fill", audio: "Hallo Michael, hier ist Julia. Ich schreibe dir wegen des Ausflugs am Samstag. Wir treffen uns um halb neun am Hauptbahnhof, bei der Information. Wir fahren nach Salzburg, die Fahrt dauert zwei Stunden. Bring bitte etwas zum Essen mit. Die Fahrkarte kostet 18 Euro. Ruf mich an, wenn du Fragen hast, meine Nummer ist 0680 778899. Bis Samstag!", q: "Mitbringen: etwas zum ___", answers: ["Essen"], explain: "«Bring bitte etwas zum Essen mit»: hay que llevar algo de comer." }
          ]
        },
        {
          title: "Aufgabe 3 – Fünf Personen werden befragt",
          instructions: "Eine Reporterin fragt fünf Personen auf der Straße: „Was machen Sie am liebsten am Wochenende?“ Sie hören jeden Text einmal. Kreuzen Sie a, b oder c an.<br><i>Una reportera pregunta a cinco personas qué hacen preferentemente el fin de semana. Escucha cada respuesta una vez y marca la correcta.</i>",
          exercises: [
            { type: "mc", lines: [{ s: "Reporterin", de: "Was machen Sie am liebsten am Wochenende?" }, { s: "Frau", de: "Ich schlafe lange und frühstücke in Ruhe. Am Nachmittag besuche ich meine Eltern." }], q: "11. Was macht die Frau am Nachmittag?", options: ["Sie schläft.", "Sie besucht ihre Eltern.", "Sie arbeitet."], answer: 1, explain: "Dormir y desayunar es por la mañana; por la tarde visita a sus padres («besuche ich meine Eltern»)." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Was machen Sie am liebsten am Wochenende?" }, { s: "Mann", de: "Ich fahre Rad. Im Sommer fahre ich fast jeden Sonntag an den See." }], q: "12. Wohin fährt der Mann im Sommer?", options: ["In die Berge", "An den See", "Nach Hause"], answer: 1, explain: "Va en bici «an den See» (al lago) casi todos los domingos de verano." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Was machen Sie am liebsten am Wochenende?" }, { s: "Studentin", de: "Ich lerne leider viel, ich habe bald eine Prüfung. Aber am Abend koche ich mit Freunden." }], q: "13. Was macht die Studentin am Abend?", options: ["Sie lernt.", "Sie geht ins Kino.", "Sie kocht mit Freunden."], answer: 2, explain: "Estudia durante el día, pero por la tarde-noche cocina con amigos («am Abend koche ich mit Freunden»)." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Was machen Sie am liebsten am Wochenende?" }, { s: "Mann", de: "Ich habe zwei kleine Kinder. Wir gehen auf den Spielplatz oder wir bleiben zu Hause und spielen." }], q: "14. Was macht der Mann mit seinen Kindern?", options: ["Sie gehen ins Kino.", "Sie spielen.", "Sie kochen."], answer: 1, explain: "Van al parque o juegan en casa; «spielen» (jugar) es la actividad." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Was machen Sie am liebsten am Wochenende?" }, { s: "Frau", de: "Ich gehe gern ins Museum. Am Sonntag ist der Eintritt bei uns frei, das finde ich toll." }], q: "15. Warum geht die Frau am Sonntag ins Museum?", options: ["Der Eintritt ist frei.", "Sie hat Geburtstag.", "Das Museum ist neu."], answer: 0, explain: "«Der Eintritt ist frei» = la entrada es gratuita el domingo." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 20,
      description: "2 tareas: rellenar un formulario con unos 8–10 datos (5 puntos) y escribir un correo breve de unas 30 palabras contestando tres preguntas (10 puntos). Aquí practicas el formulario y dos correos.",
      parts: [
        {
          title: "Aufgabe 1 – Ein Formular ausfüllen",
          instructions: "Sie möchten eine Bibliothekskarte bekommen. Ergänzen Sie das Formular mit Ihren Informationen. Hier sind die Informationen über Elena Costa.<br><i>Quieres sacarte el carné de la biblioteca. Completa el formulario con los datos de Elena Costa.</i>",
          exercises: [
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Bibliothek Linz – Anmeldung\nNachname: ___", answers: ["Costa"], explain: "El apellido es Costa; Elena es el nombre." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Geburtsdatum: ___", answers: ["12.09.1992", "12.9.1992", "12. September 1992", "12.09.92", "12. 9. 1992", "12 September 1992"], explain: "«wurde am 12. September 1992 geboren»: fecha de nacimiento 12.09.1992." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Geburtsort: ___", answers: ["Porto"], explain: "Nació en Porto («in Porto geboren»); el lugar de residencia es Linz." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Staatsangehörigkeit: ___", answers: ["portugiesisch", "Portugiesin", "Portugal", "portugiesin", "Portugiese"], explain: "«Sie ist Portugiesin»: nacionalidad portuguesa. En un formulario vale «portugiesisch»." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Adresse (Straße, Hausnummer): ___", answers: ["Landstraße 45", "Landstrasse 45"], explain: "La dirección es «Landstraße 45»; 4020 es el código postal (PLZ)." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "PLZ: ___", answers: ["4020"], explain: "PLZ = Postleitzahl (código postal): 4020." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Beruf: ___", answers: ["Zahnärztin", "Zahnaerztin", "Zahnarzt"], explain: "«arbeitet als Zahnärztin»: profesión dentista." },
            { type: "fill", text: "Elena Costa wurde am 12. September 1992 in Porto geboren. Sie ist Portugiesin und wohnt in Linz, Landstraße 45, PLZ 4020. Sie arbeitet als Zahnärztin. Ihre Telefonnummer ist 0732 665544. Sie ist verheiratet und hat zwei Kinder.", q: "Familienstand (ledig / verheiratet): ___", answers: ["verheiratet"], explain: "Familienstand = estado civil: «verheiratet» (casada)." }
          ]
        },
        {
          title: "Aufgabe 2 – Eine E-Mail beantworten",
          instructions: "Sie bekommen eine E-Mail. Antworten Sie in ca. 30 Wörtern auf alle drei Fragen. Vergessen Sie Anrede und Gruß nicht.<br><i>Recibes un correo. Responde en unas 30 palabras a las tres preguntas, con saludo y despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Liebe Marta,\nich komme im Sommer nach Wien und möchte dich besuchen! Wo wohnst du genau? Wann hast du Zeit? Und was können wir zusammen machen?\nBis bald, Katharina\n\n(Katharina viene a verte en verano. Responde: dónde vives, cuándo tienes tiempo y qué podéis hacer juntas.)",
              minWords: 25,
              checklist: [
                { label: "Anrede (Liebe Katharina / Hallo Katharina)", keywords: ["liebe", "hallo", "hi"] },
                { label: "Wo Sie wohnen", keywords: ["wohne", "straße", "strasse", "stadt", "bezirk", "wien", "zentrum"] },
                { label: "Wann Sie Zeit haben", keywords: ["zeit", "juli", "august", "juni", "wochenende", "samstag", "sonntag", "woche"] },
                { label: "Was Sie zusammen machen können", keywords: ["machen", "gehen", "besuchen", "museum", "kino", "essen", "park", "stadt", "wandern"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis bald", "tschüss", "tschuess"] }
              ],
              model: "Liebe Katharina,\nich freue mich! Ich wohne im 5. Bezirk, in der Margaretenstraße. Im August habe ich viel Zeit. Wir können ins Museum gehen und im Park spazieren.\nBis bald\nMarta"
            },
            {
              type: "write",
              prompt: "Lieber Paul,\nich suche ein Geschenk für Opa, er wird 70! Was schenkst du ihm? Kannst du am Samstag mit mir einkaufen gehen? Wann treffen wir uns?\nLG Jana\n\n(Jana busca un regalo para el abuelo. Responde: qué le regalas, si puedes ir de compras el sábado y cuándo quedáis.)",
              minWords: 25,
              checklist: [
                { label: "Anrede (Liebe Jana / Hallo Jana)", keywords: ["liebe", "hallo", "hi"] },
                { label: "Was Sie schenken", keywords: ["schenke", "buch", "geschenk", "blumen", "schal", "wein", "kuchen"] },
                { label: "Ob Sie am Samstag einkaufen gehen können", keywords: ["samstag", "kann", "leider", "gern", "gerne", "einkaufen"] },
                { label: "Wann Sie sich treffen", keywords: ["uhr", "treffen", "um", "vormittag", "nachmittag"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis", "lg", "tschüss", "tschuess"] }
              ],
              model: "Liebe Jana,\nich schenke Opa ein Buch über Wien. Am Samstag kann ich gern mit dir einkaufen gehen. Wir treffen uns um 10 Uhr vor dem Kaufhaus.\nViele Grüße\nPaul"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 10,
      description: "3 tareas: presentarte (eliges 4 de 6 temas), describir una imagen (las imágenes se describen con palabras) y resolver una situación de rol. En el examen real hablas con el examinador; aquí te grabas o hablas en voz alta y comparas con el modelo.",
      parts: [
        {
          title: "Aufgabe 1 – Sich vorstellen",
          instructions: "Stellen Sie sich vor. Wählen Sie vier Themen: Name, Alter, Wohnort, Herkunft, Familie, Beruf oder Hobbys.<br><i>Preséntate eligiendo cuatro de los seis temas: nombre, edad, lugar de residencia, origen, familia, profesión o aficiones.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor. Sprechen Sie mindestens über vier Themen. (Preséntate: elige 4 temas, al menos 5–6 frases.)",
              checklist: [
                { label: "Name und/oder Alter", keywords: ["heiße", "heisse", "name", "jahre", "alt"] },
                { label: "Herkunft / Wohnort", keywords: ["komme", "wohne", "aus", "in"] },
                { label: "Familie", keywords: ["familie", "bruder", "schwester", "kinder", "mutter", "vater", "verheiratet", "eltern", "mann", "frau"] },
                { label: "Beruf / Hobbys", keywords: ["beruf", "arbeite", "student", "hobby", "gern", "gerne"] }
              ],
              model: "Ich heiße Marta Sanz und bin 31 Jahre alt. Ich komme aus Valencia in Spanien, aber jetzt wohne ich in Graz. Ich bin verheiratet und habe eine Tochter, sie ist drei Jahre alt. Ich arbeite als Lehrerin. In meiner Freizeit tanze ich gern und ich mache Yoga."
            },
            {
              type: "speak",
              prompt: "Zweite Variante: Wählen Sie vier andere Themen als eben und stellen Sie sich noch einmal vor. (Segunda variante: elige otros cuatro temas distintos y preséntate de nuevo.)",
              checklist: [
                { label: "Mindestens vier Themen", keywords: ["heiße", "jahre", "komme", "wohne", "familie", "beruf", "arbeite", "hobby", "gern"] },
                { label: "Ganze Sätze mit Verb", keywords: ["bin", "habe", "wohne", "komme", "arbeite", "mache", "spiele"] }
              ],
              model: "Mein Name ist Marta. Ich wohne seit zwei Jahren in Graz, in einer kleinen Wohnung. Meine Familie lebt in Spanien: meine Eltern und mein Bruder. Ich habe viele Hobbys, zum Beispiel Lesen, Tanzen und Radfahren."
            },
            {
              type: "speak",
              prompt: "Der Prüfer fragt nach: „Wie ist Ihre Adresse? Wie ist Ihre Telefonnummer? Was machen Sie am Wochenende?“ Antworten Sie. (Responde a las tres preguntas.)",
              checklist: [
                { label: "Adresse", keywords: ["straße", "strasse", "gasse", "wohne", "platz", "weg"] },
                { label: "Telefonnummer", keywords: ["nummer", "telefon", "handy", "null"] },
                { label: "Wochenende", keywords: ["wochenende", "samstag", "sonntag", "gern", "mache", "gehe"] }
              ],
              model: "Ich wohne in der Annenstraße 12. Meine Telefonnummer ist null – sechs – sechs – null, zwei – drei – vier – fünf – sechs. Am Wochenende gehe ich gern spazieren und treffe Freunde."
            }
          ]
        },
        {
          title: "Aufgabe 2 – Ein Bild beschreiben",
          instructions: "Sie wählen ein Bild und beantworten Fragen: Was sehen Sie? Wie viele Personen sind auf dem Bild? Wo sind sie? Was machen sie?<br><i>Eliges una imagen (aquí descrita con palabras) y contestas: qué ves, cuántas personas hay, dónde están y qué hacen.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Bild 1: Eine Familie (Vater, Mutter und zwei Kinder) sitzt an einem Tisch in der Küche und frühstückt. Auf dem Tisch stehen Brot, Marmelade und Saft. Beschreiben Sie das Bild. (Describe la imagen: qué ves, cuántas personas, dónde están, qué hacen.)",
              checklist: [
                { label: "Was Sie sehen (Tisch, Frühstück, Essen)", keywords: ["tisch", "frühstück", "fruehstueck", "brot", "saft", "marmelade", "essen"] },
                { label: "Wie viele Personen", keywords: ["vier", "personen", "familie", "kinder"] },
                { label: "Wo", keywords: ["küche", "kueche", "zu hause", "wohnung"] },
                { label: "Was sie machen", keywords: ["frühstücken", "fruehstuecken", "essen", "trinken", "sitzen", "sprechen"] }
              ],
              model: "Ich sehe eine Familie. Das sind vier Personen: der Vater, die Mutter und zwei Kinder. Sie sind in der Küche und sitzen am Tisch. Sie frühstücken. Auf dem Tisch sind Brot, Marmelade und Saft. Sie sind glücklich."
            },
            {
              type: "speak",
              prompt: "Bild 2: Zwei junge Männer stehen an einer Bushaltestelle. Es regnet. Einer hat einen Regenschirm, der andere schaut auf sein Handy. Im Hintergrund fährt ein Bus. Beschreiben Sie das Bild. (Describe la imagen.)",
              checklist: [
                { label: "Wo", keywords: ["haltestelle", "bushaltestelle", "bus", "straße", "strasse"] },
                { label: "Wie viele Personen", keywords: ["zwei", "männer", "maenner", "personen"] },
                { label: "Wetter", keywords: ["regnet", "regen", "wetter", "nass"] },
                { label: "Was sie machen", keywords: ["warten", "handy", "regenschirm", "schaut", "schauen", "stehen"] }
              ],
              model: "Ich sehe zwei junge Männer. Sie stehen an der Bushaltestelle. Es regnet. Ein Mann hat einen Regenschirm, der andere schaut auf sein Handy. Sie warten auf den Bus. Im Hintergrund kommt ein Bus."
            },
            {
              type: "speak",
              prompt: "Bild 3: Eine Frau steht in einem Supermarkt vor dem Obst. Sie hat einen Einkaufswagen und eine Liste in der Hand. Eine Verkäuferin hilft ihr. Beschreiben Sie das Bild. (Describe la imagen.)",
              checklist: [
                { label: "Wo", keywords: ["supermarkt", "geschäft", "geschaeft", "obst"] },
                { label: "Wie viele Personen", keywords: ["zwei", "frau", "verkäuferin", "verkaeuferin"] },
                { label: "Was sie machen", keywords: ["einkaufen", "kauft", "hilft", "liste", "einkaufswagen", "sucht", "obst"] }
              ],
              model: "Ich sehe zwei Frauen im Supermarkt. Eine Frau kauft Obst. Sie hat einen Einkaufswagen und eine Liste. Die andere Frau ist die Verkäuferin und hilft ihr."
            }
          ]
        },
        {
          title: "Aufgabe 3 – Eine Situation lösen",
          instructions: "Sie bekommen eine Situation und sprechen mit dem Prüfer. Bitten Sie um etwas, fragen Sie oder antworten Sie.<br><i>Recibes una situación de la vida diaria. Hablas con el examinador: pides algo, preguntas o respondes.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Situation: Sie sind in einem Café und möchten etwas bestellen. Bestellen Sie ein Getränk und ein Stück Kuchen und fragen Sie nach dem Preis. (Estás en un café: pide una bebida y un trozo de tarta y pregunta el precio.)",
              checklist: [
                { label: "Bestellung (ich möchte / ich hätte gern)", keywords: ["möchte", "moechte", "hätte", "haette", "bitte", "nehme"] },
                { label: "Getränk und Kuchen", keywords: ["kaffee", "tee", "wasser", "saft", "kuchen", "torte"] },
                { label: "Frage nach dem Preis", keywords: ["kostet", "kosten", "preis", "zahlen", "macht"] }
              ],
              model: "Guten Tag, ich möchte einen Kaffee und ein Stück Apfelkuchen, bitte. Was kostet das zusammen?"
            },
            {
              type: "speak",
              prompt: "Situation: Sie sind neu in der Stadt und suchen die Post. Fragen Sie einen Passanten nach dem Weg. (Eres nuevo en la ciudad y buscas correos: pregunta el camino.)",
              checklist: [
                { label: "Höfliche Anrede", keywords: ["entschuldigung", "bitte", "guten tag"] },
                { label: "Frage nach der Post / dem Weg", keywords: ["post", "wo ist", "weg", "wie komme", "finde"] },
                { label: "Danken", keywords: ["danke", "dank"] }
              ],
              model: "Entschuldigung, wo ist hier die Post? Ich bin neu in der Stadt. – Ah, geradeaus und dann rechts. Vielen Dank!"
            },
            {
              type: "speak",
              prompt: "Situation: Ein Freund lädt Sie zu einer Party am Freitagabend ein, aber Sie haben keine Zeit. Sagen Sie ab und machen Sie einen anderen Vorschlag. (Un amigo te invita a una fiesta el viernes pero no puedes. Rechaza y propón otra cosa.)",
              checklist: [
                { label: "Absage (leider kann ich nicht)", keywords: ["leider", "kann", "nicht", "keine zeit"] },
                { label: "Grund", keywords: ["arbeit", "arbeite", "termin", "familie", "krank", "muss"] },
                { label: "Anderer Vorschlag", keywords: ["samstag", "sonntag", "stattdessen", "wollen wir", "wie wäre", "wie waere", "können wir"] }
              ],
              model: "Danke für die Einladung, aber am Freitag kann ich leider nicht kommen. Ich muss arbeiten. Wie wäre es am Samstag? Wollen wir zusammen ins Kino gehen?"
            },
            {
              type: "speak",
              prompt: "Situation: Sie sind im Supermarkt und finden die Milch nicht. Fragen Sie einen Mitarbeiter und fragen Sie auch, wann der Supermarkt schließt. (Estás en el supermercado y no encuentras la leche: pregunta a un empleado y pregunta a qué hora cierra.)",
              checklist: [
                { label: "Höfliche Anrede", keywords: ["entschuldigung", "bitte", "guten tag"] },
                { label: "Frage nach der Milch", keywords: ["milch", "wo ist", "wo finde", "wo gibt"] },
                { label: "Frage nach der Schließzeit", keywords: ["schließt", "schliesst", "geschlossen", "wann", "uhr", "öffnungszeit", "offen"] }
              ],
              model: "Entschuldigung, wo finde ich die Milch? – Ah, danke. Und bis wann ist der Supermarkt heute offen? Wann schließt er?"
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO telc Deutsch A2 (Start Deutsch 2) — contenido original
// ===================================================================
COURSE.exams.push({
  id: "exam-a2-telc",
  code: "A2",
  provider: "telc",
  order: 2,
  title: "Simulacro de examen A2 (formato telc Deutsch A2)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales de telc son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura de telc Deutsch A2. El examen real tiene una parte escrita y una oral: Hören (escuchar, 3 partes, unos 20 min), Lesen (leer, 3 partes) y Schreiben (escribir, 2 partes) —Lesen y Schreiben se hacen seguidos en 50 min— y Sprechen (hablar, 3 partes, unos 15 min, normalmente con otro candidato y sin tiempo de preparación). La versión actual de telc Deutsch A2 ya no incluye el módulo «Sprachbausteine» (ejercicios de gramática y vocabulario) que tenía la versión anterior. Puntuación oficial: 60 puntos (15 por cada una de las cuatro destrezas); se aprueba con 36 puntos (60 %), con un mínimo en la parte escrita y en la oral. En la app apruebas cada módulo con un 60 %. Antes de presentarte, haz el Übungstest oficial gratuito de telc (enlaces abajo) y, cuando te salga bien, inscríbete en un centro examinador telc.",
  requires: "a2-2",
  officialName: "telc Deutsch A2",
  officialUrl: "https://www.telc.net/pruefungsteilnehmende/sprachpruefungen/pruefungen/detail/telc-deutsch-a2.html",
  extraLinks: [
    { label: "Übungstest oficial telc Deutsch A2 con audios (ZIP)", url: "https://www.telc.net/fileadmin/user_upload/mock_exams/Deutsch/telc_deutsch_a2_01.zip" },
    { label: "telc: materiales de preparación gratuitos", url: "https://www.telc.net/en/teaching-materials/free-downloads/" },
    { label: "telc: buscar centro examinador e inscribirse", url: "https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 30,
      description: "3 partes, 15 ítems: un directorio de grandes almacenes (a, b o c), un texto informativo (richtig/falsch) y anuncios con situaciones (una situación puede no tener anuncio). En telc, Lesen y Schreiben se hacen seguidos en 50 minutos.",
      parts: [
        {
          title: "Teil 1 – Ein Kaufhaus-Wegweiser",
          instructions: "Lesen Sie den Wegweiser vom Kaufhaus Merkur und die Aufgaben 1 bis 5. In welchem Stockwerk finden Sie das? Kreuzen Sie a, b oder c an.<br><i>Lee el directorio de los grandes almacenes y decide en qué planta encuentras cada cosa. La opción c es «otra planta».</i>",
          blocks: [
            { type: "reading", title: "Kaufhaus Merkur – Wegweiser", de: "Untergeschoss: Lebensmittel, Haushaltswaren, Geschirr\nErdgeschoss: Parfüm, Schmuck, Zeitschriften, Information, Café\n1. Stock: Damenmode, Schuhe, Taschen\n2. Stock: Herrenmode, Sportartikel, Koffer\n3. Stock: Möbel, Lampen, Teppiche\n4. Stock: Computer, Handys, Bücher, Spielwaren", es: "Sótano: alimentación, menaje, vajilla. Planta baja: perfumería, joyas, revistas, información, cafetería. 1.ª: moda de mujer, zapatos, bolsos. 2.ª: moda de hombre, artículos de deporte, maletas. 3.ª: muebles, lámparas, alfombras. 4.ª: ordenadores, móviles, libros, juguetes." }
          ],
          exercises: [
            { type: "mc", q: "1. Sie suchen eine Handtasche für Ihre Frau.", options: ["a) im Erdgeschoss", "b) im 1. Stock", "c) in einem anderen Stockwerk"], answer: 1, explain: "b): «Taschen» están en la 1.ª planta (1. Stock), junto a la moda de mujer." },
            { type: "mc", q: "2. Sie möchten einen Kaffee trinken.", options: ["a) im Erdgeschoss", "b) im 2. Stock", "c) in einem anderen Stockwerk"], answer: 0, explain: "a): el Café está en la planta baja (Erdgeschoss)." },
            { type: "mc", q: "3. Sie brauchen eine neue Lampe für das Wohnzimmer.", options: ["a) im 2. Stock", "b) im 4. Stock", "c) in einem anderen Stockwerk"], answer: 2, explain: "c): las lámparas (Lampen) están en la 3.ª planta, que no aparece ni en a) ni en b)." },
            { type: "mc", q: "4. Sie wollen einen Laptop kaufen.", options: ["a) im 4. Stock", "b) im 3. Stock", "c) in einem anderen Stockwerk"], answer: 0, explain: "a): «Computer» están en la 4.ª planta." },
            { type: "mc", q: "5. Sie suchen Joghurt und Brot.", options: ["a) im Untergeschoss", "b) im Erdgeschoss", "c) in einem anderen Stockwerk"], answer: 0, explain: "a): «Lebensmittel» (alimentos) están en el sótano (Untergeschoss)." }
          ]
        },
        {
          title: "Teil 2 – Ein Informationstext",
          instructions: "Lesen Sie den Text und die Aufgaben 6 bis 10. Sind die Aussagen richtig oder falsch?<br><i>Lee el texto y decide si cada afirmación es richtig o falsch.</i>",
          blocks: [
            { type: "reading", title: "Neu in unserer Stadt: Das Lastenrad zum Ausleihen", de: "Seit April kann man in Grünstadt ein Lastenrad ausleihen. Ein Lastenrad ist ein Fahrrad mit einer großen Kiste vorne. Man kann damit Einkäufe, Pflanzen oder sogar kleine Kinder transportieren.\nDie Räder stehen an fünf Stationen in der Stadt, zum Beispiel am Bahnhof und vor dem Rathaus. Man muss sich zuerst im Internet anmelden. Dann bekommt man eine Karte und kann das Rad Tag und Nacht benutzen.\nDie ersten zwei Stunden sind gratis, danach kostet es einen Euro pro Stunde. Wenn man das Rad länger als einen Tag braucht, muss man vorher anrufen. Die Stadt möchte mit dem Angebot weniger Autos in der Innenstadt haben.", es: "Desde abril se puede alquilar una bicicleta de carga en Grünstadt: bici con una gran caja delante, para compras, plantas o niños pequeños. Hay cinco estaciones, p. ej. en la estación y ante el ayuntamiento. Hay que registrarse antes por internet y recibes una tarjeta; se puede usar de día y de noche. Las dos primeras horas son gratis; después, 1 € por hora. Si se necesita más de un día, hay que llamar antes. La ciudad quiere menos coches en el centro." }
          ],
          exercises: [
            { type: "tf", q: "6. Das Angebot gibt es schon seit dem Winter.", answer: false, explain: "Falsch: el servicio existe «seit April», no desde el invierno." },
            { type: "tf", q: "7. Mit einem Lastenrad kann man auch Kinder transportieren.", answer: true, explain: "Richtig: «sogar kleine Kinder»." },
            { type: "tf", q: "8. Man muss sich vor der ersten Fahrt im Internet anmelden.", answer: true, explain: "Richtig: «Man muss sich zuerst im Internet anmelden»." },
            { type: "tf", q: "9. Die Benutzung kostet von der ersten Minute an einen Euro pro Stunde.", answer: false, explain: "Falsch: «Die ersten zwei Stunden sind gratis»; solo después se paga 1 € por hora." },
            { type: "tf", q: "10. Die Stadt möchte, dass mehr Autos in die Innenstadt fahren.", answer: false, explain: "Falsch: quiere lo contrario, menos coches en el centro («weniger Autos»)." }
          ]
        },
        {
          title: "Teil 3 – Anzeigen und Situationen",
          instructions: "Lesen Sie die Situationen 11 bis 15 und die Anzeigen a bis h. Welche Anzeige passt? Wenn keine Anzeige passt, markieren Sie x.<br><i>Elige para cada situación el anuncio (a–h) que encaja. Si ninguno sirve, marca x.</i>",
          blocks: [
            { type: "reading", title: "Anzeigen", de: "a) Tanzschule Rhythmus: Salsa für Anfänger, jeden Dienstag um 20 Uhr. Schnupperstunde kostenlos.\nb) Gebrauchte Möbel günstig: Sofa, Tisch und Regale. Abholung selbst. Tel. 0151 4433221\nc) Zahnärztin Dr. Fuchs: Neue Patienten willkommen! Termine auch am Samstagvormittag.\nd) Reisebüro Sonne: Last-Minute-Flüge nach Spanien, Italien und Griechenland ab 99 Euro.\ne) Hundesitter gesucht für zwei Wochen im August. Bezahlung: 10 Euro pro Tag.\nf) Computerhilfe: Wir reparieren Laptops und Handys in 24 Stunden. Auch zu Hause!\ng) Pizza-Express: Pizza, Nudeln und Salate bis an die Tür. Auch sonntags.\nh) Flohmarkt am See: jeden ersten Samstag im Monat, 8–14 Uhr. Stand: 5 Euro.", es: "a) Escuela de baile: salsa para principiantes, martes 20 h. b) Muebles usados baratos. c) Dentista: pacientes nuevos, citas también el sábado por la mañana. d) Agencia de viajes: vuelos de última hora desde 99 €. e) Se busca cuidador de perros 2 semanas en agosto. f) Reparación de portátiles y móviles en 24 h. g) Pizza a domicilio, también domingos. h) Mercadillo junto al lago: primer sábado del mes, puesto 5 €." }
          ],
          exercises: [
            { type: "mc", q: "11. Ihr Laptop ist kaputt und Sie brauchen ihn schnell wieder.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige passt)"], answer: 5, explain: "f): reparan portátiles en 24 horas, incluso en casa." },
            { type: "mc", q: "12. Sie möchten gern tanzen lernen und wollen erst einmal ausprobieren.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige passt)"], answer: 0, explain: "a): salsa para principiantes con una «Schnupperstunde kostenlos» (clase de prueba gratis)." },
            { type: "mc", q: "13. Sie wollen im Juli günstig nach Italien fliegen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige passt)"], answer: 3, explain: "d): vuelos baratos de última hora a Italia desde 99 euros." },
            { type: "mc", q: "14. Sie fahren im August in Urlaub und suchen jemanden für Ihre Katze.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige passt)"], answer: 8, explain: "x: la oferta e) es para un perro (Hund), no para un gato (Katze). Ninguna encaja." },
            { type: "mc", q: "15. Sie haben Zahnschmerzen, aber unter der Woche keine Zeit.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "x (keine Anzeige passt)"], answer: 2, explain: "c): la dentista da citas también el sábado por la mañana." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 20,
      description: "3 partes, 15 ítems: cinco mensajes de teléfono para completar notas (dos veces), cinco textos de radio (una vez) y una conversación con asignación a lugares (dos veces).",
      parts: [
        {
          title: "Teil 1 – Telefonnachrichten",
          instructions: "Sie hören fünf Nachrichten auf dem Anrufbeantworter. Sie hören jede Nachricht zweimal. Ergänzen Sie die Notizen.<br><i>Escucha cinco mensajes del contestador (dos veces cada uno) y completa las notas.</i>",
          exercises: [
            { type: "fill", audio: "Guten Tag, hier ist Hausmeister Schmid. Am Dienstag stellen wir von neun bis zwölf Uhr das Wasser ab, weil wir ein Rohr reparieren müssen. Bitte duschen Sie früher oder später. Danke und schönen Tag.", q: "1. Das Wasser ist abgestellt am ___ von 9 bis 12 Uhr.", answers: ["Dienstag", "am Dienstag"], explain: "El conserje avisa de que el martes cortan el agua para reparar una tubería." },
            { type: "fill", audio: "Hallo, hier ist die Sprachschule Lingua. Ihr Deutschkurs beginnt nicht am Montag, sondern erst am Donnerstag, dem 4. Mai. Der Unterricht ist von 18 bis 20 Uhr. Bis bald!", q: "2. Der Kurs beginnt am ___ Mai.", answers: ["4.", "4", "vierten", "4. Mai"], explain: "«nicht am Montag, sondern erst am Donnerstag, dem 4. Mai»: el curso empieza el jueves 4 de mayo." },
            { type: "fill", audio: "Hi Anna, Jan hier. Unser Treffen mit dem Chef ist heute nicht im Büro, sondern in Raum 204 im zweiten Stock. Es beginnt um 14 Uhr. Bring bitte deine Unterlagen mit. Bis gleich!", q: "3. Treffen im Raum ___", answers: ["204"], explain: "El encuentro es en la sala 204 (zweihundertvier) de la 2.ª planta." },
            { type: "fill", audio: "Hallo Liebling, hier ist Oma. Morgen ist doch das Fest bei Tante Rita. Kannst du bitte einen Kuchen mitbringen? Ich mache den Salat. Und vergiss nicht die Blumen für Rita. Bis morgen, Küsschen!", q: "4. Die Enkelin soll einen ___ mitbringen.", answers: ["Kuchen"], explain: "La abuela pide un pastel (Kuchen); ella misma hace la ensalada." },
            { type: "fill", audio: "Guten Tag, Frau Özdemir, hier ist die Autowerkstatt Kraus. Wir haben Ihr Auto repariert. Die Reparatur kostet 145 Euro. Sie können es ab morgen früh abholen. Wir haben ab sieben Uhr geöffnet.", q: "5. Die Reparatur kostet ___ Euro.", answers: ["145", "einhundertfünfundvierzig", "hundertfünfundvierzig", "hundertfuenfundvierzig"], explain: "«145 Euro» (hundertfünfundvierzig)." }
          ]
        },
        {
          title: "Teil 2 – Radiosendungen",
          instructions: "Sie hören fünf Meldungen im Radio. Sie hören jede Meldung einmal. Kreuzen Sie a, b oder c an.<br><i>Escucha cinco noticias de radio (una vez cada una) y marca la respuesta correcta.</i>",
          exercises: [
            { type: "mc", audio: "Und nun das Wetter für morgen: Im Norden regnet es den ganzen Tag, die Temperaturen liegen bei zwölf Grad. Im Süden scheint die Sonne, dort wird es bis zu zwanzig Grad warm.", q: "6. Wie ist das Wetter morgen im Süden?", options: ["a) Es regnet.", "b) Die Sonne scheint.", "c) Es ist kalt."], answer: 1, explain: "En el sur brilla el sol y hará hasta 20 grados; la lluvia es solo en el norte." },
            { type: "mc", audio: "Achtung, Autofahrer! Auf der Bundesstraße 12 ist wegen eines Unfalls eine Spur gesperrt. Sie sollten bis Hermsdorf mit einer halben Stunde Verspätung rechnen. Fahren Sie besser über die Landstraße.", q: "7. Was sollen die Autofahrer tun?", options: ["a) Sie sollen eine halbe Stunde warten.", "b) Sie sollen über die Landstraße fahren.", "c) Sie sollen die Autobahn nehmen."], answer: 1, explain: "Se recomienda «besser über die Landstraße» (mejor por la carretera local)." },
            { type: "mc", audio: "Am Wochenende findet in der Stadthalle wieder das Büchermarkt-Festival statt. Der Eintritt ist am Samstag frei, am Sonntag kostet er drei Euro. Kinder unter zwölf Jahren zahlen nie etwas.", q: "8. Wann kostet der Eintritt drei Euro?", options: ["a) Am Samstag", "b) Am Sonntag", "c) An beiden Tagen"], answer: 1, explain: "El sábado la entrada es gratis; el domingo cuesta tres euros." },
            { type: "mc", audio: "Hören Sie gut zu und gewinnen Sie! Wir verlosen heute zwei Karten für das Konzert von Clara Wiese am Freitag. Rufen Sie jetzt an unter 0800 123 456. Die Aktion endet um 18 Uhr.", q: "9. Was kann man gewinnen?", options: ["a) Konzertkarten", "b) Ein Buch", "c) Eine Reise"], answer: 0, explain: "«verlosen» = sortear; sortean dos entradas (Karten) para un concierto." },
            { type: "mc", audio: "Neues aus dem Rathaus: Ab dem ersten September ist das Parken in der Innenstadt nicht mehr kostenlos. Eine Stunde kostet 1,50 Euro. Anwohner mit Parkausweis zahlen nichts.", q: "10. Wer muss ab September nicht für das Parken zahlen?", options: ["a) Alle Autofahrer", "b) Touristen", "c) Anwohner mit Parkausweis"], answer: 2, explain: "Solo los vecinos con permiso de aparcamiento (Anwohner mit Parkausweis) no pagan." }
          ]
        },
        {
          title: "Teil 3 – Ein Gespräch",
          instructions: "Sie hören ein Gespräch zwischen Mia und Jonas. Wo sind die Personen jetzt? Sie hören das Gespräch zweimal. Wählen Sie für jede Person den passenden Ort a bis i. Jeden Ort können Sie nur einmal benutzen.<br><i>Escucha la conversación (dos veces). ¿Dónde está cada persona? Elige un lugar de a a i (cada uno solo una vez). Lugares: a) Bäckerei, b) Bank, c) Bibliothek, d) Schwimmbad, e) Park, f) Apotheke, g) Kino, h) Bahnhof, i) Schule.</i>",
          blocks: [
            { type: "audio", title: "Gespräch: Wo sind alle?", lines: [{ s: "Mia", de: "Wo sind denn alle? Das Haus ist so leer." }, { s: "Jonas", de: "Mama ist beim Einkaufen. Sie holt Brötchen in der Bäckerei an der Ecke." }, { s: "Mia", de: "Und Papa?" }, { s: "Jonas", de: "Papa ist zur Bank gegangen. Er braucht Geld für die Reise." }, { s: "Mia", de: "Und Oma?" }, { s: "Jonas", de: "Oma sitzt im Park. Die Sonne scheint und sie liest ihr Buch." }, { s: "Mia", de: "Und Tom?" }, { s: "Jonas", de: "Tom hat Schwimmtraining, im Schwimmbad, bis vier Uhr." }, { s: "Mia", de: "Und Lena?" }, { s: "Jonas", de: "Lena ist in der Apotheke. Sie hat eine Erkältung und braucht Tabletten." }] }
          ],
          exercises: [
            { type: "mc", q: "11. Wo ist Mama?", options: ["a) Bäckerei", "b) Bank", "c) Bibliothek", "d) Schwimmbad", "e) Park", "f) Apotheke", "g) Kino", "h) Bahnhof", "i) Schule"], answer: 0, explain: "Mama holt Brötchen en la panadería (Bäckerei)." },
            { type: "mc", q: "12. Wo ist Papa?", options: ["a) Bäckerei", "b) Bank", "c) Bibliothek", "d) Schwimmbad", "e) Park", "f) Apotheke", "g) Kino", "h) Bahnhof", "i) Schule"], answer: 1, explain: "Papa ha ido al banco: necesita dinero para el viaje." },
            { type: "mc", q: "13. Wo ist Oma?", options: ["a) Bäckerei", "b) Bank", "c) Bibliothek", "d) Schwimmbad", "e) Park", "f) Apotheke", "g) Kino", "h) Bahnhof", "i) Schule"], answer: 4, explain: "Oma está en el parque (Park), leyendo su libro. No confundas con la biblioteca: lee, pero al sol." },
            { type: "mc", q: "14. Wo ist Tom?", options: ["a) Bäckerei", "b) Bank", "c) Bibliothek", "d) Schwimmbad", "e) Park", "f) Apotheke", "g) Kino", "h) Bahnhof", "i) Schule"], answer: 3, explain: "Tom tiene entrenamiento de natación en la piscina (Schwimmbad)." },
            { type: "mc", q: "15. Wo ist Lena?", options: ["a) Bäckerei", "b) Bank", "c) Bibliothek", "d) Schwimmbad", "e) Park", "f) Apotheke", "g) Kino", "h) Bahnhof", "i) Schule"], answer: 5, explain: "Lena está en la farmacia (Apotheke) porque está resfriada y necesita pastillas." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 20,
      description: "2 partes: completar un formulario o una nota con 5 datos (5 puntos) y escribir una carta o un correo de unas 40 palabras tratando 3 de 4 puntos (10 puntos). Aquí tienes dos formularios y dos correos para practicar.",
      parts: [
        {
          title: "Teil 1 – Ein Formular ausfüllen",
          instructions: "Sie lesen einen kurzen Text und ergänzen das Formular. Schreiben Sie Stichwörter.<br><i>Lee el texto breve y completa los cinco huecos del formulario con palabras clave.</i>",
          exercises: [
            { type: "fill", text: "Hallo, ich bin Stefan Wolf und möchte bei Ihnen eine Radtour am Bodensee buchen. Wir sind zu zweit, meine Frau und ich. Wir möchten vom 10. bis 17. Juli fahren und ein Doppelzimmer mit Frühstück haben. Wir bringen unsere eigenen Fahrräder mit. Meine Handynummer ist 0172 8899001.", q: "Buchung Radtour Bodensee\nName: ___", answers: ["Wolf", "Stefan Wolf"], explain: "El nombre del cliente es Stefan Wolf." },
            { type: "fill", text: "Hallo, ich bin Stefan Wolf und möchte bei Ihnen eine Radtour am Bodensee buchen. Wir sind zu zweit, meine Frau und ich. Wir möchten vom 10. bis 17. Juli fahren und ein Doppelzimmer mit Frühstück haben. Wir bringen unsere eigenen Fahrräder mit. Meine Handynummer ist 0172 8899001.", q: "Anzahl der Personen: ___", answers: ["2", "zwei", "zu zweit"], explain: "«zu zweit» = dos personas (él y su mujer)." },
            { type: "fill", text: "Hallo, ich bin Stefan Wolf und möchte bei Ihnen eine Radtour am Bodensee buchen. Wir sind zu zweit, meine Frau und ich. Wir möchten vom 10. bis 17. Juli fahren und ein Doppelzimmer mit Frühstück haben. Wir bringen unsere eigenen Fahrräder mit. Meine Handynummer ist 0172 8899001.", q: "Reisezeit: vom ___ bis 17. Juli", answers: ["10. Juli", "10.7.", "10.", "10", "10. 7.", "zehnten Juli"], explain: "Viajan del 10 al 17 de julio." },
            { type: "fill", text: "Hallo, ich bin Stefan Wolf und möchte bei Ihnen eine Radtour am Bodensee buchen. Wir sind zu zweit, meine Frau und ich. Wir möchten vom 10. bis 17. Juli fahren und ein Doppelzimmer mit Frühstück haben. Wir bringen unsere eigenen Fahrräder mit. Meine Handynummer ist 0172 8899001.", q: "Zimmer (Einzelzimmer / Doppelzimmer): ___", answers: ["Doppelzimmer", "ein Doppelzimmer"], explain: "Son dos personas y piden «ein Doppelzimmer» (habitación doble)." },
            { type: "fill", text: "Hallo, ich bin Stefan Wolf und möchte bei Ihnen eine Radtour am Bodensee buchen. Wir sind zu zweit, meine Frau und ich. Wir möchten vom 10. bis 17. Juli fahren und ein Doppelzimmer mit Frühstück haben. Wir bringen unsere eigenen Fahrräder mit. Meine Handynummer ist 0172 8899001.", q: "Fahrräder: ___ (eigene Räder / Leihräder)", answers: ["eigene Räder", "eigene", "eigene Fahrräder", "eigenes", "eigen"], explain: "Llevan «unsere eigenen Fahrräder»: sus propias bicis, no alquiladas." },
            { type: "fill", text: "Guten Tag, mein Name ist Dilara Aksoy. Ich möchte mich für den Kochkurs „Mediterrane Küche“ anmelden. Ich bin Vegetarierin und habe eine Allergie gegen Nüsse. Der Kurs ist an drei Samstagen im Oktober. Ich bezahle gern mit Überweisung. Meine E-Mail-Adresse ist d.aksoy@mail.com.", q: "Anmeldung Kochkurs\nKursname: ___", answers: ["Mediterrane Küche", "Mediterrane Kueche", "mediterrane Küche"], explain: "El curso se llama «Mediterrane Küche» (cocina mediterránea)." },
            { type: "fill", text: "Guten Tag, mein Name ist Dilara Aksoy. Ich möchte mich für den Kochkurs „Mediterrane Küche“ anmelden. Ich bin Vegetarierin und habe eine Allergie gegen Nüsse. Der Kurs ist an drei Samstagen im Oktober. Ich bezahle gern mit Überweisung. Meine E-Mail-Adresse ist d.aksoy@mail.com.", q: "Ernährung: ___", answers: ["vegetarisch", "Vegetarierin", "Vegetarier", "vegetarisch."], explain: "«Ich bin Vegetarierin»: no come carne. En un formulario vale «vegetarisch»." },
            { type: "fill", text: "Guten Tag, mein Name ist Dilara Aksoy. Ich möchte mich für den Kochkurs „Mediterrane Küche“ anmelden. Ich bin Vegetarierin und habe eine Allergie gegen Nüsse. Der Kurs ist an drei Samstagen im Oktober. Ich bezahle gern mit Überweisung. Meine E-Mail-Adresse ist d.aksoy@mail.com.", q: "Allergie gegen: ___", answers: ["Nüsse", "Nuesse", "Nüsse."], explain: "Es alérgica a los frutos secos (Nüsse)." },
            { type: "fill", text: "Guten Tag, mein Name ist Dilara Aksoy. Ich möchte mich für den Kochkurs „Mediterrane Küche“ anmelden. Ich bin Vegetarierin und habe eine Allergie gegen Nüsse. Der Kurs ist an drei Samstagen im Oktober. Ich bezahle gern mit Überweisung. Meine E-Mail-Adresse ist d.aksoy@mail.com.", q: "Kurstage: drei ___ im Oktober", answers: ["Samstage", "Samstagen", "Samstag"], explain: "El curso es «an drei Samstagen im Oktober»." },
            { type: "fill", text: "Guten Tag, mein Name ist Dilara Aksoy. Ich möchte mich für den Kochkurs „Mediterrane Küche“ anmelden. Ich bin Vegetarierin und habe eine Allergie gegen Nüsse. Der Kurs ist an drei Samstagen im Oktober. Ich bezahle gern mit Überweisung. Meine E-Mail-Adresse ist d.aksoy@mail.com.", q: "Zahlungsart (bar / Überweisung): ___", answers: ["Überweisung", "Ueberweisung", "mit Überweisung", "per Überweisung"], explain: "Prefiere pagar por transferencia (Überweisung)." }
          ]
        },
        {
          title: "Teil 2 – Eine E-Mail oder einen Brief schreiben",
          instructions: "Schreiben Sie eine E-Mail (ca. 40 Wörter). Wählen Sie drei der vier Punkte und schreiben Sie zu jedem Punkt ein bis zwei Sätze. Vergessen Sie Anrede und Gruß nicht.<br><i>Escribe un correo de unas 40 palabras. Elige tres de los cuatro puntos y escribe una o dos frases para cada uno, con saludo y despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Sie haben ein neues Sofa gekauft. Schreiben Sie Ihrer Freundin Birgit eine E-Mail. Wählen Sie drei Punkte:\n– Wo haben Sie das Sofa gekauft?\n– Wie sieht es aus (Farbe, Größe)?\n– Wie viel hat es gekostet?\n– Laden Sie Birgit ein.\n(Has comprado un sofá nuevo. Cuenta a Birgit tres de estas cosas: dónde lo compraste, cómo es, cuánto costó, invítala.)",
              minWords: 35,
              checklist: [
                { label: "Anrede (Liebe Birgit)", keywords: ["liebe", "hallo", "hi"] },
                { label: "Wo gekauft / wie es aussieht / Preis (mindestens drei Punkte)", keywords: ["gekauft", "möbel", "moebel", "geschäft", "geschaeft", "grau", "blau", "rot", "grün", "braun", "groß", "gross", "bequem", "euro", "kostet", "gekostet"] },
                { label: "Einladung", keywords: ["einladen", "einladung", "besuch", "komm", "kaffee", "abend"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis bald", "tschüss", "tschuess"] }
              ],
              model: "Liebe Birgit,\nich habe gestern ein neues Sofa gekauft. Ich habe es im Möbelhaus am Stadtrand gesehen. Es ist grau und sehr bequem. Es hat nur 450 Euro gekostet. Komm doch am Samstag zu Kaffee und Kuchen vorbei!\nLiebe Grüße\nDeine Sofia"
            },
            {
              type: "write",
              prompt: "Sie waren letzte Woche im Urlaub. Schreiben Sie Ihrem Kollegen Marc eine E-Mail. Wählen Sie drei Punkte:\n– Wohin sind Sie gefahren?\n– Wie war das Wetter?\n– Was haben Sie gemacht?\n– Was soll Marc im Büro für Sie machen?\n(Has estado de vacaciones. Cuéntale a tu compañero Marc tres de estas cosas: adónde fuiste, el tiempo, qué hiciste, qué debe hacer por ti en la oficina.)",
              minWords: 35,
              checklist: [
                { label: "Anrede (Lieber Marc)", keywords: ["lieber", "hallo", "hi"] },
                { label: "Ziel / Wetter / Aktivitäten", keywords: ["gefahren", "geflogen", "urlaub", "meer", "berge", "wetter", "sonne", "regen", "warm", "schwimm", "wander", "besucht", "gemacht"] },
                { label: "Bitte an Marc (z. B. E-Mails, Unterlagen)", keywords: ["bitte", "kannst", "könntest", "koenntest", "büro", "buero", "e-mail", "unterlagen", "schicken"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis", "tschüss", "tschuess"] }
              ],
              model: "Lieber Marc,\nich war eine Woche in Italien am Meer. Das Wetter war wunderbar, jeden Tag Sonne. Wir sind viel geschwommen und haben tolle Restaurants besucht. Kannst du bitte meine E-Mails ansehen, bis ich am Montag zurück bin?\nViele Grüße\nPaula"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes: presentarte (3 puntos), conversar sobre un tema con tarjetas (6 puntos) y negociar con tu compañero una actividad común (6 puntos). En el examen real hablas con otro candidato y sin tiempo de preparación; aquí te grabas o hablas en voz alta y comparas con el modelo.",
      parts: [
        {
          title: "Teil 1 – Sich vorstellen",
          instructions: "Stellen Sie sich vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.<br><i>Preséntate: nombre, edad, país, ciudad, idiomas, profesión, aficiones.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor: Name – Alter – Land – Wohnort – Sprachen – Beruf – Hobby. Sprechen Sie ca. 8–10 Sätze. (Preséntate con los siete puntos.)",
              checklist: [
                { label: "Name und Alter", keywords: ["heiße", "heisse", "name", "jahre", "alt"] },
                { label: "Land und Wohnort", keywords: ["komme", "wohne", "aus"] },
                { label: "Sprachen", keywords: ["spreche", "sprache", "spanisch", "englisch", "deutsch"] },
                { label: "Beruf", keywords: ["beruf", "arbeite", "student", "studiere", "bin"] },
                { label: "Hobby", keywords: ["hobby", "hobbys", "gern", "gerne", "freizeit"] }
              ],
              model: "Hallo, mein Name ist Pablo Vega, ich bin 35 Jahre alt. Ich komme aus Mexiko, aus Puebla, und wohne seit drei Jahren in Stuttgart. Ich spreche Spanisch, Englisch und lerne Deutsch. Ich arbeite als Ingenieur bei einer Autofirma. In meiner Freizeit koche ich gern und ich fahre Rad."
            },
            {
              type: "speak",
              prompt: "Der Prüfer fragt weiter: „Wie lange lernen Sie schon Deutsch? Warum lernen Sie Deutsch?“ Antworten Sie. (Responde cuánto tiempo llevas y por qué aprendes alemán.)",
              checklist: [
                { label: "Wie lange", keywords: ["seit", "monate", "jahr", "jahre", "wochen"] },
                { label: "Warum", keywords: ["weil", "arbeit", "beruf", "freund", "familie", "wohne", "brauche", "möchte", "moechte"] }
              ],
              model: "Ich lerne seit einem Jahr Deutsch. Ich lerne Deutsch, weil ich in Deutschland arbeite und mit meinen Kollegen sprechen möchte."
            }
          ]
        },
        {
          title: "Teil 2 – Ein Gespräch über ein Alltagsthema",
          instructions: "Sie bekommen eine Karte mit einem Thema und Stichwörtern. Stellen Sie Ihrem Partner Fragen und antworten Sie auf seine Fragen.<br><i>Con una tarjeta de tema y palabras clave, haces preguntas a tu compañero y respondes a las suyas.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Thema: Wochenende. Karten: Was machen Sie am Wochenende? – Wo? – Wann? – Mit wem? – Wie oft? Stellen Sie Ihrem Partner zwei Fragen. (Formula dos preguntas a tu compañero usando las tarjetas.)",
              checklist: [
                { label: "Zwei Fragen mit Fragewort", keywords: ["was", "wo", "wann", "mit wem", "wie oft", "?"] },
                { label: "Du- oder Sie-Form", keywords: ["machst", "gehst", "fährst", "faehrst", "triffst", "machen", "gehen", "fahren"] }
              ],
              model: "Was machst du am Wochenende? Mit wem triffst du dich? / Wie oft gehst du am Wochenende ins Kino?"
            },
            {
              type: "speak",
              prompt: "Antworten Sie auf die Fragen Ihres Partners: „Was machst du am liebsten am Wochenende? Wo ist das? Wie oft machst du das?“ Sprechen Sie in ganzen Sätzen. (Responde con frases completas.)",
              checklist: [
                { label: "Aktivität", keywords: ["gern", "gerne", "am liebsten", "mache", "gehe", "spiele", "fahre", "treffe"] },
                { label: "Ort", keywords: ["im ", "in der", "im park", "am see", "zu hause", "stadt", "kino", "park"] },
                { label: "Häufigkeit", keywords: ["oft", "jeden", "einmal", "zweimal", "manchmal", "selten", "immer"] }
              ],
              model: "Am liebsten gehe ich am Wochenende wandern. Das mache ich in den Bergen, nicht weit von der Stadt. Ich gehe fast jeden Samstag, manchmal auch am Sonntag."
            },
            {
              type: "speak",
              prompt: "Thema: Essen. Karten: Frühstück – Mittagessen – Restaurant – Kochen. Fragen Sie Ihren Partner zu zwei Stichwörtern und antworten Sie dann selbst auf eine Frage: „Was isst du zum Frühstück?“ (Pregunta sobre dos palabras clave y responde.)",
              checklist: [
                { label: "Frage mit Stichwort", keywords: ["frühstück", "fruehstueck", "mittagessen", "restaurant", "kochen", "kochst", "isst", "gehst"] },
                { label: "Eigene Antwort", keywords: ["esse", "trinke", "zum frühstück", "brot", "kaffee", "müsli", "muesli", "ei"] }
              ],
              model: "Gehst du oft ins Restaurant? Kochst du gern? – Zum Frühstück esse ich Brot mit Käse und trinke Kaffee."
            },
            {
              type: "speak",
              prompt: "Thema: Wohnen. Karten: Wohnung – Nachbarn – Miete – Stadtteil. Fragen Sie Ihren Partner zu zwei Stichwörtern und antworten Sie dann: „Wie gefällt dir dein Stadtteil?“ (Pregunta sobre dos palabras clave y responde.)",
              checklist: [
                { label: "Frage mit Stichwort", keywords: ["wohnung", "nachbarn", "miete", "stadtteil", "wohnst", "kostet", "wie viele", "wie groß", "wie gross"] },
                { label: "Eigene Meinung", keywords: ["gefällt", "gefaellt", "finde", "ruhig", "laut", "schön", "schoen", "gut", "nah", "weit"] }
              ],
              model: "Wie hoch ist deine Miete? Wie sind deine Nachbarn? – Mein Stadtteil gefällt mir gut, er ist ruhig und es gibt viele Geschäfte in der Nähe."
            }
          ]
        },
        {
          title: "Teil 3 – Etwas aushandeln",
          instructions: "Sie planen mit Ihrem Partner etwas gemeinsam. Jeder hat Vorschläge. Machen Sie Vorschläge, reagieren Sie und einigen Sie sich auf zwei Aktivitäten.<br><i>Planifica algo con tu compañero. Cada uno tiene opciones: propón, reacciona, justifica y poneos de acuerdo en dos actividades.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Situation: Ein Freund besucht Sie am Samstag. Sie planen den Tag. Ihre Karten: Stadtführung – Picknick im Park – Museum – Kochen zu Hause – ? Machen Sie einen Vorschlag und sagen Sie, wann und warum. (Propón una actividad, cuándo y por qué.)",
              checklist: [
                { label: "Vorschlag (Wollen wir …? / Wie wäre es mit …?)", keywords: ["wollen wir", "wie wäre", "wie waere", "vielleicht", "ich schlage", "wir können", "wir koennen", "sollen wir"] },
                { label: "Zeit (wann)", keywords: ["vormittag", "nachmittag", "abend", "um", "uhr", "morgens", "dann"] },
                { label: "Grund (warum)", keywords: ["weil", "denn", "gern", "gerne", "interessant", "schön", "schoen", "toll"] }
              ],
              model: "Wie wäre es mit einer Stadtführung am Vormittag? Ich finde das interessant, weil du die Stadt noch nicht kennst. Danach können wir im Park ein Picknick machen."
            },
            {
              type: "speak",
              prompt: "Ihr Partner schlägt vor: „Wollen wir am Abend zusammen kochen?“ Reagieren Sie: Sie sind einverstanden oder nicht (Warum nicht?) und machen einen Gegenvorschlag. (Reacciona: aceptas o no; si no, di por qué y contrapropón.)",
              checklist: [
                { label: "Reaktion", keywords: ["gute idee", "gern", "gerne", "einverstanden", "ja", "nein", "leider", "nicht so"] },
                { label: "Begründung", keywords: ["weil", "denn", "kann nicht", "keine lust", "müde", "muede", "zu teuer", "zu spät", "zu spaet"] },
                { label: "Gegenvorschlag", keywords: ["lieber", "stattdessen", "wie wäre", "wie waere", "wollen wir", "oder"] }
              ],
              model: "Das ist eine gute Idee! Aber am Abend bin ich oft müde. Wollen wir lieber am Nachmittag kochen und dann zusammen essen?"
            },
            {
              type: "speak",
              prompt: "Einigung: Fassen Sie zusammen, was Sie gemeinsam machen. (Resume el plan: qué hacéis, cuándo y dónde os encontráis.)",
              checklist: [
                { label: "Zusammenfassung der Aktivitäten", keywords: ["machen", "gehen", "kochen", "besuchen", "dann", "danach", "zuerst"] },
                { label: "Treffpunkt / Uhrzeit", keywords: ["treffen", "um", "uhr", "bahnhof", "vor dem", "bei mir", "bei dir"] }
              ],
              model: "Also, zuerst machen wir die Stadtführung und danach kochen wir bei mir. Wir treffen uns um zehn Uhr am Bahnhof. Einverstanden?"
            },
            {
              type: "speak",
              prompt: "Zweite Situation: Sie und Ihr Partner organisieren eine kleine Feier im Deutschkurs. Karten: Getränke – Essen – Musik – Spiele – ? Verteilen Sie die Aufgaben: Wer bringt was mit? (Organizáis una fiesta en el curso: repartid quién trae qué.)",
              checklist: [
                { label: "Vorschlag, wer was mitbringt", keywords: ["bringe", "bring", "kannst du", "kaufe", "mache", "ich übernehme", "ich uebernehme"] },
                { label: "Reaktion auf den Partner", keywords: ["gute idee", "einverstanden", "okay", "ja", "gern", "gerne", "super"] },
                { label: "Getränke / Essen / Musik", keywords: ["getränke", "getraenke", "essen", "musik", "spiele", "kuchen", "salat"] }
              ],
              model: "Ich bringe die Getränke mit. Kannst du den Kuchen machen? – Ja, gern. Und wer macht die Musik? – Das kann ich übernehmen, ich habe eine gute Playlist."
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO ÖSD Zertifikat A2 (ZA2) — contenido original
// ===================================================================
COURSE.exams.push({
  id: "exam-a2-osd",
  code: "A2",
  provider: "ÖSD",
  order: 3,
  title: "Simulacro de examen A2 (formato ÖSD Zertifikat A2)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales del ÖSD son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura del ÖSD Zertifikat A2 (ZA2). El examen real tiene dos módulos: el escrito (Lesen 30 min con 2 tareas, Hören unos 15 min con 3 tareas y Schreiben 30 min con un correo personal de unas 50 palabras) y el oral (Sprechen, unos 10 min: presentarte y planificar algo en común con tu compañero, tras unos 10 minutos de preparación). Puntuación oficial: 90 puntos (Lesen 25, Hören 30, Schreiben 15, Sprechen 20); se aprueba con 45 puntos, con un mínimo de 35 de 70 en el módulo escrito y de 10 de 20 en el oral. En la app apruebas cada módulo con un 60 %. Antes de presentarte, haz el Modellsatz oficial gratuito del ÖSD (enlaces abajo) y, cuando te salga bien, inscríbete en un centro examinador ÖSD.",
  requires: "a2-2",
  officialName: "ÖSD Zertifikat A2 (ZA2)",
  officialUrl: "https://osd.at/portfolio-item/osd-zertifikat-a2-za2/",
  extraLinks: [
    { label: "Modellsatz oficial ÖSD Zertifikat A2 (ZIP con audios)", url: "https://osd.at/wp-content/uploads/2026/08/ZA2_Modellsatz.zip" },
    { label: "ÖSD: descargas de modelos de examen (A1–B2)", url: "https://osd.at/downloads/" },
    { label: "ÖSD: Probeprüfung (examen de prueba)", url: "https://osd.at/probepruefung/" },
    { label: "ÖSD: Test-Training digital", url: "https://test-training-digital.osd.at/test" },
    { label: "ÖSD: centros examinadores", url: "https://osd.at/pruefungszentren/" },
    { label: "ÖSD: fechas de examen", url: "https://osd.at/pruefungstermine/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 30,
      description: "2 tareas, 10 ítems: asignar titulares a cinco textos cortos (hay titulares de más) y entender un texto más largo con preguntas a, b o c.",
      parts: [
        {
          title: "Aufgabe 1 – Überschriften zuordnen",
          instructions: "Lesen Sie die Texte 1 bis 5 und die Überschriften A bis J. Welche Überschrift passt zu welchem Text? Fünf Überschriften bleiben übrig.<br><i>Lee los cinco textos y elige el titular que mejor corresponde a cada uno. Sobran cinco titulares.</i>",
          blocks: [
            { type: "reading", title: "Überschriften", de: "A) Andere Buslinie fährt zum Schwimmbad\nB) Große Eröffnung: Kaffee gratis für alle Kunden\nC) Familie sucht eine Wohnung mit Garten\nD) Vorsicht: Glatteis auf den Straßen\nE) Tierheim braucht freiwillige Helfer\nF) Kostenloser Deutschkurs für Eltern\nG) Konzert im Stadtpark abgesagt\nH) Fahrrad gestohlen – wer hat etwas gesehen?\nI) Neue Öffnungszeiten der Bibliothek\nJ) Sommerfest für alle Nachbarn", es: "A) Otra línea de autobús va a la piscina. B) Gran inauguración: café gratis. C) Familia busca piso con jardín. D) Cuidado: hielo en las calles. E) El refugio de animales necesita voluntarios. F) Curso de alemán gratuito para padres. G) Concierto cancelado. H) Bicicleta robada. I) Nuevo horario de la biblioteca. J) Fiesta de verano para los vecinos." }
          ],
          exercises: [
            { type: "mc", text: "Seit gestern ist es auf vielen Straßen sehr glatt. Die Polizei sagt: Fahren Sie langsam und nehmen Sie lieber den Bus. Auch auf den Gehwegen sollten Sie vorsichtig gehen. Am Nachmittag wird es etwas wärmer.", q: "1. Welche Überschrift passt zu Text 1?", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"], answer: 3, explain: "D: el texto habla de calles resbaladizas («glatt») y pide precaución; es sobre el hielo." },
            { type: "mc", text: "Am Samstag öffnet in der Bahnhofstraße unser neues Geschäft „Frisch & Gut“. Alle Kunden bekommen von 8 bis 12 Uhr einen Kaffee und ein Stück Kuchen. Außerdem sind viele Produkte im Angebot.", q: "2. Welche Überschrift passt zu Text 2?", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"], answer: 1, explain: "B: nueva tienda que abre el sábado con café y pastel gratis para todos los clientes." },
            { type: "mc", text: "Im Tierheim Sonnenhof leben viele Hunde und Katzen. Wir haben zu wenig Personal. Haben Sie am Wochenende ein paar Stunden Zeit? Sie können mit den Hunden spazieren gehen oder die Katzen füttern. Bitte melden Sie sich bei uns.", q: "3. Welche Überschrift passt zu Text 3?", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"], answer: 4, explain: "E: el refugio busca ayuda (paseos con perros, alimentar gatos); no se paga, son voluntarios." },
            { type: "mc", text: "Ab nächsten Montag ist die Stadtbibliothek länger für Sie da: montags bis freitags von 9 bis 19 Uhr, samstags von 10 bis 14 Uhr. Am Sonntag bleibt sie weiterhin geschlossen.", q: "4. Welche Überschrift passt zu Text 4?", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"], answer: 8, explain: "I: se informa de los horarios nuevos de la biblioteca." },
            { type: "mc", text: "Wir sind eine Familie mit zwei Kindern und suchen ab Januar eine Drei-Zimmer-Wohnung, am liebsten mit einem kleinen Garten. Die Miete darf bis 900 Euro warm kosten. Anrufen können Sie uns jederzeit: 0699 887766.", q: "5. Welche Überschrift passt zu Text 5?", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"], answer: 2, explain: "C: una familia busca piso de tres habitaciones con jardín." }
          ]
        },
        {
          title: "Aufgabe 2 – Ein längerer Text",
          instructions: "Lesen Sie den Text und die Aufgaben 6 bis 10. Wählen Sie die richtige Lösung: A, B oder C.<br><i>Lee el texto y elige la respuesta correcta (A, B o C) a cada pregunta.</i>",
          blocks: [
            { type: "reading", title: "Mein erstes Jahr in Salzburg", de: "Vor einem Jahr bin ich von Barcelona nach Salzburg gezogen. Ich arbeite hier in einem Hotel an der Rezeption. Am Anfang war alles schwer: Ich habe nur wenig Deutsch gesprochen und habe die Gäste oft nicht verstanden. Meine Kollegen waren aber sehr freundlich. Sie haben langsam mit mir gesprochen und mir viel geholfen.\nIch wohne in einer kleinen Wohnung mit meiner Freundin Clara. Das Leben hier ist teurer als in Spanien, aber ich verdiene auch mehr. Im Winter hat mir das Wetter gar nicht gefallen, es war oft kalt und dunkel. Jetzt, im Sommer, ist es herrlich. Am Wochenende gehen wir oft wandern oder schwimmen im See.\nSeit September besuche ich einen Deutschkurs. Ich gehe dreimal pro Woche am Abend. Mein Ziel ist, im nächsten Jahr die Prüfung B1 zu machen. Vielleicht bleibe ich dann für immer in Österreich.", es: "Hace un año me mudé de Barcelona a Salzburgo y trabajo en la recepción de un hotel. Al principio fue difícil: hablaba poco alemán y a menudo no entendía a los huéspedes, pero mis compañeros eran muy amables. Vivo en un piso pequeño con mi novia Clara. La vida es más cara que en España, pero gano más. En invierno el tiempo no me gustó nada; ahora, en verano, es magnífico: vamos a caminar o nadar en el lago. Desde septiembre voy a un curso de alemán tres veces por semana por la tarde. Mi objetivo es hacer el B1 el año próximo. Quizá me quede para siempre en Austria." }
          ],
          exercises: [
            { type: "mc", q: "6. Wo arbeitet der Autor?", options: ["A) In einem Restaurant", "B) In einem Hotel", "C) In einer Schule"], answer: 1, explain: "B: «Ich arbeite hier in einem Hotel an der Rezeption»." },
            { type: "mc", q: "7. Was war am Anfang schwierig?", options: ["A) Die Wohnung zu finden", "B) Die Arbeit mit den Kollegen", "C) Die Gäste zu verstehen"], answer: 2, explain: "C: «Ich habe die Gäste oft nicht verstanden» por su poco alemán. Los compañeros eran amables." },
            { type: "mc", q: "8. Wie findet der Autor das Leben in Salzburg?", options: ["A) Es ist teurer, aber er verdient mehr.", "B) Es ist billiger als in Spanien.", "C) Es ist genauso teuer wie in Barcelona."], answer: 0, explain: "A: «teurer als in Spanien, aber ich verdiene auch mehr»." },
            { type: "mc", q: "9. Was macht der Autor im Sommer am Wochenende?", options: ["A) Er geht wandern oder schwimmen.", "B) Er arbeitet im Hotel.", "C) Er fährt nach Spanien."], answer: 0, explain: "A: «Am Wochenende gehen wir oft wandern oder schwimmen im See»." },
            { type: "mc", q: "10. Was ist sein Ziel für das nächste Jahr?", options: ["A) Er will nach Spanien zurückgehen.", "B) Er will eine neue Arbeit finden.", "C) Er will die Deutschprüfung B1 machen."], answer: 2, explain: "C: «im nächsten Jahr die Prüfung B1 zu machen»." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 15,
      description: "3 tareas, 14 ítems: un parte meteorológico, un mensaje para completar un bloc de notas y entrevistas breves. En el examen real oyes la tarea 1 y la 3 una vez y la 2 dos veces.",
      parts: [
        {
          title: "Aufgabe 1 – Der Wetterbericht",
          instructions: "Sie hören einen Wetterbericht für das Wochenende. Sie hören den Text einmal. Wählen Sie die richtige Lösung.<br><i>Escucha un parte meteorológico para el fin de semana (una vez) y elige la respuesta correcta.</i>",
          exercises: [
            { type: "mc", audio: "Und nun zum Wetter am Wochenende. Am Samstag scheint im Osten und Süden von früh bis spät die Sonne, die Temperaturen steigen auf bis zu 24 Grad. Im Westen ziehen am Nachmittag Wolken auf, am Abend kann es dort Gewitter geben. Am Sonntag ist es überall bewölkt, im Norden fällt Regen. Die Höchsttemperaturen liegen nur noch bei 17 Grad. Zu Beginn der neuen Woche wird es wieder wärmer.", q: "1. Wie ist das Wetter am Samstag im Süden?", options: ["Sonnig und warm", "Regnerisch", "Bewölkt und kühl"], answer: 0, explain: "En el este y el sur brilla el sol y hay hasta 24 grados." },
            { type: "mc", audio: "Und nun zum Wetter am Wochenende. Am Samstag scheint im Osten und Süden von früh bis spät die Sonne, die Temperaturen steigen auf bis zu 24 Grad. Im Westen ziehen am Nachmittag Wolken auf, am Abend kann es dort Gewitter geben. Am Sonntag ist es überall bewölkt, im Norden fällt Regen. Die Höchsttemperaturen liegen nur noch bei 17 Grad. Zu Beginn der neuen Woche wird es wieder wärmer.", q: "2. Was passiert am Samstagabend im Westen?", options: ["Es gibt vielleicht Gewitter.", "Es schneit.", "Es wird sehr heiß."], answer: 0, explain: "«am Abend kann es dort Gewitter geben»: puede haber tormentas en el oeste." },
            { type: "mc", audio: "Und nun zum Wetter am Wochenende. Am Samstag scheint im Osten und Süden von früh bis spät die Sonne, die Temperaturen steigen auf bis zu 24 Grad. Im Westen ziehen am Nachmittag Wolken auf, am Abend kann es dort Gewitter geben. Am Sonntag ist es überall bewölkt, im Norden fällt Regen. Die Höchsttemperaturen liegen nur noch bei 17 Grad. Zu Beginn der neuen Woche wird es wieder wärmer.", q: "3. Wie ist das Wetter am Sonntag?", options: ["Es ist überall sonnig.", "Es ist bewölkt, im Norden regnet es.", "Es gibt Schnee in den Bergen."], answer: 1, explain: "El domingo está nublado en todas partes y en el norte llueve." },
            { type: "mc", audio: "Und nun zum Wetter am Wochenende. Am Samstag scheint im Osten und Süden von früh bis spät die Sonne, die Temperaturen steigen auf bis zu 24 Grad. Im Westen ziehen am Nachmittag Wolken auf, am Abend kann es dort Gewitter geben. Am Sonntag ist es überall bewölkt, im Norden fällt Regen. Die Höchsttemperaturen liegen nur noch bei 17 Grad. Zu Beginn der neuen Woche wird es wieder wärmer.", q: "4. Wie wird das Wetter zu Beginn der neuen Woche?", options: ["Kälter", "Wärmer", "Gleich"], answer: 1, explain: "«wird es wieder wärmer»: vuelve a hacer más calor." }
          ]
        },
        {
          title: "Aufgabe 2 – Eine Nachricht und ein Notizblatt",
          instructions: "Sie hören eine Nachricht auf dem Anrufbeantworter. Sie hören sie zweimal. Ergänzen Sie das Notizblatt. Schreiben Sie ein Wort oder eine Zahl.<br><i>Escucha un mensaje dos veces y completa el bloc de notas con una palabra o un número.</i>",
          exercises: [
            { type: "fill", audio: "Guten Tag, Frau Berger, hier spricht Max Roth vom Fitnessstudio Vital. Sie möchten ja einen Schwimmkurs machen. Der Kurs beginnt am 8. Juni und dauert sechs Wochen, jeweils montags um 19.30 Uhr. Der Preis ist 96 Euro. Bitte bringen Sie eine Badekappe mit. Wir sind in der Mühlgasse 14. Rufen Sie mich zurück, wenn Sie teilnehmen wollen: 0316 223344.", q: "Notizblatt Fitnessstudio Vital\nKurs: ___kurs", answers: ["Schwimm", "Schwimmkurs", "schwimm"], explain: "Se habla de un curso de natación (Schwimmkurs)." },
            { type: "fill", audio: "Guten Tag, Frau Berger, hier spricht Max Roth vom Fitnessstudio Vital. Sie möchten ja einen Schwimmkurs machen. Der Kurs beginnt am 8. Juni und dauert sechs Wochen, jeweils montags um 19.30 Uhr. Der Preis ist 96 Euro. Bitte bringen Sie eine Badekappe mit. Wir sind in der Mühlgasse 14. Rufen Sie mich zurück, wenn Sie teilnehmen wollen: 0316 223344.", q: "Beginn: ___ Juni", answers: ["8.", "8", "8. Juni", "achten"], explain: "«beginnt am 8. Juni»." },
            { type: "fill", audio: "Guten Tag, Frau Berger, hier spricht Max Roth vom Fitnessstudio Vital. Sie möchten ja einen Schwimmkurs machen. Der Kurs beginnt am 8. Juni und dauert sechs Wochen, jeweils montags um 19.30 Uhr. Der Preis ist 96 Euro. Bitte bringen Sie eine Badekappe mit. Wir sind in der Mühlgasse 14. Rufen Sie mich zurück, wenn Sie teilnehmen wollen: 0316 223344.", q: "Uhrzeit: ___ Uhr", answers: ["19.30", "19:30", "halb acht", "19.30 Uhr", "7.30", "7:30"], explain: "«montags um 19.30 Uhr»: 19:30 (siete y media de la tarde)." },
            { type: "fill", audio: "Guten Tag, Frau Berger, hier spricht Max Roth vom Fitnessstudio Vital. Sie möchten ja einen Schwimmkurs machen. Der Kurs beginnt am 8. Juni und dauert sechs Wochen, jeweils montags um 19.30 Uhr. Der Preis ist 96 Euro. Bitte bringen Sie eine Badekappe mit. Wir sind in der Mühlgasse 14. Rufen Sie mich zurück, wenn Sie teilnehmen wollen: 0316 223344.", q: "Preis: ___ Euro", answers: ["96", "sechsundneunzig", "96 Euro"], explain: "«Der Preis ist 96 Euro» (sechsundneunzig). Cuidado: sechzehn = 16, sechsundneunzig = 96." },
            { type: "fill", audio: "Guten Tag, Frau Berger, hier spricht Max Roth vom Fitnessstudio Vital. Sie möchten ja einen Schwimmkurs machen. Der Kurs beginnt am 8. Juni und dauert sechs Wochen, jeweils montags um 19.30 Uhr. Der Preis ist 96 Euro. Bitte bringen Sie eine Badekappe mit. Wir sind in der Mühlgasse 14. Rufen Sie mich zurück, wenn Sie teilnehmen wollen: 0316 223344.", q: "Mitbringen: eine ___", answers: ["Badekappe"], explain: "Tiene que llevar un gorro de baño (Badekappe)." }
          ]
        },
        {
          title: "Aufgabe 3 – Eine Umfrage",
          instructions: "Eine Radioreporterin fragt fünf Personen: „Wie verbringen Sie am liebsten Ihren Urlaub?“ Sie hören jeden Text einmal. Wählen Sie die richtige Lösung.<br><i>Una reportera pregunta a cinco personas cómo pasan sus vacaciones. Escucha cada respuesta una vez y marca la correcta.</i>",
          exercises: [
            { type: "mc", lines: [{ s: "Reporterin", de: "Wie verbringen Sie am liebsten Ihren Urlaub?" }, { s: "Frau", de: "Am liebsten am Meer! Ich liege in der Sonne und lese. Ich brauche keine Städte, nur Ruhe." }], q: "11. Was möchte die Frau im Urlaub?", options: ["Städte besichtigen", "Ruhe am Meer", "Sport machen"], answer: 1, explain: "Quiere tomar el sol, leer y estar tranquila: «nur Ruhe»." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Wie verbringen Sie am liebsten Ihren Urlaub?" }, { s: "Mann", de: "Ich bin sehr aktiv. Letztes Jahr bin ich in den Alpen gewandert, vierzehn Tage lang. Dieses Jahr möchte ich Rad fahren." }], q: "12. Was hat der Mann letztes Jahr gemacht?", options: ["Er ist Rad gefahren.", "Er ist in den Alpen gewandert.", "Er war am Meer."], answer: 1, explain: "«Letztes Jahr bin ich in den Alpen gewandert»; ciclismo es el plan de este año." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Wie verbringen Sie am liebsten Ihren Urlaub?" }, { s: "Frau", de: "Wir bleiben zu Hause. Mit zwei kleinen Kindern ist Reisen zu anstrengend. Wir machen Ausflüge zum See und zum Zoo." }], q: "13. Warum bleibt die Familie zu Hause?", options: ["Die Reise ist zu teuer.", "Sie haben keinen Urlaub.", "Mit kleinen Kindern ist Reisen anstrengend."], answer: 2, explain: "«Mit zwei kleinen Kindern ist Reisen zu anstrengend»." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Wie verbringen Sie am liebsten Ihren Urlaub?" }, { s: "Mann", de: "Ich besuche meine Verwandten in der Türkei. Das ist jedes Jahr im August. Wir essen zusammen und feiern ein großes Familienfest." }], q: "14. Was macht der Mann im Urlaub?", options: ["Er besucht seine Familie.", "Er arbeitet.", "Er lernt eine Sprache."], answer: 0, explain: "Visita a sus parientes (Verwandte) en Turquía cada agosto." },
            { type: "mc", lines: [{ s: "Reporterin", de: "Wie verbringen Sie am liebsten Ihren Urlaub?" }, { s: "Studentin", de: "Ich habe wenig Geld. Deshalb mache ich Camping mit Freunden. Das ist billig und lustig, und wir sind in der Natur." }], q: "15. Warum macht die Studentin Camping?", options: ["Es ist billig.", "Sie hasst Hotels.", "Sie hat ein großes Zelt."], answer: 0, explain: "«Ich habe wenig Geld. Deshalb … Camping»: lo hace porque es barato." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 30,
      description: "En el examen real escribes un único correo personal de unas 50 palabras que responde a un correo recibido (15 puntos). Aquí practicas dos correos completos y, antes, los modelos de frases (Redemittel) que necesitas: saludos, peticiones, invitaciones y conectores.",
      parts: [
        {
          title: "Vorbereitung – Redemittel",
          instructions: "Ordnen Sie die Wörter zu Sätzen und ergänzen Sie die Lücken. So bereiten Sie Ihre E-Mail vor.<br><i>Ordena las palabras para formar frases útiles y completa los huecos. Así preparas tu correo.</i>",
          exercises: [
            { type: "order", q: "Ordne den Satz: (Gracias por tu correo.)", words: ["Vielen", "Dank", "für", "deine", "E-Mail."], explain: "Fórmula de apertura habitual: «Vielen Dank für deine E-Mail»." },
            { type: "order", q: "Ordne den Satz: (Me alegro mucho de que vengas.)", words: ["Ich", "freue", "mich", "sehr,", "dass", "du", "kommst."], explain: "«Ich freue mich, dass …» lleva verbo al final en la subordinada: «dass du kommst»." },
            { type: "order", q: "Ordne den Satz: (¿Podrías llamarme mañana, por favor?)", words: ["Kannst", "du", "mich", "bitte", "morgen", "anrufen?"], explain: "Con verbo modal, el verbo en infinitivo va al final: «anrufen»." },
            { type: "order", q: "Ordne den Satz: (Desgraciadamente no puedo ir porque tengo que trabajar.)", words: ["Leider", "kann", "ich", "nicht", "kommen,", "weil", "ich", "arbeiten", "muss."], explain: "Después de «weil» el verbo conjugado va al final: «weil ich arbeiten muss»." },
            { type: "fill", q: "Setze ein (Anrede): ___ Julia, vielen Dank für deine Einladung!", answers: ["Liebe", "liebe"], explain: "Para una amiga se escribe «Liebe Julia» (Lieber + Name masculino)." },
            { type: "fill", q: "Setze ein: Ich habe leider keine Zeit, ___ ich am Samstag arbeiten muss.", answers: ["weil", "da", "denn"], explain: "«weil» (porque) introduce el motivo. «denn» sería posible pero el verbo no iría al final." },
            { type: "fill", q: "Setze ein (Gruß): Viele ___ und bis bald! Deine Anna", answers: ["Grüße", "Gruesse", "Grüsse"], explain: "Despedida: «Viele Grüße»; también «Liebe Grüße»." },
            { type: "fill", q: "Setze ein: Ich möchte dich zu meiner Party ___.", answers: ["einladen"], explain: "«einladen» (invitar) es un verbo separable; con modal va en infinitivo." }
          ]
        },
        {
          title: "Aufgabe – Eine persönliche E-Mail schreiben",
          instructions: "Lesen Sie die E-Mail und antworten Sie in ca. 50 Wörtern. Beantworten Sie alle vier Fragen. Vergessen Sie Anrede und Gruß nicht.<br><i>Lee el correo y respóndelo en unas 50 palabras, contestando a las cuatro preguntas, con saludo y despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Hallo Anna,\nich möchte im Herbst einen Sprachkurs in deiner Stadt machen. Kann ich bei dir wohnen? Wie ist das Wetter im Oktober? Gibt es in deiner Stadt gute Sprachschulen? Und was machen wir am Wochenende?\nLiebe Grüße, Tamara\n\n(Tamara quiere hacer un curso de idiomas en tu ciudad. Responde: si puede vivir contigo, cómo es el tiempo en octubre, si hay buenas escuelas y qué hacéis el fin de semana.)",
              minWords: 40,
              checklist: [
                { label: "Anrede (Liebe Tamara / Hallo Tamara)", keywords: ["liebe", "hallo", "hi"] },
                { label: "Wohnen (Ja, du kannst bei mir wohnen / Gästezimmer / Platz)", keywords: ["wohnen", "bei mir", "zimmer", "platz", "gästezimmer", "gaestezimmer", "schlafen", "sofa"] },
                { label: "Wetter im Oktober", keywords: ["wetter", "regen", "kalt", "kühl", "kuehl", "sonnig", "warm", "grad", "nebel"] },
                { label: "Sprachschulen", keywords: ["sprachschule", "schule", "kurs", "volkshochschule", "gut", "empfehle"] },
                { label: "Wochenende", keywords: ["wochenende", "samstag", "sonntag", "wandern", "ausflug", "stadt", "museum", "zusammen"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis bald", "tschüss", "tschuess"] }
              ],
              model: "Liebe Tamara,\nich freue mich sehr auf deinen Besuch! Natürlich kannst du bei mir wohnen, ich habe ein kleines Gästezimmer. Im Oktober ist das Wetter oft kühl und regnerisch, bring also einen Regenschirm mit. Es gibt hier eine gute Sprachschule im Zentrum. Am Wochenende können wir einen Ausflug in die Berge machen.\nLiebe Grüße\nAnna"
            },
            {
              type: "write",
              prompt: "Hallo Martin,\nich ziehe nächste Woche in eine neue Wohnung um. Hast du am Samstag Zeit zu helfen? Hast du vielleicht ein Auto? Und möchtest du danach mit uns Pizza essen?\nDanke und Gruß, Ben\n\n(Ben se muda y pide ayuda. Responde: si tienes tiempo el sábado, si tienes coche y si quieres comer pizza después.)",
              minWords: 40,
              checklist: [
                { label: "Anrede (Lieber Ben / Hallo Ben)", keywords: ["lieber", "hallo", "hi"] },
                { label: "Zeit am Samstag", keywords: ["samstag", "zeit", "kann", "leider", "helfen", "gern", "gerne"] },
                { label: "Auto", keywords: ["auto", "wagen", "fahren", "transporter", "kein auto", "habe"] },
                { label: "Pizza essen", keywords: ["pizza", "essen", "danach", "gern", "gerne", "hunger", "komme"] },
                { label: "Gruß am Ende", keywords: ["gruß", "gruss", "grüße", "gruesse", "bis", "tschüss", "tschuess"] }
              ],
              model: "Lieber Ben,\nvielen Dank für deine Nachricht! Am Samstag habe ich den ganzen Tag Zeit und helfe dir gern beim Umzug. Ich habe leider kein Auto, aber mein Bruder hat einen großen Wagen. Soll ich ihn fragen? Pizza essen wir danach sehr gern!\nBis Samstag\nMartin"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 10,
      description: "2 tareas: presentarte (eliges 5 de 6 temas) y planificar con tu compañero una actividad en común. En el examen real tienes unos 10 minutos de preparación y hablas con el examinador o con otro candidato; aquí te grabas o hablas en voz alta y comparas con el modelo.",
      parts: [
        {
          title: "Aufgabe 1 – Sich vorstellen",
          instructions: "Stellen Sie sich vor. Wählen Sie fünf von sechs Themen: Sprachen, Reisen, Musik, Familie, Beruf, „Das mache ich gern …“.<br><i>Preséntate eligiendo cinco de seis temas: idiomas, viajes, música, familia, profesión, «esto me gusta hacer…».</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor. Sprechen Sie über fünf Themen: Sprachen – Reisen – Musik – Familie – Beruf – „Das mache ich gern …“. (Elige 5 temas y habla ~1 minuto.)",
              checklist: [
                { label: "Sprachen", keywords: ["spreche", "sprache", "spanisch", "englisch", "deutsch", "lerne"] },
                { label: "Reisen", keywords: ["reise", "reisen", "urlaub", "gereist", "fahre", "flug"] },
                { label: "Musik", keywords: ["musik", "höre", "hoere", "singe", "gitarre", "konzert", "klavier"] },
                { label: "Familie", keywords: ["familie", "bruder", "schwester", "kinder", "eltern", "mutter", "vater", "verheiratet"] },
                { label: "Beruf", keywords: ["beruf", "arbeite", "student", "studiere", "bin"] },
                { label: "Das mache ich gern", keywords: ["gern", "gerne", "mache", "hobby", "freizeit"] }
              ],
              model: "Ich spreche Spanisch und Englisch und lerne seit zwei Jahren Deutsch. Ich reise sehr gern, im letzten Sommer war ich in Österreich. Meine Familie ist klein: Ich habe einen Bruder und eine Schwester. Ich arbeite als Krankenpfleger in einem Krankenhaus. Ich mache gern Sport, besonders Radfahren, und ich höre gern Musik."
            },
            {
              type: "speak",
              prompt: "Der Prüfer fragt nach: „Was war Ihre schönste Reise? Wohin möchten Sie als Nächstes fahren?“ Antworten Sie ausführlich. (Responde: tu viaje más bonito y adónde te gustaría ir.)",
              checklist: [
                { label: "Eine Reise in der Vergangenheit (Perfekt)", keywords: ["war", "bin", "habe", "gefahren", "geflogen", "besucht", "gesehen"] },
                { label: "Begründung", keywords: ["weil", "denn", "schön", "schoen", "toll", "gefallen"] },
                { label: "Reiseziel in der Zukunft", keywords: ["möchte", "moechte", "will", "nächstes", "naechstes", "nächsten", "naechsten", "im sommer", "gern"] }
              ],
              model: "Meine schönste Reise war nach Italien. Ich bin letztes Jahr mit meiner Familie nach Rom gefahren. Wir haben viel gesehen und das Essen war toll. Als Nächstes möchte ich nach Wien fahren, weil ich die Stadt noch nicht kenne."
            },
            {
              type: "speak",
              prompt: "Der Prüfer fragt nach: „Was machen Sie gern in Ihrer Freizeit? Mit wem? Wie oft?“ (Responde: qué haces en tu tiempo libre, con quién y con qué frecuencia.)",
              checklist: [
                { label: "Aktivität", keywords: ["gern", "gerne", "mache", "spiele", "gehe", "lese", "koche", "treibe"] },
                { label: "Mit wem", keywords: ["mit", "freunde", "freundin", "familie", "allein"] },
                { label: "Wie oft", keywords: ["oft", "jeden", "einmal", "zweimal", "manchmal", "selten", "woche", "wochenende"] }
              ],
              model: "In meiner Freizeit spiele ich gern Fußball. Ich spiele mit meinen Freunden, normalerweise zweimal pro Woche und manchmal auch am Wochenende."
            }
          ]
        },
        {
          title: "Aufgabe 2 – Gemeinsam etwas planen",
          instructions: "Sie planen mit Ihrem Partner einen Kursausflug. Fragen: Wohin? Wann? Wie reisen? Was mitnehmen? Noch etwas? Machen Sie Vorschläge, reagieren Sie und einigen Sie sich.<br><i>Planificáis con vuestro compañero una excursión del curso: adónde, cuándo, cómo viajáis, qué lleváis y alguna cosa más. Proponed, reaccionad y poneos de acuerdo.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Wohin? Machen Sie einen Vorschlag für das Ziel des Ausflugs und begründen Sie ihn. (Propón el destino y justifícalo.)",
              checklist: [
                { label: "Vorschlag", keywords: ["wollen wir", "wie wäre", "wie waere", "ich schlage", "vielleicht", "wir können", "wir koennen", "ich möchte", "ich moechte", "sollen wir"] },
                { label: "Ziel", keywords: ["see", "berge", "stadt", "schloss", "museum", "park", "wien", "salzburg", "zoo", "meer"] },
                { label: "Begründung", keywords: ["weil", "denn", "schön", "schoen", "interessant", "toll", "gern"] }
              ],
              model: "Wie wäre es mit einem Ausflug zum Neusiedler See? Dort ist es schön und wir können schwimmen oder spazieren gehen."
            },
            {
              type: "speak",
              prompt: "Ihr Partner schlägt vor: „Wir könnten ins Museum gehen.“ Reagieren Sie freundlich und machen Sie einen Gegenvorschlag. (Reacciona con amabilidad y contrapropón.)",
              checklist: [
                { label: "Reaktion", keywords: ["gute idee", "ja", "gern", "gerne", "einverstanden", "aber", "leider", "nicht so"] },
                { label: "Gegenvorschlag", keywords: ["lieber", "oder", "wie wäre", "wie waere", "vielleicht", "stattdessen"] }
              ],
              model: "Das ist eine gute Idee, aber ich glaube, bei schönem Wetter ist ein Museum schade. Wie wäre es lieber mit einem Spaziergang am See und danach einem Museum?"
            },
            {
              type: "speak",
              prompt: "Wann? Schlagen Sie einen Tag und eine Uhrzeit vor. (Propón día y hora.)",
              checklist: [
                { label: "Tag", keywords: ["samstag", "sonntag", "freitag", "wochenende", "nächste woche", "naechste woche", "montag", "dienstag"] },
                { label: "Uhrzeit", keywords: ["uhr", "um", "morgens", "vormittag", "früh", "frueh"] }
              ],
              model: "Ich schlage Samstag vor. Wir können uns um 9 Uhr treffen, dann haben wir den ganzen Tag Zeit."
            },
            {
              type: "speak",
              prompt: "Wie reisen Sie? Sprechen Sie über das Verkehrsmittel und die Kosten. (¿Cómo viajáis? Habla del transporte y del precio.)",
              checklist: [
                { label: "Verkehrsmittel", keywords: ["zug", "bus", "auto", "fahrrad", "fahren", "mit dem", "mit der"] },
                { label: "Kosten oder Dauer", keywords: ["kostet", "euro", "teuer", "billig", "günstig", "guenstig", "dauert", "stunde", "stunden"] }
              ],
              model: "Wir können mit dem Zug fahren. Das ist billiger und bequemer als mit dem Auto. Die Fahrt dauert nur eine Stunde und kostet etwa 10 Euro."
            },
            {
              type: "speak",
              prompt: "Was nehmen Sie mit? Machen Sie einen Vorschlag und fragen Sie Ihren Partner. (¿Qué lleváis? Propón y pregunta a tu compañero.)",
              checklist: [
                { label: "Gegenstände (Essen, Getränke, Kleidung)", keywords: ["essen", "trinken", "getränke", "getraenke", "sonnencreme", "badesachen", "jacke", "regenschirm", "kamera", "brötchen", "broetchen"] },
                { label: "Frage an den Partner", keywords: ["bringst", "nimmst", "was nimmst", "kannst du", "sollen wir", "?"] }
              ],
              model: "Ich nehme etwas zu essen und zu trinken mit. Was nimmst du mit? Kannst du bitte Sonnencreme und Badesachen mitbringen?"
            },
            {
              type: "speak",
              prompt: "Noch etwas? Fragen Sie nach einer weiteren Idee (z. B. Fotos, Einladung an andere Kursteilnehmer). (¿Algo más? Pregunta o propón otra idea.)",
              checklist: [
                { label: "Zusätzliche Idee", keywords: ["fotos", "einladen", "kursteilnehmer", "lehrerin", "lehrer", "spiel", "kamera", "gruppe", "musik"] },
                { label: "Frage oder Vorschlag", keywords: ["wollen wir", "sollen wir", "wie wäre", "wie waere", "was", "?", "vielleicht"] }
              ],
              model: "Sollen wir auch die anderen Kursteilnehmer einladen? Dann können wir ein Gruppenfoto machen. Was meinst du?"
            },
            {
              type: "speak",
              prompt: "Abschluss: Fassen Sie zusammen, was Sie geplant haben, und verabschieden Sie sich vom Partner. (Resume lo planificado y despídete.)",
              checklist: [
                { label: "Zusammenfassung (Ziel, Tag, Verkehrsmittel)", keywords: ["also", "wir fahren", "treffen", "zusammen", "dann", "samstag", "zug", "see"] },
                { label: "Verabschiedung", keywords: ["bis", "tschüss", "tschuess", "dann bis", "freue mich", "auf wiedersehen"] }
              ],
              model: "Also, wir fahren am Samstag mit dem Zug zum See und nehmen Essen und Getränke mit. Wir treffen uns um 9 Uhr am Bahnhof. Ich freue mich schon! Bis Samstag!"
            }
          ]
        }
      ]
    }
  ]
});
