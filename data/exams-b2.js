// Simulacros B2 (contenido ORIGINAL de la app, no oficial): Goethe-Zertifikat B2, telc Deutsch B2 y ÖSD Zertifikat B2.
window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.exams = COURSE.exams || [];

// ===================================================================
// SIMULACRO B2 — formato Goethe-Zertifikat B2
// ===================================================================
COURSE.exams.push({
  id: "exam-b2",
  code: "B2",
  provider: "Goethe-Institut",
  order: 1,
  title: "Simulacro de examen B2 (formato Goethe-Zertifikat B2)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales del Goethe-Institut son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura del Goethe-Zertifikat B2 para adultos. Módulos: Lesen (leer, 5 partes, 30 ítems, 65 min), Hören (escuchar, 4 partes, 30 ítems, unos 40 min), Schreiben (escribir, 2 tareas: mensaje en un foro de unas 150 palabras y mensaje formal de unas 100 palabras, 75 min) y Sprechen (hablar, 2 partes: presentación y discusión, unos 15 min en parejas tras 15 min de preparación). En el examen real cada módulo vale 100 puntos y se aprueba con 60; en la app se aprueba cada módulo con un 60 %. Incluye además un módulo extra de Mediación (español ↔ alemán), que NO forma parte del examen Goethe: procede del Volumen complementario del MCER y de las pruebas de certificación de las EOI en España. El examen oficial es modular: puedes presentarte a todos los módulos o solo a algunos. Antes de inscribirte, haz el Modellsatz oficial gratuito (enlaces abajo) cronometrándote.",
  requires: "b2-2",
  officialName: "Goethe-Zertifikat B2",
  officialUrl: "https://www.goethe.de/de/spr/prf/ueb/pb2.html",
  extraLinks: [
    { label: "Modellsatz oficial Goethe-Zertifikat B2 para adultos (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf" },
    { label: "Materiales de práctica del Goethe-Zertifikat B2", url: "https://www.goethe.de/ins/de/de/prf/gzb2/ue9.html" },
    { label: "Goethe-Institut Madrid: Goethe-Zertifikat B2 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/mad/prf/gzb2.cfm" },
    { label: "Goethe-Institut Barcelona: Goethe-Zertifikat B2 (fechas e inscripción)", url: "https://www.goethe.de/ins/es/es/sta/bcn/prf/gzb2.cfm" },
    { label: "Exámenes de alemán del Goethe-Institut en España", url: "https://www.goethe.de/ins/es/es/spr/prf.html" },
    { label: "Prüfungstrainings: todos los materiales de preparación del Goethe-Institut", url: "https://www.goethe.de/de/spr/prf/ueb.html" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 65,
      description: "5 partes, 30 ítems: foro con opiniones, texto con frases que insertar, artículo de prensa, proyectos de voluntariado y un reglamento.",
      parts: [
        {
          title: "Teil 1 – Forum: Wer sagt was?",
          instructions: "Lesen Sie die Aufgaben 1 bis 9 und die vier Forumsbeiträge. Wer sagt was? Wählen Sie für jede Aufgabe die passende Person a, b, c oder d. Jede Person kann mehrmals gewählt werden.<br><i>Lee los cuatro mensajes del foro y decide qué persona expresa cada idea. Tiempo recomendado: 12 minutos.</i>",
          blocks: [
            { type: "reading", title: "Forum: Vier-Tage-Woche – Traum oder Illusion?", de: "Jonas: Seit unsere Agentur im Frühjahr die Vier-Tage-Woche getestet hat, möchte ich nicht mehr zurück. Ich arbeite zwar nur noch 32 Stunden bei vollem Gehalt, erledige aber nahezu dieselbe Arbeit wie früher. Das geht, weil wir die Besprechungen halbiert haben und freitags nicht mehr ständig E-Mails beantworten. Außerdem bin ich deutlich ausgeruhter, und die Ideen sprudeln wieder. Für Branchen mit Schichtbetrieb mag das schwieriger sein, aber in Büros sollte es zum Standard werden.\nMira: Ich bin Krankenschwester, und für uns klingt das wie ein Märchen. Wir haben schon jetzt zu wenig Personal; wenn jede Kraft einen Tag weniger arbeitet, bricht die Versorgung der Patienten zusammen. Ich finde es ungerecht, dass nur Büroangestellte von solchen Modellen profitieren. Bevor man über kürzere Arbeitszeiten spricht, sollte man erst einmal für bessere Bezahlung und ausreichend Personal in sozialen Berufen sorgen.\nFrank: Als Inhaber einer kleinen Schreinerei kann ich mir das schlicht nicht leisten. Meine Kunden erwarten pünktliche Lieferung, und Fachkräfte finde ich ohnehin kaum. Trotzdem habe ich meinen Leuten angeboten, ihre Wochenarbeitszeit selbst einzuteilen, etwa vier längere Tage statt fünf kurzer. Das nehmen überraschend viele an, und die Krankmeldungen sind seitdem zurückgegangen. Eine starre gesetzliche Regelung wäre dagegen der falsche Weg.\nSelin: Ich bin Studentin und jobbe nebenbei im Callcenter. Mich beschäftigt weniger die Zahl der Arbeitstage als die Planbarkeit: Oft erfahre ich erst am Vortag, wann ich arbeiten soll. Eine Vier-Tage-Woche hilft mir wenig, wenn mein Dienstplan trotzdem ständig wechselt. Wichtiger wäre ein verbindlicher Plan, der mindestens zwei Wochen im Voraus feststeht. Dann könnte ich auch mein Studium besser organisieren." }
          ],
          exercises: [
            { type: "mc", q: "1. Diese Person hat selbst erlebt, dass eine kürzere Arbeitswoche die Leistung nicht verringert.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 0, explain: "a) Jonas: «erledige aber nahezu dieselbe Arbeit wie früher» — hace casi el mismo trabajo en menos horas." },
            { type: "mc", q: "2. Diese Person hält das Modell in ihrem Beruf für unrealistisch.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 1, explain: "b) Mira: en su hospital ya falta personal («zu wenig Personal»); con un día menos se hundiría la atención." },
            { type: "mc", q: "3. Diese Person lehnt eine allgemeine gesetzliche Vorschrift ab.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 2, explain: "c) Frank: «Eine starre gesetzliche Regelung wäre dagegen der falsche Weg»." },
            { type: "mc", q: "4. Diese Person wünscht sich vor allem verlässliche Arbeitszeiten.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 3, explain: "d) Selin: le importa la «Planbarkeit» (poder planificar), no tanto los días de trabajo." },
            { type: "mc", q: "5. Diese Person meint, dass zuerst andere Missstände beseitigt werden müssen.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 1, explain: "b) Mira: «Bevor man über kürzere Arbeitszeiten spricht, sollte man erst …» — primero mejores sueldos y más personal." },
            { type: "mc", q: "6. Diese Person berichtet, dass sich weniger Beschäftigte krankgemeldet haben.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 2, explain: "c) Frank: «die Krankmeldungen sind seitdem zurückgegangen»." },
            { type: "mc", q: "7. Diese Person hat Zeit gewonnen, weil es weniger Besprechungen gibt.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 0, explain: "a) Jonas: «weil wir die Besprechungen halbiert haben»." },
            { type: "mc", q: "8. Diese Person hat Schwierigkeiten, ihr Studium mit dem Nebenjob zu vereinbaren.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 3, explain: "d) Selin: con turnos que cambian a última hora le cuesta organizar los estudios." },
            { type: "mc", q: "9. Diese Person fürchtet, Aufträge nicht rechtzeitig erledigen zu können.", options: ["a) Jonas", "b) Mira", "c) Frank", "d) Selin"], answer: 2, explain: "c) Frank: «Meine Kunden erwarten pünktliche Lieferung» y no encuentra personal cualificado." }
          ]
        },
        {
          title: "Teil 2 – Sätze einfügen",
          instructions: "Lesen Sie den Text und die Aufgaben 10 bis 15. Welcher Satz (a–h) passt in welche Lücke? Zwei Sätze bleiben übrig. Jeden Satz dürfen Sie nur einmal verwenden.<br><i>Elige la frase que encaja en cada hueco: fíjate en pronombres, conectores y en la lógica del párrafo. Sobran dos frases. Tiempo recomendado: 15 minutos.</i>",
          blocks: [
            { type: "reading", title: "Die Stadtbibliothek als „dritter Ort“", de: "Wer heute eine moderne Stadtbibliothek betritt, erwartet nicht mehr unbedingt die gewohnte Stille. In vielen Häusern gibt es Cafés, Spielecken, Nähmaschinen zum Ausleihen und sogar 3D-Drucker. [10] Bibliothekare sprechen vom „dritten Ort“, einem Platz neben dem Zuhause und dem Arbeitsplatz, an dem man sich aufhalten kann, ohne etwas kaufen zu müssen.\nDer Wandel hat einen einfachen Grund: Die Zahl der ausgeliehenen Bücher geht seit Jahren zurück. [11] Die Leiterin der Stadtbibliothek Kassel, Heike Brandt, sieht darin keine Krise, sondern eine Chance. „Wir sind einer der wenigen Orte, die für alle offen sind – unabhängig von Alter, Einkommen oder Herkunft“, sagt sie. [12] Seitdem kommen deutlich mehr Menschen als vor dem Umbau, darunter viele Jugendliche, die zuvor nie eine Bibliothek besucht hatten.\nKritiker befürchten allerdings, dass das Kerngeschäft darunter leiden könnte. [13] Brandt widerspricht: Der Bestand sei nicht kleiner geworden, er werde nur anders präsentiert. Statt in langen Regalreihen stehen die Bücher nun thematisch sortiert und mit dem Titelbild nach vorn, sodass man sie leichter entdeckt. [14]\nAuch finanziell ist der Umbau nicht unumstritten. Die Stadt investierte drei Millionen Euro, während an anderer Stelle gespart werden musste. Brandt hält das Geld dennoch für gut angelegt: Eine Bibliothek verhindere Einsamkeit, fördere Bildung und koste pro Besucher weniger als fast jede andere öffentliche Einrichtung. [15] Wer sich selbst ein Bild machen möchte, sollte einfach vorbeigehen – zum Lesen muss man nicht einmal ein Buch dabeihaben.\n\nSätze a–h:\na) Sie fürchten, dass für die Bücher bald kein Platz mehr bleibt, weil Spielecken und Werkstätten immer mehr Raum einnehmen.\nb) Die Stadt will deshalb in den kommenden Jahren zwei weitere Zweigstellen nach demselben Muster umbauen.\nc) Die Bibliothek ist damit nicht mehr nur ein Ort zum Lesen, sondern ein Treffpunkt für die ganze Nachbarschaft.\nd) Die Ausleihzahlen der Romane sind dadurch im letzten Jahr sogar leicht gestiegen.\ne) Viele Menschen laden sich E-Books herunter oder hören Hörbücher, ohne dafür das Haus zu verlassen.\nf) Die meisten Besucher kommen aus den Nachbarstädten und nutzen die Bibliothek nur selten.\ng) Deshalb hat man bei der Renovierung vor drei Jahren bewusst auf Aufenthaltsqualität gesetzt: Sofas, WLAN und ein Lesecafé im Erdgeschoss.\nh) Die Mitarbeiter müssen dafür eine zusätzliche Ausbildung als Sozialarbeiter absolvieren." }
          ],
          exercises: [
            { type: "mc", q: "10. Welcher Satz passt in Lücke [10]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 2, explain: "c): «damit» resume la lista anterior (cafés, 3D…) y prepara el concepto del «dritten Ort» de la frase siguiente." },
            { type: "mc", q: "11. Welcher Satz passt in Lücke [11]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 4, explain: "e): explica el motivo del descenso de préstamos (E-Books, Hörbücher). Después, «darin» (= en ese descenso) enlaza con Heike Brandt." },
            { type: "mc", q: "12. Welcher Satz passt in Lücke [12]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 6, explain: "g): «Deshalb» deduce de la cita anterior (abierto a todos) la reforma; «Seitdem» (= desde la renovación) continúa después." },
            { type: "mc", q: "13. Welcher Satz passt in Lücke [13]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 0, explain: "a): concreta la crítica («Sie fürchten …»); Brandt «widerspricht» a que haya menos libros." },
            { type: "mc", q: "14. Welcher Satz passt in Lücke [14]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 3, explain: "d): consecuencia de la nueva presentación de los libros (dadurch). f) y h) no encajan con el hilo del texto." },
            { type: "mc", q: "15. Welcher Satz passt in Lücke [15]?", options: ["a", "b", "c", "d", "e", "f", "g", "h"], answer: 1, explain: "b): «deshalb» extrae la consecuencia de la valoración positiva de Brandt: más sucursales con el mismo modelo." }
          ]
        },
        {
          title: "Teil 3 – Pressetext",
          instructions: "Lesen Sie den Text und die Aufgaben 16 bis 21. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Lee el artículo y elige la opción correcta. Las opciones parafrasean el texto: no busques las mismas palabras. Tiempo recomendado: 15 minutos.</i>",
          blocks: [
            { type: "reading", title: "Ausschlafen für bessere Noten?", de: "Um 7.30 Uhr beginnt in den meisten deutschen Schulen der Unterricht – für viele Jugendliche eine Zeit, zu der ihr Körper noch im Nachtmodus läuft. Schlafforscher erklären das mit der biologischen Uhr: In der Pubertät verschiebt sich der Schlaf-Wach-Rhythmus um etwa zwei Stunden nach hinten. Wer mit 16 abends um 22 Uhr nicht müde ist, ist deshalb nicht faul, sondern biologisch ein „Spättyp“.\nAn einem Gymnasium in Münster wollte man es genau wissen. Ein Jahr lang begann der Unterricht für die Oberstufe erst um 9 Uhr. Begleitet wurde der Versuch von der Schlafmedizinerin Prof. Dr. Lena Hartmann. Ihr Ergebnis: Die Schülerinnen und Schüler schliefen im Schnitt 50 Minuten länger, fehlten seltener und gaben an, sich im Unterricht besser konzentrieren zu können. Die Noten hätten sich allerdings kaum verändert, räumt Hartmann ein. „Wir haben keinen Sprung in den Leistungen gesehen. Aber die Stimmung war besser, und es gab weniger Krankmeldungen.“\nNicht alle sind begeistert. Viele Eltern berichten, dass ihnen der späte Beginn den Arbeitsalltag erschwert: Wer morgens um sieben aus dem Haus muss, kann die Kinder nicht mehr zur Schule bringen. Außerdem endet der Unterricht später, was den Nachmittag verkürzt – für Sport, Musikschule und Nachhilfe bleibt weniger Zeit. Der Schulleiter Thomas Weiß sieht darin kein unlösbares Problem: „Wir haben den Nachmittagsunterricht gekürzt und die Hausaufgaben reduziert. Dann ging es.“\nEin weiteres Argument der Skeptiker: Die Arbeitswelt beginne schließlich auch früh. Müsse man Jugendliche nicht darauf vorbereiten? Hartmann hält das für wenig überzeugend. „Wir lassen Kinder ja auch nicht im Dunkeln lernen, nur weil es später mal Nachtschichten gibt. Schule sollte Bedingungen schaffen, unter denen junge Menschen ihr Potenzial entfalten können.“ Sie räumt aber ein, dass die Studienlage noch dünn sei; für verlässliche Aussagen müssten mehr Schulen und längere Zeiträume untersucht werden.\nDas Kultusministerium will den Versuch deshalb ausweiten. Ab dem nächsten Schuljahr sollen zehn weitere Schulen in Nordrhein-Westfalen mitmachen. Eine landesweite Regelung sei aber vorerst nicht geplant." }
          ],
          exercises: [
            { type: "mc", q: "16. Warum sind viele Jugendliche abends noch nicht müde?", options: ["a) Sie schauen abends zu lange auf ihr Handy.", "b) Ihre biologische Uhr verschiebt sich in der Pubertät nach hinten.", "c) Sie bewegen sich in der Schule zu wenig."], answer: 1, explain: "b): el ritmo sueño-vigilia se retrasa unas dos horas en la pubertad. El texto no menciona el móvil ni el deporte." },
            { type: "mc", q: "17. Was ergab der Versuch in Münster?", options: ["a) Die Jugendlichen schliefen länger und konnten sich besser konzentrieren.", "b) Die Noten haben sich deutlich verbessert.", "c) Es gab mehr Krankmeldungen."], answer: 0, explain: "a): dormían 50 minutos más y se concentraban mejor. Las notas apenas cambiaron y las bajas por enfermedad disminuyeron." },
            { type: "mc", q: "18. Was kritisieren viele Eltern?", options: ["a) Der Unterricht endet für ihre Kinder zu früh.", "b) Die Kinder haben zu viele Hausaufgaben.", "c) Der späte Beginn passt nicht zu ihren eigenen Arbeitszeiten."], answer: 2, explain: "c): quien sale de casa a las siete ya no puede llevar a los niños al colegio." },
            { type: "mc", q: "19. Wie geht Schulleiter Weiß mit dem verkürzten Nachmittag um?", options: ["a) Er hält das Problem für nicht lösbar.", "b) Er hat Nachmittagsunterricht und Hausaufgaben reduziert.", "c) Er hat den Schultag verlängert."], answer: 1, explain: "b): «Wir haben den Nachmittagsunterricht gekürzt und die Hausaufgaben reduziert»." },
            { type: "mc", q: "20. Was hält Hartmann vom Argument, die Arbeitswelt beginne früh?", options: ["a) Sie findet es überzeugend.", "b) Sie meint, Jugendliche müssten sich früh an Nachtschichten gewöhnen.", "c) Sie hält es für wenig überzeugend."], answer: 2, explain: "c): «Hartmann hält das für wenig überzeugend» y lo ilustra con el ejemplo de aprender a oscuras." },
            { type: "mc", q: "21. Was plant das Kultusministerium?", options: ["a) Eine landesweite Regelung zum späteren Schulbeginn.", "b) Den Versuch an weiteren Schulen fortzusetzen.", "c) Den Versuch zu beenden."], answer: 1, explain: "b): diez colegios más participarán el próximo curso; una regulación para todo el Land «nicht geplant»." }
          ]
        },
        {
          title: "Teil 4 – Ehrenamt: Projekte zuordnen",
          instructions: "Lesen Sie die Aufgaben 22 bis 27 und die Texte a bis g. Welches Projekt passt zu welcher Person? Sie können jedes Projekt nur einmal verwenden. Ein Projekt bleibt übrig.<br><i>Relaciona cada persona con el proyecto de voluntariado que mejor encaja con sus condiciones. Sobra un proyecto. Tiempo recomendado: 12 minutos.</i>",
          blocks: [
            { type: "reading", title: "Ehrenamt in unserer Stadt – Projekte stellen sich vor", de: "a) Lesepaten: Freiwillige lesen einmal pro Woche in Grundschulen Kindern vor, die zu Hause kaum Kontakt zu Büchern haben. Der Zeitaufwand beträgt eine Stunde an einem festen Wochentag. Pädagogische Vorkenntnisse sind nicht nötig, Geduld und Freude am Vorlesen schon.\nb) Digitalcafé 60+: Ältere Menschen lernen, mit Smartphone, Tablet und Online-Banking umzugehen. Gesucht werden technikbegeisterte Menschen, die geduldig erklären können. Die Termine sind flexibel: Wer nur ab und zu Zeit hat, kann sich einfach für einzelne Nachmittage eintragen.\nc) Foodsharing: Wir holen übrig gebliebene Lebensmittel bei Bäckereien und Supermärkten ab, bevor sie im Müll landen, und verteilen sie kostenlos. Die Abholungen finden abends zwischen 19 und 21 Uhr statt. Ein Fahrrad mit Anhänger oder ein Auto ist von Vorteil.\nd) Tierheim-Hilfe: Wir suchen Menschen, die mit Hunden spazieren gehen und Katzen beschäftigen. Gearbeitet wird am Wochenende; wir erwarten eine Zusage für mindestens sechs Monate und Zuverlässigkeit.\ne) Stadtteil-Tandem: Alteingesessene und Neuzugewanderte treffen sich alle zwei Wochen zum Gespräch und gehen auch gemeinsam zu Ämtern oder Arztterminen. Besonders willkommen sind Menschen, die aus eigener Erfahrung wissen, wie schwierig der Start in einem neuen Land ist.\nf) Kassenwart gesucht: Ein Sportverein mit 300 Mitgliedern sucht jemanden mit Kenntnissen in der Buchhaltung, der die Vereinsfinanzen verwaltet. Die Arbeit lässt sich zu Hause erledigen und dauert etwa fünf Stunden im Monat.\ng) Essbare Stadt: Wir bauen in einem Gemeinschaftsgarten Gemüse und Kräuter an. Jeden Samstagvormittag wird gemeinsam gegärtnert; Kinder sind ausdrücklich willkommen und bekommen eigene Beete. Im Winter pausiert das Projekt." }
          ],
          exercises: [
            { type: "mc", q: "22. Eine pensionierte Lehrerin möchte Kindern mit Leseproblemen helfen, aber nur ein paar Stunden pro Woche.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 0, explain: "a): Lesepaten — una hora semanal con niños que casi no tienen contacto con los libros." },
            { type: "mc", q: "23. Ein IT-Fachmann mit wechselnden Arbeitszeiten möchte sein technisches Wissen gelegentlich weitergeben.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 1, explain: "b): Digitalcafé — fechas flexibles; puedes apuntarte solo a algunas tardes." },
            { type: "mc", q: "24. Eine Buchhalterin würde sich gern von zu Hause aus engagieren.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 5, explain: "f): Kassenwart — contabilidad que se hace desde casa (unas cinco horas al mes)." },
            { type: "mc", q: "25. Ein Student mit Lastenrad möchte abends gegen Lebensmittelverschwendung aktiv werden.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 2, explain: "c): Foodsharing — recogidas por la tarde-noche, bicicleta con remolque ventajosa." },
            { type: "mc", q: "26. Eine Familie mit zwei kleinen Kindern sucht ein Projekt für Samstage, bei dem die Kinder mitmachen dürfen.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 6, explain: "g): Essbare Stadt — los sábados por la mañana y «Kinder sind ausdrücklich willkommen»." },
            { type: "mc", q: "27. Ein Mann, der vor Jahren selbst eingewandert ist, möchte Neuankömmlingen beim Alltag helfen.", options: ["a", "b", "c", "d", "e", "f", "g"], answer: 4, explain: "e): Stadtteil-Tandem — buscan a quien conoce por experiencia propia lo difícil que es llegar a un país nuevo. d) sobra." }
          ]
        },
        {
          title: "Teil 5 – Nutzungsordnung",
          instructions: "Lesen Sie die Aufgaben 28 bis 30 und den Text. In welchem Abschnitt (a–f) finden Sie die Information, die Sie brauchen?<br><i>Lee el reglamento de un espacio de coworking y localiza en qué apartado se responde a cada situación. Tiempo recomendado: 8 minutos.</i>",
          blocks: [
            { type: "reading", title: "Nutzungsordnung des Coworking-Spaces „Werkbank“", de: "a) Mitgliedschaft und Zugang: Jedes Mitglied erhält eine Chipkarte, die nicht übertragbar ist. Der Verlust der Karte ist sofort an der Rezeption zu melden; die Ersatzkarte kostet 15 Euro. Gäste dürfen nur in Begleitung eines Mitglieds eintreten, höchstens an drei Tagen pro Monat.\nb) Arbeitsplätze: Offene Arbeitsplätze können nicht reserviert werden. Feste Schreibtische sind den Inhabern eines Dauertarifs vorbehalten. Persönliche Gegenstände sind abends mitzunehmen, da über Nacht nichts liegen bleiben darf.\nc) Telefonate und Lärm: Telefongespräche sind ausschließlich in den Telefonboxen zu führen, Videokonferenzen im Konferenzraum oder in den Boxen. Im offenen Bereich gilt Zimmerlautstärke.\nd) Konferenzräume: Die Räume werden über die App gebucht, spätestens 24 Stunden im Voraus. Eine Stornierung ist bis zwei Stunden vor Beginn kostenlos; danach wird die Hälfte der Gebühr berechnet.\ne) Küche: Kaffee und Tee sind im Preis enthalten. Geschirr ist nach Gebrauch in die Spülmaschine zu stellen. Lebensmittel im Kühlschrank müssen mit Namen und Datum beschriftet werden; nicht beschriftete Waren werden freitags entsorgt.\nf) Kündigung: Der Monatstarif kann mit einer Frist von 14 Tagen zum Monatsende gekündigt werden, der Dauertarif mit einer Frist von drei Monaten. Die Kündigung muss schriftlich oder über das Mitgliederportal erfolgen." }
          ],
          exercises: [
            { type: "mc", q: "28. Sie haben gestern Ihre Chipkarte verloren und möchten wissen, was zu tun ist.", options: ["a", "b", "c", "d", "e", "f"], answer: 0, explain: "a): hay que avisar enseguida en recepción; la tarjeta de sustitución cuesta 15 €." },
            { type: "mc", q: "29. Sie müssen morgen früh um 8 Uhr einen gebuchten Besprechungsraum absagen und möchten wissen, ob das etwas kostet.", options: ["a", "b", "c", "d", "e", "f"], answer: 3, explain: "d): la cancelación es gratuita hasta dos horas antes; después se cobra la mitad." },
            { type: "mc", q: "30. Sie wollen Ihren Monatstarif beenden und fragen sich, wie lange Sie noch zahlen müssen.", options: ["a", "b", "c", "d", "e", "f"], answer: 5, explain: "f): la tarifa mensual se cancela con 14 días de preaviso para final de mes." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 40,
      description: "4 partes, 30 ítems: cinco conversaciones breves (una vez), una entrevista de radio, una discusión entre varias personas (una vez) y una conferencia.",
      parts: [
        {
          title: "Teil 1 – Kurze Gespräche",
          instructions: "Sie hören fünf kurze Gespräche. Sie hören jedes Gespräch einmal. Zu jedem Gespräch lösen Sie zwei Aufgaben: Zuerst „Richtig oder falsch?“, dann die richtige Lösung a, b oder c.<br><i>Cinco conversaciones breves, una sola escucha. Para cada una hay una tarea de verdadero/falso y otra de opción múltiple. Lee las preguntas antes de escuchar (90 segundos en el examen).</i>",
          blocks: [
            { type: "audio", title: "Gespräch 1 (Aufgaben 1–2)", lines: [
              { s: "Anna", de: "Hast du schon gehört? Die Dienstreise nach Lissabon wird gestrichen." },
              { s: "Tim", de: "Wirklich? Ich hatte schon den Flug gebucht." },
              { s: "Anna", de: "Die Chefin meint, die Verhandlung könne man genauso gut per Video führen. Das spart Reisekosten." },
              { s: "Tim", de: "Na ja, persönlich wäre es besser gewesen, aber gut. Kann ich den Flug stornieren?" },
              { s: "Anna", de: "Ja, aber nur noch bis morgen Mittag kostenlos. Schick die Buchung am besten gleich an die Buchhaltung." }
            ] },
            { type: "audio", title: "Gespräch 2 (Aufgaben 3–4)", lines: [
              { s: "Frau Kaya", de: "Guten Tag, Kaya hier. Ich rufe wegen der Wohnung in der Gartenstraße an." },
              { s: "Herr Bauer", de: "Ach ja, die Zweizimmerwohnung. Die ist leider seit gestern vergeben, aber nächsten Monat wird im selben Haus eine Dreizimmerwohnung frei." },
              { s: "Frau Kaya", de: "Wie hoch wäre denn die Miete?" },
              { s: "Herr Bauer", de: "Etwas mehr: 980 Euro warm. Dafür gibt es einen Balkon und einen Kellerraum. Besichtigen kann man die Wohnung aber erst Mitte des Monats, weil die Mieter noch darin wohnen." },
              { s: "Frau Kaya", de: "Gut, dann melde ich mich Mitte des Monats noch einmal." }
            ] },
            { type: "audio", title: "Gespräch 3 (Aufgaben 5–6)", lines: [
              { s: "Kunde", de: "Mein Rad macht seit Tagen komische Geräusche beim Bremsen." },
              { s: "Mechaniker", de: "Das sind wahrscheinlich die Bremsbeläge. Die müsste ich austauschen. Das kostet mit Arbeitszeit etwa 40 Euro." },
              { s: "Kunde", de: "Kann ich das Rad gleich dalassen?" },
              { s: "Mechaniker", de: "Heute nicht, wir sind bis Donnerstag voll. Wenn Sie es Freitag früh bringen, ist es am Abend fertig." },
              { s: "Kunde", de: "Dann komme ich am Freitag. Brauche ich dafür einen Termin?" },
              { s: "Mechaniker", de: "Nein, kommen Sie einfach vorbei." }
            ] },
            { type: "audio", title: "Gespräch 4 (Aufgaben 7–8)", lines: [
              { s: "Lea", de: "Ich habe mein Fitnessstudio gekündigt. Ehrlich, ich war in drei Monaten nur zweimal da." },
              { s: "Nora", de: "Aber hast du nicht einen Vertrag mit zwölf Monaten Laufzeit?" },
              { s: "Lea", de: "Doch, aber bei einem Umzug gibt es ein Sonderkündigungsrecht. Ich ziehe ja im Mai nach Leipzig. Ich musste nur eine Meldebescheinigung schicken." },
              { s: "Nora", de: "Ich überlege auch aufzuhören. Stattdessen gehe ich jetzt lieber mit der Laufgruppe joggen – umsonst und draußen." },
              { s: "Lea", de: "Da komme ich mit!" }
            ] },
            { type: "audio", title: "Gespräch 5 (Aufgaben 9–10)", lines: [
              { s: "Student", de: "Ich möchte das Fach wechseln, von Biologie zu Informatik. Geht das noch im laufenden Semester?" },
              { s: "Beraterin", de: "Ein Wechsel ist nur zum Semesterbeginn möglich. Die Bewerbungsfrist für das Wintersemester endet am 15. Juli. Ihre bisherigen Leistungen können eventuell angerechnet werden, zum Beispiel Statistik." },
              { s: "Student", de: "Dafür brauche ich sicher Unterlagen, oder?" },
              { s: "Beraterin", de: "Ja, eine Notenübersicht und eine Beschreibung der besuchten Kurse. Dann prüft der Prüfungsausschuss, was anerkannt wird." }
            ] }
          ],
          exercises: [
            { type: "tf", q: "1. Die Dienstreise nach Lissabon findet wie geplant statt.", answer: false, explain: "Falsch: «wird gestrichen» — se cancela y la negociación será por vídeo." },
            { type: "mc", q: "2. Was soll Tim tun?", options: ["a) Die Verhandlung verschieben.", "b) Mit der Chefin sprechen.", "c) Den Flug bis morgen Mittag kostenlos stornieren."], answer: 2, explain: "c): la cancelación es gratuita solo hasta mañana a mediodía; debe enviar la reserva a contabilidad." },
            { type: "tf", q: "3. Die Zweizimmerwohnung ist noch frei.", answer: false, explain: "Falsch: «seit gestern vergeben» — ya está alquilada; se libera un piso de tres habitaciones." },
            { type: "mc", q: "4. Was wird Frau Kaya tun?", options: ["a) Die Wohnung sofort besichtigen.", "b) Sich Mitte des Monats wieder melden.", "c) Die Dreizimmerwohnung mieten."], answer: 1, explain: "b): «dann melde ich mich Mitte des Monats noch einmal»; no puede visitarla antes." },
            { type: "tf", q: "5. Der Mechaniker kann das Rad heute noch reparieren.", answer: false, explain: "Falsch: «Heute nicht, wir sind bis Donnerstag voll»." },
            { type: "mc", q: "6. Was muss der Kunde für den Freitag tun?", options: ["a) Telefonisch einen Termin vereinbaren.", "b) Das Rad zu Hause lassen.", "c) Nichts, er kann einfach vorbeikommen."], answer: 2, explain: "c): «Nein, kommen Sie einfach vorbei» — no hace falta cita." },
            { type: "tf", q: "7. Lea kann wegen ihres Umzugs vorzeitig kündigen.", answer: true, explain: "Richtig: «bei einem Umzug gibt es ein Sonderkündigungsrecht» (derecho de rescisión especial)." },
            { type: "mc", q: "8. Was möchte Nora statt des Fitnessstudios machen?", options: ["a) Mit einer Gruppe im Freien laufen.", "b) Ebenfalls nach Leipzig ziehen.", "c) In ein günstigeres Studio wechseln."], answer: 0, explain: "a): «mit der Laufgruppe joggen – umsonst und draußen»." },
            { type: "tf", q: "9. Der Student kann sein Fach jederzeit wechseln.", answer: false, explain: "Falsch: «Ein Wechsel ist nur zum Semesterbeginn möglich»." },
            { type: "mc", q: "10. Was braucht der Student, damit Leistungen angerechnet werden können?", options: ["a) Ein Motivationsschreiben.", "b) Einen Sprachtest.", "c) Eine Notenübersicht und Kursbeschreibungen."], answer: 2, explain: "c): «eine Notenübersicht und eine Beschreibung der besuchten Kurse»." }
          ]
        },
        {
          title: "Teil 2 – Radiointerview",
          instructions: "Sie hören ein Radiointerview. Sie hören das Interview zweimal. Dazu lösen Sie sechs Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Entrevista de radio con un carpintero que antes era banquero. Se escucha dos veces. Lee las preguntas (60 segundos) antes de empezar.</i>",
          blocks: [
            { type: "audio", title: "Interview: Vom Bankberater zum Tischler", lines: [
              { s: "Moderatorin", de: "Herr Lenz, Sie waren fünfzehn Jahre Bankberater und sind heute Tischler. Wie kam es zu diesem Wechsel?" },
              { s: "Herr Lenz", de: "Der Auslöser war eigentlich ein Burn-out vor vier Jahren. Ich saß zehn Stunden am Tag vor dem Bildschirm und hatte abends das Gefühl, nichts Greifbares geschaffen zu haben. Während der Auszeit habe ich in der Garage meines Vaters einen Stuhl gebaut – und gemerkt, wie zufrieden mich das macht." },
              { s: "Moderatorin", de: "Aber von einem Stuhl bis zur Ausbildung ist es ein weiter Weg." },
              { s: "Herr Lenz", de: "Das stimmt. Ich war damals 38 und musste mir erst die Frage stellen, ob ich noch einmal mit Anfang-Zwanzigjährigen in der Berufsschule sitzen möchte. Ich habe dann einen Betrieb gefunden, der Quereinsteiger ausdrücklich willkommen heißt, und die Lehre auf zwei Jahre verkürzt." },
              { s: "Moderatorin", de: "Finanziell war das sicher ein Einschnitt." },
              { s: "Herr Lenz", de: "Ja, ich verdiene heute etwa die Hälfte von früher. Meine Frau und ich haben die Ausgaben deutlich gesenkt, wir haben das Auto verkauft und eine kleinere Wohnung gesucht. Ohne ihre Unterstützung hätte ich das nicht geschafft." },
              { s: "Moderatorin", de: "Bereuen Sie es manchmal?" },
              { s: "Herr Lenz", de: "Selten. Anstrengend ist die körperliche Arbeit schon; im ersten Jahr hatte ich oft Rückenschmerzen. Aber ich habe heute viel mehr Energie als früher. Was mich überrascht hat: Meine ehemaligen Kollegen beneiden mich. Zwei von ihnen überlegen jetzt selbst, etwas ganz anderes zu machen." },
              { s: "Moderatorin", de: "Was würden Sie anderen raten, die einen ähnlichen Schritt erwägen?" },
              { s: "Herr Lenz", de: "Erst ein Praktikum machen. Eine Woche in einer Werkstatt sagt mehr als hundert Berufsbeschreibungen. Und man sollte realistisch rechnen: Nicht jeder kann sich Gehaltseinbußen leisten." }
            ] }
          ],
          exercises: [
            { type: "mc", q: "11. Was war der Auslöser für den Berufswechsel?", options: ["a) Ein Streit mit dem Vorgesetzten.", "b) Eine Erbschaft.", "c) Ein Burn-out und das Gefühl, nichts Greifbares zu schaffen."], answer: 2, explain: "c): «Burn-out vor vier Jahren» y la sensación de no producir nada tangible." },
            { type: "mc", q: "12. Wie hat Herr Lenz seine Ausbildung gemacht?", options: ["a) Er hat eine verkürzte Lehre gemacht.", "b) Er hat ein Studium begonnen.", "c) Er hat nur Abendkurse besucht."], answer: 0, explain: "a): «die Lehre auf zwei Jahre verkürzt» en una empresa que acoge a gente que cambia de profesión." },
            { type: "mc", q: "13. Wie wirkte sich der Wechsel finanziell aus?", options: ["a) Er verdient jetzt mehr als früher.", "b) Seine Frau bezahlt jetzt alles allein.", "c) Er verdient etwa halb so viel, und die Familie hat Ausgaben gesenkt."], answer: 2, explain: "c): «etwa die Hälfte von früher»; vendieron el coche y buscaron un piso más pequeño." },
            { type: "mc", q: "14. Wie beurteilt er die körperliche Arbeit?", options: ["a) Sie war anfangs schwer, gibt ihm aber heute mehr Energie.", "b) Sie ist so anstrengend, dass er die Arbeitszeit reduziert hat.", "c) Er leidet bis heute stark unter Schmerzen."], answer: 0, explain: "a): al principio dolores de espalda, ahora «viel mehr Energie»." },
            { type: "mc", q: "15. Wie reagierten seine ehemaligen Kollegen?", options: ["a) Sie machen sich über ihn lustig.", "b) Sie beneiden ihn, und zwei überlegen einen eigenen Wechsel.", "c) Sie haben gemeinsam mit ihm eine Werkstatt eröffnet."], answer: 1, explain: "b): «beneiden mich. Zwei von ihnen überlegen jetzt selbst …»." },
            { type: "mc", q: "16. Was rät Herr Lenz?", options: ["a) Sofort zu kündigen.", "b) Einen Kredit aufzunehmen.", "c) Zuerst ein Praktikum zu machen."], answer: 2, explain: "c): «Erst ein Praktikum machen»; además hay que calcular de forma realista la pérdida de sueldo." }
          ]
        },
        {
          title: "Teil 3 – Diskussion",
          instructions: "Sie hören eine Diskussion im Radio. Sie hören die Diskussion einmal. Dazu lösen Sie sechs Aufgaben. Wer sagt was? Wählen Sie a (Dr. Brandt), b (Frau Simon) oder c (beide).<br><i>Debate entre Dr. Brandt (a favor de prohibir los vuelos cortos) y Frau Simon (propietaria de una agencia de viajes). Decide quién dice cada cosa o si lo dicen ambos. Una sola escucha.</i>",
          blocks: [
            { type: "audio", title: "Forum aktuell: Kurzstreckenflüge verbieten?", lines: [
              { s: "Moderatorin", de: "Willkommen zu „Forum aktuell“. Heute fragen wir: Sollen Flüge unter 600 Kilometern verboten werden? Herr Dr. Brandt, Sie sind dafür." },
              { s: "Dr. Brandt", de: "Ja, und zwar aus einem einfachen Grund: Auf diesen Strecken ist der Zug oft kaum langsamer, aber pro Passagier verursacht ein Flugzeug ein Vielfaches an CO₂. Wenn wir ernsthaft Klimaziele erreichen wollen, müssen wir bei den einfachsten Fällen anfangen. Frankreich hat das übrigens für einige Strecken bereits eingeführt." },
              { s: "Moderatorin", de: "Frau Simon, Sie führen ein Reisebüro." },
              { s: "Frau Simon", de: "Ich bin nicht gegen Züge, im Gegenteil. Aber ein Verbot halte ich für den falschen Weg. Viele Verbindungen sind einfach nicht gut genug: Wer von Dresden nach Stuttgart will, muss zweimal umsteigen. Erst wenn die Bahn pünktlich und bezahlbar ist, werden die Leute freiwillig umsteigen." },
              { s: "Dr. Brandt", de: "Das sehe ich teilweise genauso, Frau Simon. Die Bahn muss besser werden. Aber ohne einen gewissen Druck passiert nichts – die Billigflüge sind einfach zu günstig, manchmal günstiger als das Taxi zum Flughafen." },
              { s: "Frau Simon", de: "Dann sollte man die Preise ehrlich gestalten und Kerosin besteuern, statt zu verbieten. Ein Verbot trifft vor allem Menschen mit wenig Geld, die sich den teuren Zug nicht leisten können." },
              { s: "Moderatorin", de: "Herr Brandt, ein Verbot träfe also die Geringverdiener?" },
              { s: "Dr. Brandt", de: "Das Argument nehme ich ernst. Deshalb schlage ich vor, die Einnahmen aus höheren Flugpreisen in günstige Bahntickets zu stecken. Außerdem betrifft ein Verbot vor allem Geschäftsreisende, und die könnten ihre Besprechungen häufig auch per Video führen." },
              { s: "Frau Simon", de: "Da gebe ich Ihnen recht. Im Geschäftsreiseverkehr steckt noch viel Potenzial. Meine Firmenkunden buchen seit der Pandemie ohnehin deutlich weniger Flüge." },
              { s: "Moderatorin", de: "Eine Frage zum Schluss: Wäre ein Kompromiss denkbar?" },
              { s: "Dr. Brandt", de: "Ja – eine Übergangszeit von fünf Jahren, in der die Bahn ausgebaut wird." },
              { s: "Frau Simon", de: "Dem könnte ich zustimmen, aber nur, wenn der Ausbau wirklich garantiert ist." }
            ] }
          ],
          exercises: [
            { type: "mc", q: "17. Diese Person verweist auf ein Land, in dem es ein solches Verbot schon gibt.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 0, explain: "a): Brandt: «Frankreich hat das übrigens … bereits eingeführt»." },
            { type: "mc", q: "18. Diese Person sieht in schlechten Zugverbindungen das Hauptproblem.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 1, explain: "b): Simon cita Dresden–Stuttgart con dos transbordos: la oferta ferroviaria no es suficiente." },
            { type: "mc", q: "19. Diese Person würde lieber den Treibstoff höher besteuern als ein Verbot erlassen.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 1, explain: "b): Simon: «Kerosin besteuern, statt zu verbieten»." },
            { type: "mc", q: "20. Diese Person räumt ein, dass die Bahn besser werden muss.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 2, explain: "c): Brandt: «Die Bahn muss besser werden»; Simon: solo cambiarán «wenn die Bahn pünktlich und bezahlbar ist»." },
            { type: "mc", q: "21. Diese Person möchte Mehreinnahmen für günstigere Bahntickets verwenden.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 0, explain: "a): Brandt propone destinar los ingresos de los vuelos más caros a billetes de tren baratos." },
            { type: "mc", q: "22. Diese Person würde einem Kompromiss nur unter einer Bedingung zustimmen.", options: ["a) Dr. Brandt", "b) Frau Simon", "c) Beide"], answer: 1, explain: "b): Simon aceptaría el periodo transitorio «nur, wenn der Ausbau wirklich garantiert ist»." }
          ]
        },
        {
          title: "Teil 4 – Vortrag",
          instructions: "Sie hören einen Vortrag. Sie hören den Vortrag zweimal. Dazu lösen Sie acht Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Conferencia sobre el microplástico. Se escucha dos veces. Las preguntas siguen el orden del texto.</i>",
          blocks: [
            { type: "audio", title: "Vortrag: Mikroplastik in unseren Flüssen", text: "Guten Abend, meine Damen und Herren, ich freue mich, dass so viele von Ihnen heute zu unserem Vortrag über Mikroplastik gekommen sind. Mein Name ist Dr. Nadine Krämer, ich arbeite am Institut für Gewässerforschung.\nZunächst eine Definition: Als Mikroplastik bezeichnet man Kunststoffteilchen, die kleiner als fünf Millimeter sind. Man unterscheidet zwei Arten. Primäres Mikroplastik wird gezielt hergestellt, etwa als Schleifmittel in Peelings. Sekundäres Mikroplastik entsteht erst später, wenn größere Plastikteile durch Sonne, Wellen und Reibung zerfallen. Nach Schätzungen macht diese zweite Gruppe den größten Teil aus.\nLange dachte man, das Problem betreffe vor allem die Ozeane. Unsere Messungen an Flüssen zeigen aber, dass die Belastung dort teilweise sogar höher ist. Die Flüsse sind sozusagen die Transportwege, über die das Plastik ins Meer gelangt. Besonders überrascht hat uns, dass der Reifenabrieb der wichtigste Einzelverursacher ist: Nach unseren Schätzungen stammt rund ein Drittel des Mikroplastiks von Autoreifen. Kleidung aus Polyester steht an zweiter Stelle; bei jedem Waschgang lösen sich Tausende Fasern.\nWas bedeutet das für uns Menschen? Wir nehmen Mikroplastik über Trinkwasser, Fisch und sogar über die Luft auf. Wie gefährlich das für die Gesundheit ist, wissen wir noch nicht genau. Die bisherige Forschung liefert Hinweise, aber keine Beweise für Schäden. Ich möchte deshalb ausdrücklich vor Panik warnen: Alarmismus hilft nicht, Vorsicht schon.\nWas können Sie selbst tun? Erstens: Waschen Sie synthetische Kleidung seltener und bei niedrigen Temperaturen. Zweitens: Es gibt Filterbeutel für Waschmaschinen, die einen Teil der Fasern auffangen. Drittens: Kaufen Sie, wenn möglich, Naturfasern und fahren Sie, wo es geht, Rad oder Bahn. Die größten Hebel liegen aber bei Politik und Industrie. Die Europäische Union hat 2023 den Verkauf von bewusst zugesetztem Mikroplastik, zum Beispiel in Kosmetik, eingeschränkt; für Reifen und Textilien gibt es bisher keine vergleichbaren Regeln. Hier wäre ein verbindlicher Grenzwert dringend nötig.\nZum Schluss ein Wort zu unserem eigenen Projekt: Wir installieren im Sommer an drei Flüssen Messstationen, damit wir die Entwicklung über Jahre beobachten können. Ich danke Ihnen für Ihre Aufmerksamkeit und freue mich auf Ihre Fragen." }
          ],
          exercises: [
            { type: "mc", q: "23. Als Mikroplastik bezeichnet man Teilchen, die …", options: ["a) kleiner als fünf Millimeter sind.", "b) kleiner als fünf Zentimeter sind.", "c) nur in Kosmetik vorkommen."], answer: 0, explain: "a): «kleiner als fünf Millimeter»." },
            { type: "mc", q: "24. Sekundäres Mikroplastik entsteht, …", options: ["a) wenn man es gezielt für Peelings herstellt.", "b) wenn größere Plastikteile zerfallen.", "c) beim Fischfang."], answer: 1, explain: "b): por la acción del sol, las olas y el roce se descomponen piezas mayores." },
            { type: "mc", q: "25. Die Messungen an Flüssen zeigen, dass die Belastung dort …", options: ["a) geringer ist als im Meer.", "b) nicht gemessen werden kann.", "c) teilweise höher ist als im Meer."], answer: 2, explain: "c): «teilweise sogar höher»; los ríos transportan el plástico al mar." },
            { type: "mc", q: "26. Der wichtigste Einzelverursacher ist …", options: ["a) Kosmetik.", "b) Polyesterkleidung.", "c) der Abrieb von Autoreifen."], answer: 2, explain: "c): un tercio procede del desgaste de neumáticos; la ropa de poliéster es la segunda fuente." },
            { type: "mc", q: "27. Zu den gesundheitlichen Folgen sagt Dr. Krämer, …", options: ["a) dass sie bewiesen und schwerwiegend sind.", "b) dass es Hinweise, aber noch keine Beweise gibt.", "c) dass Schäden ausgeschlossen sind."], answer: 1, explain: "b): «Hinweise, aber keine Beweise für Schäden»; advierte contra el alarmismo." },
            { type: "mc", q: "28. Was empfiehlt sie für die Wäsche?", options: ["a) Synthetische Kleidung häufiger zu waschen.", "b) Nur noch von Hand zu waschen.", "c) Synthetik seltener und kühler zu waschen und Filterbeutel zu benutzen."], answer: 2, explain: "c): lavar menos y a baja temperatura, y usar bolsas filtro." },
            { type: "mc", q: "29. Wie ist die rechtliche Lage in der EU?", options: ["a) Die Regeln gelten auch für Reifen und Textilien.", "b) Zugesetztes Mikroplastik wurde eingeschränkt, für Reifen gibt es nichts Vergleichbares.", "c) Es gibt noch gar keine Regeln."], answer: 1, explain: "b): se restringió el microplástico añadido (p. ej. en cosmética); para neumáticos y textiles no hay normas comparables." },
            { type: "mc", q: "30. Was plant das Institut für den Sommer?", options: ["a) Neue Messstationen an drei Flüssen.", "b) Ein neues Gesetz.", "c) Die Verteilung von Filterbeuteln."], answer: 0, explain: "a): instalarán estaciones de medición en tres ríos." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 75,
      description: "2 tareas: mensaje en un foro (unas 150 palabras, aprox. 45–50 min) y mensaje formal en el trabajo (unas 100 palabras, aprox. 25–30 min). Se valora el cumplimiento de la tarea, la coherencia, el vocabulario y las estructuras: argumenta y enlaza frases (einerseits … andererseits, zwar … aber, deshalb, außerdem…).",
      parts: [
        {
          title: "Aufgabe 1 – Forumsbeitrag",
          instructions: "Sie haben in einem Online-Magazin einen Artikel zum Thema „Finanzbildung in der Schule“ gelesen. Im Forum finden Sie den folgenden Beitrag. Schreiben Sie nun Ihre Meinung (circa 150 Wörter). Gehen Sie auf alle vier Punkte ein.<br><i>Escribe tu opinión en el foro (unas 150 palabras): reacciona al mensaje de Nele y trata los cuatro puntos. Tiempo recomendado: 45 minutos.</i>",
          blocks: [
            { type: "reading", title: "Forum: Wie viel Finanzbildung braucht die Schule?", de: "Nele: Viele junge Erwachsene wissen nicht, wie man ein Budget plant oder was ein Kredit wirklich kostet. Ich finde, Finanzbildung sollte endlich ein Pflichtfach werden. Eltern sind damit oft selbst überfordert, und gerade wer wenig Geld hat, kann sich keine Fehler leisten." }
          ],
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie Ihre Meinung zum Forumsbeitrag von Nele (circa 150 Wörter):\n– Beschreiben Sie die Situation in Ihrem Heimatland.\n– Nennen Sie eine eigene Erfahrung oder ein Beispiel.\n– Nennen Sie Vor- und Nachteile eines Pflichtfachs.\n– Machen Sie einen eigenen Vorschlag.\n(Describe la situación en tu país, aporta una experiencia propia, menciona ventajas e inconvenientes de una asignatura obligatoria y haz una propuesta.)",
              minWords: 120,
              checklist: [
                { label: "Anrede und Bezug auf Nele", keywords: ["nele", "hallo", "liebe", "zustimme", "stimme"] },
                { label: "Situation im Heimatland", keywords: ["spanien", "heimatland", "in meinem land", "bei uns", "schule"] },
                { label: "Eigene Erfahrung / Beispiel", keywords: ["erfahrung", "selbst", "ich habe", "beispiel", "mit 19", "damals"] },
                { label: "Vorteile", keywords: ["vorteil", "lernen", "früh", "frueh", "seltener", "schulden"] },
                { label: "Nachteile", keywords: ["nachteil", "allerdings", "jedoch", "überfordern", "ueberfordern", "lehrplan", "voll"] },
                { label: "Eigener Vorschlag", keywords: ["vorschlag", "vorschlagen", "sollte", "wäre", "waere", "integrieren", "projekt"] },
                { label: "Konnektoren (Kohäsion)", keywords: ["deshalb", "außerdem", "ausserdem", "allerdings", "einerseits", "andererseits", "zwar", "dennoch", "trotzdem"] },
                { label: "Schluss / Gruß", keywords: ["was meint", "meint ihr", "grüße", "gruesse", "viele grüße"] }
              ],
              model: "Hallo Nele,\nich stimme dir grundsätzlich zu, möchte aber einen Punkt ergänzen. In Spanien, wo ich aufgewachsen bin, spielt Finanzbildung in der Schule so gut wie keine Rolle. Ich selbst habe mit 19 meinen ersten Handyvertrag abgeschlossen, ohne die Kosten richtig zu verstehen, und musste danach monatelang sparen.\nDeshalb halte ich ein eigenes Fach durchaus für sinnvoll: Junge Menschen lernen früh, mit Geld umzugehen, und geraten seltener in die Schuldenfalle. Allerdings gibt es auch einen Nachteil: Der Lehrplan ist schon jetzt sehr voll, und ein weiteres Pflichtfach könnte die Schüler überfordern. Außerdem müssten die Lehrkräfte erst entsprechend ausgebildet werden.\nMein Vorschlag wäre deshalb, das Thema in bestehende Fächer wie Mathematik oder Wirtschaft zu integrieren und durch praktische Projekte, zum Beispiel mit Banken vor Ort, zu ergänzen. So würde der Stoff praxisnah vermittelt, ohne dass die Belastung steigt. Was meint ihr dazu?\nViele Grüße\nLucía"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Formelle Nachricht",
          instructions: "Sie arbeiten in einem Unternehmen. Sie sollen am Freitag um 9 Uhr die Quartalszahlen präsentieren, aber ein wichtiger Kunde hat Sie überraschend für denselben Vormittag zu einem Termin eingeladen. Schreiben Sie eine E-Mail an Ihren Abteilungsleiter, Herrn Krüger (circa 100 Wörter).<br><i>Escribe un correo formal a tu jefe de departamento (unas 100 palabras) con los tres puntos. Tiempo recomendado: 25 minutos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie eine formelle E-Mail an Herrn Krüger (circa 100 Wörter):\n– Erklären Sie die Situation und entschuldigen Sie sich.\n– Machen Sie einen Vorschlag, wie das Problem gelöst werden kann.\n– Bitten Sie um eine Antwort bis morgen.\n(Explica la situación y pide disculpas, propón una solución y pide respuesta antes de mañana.)",
              minWords: 80,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrter", "geehrter herr krüger", "geehrter herr krueger"] },
                { label: "Situation erklären (Kundentermin)", keywords: ["kunde", "kunden", "termin", "einladung", "freitag"] },
                { label: "Entschuldigung", keywords: ["entschuldig", "leider", "bedauer", "tut mir leid"] },
                { label: "Lösungsvorschlag", keywords: ["vorschlagen", "vorschlag", "verschieben", "kollege", "kollegin", "übernehmen", "uebernehmen", "nachmittag", "später", "spaeter", "montag"] },
                { label: "Bitte um Antwort bis morgen", keywords: ["bis morgen", "rückmeldung", "rueckmeldung", "antwort", "mitteilen", "bitte"] },
                { label: "Formeller Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "mit freundlichen"] }
              ],
              model: "Sehr geehrter Herr Krüger,\nleider muss ich Sie über ein Terminproblem informieren: Die Firma Brandt hat mich überraschend für Freitagvormittag zu einem Gespräch eingeladen, das für unseren Vertrag sehr wichtig sein könnte. Deshalb kann ich die Quartalszahlen nicht wie geplant um 9 Uhr präsentieren. Ich bitte um Entschuldigung für die kurzfristige Änderung.\nIch möchte vorschlagen, die Präsentation auf Freitag um 14 Uhr zu verschieben. Falls das nicht möglich ist, könnte meine Kollegin Frau Lehmann die Präsentation übernehmen; die Unterlagen sind fertig und liegen im Teamordner.\nKönnten Sie mir bitte bis morgen mitteilen, welche Lösung Ihnen lieber ist?\nMit freundlichen Grüßen\nLucía García"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "2 partes en parejas (15 min de preparación en el examen real): una presentación de unos 4 minutos con introducción, desarrollo y cierre seguida de preguntas de tu compañero/a, y una discusión de unos 5 minutos en la que argumentas, reaccionas y resumes tu postura.",
      parts: [
        {
          title: "Teil 1 – Präsentation",
          instructions: "Sie halten einen kurzen Vortrag (circa 4 Minuten) zu einem von zwei Themen. Gliedern Sie Ihren Vortrag: Einleitung, Situation in Ihrem Heimatland, persönliche Erfahrungen, Vor- und Nachteile, Schluss. Danach stellt Ihre Partnerin / Ihr Partner Fragen.<br><i>Elige un tema, estructura la presentación (introducción – situación en tu país – experiencia – pros y contras – cierre) y contesta después a las preguntas de tu compañero/a.</i>",
          blocks: [
            { type: "reading", title: "Thema A: Ehrenamt – Sollte sich jeder Mensch sozial engagieren?", de: "Thema B: Haustiere in der Stadt – Sinnvoll oder nicht?\n(Hier üben Sie Thema A.)\n– Einleitung: Worüber sprechen Sie, warum ist das Thema wichtig?\n– Situation in Ihrem Heimatland\n– Ihre eigene Erfahrung\n– Vor- und Nachteile\n– Schluss und Dank für die Aufmerksamkeit" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Halten Sie Ihre Präsentation zu Thema A: „Sollte sich jeder Mensch sozial engagieren?“ (circa 4 Minuten, mindestens eine Minute für die Aufnahme).\n(Presenta el tema A con la estructura indicada.)",
              checklist: [
                { label: "Einleitung mit Thema", keywords: ["mein thema", "ich spreche", "heute möchte", "heute moechte", "ehrenamt", "engagement", "freiwillig"] },
                { label: "Situation im Heimatland", keywords: ["spanien", "heimatland", "in meinem land", "bei uns", "organisation"] },
                { label: "Eigene Erfahrung", keywords: ["erfahrung", "ich habe", "selbst", "mitgemacht", "verein"] },
                { label: "Vorteile", keywords: ["vorteil", "einerseits", "man lernt", "gemeinschaft", "hilft"] },
                { label: "Nachteile", keywords: ["nachteil", "andererseits", "zeit", "allerdings", "schwierig"] },
                { label: "Schluss und Dank", keywords: ["zum schluss", "abschließend", "abschliessend", "fazit", "danke", "aufmerksamkeit"] }
              ],
              model: "Guten Tag, mein Thema ist heute das Ehrenamt: Sollte sich jeder Mensch sozial engagieren? Das Thema ist wichtig, weil viele Aufgaben in unserer Gesellschaft ohne freiwillige Helfer gar nicht erledigt werden könnten.\nIn Spanien engagieren sich vor allem junge Leute und Rentner, zum Beispiel in Hilfsorganisationen oder in der Nachbarschaftshilfe. Allerdings ist das Ehrenamt dort weniger verbreitet als in Deutschland, wo fast jeder dritte Mensch in einem Verein aktiv ist.\nIch habe selbst ein Jahr lang als Freiwillige in einer Essensausgabe gearbeitet. Das war anstrengend, aber ich habe viel gelernt und viele neue Leute kennengelernt.\nEinerseits hat ein Engagement klare Vorteile: Man hilft anderen, übernimmt Verantwortung und fühlt sich als Teil der Gemeinschaft. Andererseits kostet es Zeit, und nicht jeder kann sich das leisten, zum Beispiel Eltern mit mehreren Jobs. Deshalb finde ich, dass man niemanden zum Ehrenamt zwingen sollte, aber der Staat sollte es besser fördern, etwa durch Urlaubstage oder Steuervorteile.\nZum Schluss möchte ich sagen: Freiwilligkeit ist wichtiger als Pflicht. Vielen Dank für Ihre Aufmerksamkeit!"
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Du hast gesagt, man sollte niemanden zum Ehrenamt zwingen. Aber würde ein verpflichtendes soziales Jahr nach der Schule nicht viele Probleme lösen?“ Antworten Sie mit Argumenten und einem Beispiel.\n(Responde a la pregunta con argumentos y un ejemplo.)",
              checklist: [
                { label: "Direkte Reaktion auf die Frage", keywords: ["gute frage", "das stimmt", "da hast du recht", "ich verstehe", "zwar"] },
                { label: "Eigene Position", keywords: ["ich glaube", "ich finde", "meiner meinung", "ich denke", "bin ich dagegen", "bin ich dafür"] },
                { label: "Argument", keywords: ["weil", "denn", "deshalb", "dadurch", "motivation"] },
                { label: "Beispiel", keywords: ["zum beispiel", "beispielsweise", "z. b.", "in deutschland", "freiwilliges soziales jahr"] }
              ],
              model: "Das ist eine gute Frage. Ich verstehe, dass ein Pflichtjahr viele soziale Einrichtungen entlasten würde. Trotzdem bin ich dagegen, weil Menschen, die gezwungen werden, selten motiviert sind. Deshalb leidet am Ende die Qualität der Hilfe. In Deutschland gibt es zum Beispiel das freiwillige soziale Jahr, und die meisten Teilnehmer sind sehr zufrieden, gerade weil sie sich bewusst dafür entschieden haben. Besser wäre es also, das freiwillige Jahr attraktiver zu machen, etwa mit einem kleinen Gehalt und Pluspunkten bei der Studienplatzvergabe."
            }
          ]
        },
        {
          title: "Teil 2 – Diskussion",
          instructions: "Sie diskutieren mit Ihrer Partnerin / Ihrem Partner (circa 5 Minuten) über die Frage unten. Eine Person ist dafür, die andere dagegen. Begründen Sie Ihre Meinung, reagieren Sie auf die Argumente des Partners und fassen Sie am Ende Ihre Position zusammen.<br><i>Discusión argumentada: defiende tu postura, rebate los argumentos de tu compañero/a y cierra con un resumen.</i>",
          blocks: [
            { type: "reading", title: "Frage: Soll es in Deutschland eine Altersgrenze von 16 Jahren für soziale Netzwerke geben?", de: "Argumente dafür: Schutz vor Cybermobbing, weniger Bildschirmzeit, besserer Schlaf.\nArgumente dagegen: Kontrolle kaum möglich, Ausgrenzung von Jugendlichen, Eltern sind für die Erziehung verantwortlich, Chancen für Bildung und Information." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Sie sind FÜR die Altersgrenze. Eröffnen Sie die Diskussion: Nennen Sie Ihre Meinung mit zwei Argumenten.\n(Estás a favor del límite de edad: abre la discusión con tu opinión y dos argumentos.)",
              checklist: [
                { label: "Klare Position", keywords: ["ich bin dafür", "ich bin der meinung", "meiner meinung nach", "ich finde", "ich bin für"] },
                { label: "Erstes Argument", keywords: ["erstens", "zum einen", "mobbing", "schutz"] },
                { label: "Zweites Argument", keywords: ["zweitens", "zum anderen", "schlaf", "bildschirmzeit", "konzentration"] },
                { label: "Frage an den Partner", keywords: ["was meinst", "was denkst", "wie siehst du", "siehst du das"] }
              ],
              model: "Ich bin klar dafür, dass es eine Altersgrenze von 16 Jahren gibt. Zum einen sind Kinder und Jugendliche im Netz nicht ausreichend vor Cybermobbing geschützt; Beleidigungen verbreiten sich dort in Sekunden und sind kaum zu löschen. Zum anderen verbringen viele von ihnen mehrere Stunden täglich vor dem Bildschirm, schlafen zu wenig und können sich in der Schule schlechter konzentrieren. Wie siehst du das?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner sagt: „Aber eine Kontrolle ist doch kaum möglich. Jugendliche melden sich einfach mit einem falschen Geburtsdatum an.“ Reagieren Sie auf das Argument und fassen Sie am Ende Ihre Position zusammen.\n(Rebate el argumento de tu compañero/a y resume al final tu postura.)",
              checklist: [
                { label: "Zugeständnis", keywords: ["das stimmt", "da hast du recht", "du hast recht", "zwar", "einerseits", "ich gebe zu"] },
                { label: "Gegenargument", keywords: ["trotzdem", "aber", "dennoch", "allerdings", "technisch", "altersprüfung", "altersueberpruefung", "ausweis"] },
                { label: "Lösungsidee", keywords: ["könnte", "koennte", "sollte", "man müsste", "man muesste", "plattform", "verantwortung"] },
                { label: "Zusammenfassung", keywords: ["zusammenfassend", "insgesamt", "abschließend", "abschliessend", "deshalb bleibe ich", "fazit"] }
              ],
              model: "Da hast du recht, eine hundertprozentige Kontrolle gibt es nicht. Trotzdem kann man die Plattformen stärker in die Verantwortung nehmen, zum Beispiel mit einer verpflichtenden Altersprüfung per Ausweis oder App. Außerdem verändert schon ein Gesetz die Erwartungen: Wenn alle Eltern wissen, dass erst ab 16 Jahren erlaubt ist, fällt es leichter, Nein zu sagen. Zusammenfassend bleibe ich also bei meiner Position: Eine Altersgrenze ist nicht perfekt, aber ein sinnvoller erster Schritt zum Schutz der Jugendlichen."
            }
          ]
        }
      ]
    }
    ,{
      id: "mediation", section: "mediation", title: "Mediation (Mediación) – módulo extra", minutes: 30,
      description: "Módulo extra que NO forma parte del Goethe-Zertifikat B2: la mediación aparece en el Volumen complementario del MCER (2020) y se evalúa en las pruebas de certificación de las EOI en España. Transmitirás información entre español y alemán (por escrito y oralmente), adaptándola al destinatario y a la situación: no se trata de traducir palabra por palabra.",
      parts: [
        {
          title: "Aufgabe 1 – Informationen weitergeben (Spanisch → Deutsch, schriftlich)",
          instructions: "Lesen Sie die Nachricht auf Spanisch. Schreiben Sie dann eine E-Mail auf Deutsch an ein Hotel (circa 100 Wörter). Geben Sie alle wichtigen Informationen weiter.<br><i>Una amiga quiere reservar un hotel en Berlín y no habla alemán. Escribe en su nombre un correo formal con todas sus peticiones y preguntas.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie für Carmen eine formelle E-Mail an das Hotel (circa 100 Wörter). Nennen Sie ihre Wünsche und stellen Sie ihre Fragen.\n(Escribe el correo formal en nombre de Carmen.)",
              source: "Hola, ¿puedes ayudarme con el hotel de Berlín? Quiero reservar una habitación doble del 12 al 15 de marzo para mi pareja y para mí. Llegamos en tren a las 22:30, así que tendríamos que hacer el check-in muy tarde: pregúntales si es posible. Queremos una habitación tranquila, que no dé a la calle. Mi pareja es celíaca, así que necesitamos un desayuno sin gluten. También me gustaría saber si aceptan perros pequeños, porque quizá llevemos a nuestro caniche, y si se puede cancelar gratis hasta pocos días antes. ¡Gracias! Carmen",
              minWords: 70,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrte", "geehrte damen"] },
                { label: "Reservierung: Doppelzimmer, 12.–15. März", keywords: ["doppelzimmer", "12", "15. märz", "maerz", "reservier"] },
                { label: "Späte Ankunft / Check-in", keywords: ["22.30", "22:30", "spät", "spaet", "check-in", "anreise", "ankunft", "zug"] },
                { label: "Ruhiges Zimmer", keywords: ["ruhig", "straße", "strasse", "hof"] },
                { label: "Glutenfreies Frühstück", keywords: ["glutenfrei", "zöliakie", "zoeliakie", "gluten", "frühstück", "fruehstueck"] },
                { label: "Frage zum Hund", keywords: ["hund", "pudel", "haustier"] },
                { label: "Frage zur Stornierung", keywords: ["storn", "kostenlos", "absagen"] },
                { label: "Formeller Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "freundlich"] }
              ],
              model: "Sehr geehrte Damen und Herren,\nich schreibe Ihnen im Namen meiner Freundin Carmen García, die vom 12. bis 15. März ein Doppelzimmer für zwei Personen reservieren möchte. Das Paar kommt erst um 22.30 Uhr mit dem Zug an. Wäre ein später Check-in möglich? Außerdem wünscht es sich ein ruhiges Zimmer, das nicht zur Straße liegt. Da die Partnerin Zöliakie hat, braucht sie ein glutenfreies Frühstück. Weiterhin würden wir gern wissen, ob Sie kleine Hunde akzeptieren und ob eine Stornierung bis kurz vor der Anreise kostenlos ist.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nLaura García"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Informationen weitergeben (Deutsch → Spanisch, schriftlich)",
          instructions: "Lesen Sie den Informationstext auf Deutsch. Ein spanischer Freund, der gerade nach Deutschland gezogen ist, versteht das Pfandsystem nicht. Fassen Sie die wichtigsten Informationen auf Spanisch zusammen (circa 60–80 Wörter).<br><i>Resume en español para tu amigo los puntos clave: no traduzcas palabra por palabra.</i>",
          blocks: [
            { type: "reading", title: "Pfand in Deutschland – so funktioniert es", de: "Auf Einwegflaschen aus Plastik und auf Dosen zahlt man beim Kauf 25 Cent Pfand, auf viele Mehrwegflaschen 8 bis 15 Cent und auf Bierkästen 1,50 Euro. Das Geld bekommt man zurück, wenn man die leere Flasche in einem Geschäft abgibt, das diese Sorte verkauft. Dafür steht dort ein Automat, der die Flasche scannt und einen Bon ausdruckt; den löst man an der Kasse ein oder spendet ihn. Flaschen ohne Pfandzeichen, zum Beispiel Weinflaschen oder Saftkartons, sind pfandfrei. Weinflaschen gehören in den Altglascontainer, Verpackungen aus Karton in den gelben Sack. Wer seine Pfandflaschen nicht selbst zurückbringen möchte, kann sie neben den Mülleimer stellen: Pfandsammler nehmen sie mit und verdienen sich so etwas dazu." }
          ],
          exercises: [
            {
              type: "write",
              prompt: "Erklären Sie Ihrem Freund auf Spanisch, wie das Pfandsystem funktioniert (circa 60–80 Wörter).\n(Explica en español cómo funciona el sistema de depósito.)",
              minWords: 50,
              checklist: [
                { label: "Importes (25 céntimos, 8–15, 1,50 €)", keywords: ["25", "céntimos", "centimos", "1,50", "8 y 15", "8 a 15"] },
                { label: "Devolución en tiendas que venden ese producto", keywords: ["devolver", "devuelve", "tienda", "supermercado", "devolución", "devolucion"] },
                { label: "Máquina y ticket (canjear o donar)", keywords: ["máquina", "maquina", "ticket", "vale", "caja", "donar"] },
                { label: "Botellas sin símbolo no tienen depósito", keywords: ["sin símbolo", "sin simbolo", "vino", "cartón", "carton", "contenedor"] },
                { label: "Pfandsammler junto a la papelera", keywords: ["papelera", "recolector", "recogen", "dejar"] }
              ],
              model: "En Alemania pagas un depósito al comprar botellas de plástico desechables y latas (25 céntimos), muchas botellas retornables (entre 8 y 15 céntimos) y cajas de cerveza (1,50 €). Lo recuperas devolviendo el envase vacío en una tienda que venda ese producto: hay una máquina que lo escanea y te da un ticket que cambias en caja o donas. Las botellas sin el símbolo de depósito, como las de vino o los briks de cartón, no lo tienen; van al contenedor de vidrio o al contenedor amarillo. Si no quieres devolverlas, déjalas junto a la papelera: algunas personas las recogen para ganar un dinero extra."
            }
          ]
        },
        {
          title: "Aufgabe 3 – Mündlich vermitteln (Spanisch → Deutsch)",
          instructions: "Sie begleiten Ihre Mutter, die kaum Deutsch spricht, in eine Apotheke in Köln. Ihre Mutter erzählt Ihnen auf Spanisch, was sie braucht. Vermitteln Sie ihre Anliegen auf Deutsch an den Apotheker. Sprechen Sie circa 1–2 Minuten.<br><i>Haces de intermediario/a oral en una farmacia: transmite al farmacéutico, en alemán y con cortesía, lo que dice tu madre.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Ihre Mutter sagt: „Dile que llevo dos días con tos seca y que ayer tuve un poco de fiebre, 38 grados. Soy alérgica a la penicilina, ojo con eso, y tomo una pastilla para la tensión todas las mañanas. Pregúntale qué me puede dar sin receta y si debería ir al médico. Y también cuánto cuesta.“ – Vermitteln Sie das auf Deutsch.\n(Transmite al farmacéutico las necesidades y preguntas de tu madre.)",
              checklist: [
                { label: "Höfliche Einleitung", keywords: ["guten tag", "meine mutter", "entschuldigung", "könnten sie", "koennten sie"] },
                { label: "Trockener Husten seit zwei Tagen", keywords: ["husten", "trocken", "zwei tage", "seit"] },
                { label: "Fieber (38 Grad)", keywords: ["fieber", "38", "temperatur"] },
                { label: "Allergie gegen Penicillin", keywords: ["allergie", "allergisch", "penicillin"] },
                { label: "Blutdruckmedikament", keywords: ["blutdruck", "tablette", "medikament", "morgens"] },
                { label: "Frage nach rezeptfreiem Mittel", keywords: ["rezeptfrei", "ohne rezept", "empfehlen", "was kann", "können sie"] },
                { label: "Frage: zum Arzt gehen? / Preis", keywords: ["arzt", "kostet", "preis", "kosten"] }
              ],
              model: "Guten Tag, meine Mutter hat seit zwei Tagen trockenen Husten, und gestern hatte sie leichtes Fieber, ungefähr 38 Grad. Bitte beachten Sie: Sie ist allergisch gegen Penicillin. Außerdem nimmt sie jeden Morgen eine Tablette gegen hohen Blutdruck. Könnten Sie ihr etwas Rezeptfreies gegen den Husten empfehlen? Und meinen Sie, dass sie lieber zum Arzt gehen sollte? Sie möchte auch wissen, was das Medikament kostet."
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO B2 — formato telc Deutsch B2
// ===================================================================
COURSE.exams.push({
  id: "exam-b2-telc",
  code: "B2",
  provider: "telc",
  order: 2,
  title: "Simulacro de examen B2 (formato telc Deutsch B2)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales de telc son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura de telc Deutsch B2. Módulos: Lesen (Leseverstehen 3 partes + Sprachbausteine 2 partes, en el examen real conjuntamente 90 min; aquí 30 ítems, con 5 huecos por parte de Sprachbausteine en lugar de 10), Hören (3 partes, 20 afirmaciones richtig/falsch, unos 20 min, cada texto suena una sola vez), Schreiben (una carta o e-mail semiformal de unas 150 palabras, 30 min; en el examen eliges 1 de 2 temas, aquí tienes dos para practicar) y Sprechen (examen oral en parejas, unos 15 min tras 20 min de preparación: presentación personal, hablar de experiencias, discusión y planificación conjunta). En telc el examen escrito y el oral se aprueban por separado con el 60 %; en la app se aprueba cada módulo con un 60 %.",
  requires: "b2-2",
  officialName: "telc Deutsch B2",
  officialUrl: "https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/telc-deutsch-b2/",
  extraLinks: [
    { label: "Übungstest oficial telc Deutsch B2 (modelo de examen gratuito, ZIP)", url: "https://www.telc.net/fileadmin/user_upload/mock_exams/Deutsch/telc_deutsch_b2.zip" },
    { label: "Handbuch oficial telc Deutsch B2 (estructura y criterios, PDF)", url: "https://www.telc.net/fileadmin/user_upload/pdfs/Handbuch_und_Tipps_fuer_Pruefungsvorbereitung/Deutsch_B2_Handbuch.pdf" },
    { label: "Descargas gratuitas de telc (materiales de preparación)", url: "https://www.telc.net/en/teaching-materials/free-downloads/" },
    { label: "Buscar un centro de examen telc para inscribirte", url: "https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Leseverstehen + Sprachbausteine)", minutes: 90,
      description: "Leseverstehen: Teil 1 (títulos para 5 textos), Teil 2 (texto largo con 5 preguntas de opción múltiple) y Teil 3 (situaciones y anuncios). Sprachbausteine: Teil 1 (gramática, 3 opciones) y Teil 2 (vocabulario con cuadro de palabras). Estrategia: en telc cuentas con unos 90 minutos para todo; no te detengas en una laguna difícil.",
      parts: [
        {
          title: "Leseverstehen Teil 1 – Überschriften zuordnen",
          instructions: "Lesen Sie die Texte 1 bis 5 und die Überschriften a bis j. Welche Überschrift passt zu welchem Text? Für jeden Text gibt es nur eine richtige Lösung. Sie können jede Überschrift nur einmal verwenden. Fünf Überschriften bleiben übrig.<br><i>Asocia cada texto (1–5) con su título (a–j). Cada título solo se usa una vez; sobran cinco.</i>",
          blocks: [
            { type: "reading", title: "Überschriften", de: "a) Wenn Technik Pflegekräfte entlastet\nb) Sparen mit Köpfchen: Gebrauchtes erlebt ein Comeback\nc) Grüne Dächer gegen die Hitze in der Stadt\nd) Kleine Läden, große Zukunft?\ne) Schlaflos im Schichtdienst\nf) Lernen ohne Klassenzimmer\ng) Streit um die Lautstärke im Hinterhof\nh) Mehr Zeit für die Familie: Väter in Teilzeit\ni) Ein Dorf wird digital\nj) Mit der Hand schreiben – eine aussterbende Fähigkeit?" },
            { type: "reading", title: "Text 1", de: "Im Sommer heizen sich Innenstädte oft auf über 35 Grad auf, weil Asphalt und Beton die Wärme speichern. Immer mehr Kommunen fördern deshalb die Begrünung von Flachdächern. Bepflanzte Dächer kühlen die Gebäude, speichern Regenwasser und bieten Insekten einen Lebensraum. Die Stadt Neuhagen übernimmt seit diesem Jahr bis zu 40 Prozent der Kosten, wenn Hausbesitzer ihr Dach begrünen." },
            { type: "reading", title: "Text 2", de: "In einem Pflegeheim bei Kassel unterstützt seit Kurzem ein Roboter das Personal. Er bringt Getränke, erinnert die Bewohner an ihre Medikamente und ruft bei einem Sturz sofort Hilfe. „Er ersetzt niemanden“, sagt die Heimleiterin, „aber wir haben jetzt mehr Zeit für Gespräche mit den Menschen.“ Kritiker befürchten dennoch, dass der menschliche Kontakt langfristig leiden könnte." },
            { type: "reading", title: "Text 3", de: "Wallenhain hat nur 900 Einwohner, doch seit zwei Jahren gibt es im Dorf schnelles Glasfaser-Internet. Die Gemeinde hat eine App entwickelt, mit der man Fahrgemeinschaften organisiert und Termine im Bürgerbüro bucht. Der Hausarzt bietet eine Videosprechstunde an. Junge Familien, die früher wegzogen, bleiben nun häufiger, weil sie von zu Hause arbeiten können." },
            { type: "reading", title: "Text 4", de: "Laut einer neuen Studie arbeitet inzwischen jeder fünfte Vater mit kleinen Kindern weniger als 35 Stunden pro Woche. Die meisten von ihnen sagen, sie wollten die Kindheit ihrer Kinder nicht „verpassen“. Finanzielle Einbußen nehmen sie dafür in Kauf. Die Forscher raten Unternehmen, flexible Modelle anzubieten, damit sich die Verteilung der Betreuung zwischen den Partnern angleicht." },
            { type: "reading", title: "Text 5", de: "In vielen Grundschulen bekommen Kinder schon in der ersten Klasse ein Tablet. Lehrkräfte beobachten jedoch, dass die Schrift der Kinder undeutlicher wird und manche nach kurzer Zeit müde Finger haben. Neurologen weisen darauf hin, dass das Schreiben per Hand Gedächtnis und Konzentration besser trainiert als das Tippen. Einige Bundesländer diskutieren deshalb, den Schreibunterricht wieder zu stärken." }
          ],
          exercises: [
            { type: "mc", q: "1. Text 1", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 2, explain: "c): el texto trata de las cubiertas verdes que refrescan la ciudad (Dachbegrünung, Hitze)." },
            { type: "mc", q: "2. Text 2", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 0, explain: "a): un robot descarga de trabajo al personal de enfermería; «Pflegekräfte entlasten»." },
            { type: "mc", q: "3. Text 3", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 8, explain: "i): fibra óptica, app municipal, consulta por vídeo: el pueblo se digitaliza." },
            { type: "mc", q: "4. Text 4", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 7, explain: "h): padres con jornada reducida para estar con sus hijos («Väter in Teilzeit»)." },
            { type: "mc", q: "5. Text 5", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 9, explain: "j): escribir a mano frente a la tableta; «aussterbende Fähigkeit» resume el debate." }
          ]
        },
        {
          title: "Leseverstehen Teil 2 – Zeitungstext",
          instructions: "Lesen Sie den Text und die Aufgaben 6 bis 10. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Lee el artículo y elige la opción correcta (a, b o c) en cada pregunta.</i>",
          blocks: [
            { type: "reading", title: "Warum wir Langeweile brauchen", de: "Langeweile hat einen schlechten Ruf. Wer sich langweilt, so die verbreitete Meinung, verschwendet Zeit – und die ist in unserer Gesellschaft knapp. Kaum eine freie Minute vergeht, ohne dass wir zum Smartphone greifen: in der Warteschlange, im Bus, sogar vor dem Fernseher. Dabei zeigen Studien aus der Psychologie, dass uns genau diese leeren Momente fehlen.\n\nEin Forschungsteam um die Psychologin Ines Marwitz ließ Versuchspersonen zunächst eine Viertelstunde lang Zahlenreihen abschreiben – eine bewusst eintönige Aufgabe. Danach sollten sie sich möglichst viele Verwendungsmöglichkeiten für zwei Plastikbecher ausdenken. Die gelangweilte Gruppe hatte deutlich mehr und originellere Ideen als eine Kontrollgruppe, die ohne Vorbereitung gestartet war.\n\nErklärt wird das damit, dass das Gehirn im Leerlauf nicht etwa abschaltet. Im Gegenteil: Es wechselt in einen Modus, in dem es Erlebtes sortiert, Erinnerungen verknüpft und Zukünftiges durchspielt. Wer diese Phasen ständig mit Reizen füllt, nimmt dem Kopf die Gelegenheit zu ordnen. Marwitz betont allerdings, dass nicht jede Form von Langeweile nützlich sei. Wer sich dauerhaft unterfordert fühlt, etwa im Beruf, leide eher unter Frust und Antriebslosigkeit. Entscheidend sei, dass die Langeweile freiwillig und vorübergehend bleibe.\n\nFür Eltern ist das eine gute Nachricht, aber keine Entwarnung. Kinder, die nie Langeweile erleben, lernen seltener, sich selbst zu beschäftigen. Der Pädagoge Tobias Hentschel rät daher, den Nachmittag nicht lückenlos mit Musikschule, Sport und Nachhilfe zu verplanen. „Kinder müssen nicht ständig unterhalten werden“, sagt er. „Wer mit Langeweile umgehen kann, hat später weniger Mühe, sich auf eine schwierige Aufgabe einzulassen.“\n\nUnd was können Erwachsene tun? Die Fachleute empfehlen kleine Rituale: den Weg zur Arbeit ohne Kopfhörer zurücklegen, das Handy beim Essen weglassen, einen Spaziergang ohne Ziel einplanen. Das klingt banal, doch viele Menschen empfinden die ersten Minuten ohne Ablenkung als überraschend unangenehm. Wer sie aushält, wird nach Meinung der Forscher belohnt – nicht selten mit der Idee, auf die man sonst nie gekommen wäre." }
          ],
          exercises: [
            { type: "mc", q: "6. Was ist die Kernaussage des Textes?", options: ["Langeweile ist ein Zeichen für schlechtes Zeitmanagement.", "Leere Momente können die Kreativität fördern.", "Smartphones sind schuld an Konzentrationsproblemen."], answer: 1, explain: "b): el texto defiende que los momentos vacíos fomentan la creatividad («genau diese leeren Momente fehlen»)." },
            { type: "mc", q: "7. Was zeigte das Experiment?", options: ["Wer sich zuvor gelangweilt hatte, fand mehr Ideen als die Kontrollgruppe.", "Die eintönige Aufgabe fiel den Teilnehmern leicht.", "Die Kontrollgruppe gab früher auf."], answer: 0, explain: "a): «Die gelangweilte Gruppe hatte deutlich mehr und originellere Ideen»." },
            { type: "mc", q: "8. Welche Einschränkung macht Ines Marwitz?", options: ["Langeweile hilft jedem Menschen in jeder Situation.", "Nur freiwillige und vorübergehende Langeweile ist nützlich.", "Im Beruf ist Langeweile besonders hilfreich."], answer: 1, explain: "b): «Entscheidend sei, dass die Langeweile freiwillig und vorübergehend bleibe». La infraexigencia permanente produce frustración." },
            { type: "mc", q: "9. Was empfiehlt Tobias Hentschel Eltern?", options: ["Kindern mehr Nachhilfe zu geben", "Kinder öfter zu unterhalten", "Den Nachmittag der Kinder nicht komplett zu verplanen"], answer: 2, explain: "c): «den Nachmittag nicht lückenlos … zu verplanen» = no llenar toda la tarde de actividades." },
            { type: "mc", q: "10. Wie reagieren viele Erwachsene auf Rituale ohne Ablenkung?", options: ["Sie fühlen sich sofort entspannt.", "Sie empfinden die ersten Minuten oft als unangenehm.", "Sie finden die Rituale banal und hören auf."], answer: 1, explain: "b): «empfinden die ersten Minuten ohne Ablenkung als überraschend unangenehm»." }
          ]
        },
        {
          title: "Leseverstehen Teil 3 – Situationen und Anzeigen",
          instructions: "Lesen Sie die Situationen 11 bis 20 und die Anzeigen a bis l. Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie x.<br><i>Une cada situación con el anuncio adecuado (a–l). Si ninguno encaja, marca x.</i>",
          blocks: [
            { type: "reading", title: "Anzeigen", de: "a) Rad & Tat: Mobile Fahrradwerkstatt. Reparatur direkt vor Ihrer Haustür, auch samstags. Termin online buchen.\nb) Sprachcafé Lingua: Englisch und Spanisch in lockerer Runde, jeden Mittwoch ab 19 Uhr. Eintritt frei.\nc) Starke Jungs: Umzugshilfe mit Packen, Tragen und Transport. Ab 59 Euro pro Stunde, Kartons gratis.\nd) Excel für Profis: Online-Kurs mit Pivot-Tabellen und Makros. Lernen Sie in Ihrem eigenen Tempo, Zertifikat inklusive.\ne) Mathe-Nachhilfe: Studentin unterrichtet Klasse 5 bis 10 bei Ihnen zu Hause, 15 Euro pro Stunde.\nf) Repair-Café: Defekte Elektrogeräte gemeinsam reparieren statt wegwerfen. Jeden ersten Samstag im Monat, kostenlos.\ng) Kinderbetreuung: Unsere geprüften Babysitter sind auch kurzfristig und abends für Sie da.\nh) Gartenhelfer: Rasen mähen, Hecken schneiden, Laub entfernen. Festpreis nach Besichtigung.\ni) Yoga im Büro: 30-minütige Entspannungskurse für Firmen, direkt in Ihrer Mittagspause.\nj) Wortwerk: Beglaubigte Übersetzungen von Zeugnissen und Urkunden für Behörden. Lieferung innerhalb von 48 Stunden.\nk) Ferienwohnung an der Nordsee: 2 Zimmer, Hunde erlaubt, 5 Minuten zum Strand, 70 Euro pro Nacht.\nl) Fachbuchbörse: Günstige Bücher zu Medizin, Jura und Wirtschaft. Ankauf und Verkauf, auch online." }
          ],
          exercises: [
            { type: "mc", q: "11. Ihr Toaster ist kaputt. Sie möchten ihn nicht wegwerfen und auch nicht viel Geld ausgeben.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 5, explain: "f): Repair-Café, reparación gratuita en lugar de tirar el aparato." },
            { type: "mc", q: "12. Sie ziehen in zwei Wochen um und haben viele schwere Möbel.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 2, explain: "c): Umzugshilfe, ayuda con embalaje y transporte." },
            { type: "mc", q: "13. Ihre Tochter hat Probleme in Mathematik. Jemand soll zu Ihnen nach Hause kommen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 4, explain: "e): clases particulares de matemáticas a domicilio." },
            { type: "mc", q: "14. Sie müssen Ihr spanisches Zeugnis für eine deutsche Behörde übersetzen lassen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 9, explain: "j): «beglaubigte Übersetzungen von Zeugnissen» (traducciones juradas)." },
            { type: "mc", q: "15. Sie möchten Ihre Excel-Kenntnisse verbessern, haben aber unregelmäßige Arbeitszeiten.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 3, explain: "d): curso online a tu propio ritmo («in Ihrem eigenen Tempo»)." },
            { type: "mc", q: "16. Ihre Babysitterin ist für heute Abend ausgefallen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 6, explain: "g): canguros «auch kurzfristig und abends»." },
            { type: "mc", q: "17. Sie möchten mit Ihrem Hund Urlaub am Meer machen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 10, explain: "k): apartamento junto a la playa, «Hunde erlaubt»." },
            { type: "mc", q: "18. Sie suchen einen Tanzkurs für Paare.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 12, explain: "x: ningún anuncio ofrece cursos de baile." },
            { type: "mc", q: "19. Sie möchten in lockerer Atmosphäre Ihr Englisch üben, ohne dafür zu bezahlen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 1, explain: "b): Sprachcafé con entrada libre («Eintritt frei»)." },
            { type: "mc", q: "20. Sie studieren Jura und suchen preiswerte Literatur.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 11, explain: "l): Fachbuchbörse con libros de Derecho baratos." }
          ]
        },
        {
          title: "Sprachbausteine Teil 1 – Grammatik",
          instructions: "Lesen Sie den Brief. Welche Lösung (a, b oder c) passt in die Lücken 21 bis 25?<br><i>Elige la opción gramaticalmente correcta para cada hueco del correo (en el examen real son 10 huecos).</i>",
          blocks: [
            { type: "reading", title: "E-Mail der Möbelfirma", de: "Sehr geehrter Herr Aydin,\n\nvielen Dank für Ihre E-Mail (21) 4. Mai. Wir bedauern sehr, (22) die Lieferung Ihres Schranks sich verzögert hat. Der Grund war ein Streik bei unserem Spediteur, (23) erst gestern endete. Als Entschädigung bieten wir Ihnen einen Gutschein (24) 50 Euro an. (25) Sie noch Fragen haben, wenden Sie sich bitte jederzeit an uns.\n\nMit freundlichen Grüßen\nIhr Kundenservice" }
          ],
          exercises: [
            { type: "mc", q: "21. Vielen Dank für Ihre E-Mail ___ 4. Mai.", options: ["vom", "von", "vor"], answer: 0, explain: "«E-Mail vom 4. Mai»: von + dem = vom (fecha de un documento, dativo)." },
            { type: "mc", q: "22. Wir bedauern sehr, ___ die Lieferung sich verzögert hat.", options: ["ob", "dass", "damit"], answer: 1, explain: "Tras «bedauern» se usa una subordinada con «dass» (hecho real)." },
            { type: "mc", q: "23. … ein Streik bei unserem Spediteur, ___ erst gestern endete.", options: ["den", "dem", "der"], answer: 2, explain: "Pronombre relativo, sujeto masculino nominativo: «der Streik, der endete»." },
            { type: "mc", q: "24. … einen Gutschein ___ 50 Euro.", options: ["mit", "über", "zu"], answer: 1, explain: "«ein Gutschein über + Akk.» indica el valor de un vale." },
            { type: "mc", q: "25. ___ Sie noch Fragen haben, wenden Sie sich bitte an uns.", options: ["Sollten", "Sollen", "Wollten"], answer: 0, explain: "Condicional con inversión: «Sollten Sie Fragen haben, …» = Wenn Sie Fragen haben (sollten)." }
          ]
        },
        {
          title: "Sprachbausteine Teil 2 – Wortschatz",
          instructions: "Lesen Sie den Text. Welches Wort aus dem Kasten passt in die Lücken 26 bis 30? Sie können jedes Wort nur einmal verwenden. Einige Wörter bleiben übrig.<br><i>Completa los huecos con una palabra del cuadro (en el examen real: 10 huecos y 15 palabras).</i>",
          blocks: [
            { type: "reading", title: "Wortkasten", de: "anmelden – bereits – deshalb – Gebühr – Teilnehmer – trotz – verschieben – Voraussetzung" },
            { type: "reading", title: "Anmeldung zur Fortbildung", de: "Liebe Frau Roth,\n\nich möchte mich gern für den Kurs „Projektmanagement“ (26) . Die (27) für den Kurs beträgt 380 Euro. Ich habe (28) im letzten Jahr einen Grundkurs besucht. (29) kann ich den Inhalten gut folgen. (30) der hohen Kosten halte ich die Fortbildung für sinnvoll." }
          ],
          exercises: [
            { type: "fill", q: "26. Ich möchte mich gern für den Kurs „Projektmanagement“ ___.", answers: ["anmelden"], explain: "«sich anmelden für» = inscribirse; el verbo va al final con «möchte … gern»." },
            { type: "fill", q: "27. Die ___ für den Kurs beträgt 380 Euro.", answers: ["Gebühr", "Gebuehr"], explain: "«die Gebühr beträgt» = la tasa asciende a; la única palabra con ese sentido." },
            { type: "fill", q: "28. Ich habe ___ im letzten Jahr einen Grundkurs besucht.", answers: ["bereits"], explain: "«bereits» = ya (tiempo pasado)." },
            { type: "fill", q: "29. ___ kann ich den Inhalten gut folgen.", answers: ["Deshalb"], explain: "«Deshalb» (por eso) con inversión: Deshalb + verbo + sujeto." },
            { type: "fill", q: "30. ___ der hohen Kosten halte ich die Fortbildung für sinnvoll.", answers: ["Trotz"], explain: "«trotz + Genitiv» = a pesar de los altos costes." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Hörverstehen)", minutes: 20,
      description: "3 partes con 20 afirmaciones richtig/falsch en total: Teil 1 (5 noticias breves de radio), Teil 2 (entrevista larga, 10 afirmaciones) y Teil 3 (5 avisos y mensajes). En el examen real cada texto se oye UNA sola vez: léete antes las afirmaciones. Usa el botón de audio y evita mirar la transcripción hasta corregir.",
      parts: [
        {
          title: "Hörverstehen Teil 1 – Radionachrichten",
          instructions: "Sie hören fünf kurze Meldungen im Radio. Sie hören jede Meldung nur einmal. Entscheiden Sie bei den Aufgaben 1 bis 5, ob die Aussage richtig oder falsch ist.<br><i>Escucha cinco noticias breves (una vez cada una) y decide si la afirmación es verdadera o falsa.</i>",
          exercises: [
            { type: "tf", q: "1. Am Donnerstag fällt ein Großteil des Regionalverkehrs aus.", audio: "Radionachrichten. Die Bahn muss am Donnerstag wegen eines Warnstreiks im Fernverkehr etwa jeden zweiten Zug streichen. Im Regionalverkehr kommt es nur zu geringen Einschränkungen. Fahrgäste können ihre Tickets bis Ende nächster Woche kostenlos umtauschen.", answer: false, explain: "Falsch: se cancela la mitad del tráfico de larga distancia (Fernverkehr); en el regional solo hay «geringe Einschränkungen»." },
            { type: "tf", q: "2. Wegen der Hitze öffnet die Stadt klimatisierte Räume.", audio: "Der Wetterdienst warnt für das Wochenende vor extremer Hitze mit Temperaturen bis zu 38 Grad. Besonders gefährdet sind ältere Menschen und kleine Kinder. Die Stadt öffnet deshalb ab Freitag drei klimatisierte Räume in öffentlichen Bibliotheken.", answer: true, explain: "Richtig: «öffnet deshalb ab Freitag drei klimatisierte Räume»." },
            { type: "tf", q: "3. Mit den höheren Parkgebühren will die Stadt den Busverkehr verbessern.", audio: "Der Stadtrat hat gestern beschlossen, die Parkgebühren in der Innenstadt zum Jahreswechsel um 50 Cent pro Stunde zu erhöhen. Mit dem zusätzlichen Geld soll der Busverkehr ausgebaut werden. Die Opposition kritisiert den Beschluss als unsozial.", answer: true, explain: "Richtig: «Mit dem zusätzlichen Geld soll der Busverkehr ausgebaut werden»." },
            { type: "tf", q: "4. Ab Januar müssen auch Studierende Eintritt im Stadtmuseum zahlen.", audio: "Das Stadtmuseum erhöht ab Januar den Eintrittspreis auf acht Euro. Kinder unter 14 Jahren und Studierende zahlen weiterhin nichts. Außerdem ist der Eintritt am ersten Sonntag im Monat für alle frei.", answer: false, explain: "Falsch: «Kinder … und Studierende zahlen weiterhin nichts»." },
            { type: "tf", q: "5. Die Verbraucherzentrale rät, verdächtige E-Mails zu löschen.", audio: "Die Verbraucherzentrale warnt vor betrügerischen E-Mails, die angeblich von einer Bank stammen. Wer auf den Link klickt, landet auf einer gefälschten Seite, auf der Zugangsdaten abgefragt werden. Die Verbraucherschützer raten, solche Mails sofort zu löschen und im Zweifel bei der Bank anzurufen.", answer: true, explain: "Richtig: «solche Mails sofort zu löschen»." }
          ]
        },
        {
          title: "Hörverstehen Teil 2 – Interview",
          instructions: "Sie hören ein Interview mit einer Stadtplanerin. Sie hören das Interview einmal. Entscheiden Sie bei den Aufgaben 6 bis 15, ob die Aussage richtig oder falsch ist.<br><i>Escucha una entrevista (una vez) y marca Richtig o Falsch en cada afirmación.</i>",
          blocks: [
            { type: "audio", title: "Interview: Die Stadt der kurzen Wege", lines: [
              { s: "Moderator", de: "Frau Dr. Lindner, Sie forschen zur „Stadt der kurzen Wege“. Was verbirgt sich dahinter?" },
              { s: "Frau Lindner", de: "Die Idee ist einfach: Alles Wichtige – Supermarkt, Arzt, Schule, Park – soll man in etwa fünfzehn Minuten zu Fuß oder mit dem Rad erreichen. Entwickelt wurde das Konzept in Paris, inzwischen testen es auch deutsche Städte." },
              { s: "Moderator", de: "Das klingt nach dem Ende des Autos." },
              { s: "Frau Lindner", de: "Nein, das ist ein Missverständnis. Niemand will Autos verbieten. Es geht darum, dass man sie weniger braucht. In Hallbach wurden zum Beispiel zwei Straßen am Schulweg für Autos gesperrt, und die Zahl der Kinder, die zu Fuß zur Schule gehen, hat sich verdoppelt." },
              { s: "Moderator", de: "Wie reagieren die Geschäfte? Fürchten sie nicht, dass Kunden ausbleiben?" },
              { s: "Frau Lindner", de: "Zunächst ja. Aber Messungen zeigen, dass Fußgänger und Radfahrer zwar weniger pro Einkauf ausgeben, dafür aber deutlich häufiger kommen als Autofahrer. Deshalb bleibt der Umsatz meist stabil oder steigt sogar." },
              { s: "Moderator", de: "Und die Anwohner?" },
              { s: "Frau Lindner", de: "Am Anfang gab es viel Kritik, vor allem wegen der wegfallenden Parkplätze. Nach einem halben Jahr war die Mehrheit zufrieden, weil es leiser geworden ist. Allerdings werden Wohnungen in solchen Vierteln oft teurer. Das ist die größte Gefahr, und dagegen muss die Politik etwas tun, zum Beispiel mit Mietbegrenzungen." },
              { s: "Moderator", de: "Funktioniert das auch auf dem Land?" },
              { s: "Frau Lindner", de: "Nur eingeschränkt. In kleinen Dörfern fehlen oft Läden und Ärzte. Dort braucht man eher flexible Angebote wie Rufbusse. Das Konzept ist also kein Patentrezept." },
              { s: "Moderator", de: "Was wünschen Sie sich von den Bürgern?" },
              { s: "Frau Lindner", de: "Mut zum Ausprobieren. Man kann ein Projekt zunächst für ein Jahr testen und dann gemeinsam entscheiden, ob man es behält." }
            ] }
          ],
          exercises: [
            { type: "tf", q: "6. Das Konzept der kurzen Wege wurde in Deutschland entwickelt.", answer: false, explain: "Falsch: «Entwickelt wurde das Konzept in Paris»." },
            { type: "tf", q: "7. Wichtige Orte sollen in etwa 15 Minuten ohne Auto erreichbar sein.", answer: true, explain: "Richtig: «in etwa fünfzehn Minuten zu Fuß oder mit dem Rad»." },
            { type: "tf", q: "8. Frau Lindner möchte Autos in Städten grundsätzlich verbieten.", answer: false, explain: "Falsch: «Niemand will Autos verbieten. Es geht darum, dass man sie weniger braucht»." },
            { type: "tf", q: "9. In Hallbach gehen heute doppelt so viele Kinder zu Fuß zur Schule.", answer: true, explain: "Richtig: «hat sich verdoppelt»." },
            { type: "tf", q: "10. Die Geschäfte verlieren durch Fußgänger meist viele Kunden.", answer: false, explain: "Falsch: el volumen de ventas «bleibt meist stabil oder steigt sogar»." },
            { type: "tf", q: "11. Fußgänger und Radfahrer kaufen häufiger ein als Autofahrer.", answer: true, explain: "Richtig: gastan menos por compra, pero vienen «deutlich häufiger»." },
            { type: "tf", q: "12. Nach sechs Monaten war die Mehrheit der Anwohner zufrieden.", answer: true, explain: "Richtig: «Nach einem halben Jahr war die Mehrheit zufrieden»." },
            { type: "tf", q: "13. Steigende Mieten sind für Frau Lindner kein Problem.", answer: false, explain: "Falsch: lo considera «die größte Gefahr»." },
            { type: "tf", q: "14. Auf dem Land funktioniert das Konzept ohne Änderungen.", answer: false, explain: "Falsch: «nur eingeschränkt»; en el campo hacen falta ofertas flexibles como autobuses a demanda." },
            { type: "tf", q: "15. Frau Lindner schlägt vor, Projekte zunächst ein Jahr lang auszuprobieren.", answer: true, explain: "Richtig: «Man kann ein Projekt zunächst für ein Jahr testen»." }
          ]
        },
        {
          title: "Hörverstehen Teil 3 – Durchsagen und Mitteilungen",
          instructions: "Sie hören fünf kurze Mitteilungen. Sie hören jede Mitteilung nur einmal. Entscheiden Sie bei den Aufgaben 16 bis 20, ob die Aussage richtig oder falsch ist.<br><i>Escucha cinco avisos (una vez cada uno) y decide si la afirmación es verdadera o falsa.</i>",
          exercises: [
            { type: "tf", q: "16. Der Flug nach Madrid startet früher als geplant.", audio: "Achtung, eine Durchsage für die Fluggäste des Fluges 1142 nach Madrid: Der Abflug verzögert sich um etwa 45 Minuten. Der Flug startet voraussichtlich um 15.20 Uhr von Gate B12. Wegen der Wartezeit erhalten Sie am Informationsschalter einen Verzehrgutschein.", answer: false, explain: "Falsch: el vuelo se retrasa unos 45 minutos («verzögert sich»)." },
            { type: "tf", q: "17. Das Obst aus der Region ist nur noch bis 18 Uhr günstiger.", audio: "Liebe Kunden, nur noch bis 18 Uhr: Alle Obst- und Gemüsesorten aus der Region sind heute 20 Prozent günstiger. Greifen Sie zu! Außerdem bitten wir den Fahrer eines blauen Kleinwagens, sein Fahrzeug vor dem Eingang umzuparken.", answer: true, explain: "Richtig: «nur noch bis 18 Uhr … 20 Prozent günstiger»." },
            { type: "tf", q: "18. Reisende nach Fulda müssen in Kassel umsteigen.", audio: "Meine Damen und Herren, wegen einer Signalstörung hält dieser Zug außerplanmäßig nicht in Fulda. Reisende nach Fulda steigen bitte in Kassel in den Regionalexpress um, der in zehn Minuten auf Gleis 3 abfährt. Wir bitten um Entschuldigung.", answer: true, explain: "Richtig: «Reisende nach Fulda steigen bitte in Kassel … um»." },
            { type: "tf", q: "19. Nach Schließung der Bibliothek kann man keine Bücher mehr zurückgeben.", audio: "Die Stadtbibliothek schließt in 15 Minuten. Bitte bringen Sie entliehene Medien zum Ausleihschalter. Den Rückgabeautomaten im Eingangsbereich können Sie auch nach Schließung der Bibliothek benutzen.", answer: false, explain: "Falsch: el aparato de devolución se puede usar «auch nach Schließung»." },
            { type: "tf", q: "20. Rezepte kann man bei der Praxis per E-Mail bestellen.", audio: "Guten Tag, Sie haben die Praxis von Doktor Meyer erreicht. Unsere Sprechzeiten sind Montag bis Freitag von 8 bis 12 Uhr. In dringenden Fällen außerhalb dieser Zeiten wählen Sie bitte die Nummer 116 117. Rezepte können Sie jederzeit per E-Mail bestellen.", answer: true, explain: "Richtig: «Rezepte können Sie jederzeit per E-Mail bestellen»." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Schriftlicher Ausdruck)", minutes: 30,
      description: "En telc Deutsch B2 escribes UN solo texto de unos 150 palabras (carta o e-mail semiformal) y eliges entre dos temas. Aquí tienes los dos para practicar por separado. Se valoran: cumplimiento de la tarea (todos los puntos), coherencia y cohesión, riqueza léxica y corrección gramatical. Presta atención al registro (Sie, saludo y despedida) y a la extensión.",
      parts: [
        {
          title: "Aufgabe A – Beschwerde (halbformelle E-Mail)",
          instructions: "Sie haben vor drei Wochen einen Sprachkurs an der Volkshochschule begonnen. Leider sind Sie mit dem Kurs unzufrieden. Schreiben Sie an die Kursleitung (circa 150 Wörter). Beschreiben Sie, was Sie stört, was Sie sich wünschen, und bitten Sie um eine Antwort. Vergessen Sie Anrede und Gruß nicht.<br><i>Escribe un e-mail semiformal de queja a la dirección de un curso de idiomas (unas 150 palabras).</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie eine E-Mail an die Kursleitung (circa 150 Wörter):\n– Beschreiben Sie zwei Probleme (zum Beispiel: Gruppe zu groß, Raum zu laut, Material veraltet, Unterricht fällt oft aus).\n– Sagen Sie, was Sie sich wünschen.\n– Bitten Sie um eine schnelle Antwort und fragen Sie nach einer Rückerstattung, falls sich nichts ändert.\n(Describe dos problemas, expresa lo que deseas y pide respuesta y reembolso si no hay cambios.)",
              minWords: 120,
              checklist: [
                { label: "Anrede", keywords: ["sehr geehrte", "liebe", "guten tag"] },
                { label: "Bezug / Anlass der E-Mail", keywords: ["kurs", "vhs", "volkshochschule", "vor drei wochen", "angefangen", "begonnen", "teilnehm"] },
                { label: "Problem 1", keywords: ["gruppe", "zu groß", "zu gross", "teilnehmer", "viele"] },
                { label: "Problem 2", keywords: ["laut", "lärm", "laerm", "material", "veraltet", "ausgefallen", "ausfall"] },
                { label: "Wunsch / Lösungsvorschlag", keywords: ["wünsche", "wuensche", "würde mich freuen", "wuerde mich freuen", "wäre es möglich", "waere es moeglich", "könnten", "koennten", "bitte"] },
                { label: "Bitte um Antwort", keywords: ["antwort", "rückmeldung", "rueckmeldung", "melden sie sich"] },
                { label: "Rückerstattung", keywords: ["rückerstattung", "rueckerstattung", "gebühr", "gebuehr", "zurück", "zurueck", "erstatt"] },
                { label: "Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "viele grüße"] }
              ],
              model: "Sehr geehrte Frau Neumann,\nvor drei Wochen habe ich den Deutschkurs B2 am Dienstagabend begonnen. Leider muss ich Ihnen mitteilen, dass ich mit dem Kurs bisher nicht zufrieden bin.\nErstens ist die Gruppe mit 24 Teilnehmern viel zu groß. Da jeder nur selten zu Wort kommt, kann ich kaum sprechen üben, und die Lehrerin hat keine Zeit, individuell zu korrigieren. Zweitens ist der Raum direkt neben der Cafeteria so laut, dass man die Aufnahmen bei den Hörübungen oft nicht versteht. Außerdem ist das Kursbuch schon zehn Jahre alt, und viele Themen sind nicht mehr aktuell.\nIch würde mich freuen, wenn die Gruppe geteilt oder wenigstens der Raum gewechselt werden könnte. Das würde mir sehr helfen, denn ich möchte im Sommer die Prüfung ablegen.\nKönnten Sie mir bitte bis Ende der Woche antworten? Falls sich die Situation nicht verbessern lässt, möchte ich nachfragen, ob ich einen Teil der Kursgebühr zurückbekommen kann.\nMit freundlichen Grüßen\nDaniel Ortega"
            }
          ]
        },
        {
          title: "Aufgabe B – Leserbrief",
          instructions: "In einer Zeitung haben Sie den Artikel „Sonntags geschlossen? Der Streit um den Ladenschluss“ gelesen. Darin heißt es: Viele Geschäfte würden gern auch sonntags öffnen, Gewerkschaften und Kirchen sind dagegen. Schreiben Sie einen Leserbrief an die Redaktion (circa 150 Wörter).<br><i>Escribe una carta al director (unas 150 palabras) dando tu opinión argumentada sobre la apertura dominical de las tiendas.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie einen Leserbrief an die Redaktion (circa 150 Wörter):\n– Nehmen Sie Bezug auf den Artikel.\n– Nennen Sie zwei Argumente für Ihre Meinung.\n– Beschreiben Sie, wie die Situation in Ihrem Heimatland ist.\n– Schließen Sie mit einem Appell oder Vorschlag.\n(Haz referencia al artículo, da dos argumentos, describe la situación en tu país y termina con una propuesta.)",
              minWords: 120,
              checklist: [
                { label: "Anrede", keywords: ["sehr geehrte", "geehrte redaktion", "liebe redaktion"] },
                { label: "Bezug auf den Artikel", keywords: ["artikel", "gelesen", "ausgabe", "schreibe ihnen"] },
                { label: "Eigene Meinung", keywords: ["meiner meinung", "ich finde", "ich bin der meinung", "ich bin dafür", "ich bin dagegen", "ich halte"] },
                { label: "Argument 1", keywords: ["erstens", "zum einen", "arbeitnehmer", "mitarbeiter", "familie"] },
                { label: "Argument 2", keywords: ["zweitens", "zum anderen", "kunden", "berufstätig", "berufstaetig", "umsatz", "einkaufen"] },
                { label: "Heimatland", keywords: ["spanien", "heimatland", "in meinem land", "bei uns"] },
                { label: "Vorschlag / Appell", keywords: ["vorschlag", "sollte", "sollten", "appelliere", "kompromiss", "wäre es", "waere es"] },
                { label: "Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "mit freundlichen"] }
              ],
              model: "Sehr geehrte Damen und Herren,\nmit großem Interesse habe ich Ihren Artikel über den Ladenschluss am Sonntag gelesen. Ich möchte dazu meine Meinung äußern.\nIch bin der Meinung, dass ein freier Sonntag für die meisten Beschäftigten ein wichtiger Ausgleich ist. Zum einen wäre es für Verkäuferinnen mit Kindern kaum möglich, Familie und Arbeit zu vereinbaren, wenn der gemeinsame freie Tag wegfiele. Zum anderen würden vor allem kleine Läden leiden: Große Ketten können zusätzliches Personal bezahlen, die Familienbetriebe nicht.\nIn Spanien ist die Regelung von Region zu Region verschieden. In Madrid sind viele Geschäfte auch sonntags geöffnet, und trotzdem berichten Angestellte häufig von Stress und schlechter Bezahlung. Eine längere Öffnung hat also nicht automatisch Vorteile für alle.\nMein Vorschlag wäre ein Kompromiss: Einige verkaufsoffene Sonntage im Jahr, zum Beispiel vor Weihnachten, sollten erlaubt sein, aber der normale Sonntag sollte geschützt bleiben.\nMit freundlichen Grüßen\nMarta Ruiz"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Mündlicher Ausdruck)", minutes: 15,
      description: "En telc el examen oral se hace en parejas (unos 15 min, tras 20 min de preparación de Teil 2 y 3). Partes: Kontaktaufnahme (presentarte, no puntúa), Teil 1 hablar de experiencias (tema a elegir, 1–2 min), Teil 2 discusión (resumir brevemente un texto y debatir) y Teil 3 planificar algo en común (proponer, negociar y decidir). Practica en voz alta y grábate; reproduce las frases del modelo con tus propias ideas.",
      parts: [
        {
          title: "Kontaktaufnahme – Sich vorstellen",
          instructions: "Sie lernen Ihre Partnerin / Ihren Partner kennen. Stellen Sie sich vor und stellen Sie ihr / ihm eine Frage (circa 1 Minute). Diese Phase wird nicht bewertet.<br><i>Preséntate y haz una pregunta a tu compañero/a. Esta fase no puntúa; sirve para entrar en materia.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor: Name, Herkunft, Beruf oder Studium, warum Sie Deutsch lernen. Stellen Sie danach eine Frage an Ihre Partnerin / Ihren Partner.\n(Preséntate y haz una pregunta.)",
              checklist: [
                { label: "Name und Herkunft", keywords: ["ich heiße", "ich heisse", "mein name", "komme aus", "ich bin"] },
                { label: "Beruf / Studium", keywords: ["beruf", "arbeite", "studiere", "student", "ingenieur"] },
                { label: "Grund für Deutschlernen", keywords: ["lerne deutsch", "weil", "um zu", "arbeit", "studium", "freund"] },
                { label: "Frage an den Partner", keywords: ["und du", "und sie", "was machst", "wie lange", "woher"] }
              ],
              model: "Guten Tag, ich heiße Elena Vidal und komme aus Valencia in Spanien. Ich arbeite als Krankenschwester in einem großen Krankenhaus. Deutsch lerne ich seit zwei Jahren, weil ich im nächsten Jahr gern in einer deutschen Klinik arbeiten möchte. Und du? Was machst du beruflich, und warum lernst du Deutsch?"
            }
          ]
        },
        {
          title: "Teil 1 – Über Erfahrungen sprechen",
          instructions: "Sie ziehen ein Thema und sprechen circa 1,5 Minuten über Ihre Erfahrungen. Danach stellt Ihre Partnerin / Ihr Partner Fragen.<br><i>Elige uno de los temas y cuenta tus experiencias personales durante 1–2 minutos. Después, tu compañero/a te hace preguntas.</i>",
          blocks: [
            { type: "reading", title: "Themenkarten (Auswahl)", de: "1) Ein Ausflug, an den ich mich gern erinnere\n2) Mein erster Arbeitstag\n3) Eine Reise, die ganz anders verlief als geplant\n4) Ein Fest in meiner Familie\n5) Eine Fremdsprache lernen: meine Erfahrungen" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Sprechen Sie zu Thema 3: „Eine Reise, die ganz anders verlief als geplant“. Erzählen Sie: Wohin? Was ist passiert? Wie haben Sie reagiert? Was haben Sie gelernt?\n(Cuenta una experiencia: dónde, qué pasó, cómo reaccionaste y qué aprendiste.)",
              checklist: [
                { label: "Einleitung / Reiseziel", keywords: ["reise", "fuhr", "flog", "nach", "letzten sommer", "vor zwei jahren"] },
                { label: "Was passierte", keywords: ["leider", "plötzlich", "ploetzlich", "verpasst", "ausgefallen", "verspätung", "verspaetung", "koffer"] },
                { label: "Reaktion", keywords: ["deshalb", "habe ich", "musste", "entschied", "spontan"] },
                { label: "Fazit / gelernt", keywords: ["gelernt", "im nachhinein", "rückblickend", "rueckblickend", "heute", "aus dieser erfahrung"] }
              ],
              model: "Ich möchte über eine Reise sprechen, die ganz anders verlief als geplant. Vor zwei Jahren wollte ich mit einer Freundin eine Woche in Wien verbringen. Leider wurde unser Flug gestrichen, und wir saßen stundenlang am Flughafen in München fest. Wir mussten schnell entscheiden, was wir tun sollten, und haben schließlich spontan den Zug genommen. Die Fahrt dauerte acht Stunden, aber wir haben viele nette Leute kennengelernt, und ein älteres Ehepaar hat uns sogar zum Abendessen eingeladen. Rückblickend war das der schönste Teil der Reise. Ich habe gelernt, dass man mit Plan B oft mehr erlebt als mit einem perfekt organisierten Programm."
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt: „Würdest du wieder so spontan reisen oder planst du lieber alles genau?“ Antworten Sie und begründen Sie.\n(Responde y justifica.)",
              checklist: [
                { label: "Klare Antwort", keywords: ["ich würde", "ich wuerde", "ich plane", "lieber", "es kommt darauf an"] },
                { label: "Begründung", keywords: ["weil", "denn", "da ", "deshalb"] },
                { label: "Beispiel oder Einschränkung", keywords: ["zum beispiel", "allerdings", "aber", "außer", "ausser", "wenn"] }
              ],
              model: "Es kommt darauf an. Bei kurzen Reisen würde ich wieder spontan sein, weil man dann flexibel auf Überraschungen reagieren kann. Wenn ich aber mit der ganzen Familie verreise, plane ich lieber genau, zum Beispiel die Unterkunft und die Anreise, denn mit Kindern ist es schwierig, Probleme spontan zu lösen. Eine gute Mischung ist wahrscheinlich ideal."
            }
          ]
        },
        {
          title: "Teil 2 – Diskussion",
          instructions: "Sie lesen einen kurzen Zeitungsartikel und geben ihn mit eigenen Worten wieder (maximal 1 Minute). Danach diskutieren Sie mit Ihrer Partnerin / Ihrem Partner über das Thema.<br><i>Resume el texto con tus palabras (máx. 1 minuto) y discute después con tu compañero/a, dando tu opinión y reaccionando a la suya.</i>",
          blocks: [
            { type: "reading", title: "Zeitungsausschnitt: Homeoffice – ein Auslaufmodell?", de: "Mehrere große Unternehmen verlangen von ihren Beschäftigten wieder mehr Präsenz im Büro. Die Geschäftsführung begründet das mit dem besseren Austausch im Team und einer stärkeren Bindung an die Firma. Viele Beschäftigte reagieren mit Unverständnis: Sie sparen sich lange Anfahrtswege und können konzentrierter arbeiten. Arbeitsforscher sehen eine Lösung in hybriden Modellen, bei denen Teams selbst entscheiden, an welchen Tagen sie sich treffen." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Geben Sie den Zeitungstext mit eigenen Worten wieder (circa 1 Minute).\n(Resume el texto con tus palabras.)",
              checklist: [
                { label: "Thema nennen", keywords: ["homeoffice", "artikel", "text", "geht um"] },
                { label: "Position der Unternehmen", keywords: ["unternehmen", "firmen", "büro", "buero", "präsenz", "praesenz", "teamarbeit", "austausch"] },
                { label: "Position der Beschäftigten", keywords: ["beschäftigte", "beschaeftigte", "mitarbeiter", "anfahrt", "konzentriert", "zeit sparen"] },
                { label: "Lösung der Forscher", keywords: ["hybrid", "forscher", "lösung", "loesung", "teams entscheiden"] }
              ],
              model: "In dem Artikel geht es um das Homeoffice. Mehrere große Unternehmen wollen, dass ihre Mitarbeiter wieder häufiger ins Büro kommen, weil der Austausch im Team besser ist und die Bindung an die Firma steigt. Viele Beschäftigte sind damit nicht einverstanden, denn sie sparen Zeit bei der Anfahrt und arbeiten zu Hause konzentrierter. Arbeitsforscher schlagen deshalb hybride Modelle vor, bei denen die Teams selbst festlegen, an welchen Tagen sie sich im Büro treffen."
            },
            {
              type: "speak",
              prompt: "Diskutieren Sie: Wie sehen Sie das? Wo arbeiten Sie lieber – im Büro oder zu Hause? Nennen Sie Argumente und reagieren Sie auf eine Gegenmeinung Ihres Partners („Aber im Homeoffice fühlt man sich schnell isoliert“).\n(Da tu opinión con argumentos y reacciona a la objeción.)",
              checklist: [
                { label: "Eigene Meinung", keywords: ["ich finde", "meiner meinung", "ich arbeite lieber", "ich bin der meinung"] },
                { label: "Argumente", keywords: ["weil", "denn", "einerseits", "zum beispiel", "vorteil"] },
                { label: "Reaktion auf Gegenmeinung", keywords: ["das stimmt", "da hast du recht", "trotzdem", "allerdings", "isoliert", "kontakt"] },
                { label: "Kompromiss / Abschluss", keywords: ["kompromiss", "hybrid", "mischung", "zwei tage", "also", "insgesamt"] }
              ],
              model: "Ich arbeite persönlich lieber im Homeoffice, weil ich mir zwei Stunden Fahrzeit am Tag spare und viel konzentrierter bin. Außerdem kann ich meine Arbeit flexibler einteilen. Da hast du recht, dass man sich manchmal isoliert fühlt, und der spontane Kontakt zu Kollegen fehlt. Trotzdem lässt sich das lösen, zum Beispiel mit festen Videokonferenzen. Insgesamt finde ich ein hybrides Modell mit zwei oder drei Bürotagen pro Woche am besten, denn so bleiben die Vorteile beider Arbeitsformen erhalten."
            }
          ]
        },
        {
          title: "Teil 3 – Gemeinsam etwas planen",
          instructions: "Sie planen gemeinsam mit Ihrer Partnerin / Ihrem Partner eine Aktion. Machen Sie Vorschläge, reagieren Sie auf die Vorschläge des anderen, einigen Sie sich auf eine Lösung (circa 3 Minuten).<br><i>Planificad algo juntos: haz propuestas, reacciona a las del otro y llegad a un acuerdo.</i>",
          blocks: [
            { type: "reading", title: "Situation", de: "Ihr Deutschkurs möchte zum Semesterende ein kleines Abschlussfest organisieren. Es sollen 18 Personen teilnehmen. Besprechen Sie: Ort und Termin, Essen und Getränke, Programm, Aufgabenverteilung und Kosten." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Machen Sie Vorschläge zu Ort, Termin und Essen und begründen Sie sie.\n(Propón lugar, fecha y comida, justificando.)",
              checklist: [
                { label: "Vorschlag Ort", keywords: ["vorschlagen", "wie wäre es", "wie waere es", "park", "kursraum", "restaurant", "garten"] },
                { label: "Vorschlag Termin", keywords: ["freitag", "samstag", "letzten", "termin", "abend", "uhr"] },
                { label: "Essen / Getränke", keywords: ["essen", "buffet", "mitbringen", "getränke", "getraenke", "salat", "kuchen"] },
                { label: "Begründung", keywords: ["weil", "denn", "da ", "günstig", "guenstig", "praktisch"] }
              ],
              model: "Wie wäre es, wenn wir das Fest im Park neben der Schule feiern? Das ist günstig, und wir haben genug Platz für 18 Personen. Ich würde den letzten Freitag vor den Ferien vorschlagen, am besten ab 18 Uhr, weil dann die meisten nach der Arbeit Zeit haben. Beim Essen könnten wir ein Buffet machen, bei dem jeder etwas mitbringt, zum Beispiel einen Salat oder einen Kuchen. Das ist praktisch und billiger als ein Restaurant. Was hältst du davon?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner schlägt vor, ein Restaurant zu buchen, und meint, das sei weniger Arbeit. Reagieren Sie darauf, verhandeln Sie und einigen Sie sich auf eine Lösung.\n(Reacciona, negocia y llegad a un acuerdo.)",
              checklist: [
                { label: "Zustimmung / Verständnis", keywords: ["das stimmt", "da hast du recht", "ich verstehe", "gute idee"] },
                { label: "Einwand", keywords: ["allerdings", "aber", "teuer", "kosten", "kostet", "zu laut"] },
                { label: "Kompromissvorschlag", keywords: ["kompromiss", "wie wäre es", "wie waere es", "vielleicht", "könnten wir", "koennten wir", "dafür", "dafuer"] },
                { label: "Einigung / Aufgabenverteilung", keywords: ["einverstanden", "abgemacht", "machen wir", "ich kümmere", "ich kuemmere", "du übernimmst", "du uebernimmst"] }
              ],
              model: "Das stimmt, ein Restaurant wäre weniger Arbeit. Allerdings wird es für 18 Personen ziemlich teuer, und einige im Kurs haben nur ein kleines Budget. Wie wäre es mit einem Kompromiss: Wir treffen uns im Kursraum oder im Park und bestellen nur die Hauptspeise bei einem Catering, während jeder einen Nachtisch mitbringt? Dann sparen wir Geld, und die Organisation bleibt überschaubar. Ich kümmere mich um den Raum und die Einladung, und du übernimmst die Bestellung. Einverstanden?"
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO B2 — formato ÖSD Zertifikat B2
// ===================================================================
COURSE.exams.push({
  id: "exam-b2-osd",
  code: "B2",
  provider: "ÖSD",
  order: 3,
  title: "Simulacro de examen B2 (formato ÖSD Zertifikat B2)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales del ÖSD (Österreichisches Sprachdiplom Deutsch) son material con copyright y no se copian aquí, pero este simulacro reproduce la estructura del ÖSD Zertifikat B2 (ZB2) con ambientación austriaca (Wien, Graz, Tirol, Matura, Meldezettel…). Módulos: Lesen (4 Aufgaben: artículo con opción múltiple, títulos para 5 textos, texto con terminaciones que faltan y carta con huecos; 90 min; aquí 30 ítems, con 10 huecos en las dos últimas tareas), Hören (2 Aufgaben, 20 ítems, unos 30 min: programa de radio con richtig/falsch, que se oye dos veces, y conversación con notas que completar, que se oye una vez), Schreiben (2 textos: e-mail formal y texto argumentativo, 90 min) y Sprechen (3 Aufgaben en parejas, 15–20 min: conversación/consejo, descripción de una foto y discusión con rol asignado). En el ÖSD la aprobación se calcula con el 60 % en cada una de las cuatro destrezas; en la app se aprueba cada módulo con un 60 %.",
  requires: "b2-2",
  officialName: "ÖSD Zertifikat B2 (ZB2)",
  officialUrl: "https://osd.at/portfolio-item/osd-zertifikat-b2-zb2/",
  extraLinks: [
    { label: "Descargas oficiales del ÖSD (Modellsätze y materiales de preparación)", url: "https://osd.at/downloads/" },
    { label: "Centros de examen del ÖSD (inscripción)", url: "https://osd.at/pruefungszentren/" },
    { label: "ÖSD – Österreichisches Sprachdiplom Deutsch (página principal)", url: "https://osd.at/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Leseverstehen)", minutes: 90,
      description: "4 tareas: Aufgabe 1 (artículo largo, opción múltiple A/B/C), Aufgabe 2 (títulos para 5 textos), Aufgabe 3 (texto con terminaciones de palabras que faltan) y Aufgabe 4 (carta con una palabra que falta en cada hueco). En Aufgabe 3 y 4 escribe SOLO lo que falta.",
      parts: [
        {
          title: "Aufgabe 1 – Wenn der Schnee ausbleibt",
          instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 1 bis 5. Wählen Sie die richtige Antwort A, B oder C.<br><i>Lee el artículo y elige A, B o C.</i>",
          blocks: [
            { type: "reading", title: "Wenn der Schnee ausbleibt: Wie sich der Tourismus in den Alpen verändert", de: "Für viele Gemeinden in Tirol, Salzburg und Vorarlberg ist der Winter die wichtigste Jahreszeit: Rund die Hälfte der Übernachtungen entfällt auf die Monate Dezember bis März. Doch die Winter werden milder. Meteorologen messen in den Alpen einen Temperaturanstieg, der doppelt so hoch ist wie der weltweite Durchschnitt. In niedrigen Lagen fällt immer häufiger Regen statt Schnee, und Skigebiete unterhalb von 1500 Metern kämpfen mit immer kürzeren Saisonen.\n\nDie Betreiber reagieren zunächst mit Technik. Schneekanonen produzieren künstlichen Schnee, doch das ist teuer und verbraucht viel Wasser und Energie. Ein mittelgroßes Skigebiet benötigt dafür im Winter so viel Strom wie eine Kleinstadt. Hinzu kommt: Kunstschnee funktioniert nur bei Frost; wenn es dauerhaft zu warm ist, hilft auch die beste Anlage nicht.\n\nDeshalb suchen einige Orte nach neuen Wegen. Die Gemeinde Hochbrunn im Salzburger Land hat vor fünf Jahren beschlossen, den Skibetrieb nicht weiter auszubauen. Stattdessen investierte sie in Wanderwege, einen Kletterpark und ein Thermenbad. Der Bürgermeister, Josef Maier, räumt ein, dass der Anfang schwer war: „Viele Hoteliers hatten Angst, dass uns die Gäste im Winter wegbleiben.“ Tatsächlich gingen die Wintergäste anfangs zurück. Inzwischen aber liegt die Gesamtzahl der Übernachtungen höher als vorher, weil mehr Gäste im Frühling und im Herbst kommen.\n\nNicht alle Einheimischen sind begeistert. Viele Liftbetreiber sehen ihre Existenz bedroht, und auch die Angestellten fürchten um ihre Jobs. Die Tourismusforscherin Dr. Elisabeth Gruber warnt jedoch davor, allein auf den Skitourismus zu setzen. „Wer heute noch in neue Lifte investiert, riskiert, in zwanzig Jahren auf Schulden sitzen zu bleiben“, sagt sie. Sie empfiehlt eine Mischung: Ganzjahresangebote für die Gäste, dazu Förderprogramme des Landes, damit Betriebe umstellen können, ohne in Existenznot zu geraten.\n\nDass es nicht ohne Konflikte geht, zeigt das Beispiel eines Nachbartals, in dem ein Streit um ein neues Skigebiet bis vor Gericht ging. Umweltverbände klagten gegen den Bau, die Gemeinde wollte die Arbeitsplätze sichern. Am Ende einigte man sich auf einen Kompromiss: Eine kleinere Anlage wird gebaut, aber nur in einem Gebiet, das bereits erschlossen ist." }
          ],
          exercises: [
            { type: "mc", q: "1. Was sagt der Text über die Temperaturen in den Alpen?", options: ["Sie steigen etwa doppelt so stark wie im weltweiten Durchschnitt.", "Sie steigen so stark wie im Rest von Europa.", "Sie sind in niedrigen Lagen konstant geblieben."], answer: 0, explain: "A: «ein Temperaturanstieg, der doppelt so hoch ist wie der weltweite Durchschnitt»." },
            { type: "mc", q: "2. Warum ist Kunstschnee keine dauerhafte Lösung?", options: ["Die Touristen lehnen ihn ab.", "Er ist teuer und funktioniert nur bei Frost.", "Er schmilzt schneller als Naturschnee."], answer: 1, explain: "B: es caro, consume agua y energía, y «funktioniert nur bei Frost»." },
            { type: "mc", q: "3. Was hat sich in Hochbrunn seit der Umstellung entwickelt?", options: ["Die Zahl der Gäste ist dauerhaft gesunken.", "Die Gemeinde hat weitere Skilifte gebaut.", "Insgesamt kommen heute mehr Übernachtungsgäste als früher."], answer: 2, explain: "C: «liegt die Gesamtzahl der Übernachtungen höher als vorher»." },
            { type: "mc", q: "4. Was rät Elisabeth Gruber?", options: ["Vorsichtig mit neuen Liften zu sein und Betriebe bei der Umstellung zu unterstützen", "Mehr Schneekanonen aufzustellen", "Die Skisaison durch längere Öffnungszeiten zu verlängern"], answer: 0, explain: "A: advierte contra nuevas inversiones en remontes y recomienda ofertas todo el año y ayudas del Land." },
            { type: "mc", q: "5. Wie endete der Streit im Nachbartal?", options: ["Die Gemeinde verlor den Prozess und musste das Projekt aufgeben.", "Das neue Skigebiet wurde in voller Größe gebaut.", "Es entsteht eine kleinere Anlage in einem bereits erschlossenen Gebiet."], answer: 2, explain: "C: «Eine kleinere Anlage wird gebaut, aber nur in einem Gebiet, das bereits erschlossen ist»." }
          ]
        },
        {
          title: "Aufgabe 2 – Überschriften zuordnen",
          instructions: "Lesen Sie die Texte 6 bis 10 und die Überschriften A bis J. Welche Überschrift passt zu welchem Text? Jede Überschrift passt nur einmal. Fünf Überschriften bleiben übrig.<br><i>Une cada texto (6–10) con su título (A–J). Sobran cinco títulos.</i>",
          blocks: [
            { type: "reading", title: "Überschriften", de: "A) Öffis zum Pauschalpreis\nB) Wohnen in der Gemeinschaft\nC) Lehre mit Zukunft\nD) Kultur bis Mitternacht\nE) Gesundheit per Telefon\nF) Steuern sparen leicht gemacht\nG) Rasen statt Wiese – ein Trend?\nH) Neue Regeln für Radfahrer\nI) Rekord beim Altpapier\nJ) Studium ohne Matura – geht das?" },
            { type: "reading", title: "Text 6", de: "Fachkräfte werden gesucht, und viele Betriebe bilden deshalb selbst aus. Wer nach der Pflichtschule eine Lehre beginnt, verdient schon während der Ausbildung Geld und kann parallel die Matura machen. Die Wirtschaftskammer berichtet, dass besonders in Technik und Handwerk mehr Lehrstellen offen sind, als es Bewerber gibt." },
            { type: "reading", title: "Text 7", de: "Wer sich krank fühlt und nicht weiß, ob er sofort zum Arzt muss, kann rund um die Uhr eine Nummer wählen. Speziell geschultes Pflegepersonal stellt Fragen zu den Beschwerden und empfiehlt dann, ob Selbstbehandlung genügt, ob ein Besuch in der Ordination nötig ist oder ob ein Notfall vorliegt. Der Anruf ist kostenlos." },
            { type: "reading", title: "Text 8", de: "Mit einem einzigen Ticket kann man seit einigen Jahren alle öffentlichen Verkehrsmittel des Landes nutzen: Bus, Straßenbahn, U-Bahn und Zug. Die Jahreskarte kostet gut tausend Euro. Besonders Pendler und Menschen ohne Auto profitieren davon, aber auch Gelegenheitsfahrer rechnen sich aus, ob sich das Ticket lohnt." },
            { type: "reading", title: "Text 9", de: "Eine Gruppe von zwölf Familien hat sich zusammengetan, um ein gemeinsames Haus zu planen. Neben den privaten Wohnungen gibt es einen großen Gemeinschaftsraum, eine Werkstatt und ein Gästezimmer, das alle nutzen können. Weil Grundstück und Planung geteilt werden, sind die Kosten pro Wohnung niedriger als bei einem üblichen Neubau." },
            { type: "reading", title: "Text 10", de: "Einmal im Jahr öffnen mehr als hundert Museen und Galerien der Stadt ihre Türen bis ein Uhr nachts. Mit einem Ticket für zwanzig Euro darf man sich so viele Ausstellungen ansehen, wie man schafft. Dazu gibt es Führungen, Konzerte und Mitmachaktionen. Die Veranstalter rechnen wieder mit über zwanzigtausend Besuchern." }
          ],
          exercises: [
            { type: "mc", q: "6. Text 6", options: ["A","B","C","D","E","F","G","H","I","J"], answer: 2, explain: "C): Lehre mit Matura y plazas de aprendiz libres = «Lehre mit Zukunft»." },
            { type: "mc", q: "7. Text 7", options: ["A","B","C","D","E","F","G","H","I","J"], answer: 4, explain: "E): línea telefónica de consejo sanitario (1450 en Austria) = «Gesundheit per Telefon»." },
            { type: "mc", q: "8. Text 8", options: ["A","B","C","D","E","F","G","H","I","J"], answer: 0, explain: "A): un billete único para todo el transporte público = «Öffis zum Pauschalpreis»." },
            { type: "mc", q: "9. Text 9", options: ["A","B","C","D","E","F","G","H","I","J"], answer: 1, explain: "B): proyecto de vivienda colectiva = «Wohnen in der Gemeinschaft»." },
            { type: "mc", q: "10. Text 10", options: ["A","B","C","D","E","F","G","H","I","J"], answer: 3, explain: "D): museos abiertos hasta la 1 de la noche = «Kultur bis Mitternacht»." }
          ]
        },
        {
          title: "Aufgabe 3 – Lückentext: Wortendungen",
          instructions: "In diesem Text fehlen bei einigen Wörtern die Endungen. Ergänzen Sie die fehlenden Buchstaben (Aufgaben 11 bis 20).<br><i>Escribe solo las terminaciones que faltan (artículo, adjetivo, plural, verbo). Ejemplo: «Fläch___» → en.</i>",
          blocks: [
            { type: "reading", title: "Gemeinschaftsgärten in Graz", de: "In vielen österreichischen Städten entstehen Gemeinschaftsgärten. Allein in Graz gibt es inzwischen mehr als zwanzig. Die Stadt stellt dafür brachliegende Fläch(11) zur Verfügung. Jede Familie bekommt ein klein(12) Beet, auf dem sie Gemüse und Kräuter anbauen darf. Viele Teilnehmer wohnen in Wohnung(13) ohne Balkon und freuen sich über ein Stück Natur. Außerdem lernt man dort seine Nachbarn kenn(14). Einmal im Monat gibt es ein gemeinsam(15) Fest, bei dem Rezepte und Saatgut getausch(16) werden. Eine Biologin hält regelmäßig Vorträge über Bienen und ander(17) Insekten. Kritiker bemängeln allerdings, dass es für die Beete lang(18) Wartelisten gibt. Die Stadt will deshalb weit(19) Flächen erschließen. Wer mitmachen möchte, muss sich beim Verein anmeld(20)." }
          ],
          exercises: [
            { type: "fill", q: "11. Die Stadt stellt brachliegende Fläch___ zur Verfügung.", answers: ["en"], explain: "Plural de «die Fläche»: Flächen (Akkusativ plural)." },
            { type: "fill", q: "12. Jede Familie bekommt ein klein___ Beet.", answers: ["es"], explain: "Adjetivo neutro en acusativo tras artículo indefinido: ein klein-es Beet." },
            { type: "fill", q: "13. Viele wohnen in Wohnung___ ohne Balkon.", answers: ["en"], explain: "Dativo plural tras «in»: in Wohnungen." },
            { type: "fill", q: "14. Außerdem lernt man dort seine Nachbarn kenn___.", answers: ["en"], explain: "Infinitivo de «kennenlernen» separable: lernt … kennen." },
            { type: "fill", q: "15. Einmal im Monat gibt es ein gemeinsam___ Fest.", answers: ["es"], explain: "Neutro acusativo: ein gemeinsames Fest." },
            { type: "fill", q: "16. Rezepte und Saatgut werden getausch___.", answers: ["t"], explain: "Passiv Präsens: werden + participio «getauscht»." },
            { type: "fill", q: "17. … über Bienen und ander___ Insekten.", answers: ["e"], explain: "Tras «über» + acusativo plural sin artículo: andere Insekten." },
            { type: "fill", q: "18. … dass es für die Beete lang___ Wartelisten gibt.", answers: ["e"], explain: "Plural acusativo sin artículo: lange Wartelisten." },
            { type: "fill", q: "19. Die Stadt will deshalb weit___ Flächen erschließen.", answers: ["ere"], explain: "Plural sin artículo: weitere Flächen (comparativo con -ere)." },
            { type: "fill", q: "20. Wer mitmachen möchte, muss sich beim Verein anmeld___.", answers: ["en"], explain: "Verbo modal + infinitivo al final: sich anmelden." }
          ]
        },
        {
          title: "Aufgabe 4 – Lückentext: Brief",
          instructions: "Ergänzen Sie im Brief die fehlenden Wörter (Aufgaben 21 bis 30). In jede Lücke passt nur ein Wort.<br><i>Escribe UNA palabra en cada hueco (preposiciones, conjunciones, pronombres, verbos auxiliares).</i>",
          blocks: [
            { type: "reading", title: "Brief an eine Freundin", de: "Liebe Katrin,\n\nvielen Dank (21) deine Nachricht! Ich freue mich sehr, (22) du mich im Herbst in Wien besuchen willst. Ich wohne (23) einem Monat in einer kleinen Wohnung im 7. Bezirk. Die Wohnung gefällt mir, (24) sie ist ziemlich laut. Letzte Woche (25) ich endlich meine Möbel bekommen. Wenn du kommst, (26) wir zusammen zum Naschmarkt gehen, (27) du willst. Der Naschmarkt, (28) du sicher kennst, ist samstags besonders schön. Bring bitte warme Kleidung (29), denn im Oktober kann es schon kalt sein. Schreib mir bald, (30) ich weiß, wann du ankommst.\n\nLiebe Grüße\nLukas" }
          ],
          exercises: [
            { type: "fill", q: "21. Vielen Dank ___ deine Nachricht!", answers: ["für", "fuer"], explain: "«danken für» + Akkusativ: Dank für deine Nachricht." },
            { type: "fill", q: "22. Ich freue mich sehr, ___ du mich besuchen willst.", answers: ["dass"], explain: "Subordinada con «dass» tras «sich freuen»." },
            { type: "fill", q: "23. Ich wohne ___ einem Monat in einer kleinen Wohnung.", answers: ["seit"], explain: "«seit + Dativ» para una acción que dura hasta ahora." },
            { type: "fill", q: "24. Die Wohnung gefällt mir, ___ sie ist ziemlich laut.", answers: ["aber"], explain: "Conjunción de oposición (posición 0): «aber»." },
            { type: "fill", q: "25. Letzte Woche ___ ich endlich meine Möbel bekommen.", answers: ["habe"], explain: "Perfekt con «bekommen»: habe … bekommen; el verbo auxiliar está en posición 2 tras «Letzte Woche»." },
            { type: "fill", q: "26. Wenn du kommst, ___ wir zusammen zum Naschmarkt gehen.", answers: ["können", "koennen", "werden", "wollen"], explain: "Tras una subordinada con «wenn» el verbo conjugado abre la principal; encaja el modal «können»." },
            { type: "fill", q: "27. … zum Naschmarkt gehen, ___ du willst.", answers: ["wenn", "falls"], explain: "Condición: «wenn du willst» (si quieres)." },
            { type: "fill", q: "28. Der Naschmarkt, ___ du sicher kennst, ist samstags besonders schön.", answers: ["den"], explain: "Pronombre relativo masculino acusativo: «den» (du kennst den Naschmarkt)." },
            { type: "fill", q: "29. Bring bitte warme Kleidung ___.", answers: ["mit"], explain: "Verbo separable «mitbringen»: bring … mit." },
            { type: "fill", q: "30. Schreib mir bald, ___ ich weiß, wann du ankommst.", answers: ["damit"], explain: "«damit» introduce la finalidad: para que yo sepa cuándo llegas." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Hörverstehen)", minutes: 30,
      description: "2 tareas: Aufgabe 1 (programa de radio, 10 afirmaciones richtig/falsch; se oye DOS veces) y Aufgabe 2 (conversación telefónica con notas que completar, 10 huecos; se oye UNA vez). Lee las afirmaciones y las notas antes de escuchar.",
      parts: [
        {
          title: "Aufgabe 1 – Radiosendung",
          instructions: "Sie hören eine Radiosendung. Sie hören den Text zweimal. Sind die Aussagen 1 bis 10 richtig oder falsch?<br><i>Escucha el programa (dos veces) y decide si cada afirmación es verdadera o falsa.</i>",
          blocks: [
            { type: "audio", title: "Alpenland aktuell: Wer pendelt, verliert?", lines: [
              { s: "Moderatorin", de: "Guten Abend und willkommen bei „Alpenland aktuell“. Heute geht es um Menschen, die weit zur Arbeit fahren. In Österreich pendeln inzwischen rund zweieinhalb Millionen Beschäftigte, das ist mehr als die Hälfte aller Erwerbstätigen. Bei mir im Studio ist der Soziologe Michael Hofer. Herr Hofer, warum pendeln so viele?" },
              { s: "Herr Hofer", de: "Ein wichtiger Grund sind die Wohnkosten. Vor allem in Wien, Salzburg und Innsbruck sind die Mieten so gestiegen, dass sich viele Familien eine Wohnung in der Stadt nicht mehr leisten können. Sie ziehen ins Umland, arbeiten aber weiter in der Stadt. Dazu kommt, dass Arbeitsplätze in den Ballungsräumen konzentriert sind." },
              { s: "Moderatorin", de: "Welche Folgen hat das für die Betroffenen?" },
              { s: "Herr Hofer", de: "Pendler, die täglich länger als eine Stunde pro Richtung unterwegs sind, berichten deutlich häufiger von Stress und Schlafproblemen. Andererseits erleben viele die Fahrt auch als willkommene Trennung zwischen Beruf und Privatleben. Man kann im Zug lesen, Musik hören, den Tag ausklingen lassen." },
              { s: "Moderatorin", de: "Und die Umwelt?" },
              { s: "Herr Hofer", de: "Rund zwei Drittel der Pendler fahren mit dem Auto, meist allein. Das belastet nicht nur das Klima, sondern führt auch zu täglichen Staus, vor allem auf der Südosttangente in Wien. Das Klimaticket hat zwar etwas verändert, aber auf dem Land fehlt oft ein Bahnhof in der Nähe." },
              { s: "Moderatorin", de: "Gibt es Lösungen?" },
              { s: "Herr Hofer", de: "Mehrere. Erstens Homeoffice: Seit der Pandemie arbeiten viele ein bis zwei Tage pro Woche von zu Hause, das reduziert die Wege. Zweitens Fahrgemeinschaften, die manche Betriebe aktiv fördern, etwa mit reservierten Parkplätzen. Und drittens Coworking-Büros im ländlichen Raum. In Kärnten gibt es erste Gemeinden, die leerstehende Gasthäuser in Coworking-Räume umbauen." },
              { s: "Moderatorin", de: "Ihr Fazit?" },
              { s: "Herr Hofer", de: "Pendeln ist kein persönliches Problem, sondern eine Frage der Raumplanung. Wenn wir Wohnen, Arbeiten und Einkaufen wieder näher zusammenbringen, profitieren alle." }
            ] }
          ],
          exercises: [
            { type: "tf", q: "1. In Österreich pendelt mehr als die Hälfte der Erwerbstätigen.", answer: true, explain: "Richtig: «rund zweieinhalb Millionen … mehr als die Hälfte aller Erwerbstätigen»." },
            { type: "tf", q: "2. Der wichtigste Grund fürs Pendeln ist der Wunsch nach einem Jobwechsel.", answer: false, explain: "Falsch: el motivo principal son los costes de la vivienda («Wohnkosten»)." },
            { type: "tf", q: "3. Wegen hoher Mieten ziehen viele Familien ins Umland der Städte.", answer: true, explain: "Richtig: «Sie ziehen ins Umland, arbeiten aber weiter in der Stadt»." },
            { type: "tf", q: "4. Wer lange pendelt, hat häufiger Schlafprobleme.", answer: true, explain: "Richtig: «berichten deutlich häufiger von Stress und Schlafproblemen»." },
            { type: "tf", q: "5. Alle Pendler empfinden die Fahrt als Belastung.", answer: false, explain: "Falsch: «viele erleben die Fahrt auch als willkommene Trennung»." },
            { type: "tf", q: "6. Etwa zwei Drittel der Pendler fahren mit dem Auto.", answer: true, explain: "Richtig: «Rund zwei Drittel der Pendler fahren mit dem Auto»." },
            { type: "tf", q: "7. Das Klimaticket hat das Pendeln komplett verändert.", answer: false, explain: "Falsch: «hat zwar etwas verändert», pero en el campo falta a menudo una estación." },
            { type: "tf", q: "8. Homeoffice kann die Zahl der Wege verringern.", answer: true, explain: "Richtig: «das reduziert die Wege»." },
            { type: "tf", q: "9. In Kärnten werden alte Gasthäuser zu Wohnungen umgebaut.", answer: false, explain: "Falsch: se convierten en espacios de coworking, no en viviendas." },
            { type: "tf", q: "10. Für Michael Hofer ist Pendeln vor allem eine Frage der Raumplanung.", answer: true, explain: "Richtig: «kein persönliches Problem, sondern eine Frage der Raumplanung»." }
          ]
        },
        {
          title: "Aufgabe 2 – Telefongespräch",
          instructions: "Sie hören ein Telefongespräch einmal. Ergänzen Sie die Notizen 11 bis 20 mit einem Wort oder einer Zahl.<br><i>Escucha una vez la llamada y completa las notas con una palabra o un número.</i>",
          blocks: [
            { type: "reading", title: "Notizen: Wohnungsbesichtigung", de: "11. Besichtigung am: ___\n12. Uhrzeit: ___ Uhr\n13. Adresse: Lindengasse ___\n14. Stock: ___\n15. Anzahl der Zimmer: ___\n16. Monatsmiete inkl. Betriebskosten: ___ Euro\n17. Kaution: ___ Monatsmieten\n18. Mitbringen: Ausweis, Gehaltsnachweise und ___\n19. Ansprechpartnerin: Frau ___\n20. Zur Wohnung gehört ein ___ (Außenbereich)" },
            { type: "audio", title: "Telefonat: Genossenschaftswohnung", lines: [
              { s: "Frau Hofbauer", de: "Wohnbaugenossenschaft Süd, Hofbauer, guten Tag." },
              { s: "Herr Aksoy", de: "Guten Tag, hier Aksoy. Ich rufe wegen der Dreizimmerwohnung in der Lindengasse an. Ist die noch frei?" },
              { s: "Frau Hofbauer", de: "Ja, die ist noch frei. Möchten Sie sie besichtigen?" },
              { s: "Herr Aksoy", de: "Sehr gern. Wäre das schon am Mittwoch möglich?" },
              { s: "Frau Hofbauer", de: "Mittwoch bin ich leider nicht im Haus. Wie wäre es mit Donnerstag? Um halb sechs, also 17.30 Uhr?" },
              { s: "Herr Aksoy", de: "Donnerstag passt gut. Wo genau ist das?" },
              { s: "Frau Hofbauer", de: "Lindengasse 14, im vierten Stock. Es gibt einen Lift. Der Eingang ist neben der Apotheke." },
              { s: "Herr Aksoy", de: "Und was kostet die Wohnung?" },
              { s: "Frau Hofbauer", de: "Die Miete beträgt 720 Euro, mit den Betriebskosten sind es 780 Euro im Monat." },
              { s: "Herr Aksoy", de: "Gibt es eine Kaution?" },
              { s: "Frau Hofbauer", de: "Ja, drei Monatsmieten." },
              { s: "Herr Aksoy", de: "Verstehe. Hat die Wohnung einen Balkon?" },
              { s: "Frau Hofbauer", de: "Ja, einen kleinen Südbalkon. Außerdem gehört ein Kellerabteil dazu." },
              { s: "Herr Aksoy", de: "Sehr gut. Was soll ich zur Besichtigung mitbringen?" },
              { s: "Frau Hofbauer", de: "Bitte bringen Sie einen Ausweis, die letzten drei Gehaltsnachweise und Ihren Meldezettel mit." },
              { s: "Herr Aksoy", de: "Gut, das notiere ich mir. Wie war Ihr Name noch einmal?" },
              { s: "Frau Hofbauer", de: "Hofbauer, H-O-F-B-A-U-E-R." },
              { s: "Herr Aksoy", de: "Danke, Frau Hofbauer, bis Donnerstag!" }
            ] }
          ],
          exercises: [
            { type: "fill", q: "11. Besichtigung am: ___", answers: ["Donnerstag"], explain: "Mittwoch se descarta; se acuerda el jueves." },
            { type: "fill", q: "12. Uhrzeit: ___ Uhr", answers: ["17.30", "17:30", "1730", "halb sechs"], explain: "«Um halb sechs, also 17.30 Uhr»." },
            { type: "fill", q: "13. Adresse: Lindengasse ___", answers: ["14"], explain: "«Lindengasse 14»." },
            { type: "fill", q: "14. Stock: ___", answers: ["4", "vierter", "vierten", "4."], explain: "«im vierten Stock» (cuarto piso)." },
            { type: "fill", q: "15. Anzahl der Zimmer: ___", answers: ["3", "drei"], explain: "«Dreizimmerwohnung»: tres habitaciones." },
            { type: "fill", q: "16. Monatsmiete inkl. Betriebskosten: ___ Euro", answers: ["780"], explain: "720 € es el alquiler neto; con gastos son 780 €." },
            { type: "fill", q: "17. Kaution: ___ Monatsmieten", answers: ["3", "drei"], explain: "«drei Monatsmieten»." },
            { type: "fill", q: "18. Mitbringen: Ausweis, Gehaltsnachweise und ___", answers: ["Meldezettel"], explain: "«Meldezettel» = certificado de empadronamiento austriaco." },
            { type: "fill", q: "19. Ansprechpartnerin: Frau ___", answers: ["Hofbauer"], explain: "El apellido se deletrea: H-O-F-B-A-U-E-R." },
            { type: "fill", q: "20. Zur Wohnung gehört ein ___ (Außenbereich)", answers: ["Balkon", "Südbalkon", "Suedbalkon"], explain: "«einen kleinen Südbalkon»; el sótano (Kellerabteil) no es un espacio exterior." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Schriftliche Produktion)", minutes: 90,
      description: "2 textos: Aufgabe 1 (e-mail formal, unas 120–150 palabras, con puntos obligatorios) y Aufgabe 2 (texto argumentativo / opinión, unas 200 palabras). Se valoran el cumplimiento de la tarea, la estructura, el vocabulario, la corrección y el registro adecuado.",
      parts: [
        {
          title: "Aufgabe 1 – Formelle E-Mail",
          instructions: "Sie haben sich für einen Fachkongress in Graz angemeldet. Nun haben sich einige Dinge geändert. Schreiben Sie eine E-Mail an die Veranstalter (circa 130 Wörter). Gehen Sie auf alle Punkte ein.<br><i>Escribe un e-mail formal a los organizadores de un congreso (unas 130 palabras) tratando todos los puntos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Schreiben Sie an die Organisatoren des Kongresses (circa 130 Wörter):\n– Sagen Sie, dass Sie wegen eines Termins nur am zweiten Tag teilnehmen können, und fragen Sie nach einem günstigeren Ticket.\n– Bitten Sie darum, in einen anderen Workshop (Thema: Datenschutz) zu wechseln.\n– Ihr Kollege sitzt im Rollstuhl: Fragen Sie nach der Barrierefreiheit.\n– Bitten Sie darum, die Rechnung auf Ihre Firma auszustellen.\n(Cuatro puntos: solo segundo día y ticket más barato, cambio de taller, accesibilidad, factura a nombre de la empresa.)",
              minWords: 100,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrte", "geehrte damen"] },
                { label: "Bezug (Anmeldung Kongress Graz)", keywords: ["kongress", "angemeldet", "anmeldung", "graz"] },
                { label: "Nur zweiter Tag / günstigeres Ticket", keywords: ["zweiten tag", "tagesticket", "günstiger", "guenstiger", "ermäßigt", "ermaessigt", "preis"] },
                { label: "Workshopwechsel Datenschutz", keywords: ["workshop", "datenschutz", "wechseln", "umbuchen"] },
                { label: "Barrierefreiheit / Rollstuhl", keywords: ["rollstuhl", "barrierefrei", "aufzug", "lift", "zugang"] },
                { label: "Rechnung an die Firma", keywords: ["rechnung", "firma", "unternehmen", "ausstellen"] },
                { label: "Dank und formeller Gruß", keywords: ["vielen dank", "im voraus", "freundlichen grüßen", "freundlichen gruessen"] }
              ],
              model: "Sehr geehrte Damen und Herren,\nich habe mich Anfang des Monats für den Fachkongress in Graz angemeldet (Buchungsnummer 4711). Leider hat sich bei mir ein Termin ergeben, sodass ich nur am zweiten Kongresstag teilnehmen kann. Gibt es für diesen Fall ein Tagesticket, und könnten Sie mir den Differenzbetrag erstatten?\nAußerdem würde ich gern vom Workshop „Künstliche Intelligenz im Büro“ in den Workshop „Datenschutz im Alltag“ wechseln. Ist dort noch ein Platz frei?\nMein Kollege, Herr Weber, nimmt ebenfalls teil und sitzt im Rollstuhl. Könnten Sie mir bitte mitteilen, ob die Veranstaltungsräume barrierefrei zugänglich sind und ob es Aufzüge gibt?\nZum Schluss bitte ich Sie, die Rechnung nicht auf mich, sondern auf meine Firma, die Brandtner GmbH, auszustellen.\nVielen Dank im Voraus für Ihre Mühe.\nMit freundlichen Grüßen\nLaura Sánchez"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Argumentation",
          instructions: "In einer Zeitung wird über ein Handyverbot an Schulen diskutiert. Sie wollen zu dieser Frage Stellung nehmen. Schreiben Sie einen Text (circa 200 Wörter) mit Einleitung, Argumenten für und gegen ein Handyverbot, Ihrer eigenen Meinung und einem Schluss.<br><i>Escribe un texto argumentativo (unas 200 palabras): introducción, argumentos a favor y en contra, tu opinión y conclusión.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Soll es an Schulen ein generelles Handyverbot geben? Nehmen Sie Stellung (circa 200 Wörter):\n– Einleitung: Warum wird das Thema diskutiert?\n– Argumente für ein Verbot\n– Argumente gegen ein Verbot\n– Ihre eigene Meinung mit Begründung\n– Schluss\n(Argumenta a favor y en contra y da tu opinión.)",
              minWords: 150,
              checklist: [
                { label: "Einleitung zum Thema", keywords: ["handy", "smartphone", "schule", "diskussion", "thema", "debatte"] },
                { label: "Argumente für ein Verbot", keywords: ["ablenkung", "konzentration", "mobbing", "pause", "gespräche", "dafür", "dafuer"] },
                { label: "Argumente gegen ein Verbot", keywords: ["dagegen", "recherche", "lernen", "notfall", "eltern", "medienkompetenz", "kontrolle"] },
                { label: "Eigene Meinung", keywords: ["meiner meinung", "ich finde", "ich bin der meinung", "ich bin überzeugt", "ich bin ueberzeugt", "meine position"] },
                { label: "Konnektoren", keywords: ["einerseits", "andererseits", "jedoch", "dennoch", "deshalb", "obwohl", "außerdem", "ausserdem", "zwar"] },
                { label: "Schluss / Fazit", keywords: ["zusammenfassend", "abschließend", "abschliessend", "insgesamt", "fazit", "schluss"] }
              ],
              model: "In vielen österreichischen Schulen wird derzeit darüber diskutiert, ob Smartphones im Unterricht und in den Pausen verboten werden sollen. Die Meinungen gehen weit auseinander.\nBefürworter eines Verbots argumentieren, dass Handys die Konzentration stören. Schon eine Benachrichtigung genügt, um Schüler aus dem Unterricht zu reißen. Außerdem sehen sie in den Pausen oft alle auf ihr Display, anstatt miteinander zu reden. Nicht zuletzt kann Cybermobbing in Klassenchats nur schwer kontrolliert werden.\nDie Gegner eines generellen Verbots weisen darauf hin, dass das Smartphone auch ein nützliches Lernwerkzeug ist: Man kann schnell recherchieren, Vokabeln üben oder Fotos von der Tafel machen. Zudem wollen Eltern ihre Kinder in Notfällen erreichen können, und ein Verbot ersetze keine Medienkompetenz.\nMeiner Meinung nach ist eine mittlere Lösung am besten: Während des Unterrichts sollten Handys ausgeschaltet bleiben, außer die Lehrkraft erlaubt ihre Nutzung ausdrücklich. In den Pausen und in den Freistunden dürfte man sie dagegen verwenden. So lernen die Jugendlichen, verantwortungsvoll mit dem Gerät umzugehen.\nZusammenfassend lässt sich sagen: Nicht das Gerät ist das Problem, sondern der Umgang damit, und diesen muss die Schule vermitteln."
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Mündliche Produktion)", minutes: 20,
      description: "3 tareas en parejas (15–20 min): Aufgabe 1 (conversación informativa y consejo), Aufgabe 2 (descripción de una foto a elegir entre dos y relación con tu experiencia) y Aufgabe 3 (discusión con una postura asignada). Se valoran fluidez, corrección, vocabulario, pronunciación y cumplimiento de la tarea.",
      parts: [
        {
          title: "Aufgabe 1 – Gespräch: Rat geben",
          instructions: "Ein österreichischer Bekannter möchte ein Jahr im Ausland studieren und bittet Sie um Rat. Sprechen Sie circa 3 Minuten mit Ihrer Partnerin / Ihrem Partner.<br><i>Aconseja a un conocido que quiere estudiar un año en el extranjero: da información, consejos y reacciona a sus preguntas.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Ihr Bekannter fragt: „Du hast Erfahrung mit dem Leben im Ausland. Was soll ich bei der Vorbereitung beachten, und wie finde ich eine Wohnung?“ Geben Sie Ratschläge.\n(Da consejos sobre preparación y búsqueda de vivienda.)",
              checklist: [
                { label: "Ratschläge formulieren", keywords: ["du solltest", "ich würde", "ich wuerde", "du könntest", "du koenntest", "am besten", "ich empfehle", "ich rate"] },
                { label: "Vorbereitung (Sprache, Papiere, Versicherung)", keywords: ["sprache", "visum", "versicherung", "unterlagen", "bewerbung", "kurs"] },
                { label: "Wohnungssuche", keywords: ["wohnung", "wg", "studentenheim", "zimmer", "miete", "vermieter", "wohnheim"] },
                { label: "Begründungen", keywords: ["weil", "denn", "damit", "deshalb", "dann"] }
              ],
              model: "Ich würde mich möglichst früh um die Unterlagen kümmern, denn Visum und Versicherung dauern oft länger, als man denkt. Außerdem solltest du schon jetzt einen Sprachkurs besuchen, damit du am Anfang nicht überfordert bist. Bei der Wohnung rate ich dir, zuerst einen Platz im Studentenheim zu suchen. Das ist günstig, und du lernst schnell Leute kennen. Wenn du lieber in einer WG wohnen möchtest, schau dir die Zimmer vor Ort an, bevor du einen Vertrag unterschreibst. Am besten reist du eine Woche früher an, dann hast du genug Zeit für alles."
            },
            {
              type: "speak",
              prompt: "Ihr Bekannter fragt: „Hast du Angst gehabt, alleine in ein anderes Land zu gehen? Wie hast du Heimweh bekämpft?“ Antworten Sie aus eigener Erfahrung.\n(Responde desde tu experiencia personal.)",
              checklist: [
                { label: "Persönliche Erfahrung", keywords: ["ich habe", "bei mir", "am anfang", "als ich"] },
                { label: "Gefühle", keywords: ["angst", "heimweh", "nervös", "nervoes", "unsicher", "einsam", "vermisst"] },
                { label: "Strategien", keywords: ["telefon", "videoanruf", "freunde", "verein", "kontakt", "routine", "beschäftigt", "beschaeftigt"] },
                { label: "Ermutigung", keywords: ["keine sorge", "du schaffst", "lohnt sich", "wirst sehen", "mut"] }
              ],
              model: "Am Anfang war ich schon nervös und hatte oft Heimweh, vor allem abends. Mir hat geholfen, einmal pro Woche mit meiner Familie zu telefonieren und gleichzeitig neue Kontakte zu knüpfen. Ich bin einem Sportverein beigetreten, und so habe ich schnell Freunde gefunden. Du schaffst das auch! Nach ein paar Wochen fühlt man sich nicht mehr fremd, und die Erfahrung lohnt sich auf jeden Fall."
            }
          ]
        },
        {
          title: "Aufgabe 2 – Bildbeschreibung",
          instructions: "Wählen Sie eines der beiden Fotos. Beschreiben Sie, was Sie sehen, sprechen Sie über mögliche Hintergründe und vergleichen Sie die Situation mit Ihren eigenen Erfahrungen (circa 3 Minuten).<br><i>Elige una de las dos fotos (aquí descritas con palabras): describe, formula hipótesis sobre la situación y relaciónala con tu experiencia.</i>",
          blocks: [
            { type: "reading", title: "Foto A (Beschreibung)", de: "Auf einem Wochenmarkt unter freiem Himmel steht eine ältere Verkäuferin hinter einem Stand mit Gemüse und Obst. Eine junge Frau mit Stoffbeutel probiert gerade eine Tomate. Im Hintergrund sieht man Kirchturm und Kopfsteinpflaster. Die Leute tragen leichte Jacken, es scheint Herbst zu sein." },
            { type: "reading", title: "Foto B (Beschreibung)", de: "In einem hellen Großraumbüro sitzen sechs Personen an Schreibtischen mit Bildschirmen. Zwei Kollegen stehen an einem Whiteboard und besprechen etwas. Eine Frau trägt Kopfhörer, ein Mann telefoniert. Auf den Tischen stehen Pflanzen und Kaffeebecher." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Beschreiben Sie Foto A oder Foto B. Was sehen Sie? Was könnten die Personen gerade denken oder tun? (circa 2 Minuten)\n(Describe la foto y formula hipótesis.)",
              checklist: [
                { label: "Ort und Personen beschreiben", keywords: ["auf dem foto", "ich sehe", "im vordergrund", "im hintergrund", "man sieht", "markt", "büro", "buero"] },
                { label: "Räumliche Ausdrücke", keywords: ["links", "rechts", "in der mitte", "vorne", "hinten", "neben", "vor", "hinter"] },
                { label: "Vermutungen", keywords: ["vermutlich", "wahrscheinlich", "könnte", "koennte", "scheint", "anscheinend", "vielleicht", "ich denke"] },
                { label: "Stimmung", keywords: ["stimmung", "atmosphäre", "atmosphaere", "entspannt", "gestresst", "freundlich", "konzentriert"] }
              ],
              model: "Auf Foto A sehe ich einen Wochenmarkt. Im Vordergrund steht eine ältere Verkäuferin hinter ihrem Gemüsestand, und rechts davon probiert eine junge Frau mit einem Stoffbeutel eine Tomate. Im Hintergrund kann man einen Kirchturm erkennen. Die Leute tragen leichte Jacken, deshalb ist es vermutlich Herbst. Die Stimmung wirkt entspannt und freundlich. Ich denke, dass die beiden sich vielleicht schon lange kennen, weil die Verkäuferin so herzlich lächelt. Wahrscheinlich kauft die Frau hier regelmäßig ein, weil ihr die Qualität wichtig ist."
            },
            {
              type: "speak",
              prompt: "Vergleichen Sie die Situation auf dem Foto mit Ihren Erfahrungen: Wo kaufen Sie ein beziehungsweise wie sieht Ihr Arbeitsplatz aus? Was gefällt Ihnen daran, was nicht? Wie ist das in Ihrem Heimatland? (circa 1–2 Minuten)\n(Relaciona la foto con tu experiencia.)",
              checklist: [
                { label: "Bezug zur eigenen Erfahrung", keywords: ["bei mir", "ich kaufe", "ich arbeite", "in meinem alltag", "persönlich", "persoenlich"] },
                { label: "Vor- und Nachteile", keywords: ["vorteil", "nachteil", "gefällt", "gefaellt", "stört", "stoert", "preis", "ruhe", "laut"] },
                { label: "Heimatland", keywords: ["spanien", "heimatland", "bei uns", "in meinem land"] },
                { label: "Abschluss mit Meinung", keywords: ["insgesamt", "für mich", "fuer mich", "am liebsten", "ich finde"] }
              ],
              model: "Bei mir ist das ganz anders: Ich kaufe meistens im Supermarkt ein, weil ich nach der Arbeit wenig Zeit habe. Den Wochenmarkt besuche ich nur am Samstag, und das gefällt mir sehr, weil das Gemüse frischer ist und man mit den Verkäufern plaudern kann. Der Nachteil ist, dass es etwas teurer ist. In Spanien sind Märkte auch beliebt, zum Beispiel in Valencia, wo viele Leute täglich dort einkaufen. Insgesamt finde ich, dass man beides verbinden sollte: Alltägliches im Supermarkt, frische Produkte am Markt."
            }
          ]
        },
        {
          title: "Aufgabe 3 – Diskussion mit Rolle",
          instructions: "Sie diskutieren mit Ihrer Partnerin / Ihrem Partner über das Thema unten. Sie haben eine Position zugewiesen bekommen (siehe unten), vertreten Sie diese. Reagieren Sie auf die Argumente des anderen (circa 4 Minuten).<br><i>Defiende la postura asignada, reacciona a los argumentos del otro y busca un cierre (aunque no cambies de opinión).</i>",
          blocks: [
            { type: "reading", title: "Thema und Rolle", de: "Thema: Soll ein Auslandssemester für alle Studierenden Pflicht sein?\nIhre Rolle: Sie sind DAFÜR.\n(Rolle Ihres Partners: Er / Sie ist DAGEGEN.)" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Eröffnen Sie die Diskussion: Nennen Sie Ihre Position und zwei Argumente.\n(Abre la discusión con tu postura y dos argumentos.)",
              checklist: [
                { label: "Position nennen", keywords: ["ich bin dafür", "ich bin dafuer", "ich finde", "meiner meinung", "ich bin der meinung", "sollte pflicht"] },
                { label: "Argument 1: Sprache/Kultur", keywords: ["sprache", "kultur", "horizont", "erfahrung", "selbstständig", "selbststaendig"] },
                { label: "Argument 2: Beruf", keywords: ["beruf", "lebenslauf", "arbeitgeber", "karriere", "chancen", "bewerbung"] },
                { label: "Strukturierung", keywords: ["erstens", "zweitens", "zum einen", "zum anderen", "außerdem", "ausserdem"] }
              ],
              model: "Ich bin dafür, dass ein Auslandssemester Pflicht wird. Erstens lernt man in einem anderen Land nicht nur die Sprache, sondern auch eine neue Kultur kennen, und das erweitert den Horizont enorm. Zweitens sind Auslandserfahrungen auf dem Arbeitsmarkt ein klarer Vorteil: Arbeitgeber schätzen Bewerber, die selbstständig sind und sich in fremden Umgebungen zurechtfinden. Was spricht aus deiner Sicht dagegen?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner sagt: „Aber ein Auslandssemester kostet viel Geld, und nicht jeder kann es sich leisten, zum Beispiel Studierende, die neben dem Studium arbeiten müssen.“ Reagieren Sie, bringen Sie Ihr Gegenargument und schließen Sie die Diskussion ab.\n(Reacciona al argumento económico y cierra la discusión.)",
              checklist: [
                { label: "Zugeständnis", keywords: ["das stimmt", "da hast du recht", "ich verstehe", "ein wichtiger punkt", "zwar"] },
                { label: "Gegenargument / Lösung", keywords: ["stipendium", "erasmus", "förderung", "foerderung", "finanz", "unterstützung", "unterstuetzung", "zuschuss"] },
                { label: "Abschluss", keywords: ["zusammenfassend", "abschließend", "abschliessend", "also", "insgesamt", "deshalb bleibe ich"] },
                { label: "Höflichkeit", keywords: ["trotzdem", "dennoch", "allerdings", "aber"] }
              ],
              model: "Das stimmt, das Geld ist ein wichtiger Punkt. Trotzdem gibt es Lösungen: Mit Programmen wie Erasmus bekommt man Stipendien, und die Universitäten könnten zusätzliche Förderungen für Studierende mit geringem Einkommen anbieten. Wenn der Staat den Auslandsaufenthalt zur Pflicht macht, muss er ihn auch finanzieren. Zusammenfassend bleibe ich bei meiner Meinung: Die Vorteile überwiegen, wenn die Finanzierung gesichert ist."
            }
          ]
        }
      ]
    }
    
  ]
});
