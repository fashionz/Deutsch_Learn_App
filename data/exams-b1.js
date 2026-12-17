window.COURSE = window.COURSE || { levels: [], exams: [] }; COURSE.exams = COURSE.exams || [];

// ===================================================================
// SIMULACRO B1 — formato telc Deutsch B1 (Zertifikat Deutsch)
// ===================================================================
COURSE.exams.push({
  id: "exam-b1-telc",
  code: "B1",
  provider: "telc",
  order: 2,
  title: "Simulacro de examen B1 (formato telc Deutsch B1)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales de telc son material con copyright y no se han copiado; aquí solo se reproduce la ESTRUCTURA del examen telc Deutsch B1 (también llamado «Zertifikat Deutsch», desarrollado junto con el ÖSD, el Goethe-Institut y la Universidad de Friburgo). Módulos: Lesen (comprensión lectora: 3 partes más 2 partes de Sprachbausteine, es decir, gramática y vocabulario en contexto; en el examen real todo junto son 90 min sin pausa), Hören (3 partes, unos 30 min; todas las tareas son «richtig/falsch»; la parte 1 se oye una vez y las partes 2 y 3 dos veces), Schreiben (UN correo electrónico informal o semiformal con 4 puntos, 30 min) y Sprechen (3 partes en pareja, unos 15 min con 20 min de preparación: Kontaktaufnahme, Gespräch über ein Thema y Gemeinsam etwas planen). En el examen real la nota se calcula sobre 300 puntos (225 escrito + 75 oral) y se aprueba con un 60 % en el bloque escrito (135/225) y en el oral (45/75), sin mínimo por habilidad. En la app se aprueba cada módulo con un 60 %. Dos adaptaciones: las Sprachbausteine tienen 5+5 huecos (en el examen real son 10+10) para que Lesen no pase de 30 tareas, y Schreiben ofrece 3 variantes de correo para practicar (en el examen real se hace solo una; cronometra una y haz las otras si quieres más práctica). Haz también el Übungstest oficial gratuito de telc (enlace abajo) antes de inscribirte en un centro examinador.",
  requires: "b1-2",
  officialName: "telc Deutsch B1 (Zertifikat Deutsch)",
  officialUrl: "https://www.telc.net/sprachpruefungen/deutsch/zertifikat-deutsch-telc-deutsch-b1/",
  extraLinks: [
    { label: "Übungstest oficial telc Deutsch B1 con audios y soluciones (ZIP gratuito)", url: "https://www.telc.net/fileadmin/user_upload/mock_exams/Deutsch/telc_deutsch_b1.zip" },
    { label: "telc Deutsch B1 en español: estructura y modelo de examen", url: "https://www.telc.net/es/examenes-de-idiomas/examenes-de-certificacion/aleman/certificado-de-aleman-/zertifikat-deutsch/" },
    { label: "Encuentra un centro examinador telc (fechas e inscripción)", url: "https://www.telc.net/en/language-examinations/find-a-telc-examination-centre/" },
    { label: "telc: descargas gratuitas de modelos de examen", url: "https://www.telc.net/en/teaching-materials/free-downloads/" },
    { label: "Preguntas frecuentes sobre los exámenes telc", url: "https://www.telc.net/en/language-examinations/language-examinations-support-faq/" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora y Sprachbausteine)", minutes: 90,
      description: "5 partes, 30 tareas: titulares para cinco textos cortos, un artículo de prensa, anuncios y dos textos con huecos (gramática y vocabulario). En el examen real Lesen y Sprachbausteine duran 90 minutos juntos; reparte tú el tiempo (unos 50 min para Lesen y 25 para Sprachbausteine).",
      parts: [
        {
          title: "Lesen Teil 1 – Überschriften zuordnen",
          instructions: "Lesen Sie die Überschriften a bis j und die Texte 1 bis 5. Welche Überschrift passt zu welchem Text? Jede Überschrift passt nur einmal. Fünf Überschriften bleiben übrig.<br><i>Relaciona cada texto con su titular (globalverstehen): hay 10 titulares y solo 5 se usan. Compara el SENTIDO del texto, no palabras sueltas. Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Überschriften", de: "a) Strom sparen: Das hilft wirklich\nb) Tomaten auf dem Balkon: So gelingt die Ernte\nc) Mehr Zeit für Bücher: Bibliothek öffnet länger\nd) Hallenbad nach Umbau wieder geöffnet\ne) Wohnungsnot: Immer mehr Studierende suchen ein Zimmer\nf) Fahrraddiebe: Polizei gibt Tipps\ng) Gratis-Sprachkurse für neue Nachbarn\nh) Café ohne WLAN: Wieder miteinander reden\ni) Mit dem Nachtzug in den Norden\nj) Tempo 30: Weniger Lärm für Anwohner" },
            { type: "reading", title: "Text 1", de: "Ab dem 1. Oktober hat die Stadtbibliothek Marienfeld länger für ihre Besucher geöffnet: von Montag bis Freitag bis 21 Uhr, samstags bis 18 Uhr. Auch am ersten Sonntag im Monat dürfen Leserinnen und Leser zum ersten Mal in den Räumen stöbern. Der Grund: Viele Berufstätige schaffen es unter der Woche nicht vor 18 Uhr in die Bibliothek. „Wir wollen, dass alle genug Zeit haben, in Ruhe Bücher auszuleihen oder zu lernen“, sagt Leiterin Sabine Gruber." },
            { type: "reading", title: "Text 2", de: "Immer wieder verschwinden Fahrräder vor Bahnhöfen und Universitäten. Allein im vergangenen Jahr wurden in unserer Stadt über 2.000 Räder gestohlen. Die Polizei rät deshalb, das Rad immer an einem festen Gegenstand anzuschließen und ein hochwertiges Schloss zu benutzen. Außerdem sollte man die Rahmennummer notieren – so kann ein gefundenes Fahrrad leichter seinem Besitzer zugeordnet werden. Am Samstag kann man sein Rad bei der Polizei kostenlos codieren lassen." },
            { type: "reading", title: "Text 3", de: "Kein Garten? Kein Problem! Auch auf einem kleinen Balkon wachsen leckere Tomaten, wenn man ein paar Dinge beachtet. Die Pflanzen brauchen einen sonnigen Platz und mindestens zehn Liter Erde pro Topf. Gegossen wird am besten morgens, und zwar direkt auf die Erde, nicht auf die Blätter. Wer im Mai pflanzt, kann ab August ernten. Besonders einfach sind kleine Sorten wie Cocktailtomaten." },
            { type: "reading", title: "Text 4", de: "In der Altstadt hat vor einem Monat das Café „Zeitlos“ eröffnet – ohne WLAN und mit einer Bitte an alle Gäste: Handys bleiben in der Tasche. Inhaber Daniel Frey wollte einen Ort schaffen, an dem man wieder in Ruhe miteinander spricht. Anfangs fanden einige Gäste die Regel merkwürdig, heute kommen viele gerade deswegen. Am Wochenende sind die Tische oft schon mittags besetzt. Wer ein Buch mitbringt, bekommt den Kaffee 50 Cent günstiger." },
            { type: "reading", title: "Text 5", de: "Reisen ohne Flugzeug wird beliebter: Ab Dezember fährt dreimal pro Woche ein Nachtzug von Hamburg nach Stockholm. Die Fahrgäste steigen am Abend ein, schlafen im Liegewagen oder im Schlafwagen und sind am nächsten Vormittag in Schweden. Die Fahrt dauert etwa vierzehn Stunden. Tickets gibt es ab 59 Euro, ein Bett im Schlafwagen kostet extra. Die Bahn rechnet mit einer großen Nachfrage und empfiehlt, früh zu buchen." }
          ],
          exercises: [
            { type: "mc", q: "1. Welche Überschrift passt zu Text 1?", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 2, explain: "c): el texto habla de que la biblioteca abre más horas («länger geöffnet»). No es d), que trata de una piscina cubierta." },
            { type: "mc", q: "2. Welche Überschrift passt zu Text 2?", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 5, explain: "f): robos de bicicletas y consejos de la policía («Polizei rät …»)." },
            { type: "mc", q: "3. Welche Überschrift passt zu Text 3?", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 1, explain: "b): cómo cultivar tomates en un balcón (sol, tierra, riego, cosecha). a) trata de ahorrar electricidad, un tema distinto." },
            { type: "mc", q: "4. Welche Überschrift passt zu Text 4?", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 7, explain: "h): una cafetería sin wifi y sin móviles para que los clientes hablen entre sí («wieder in Ruhe miteinander spricht»)." },
            { type: "mc", q: "5. Welche Überschrift passt zu Text 5?", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 8, explain: "i): un nuevo tren nocturno hacia el norte (Hamburgo–Estocolmo). «Nachtzug» = tren nocturno." }
          ]
        },
        {
          title: "Lesen Teil 2 – Zeitungsartikel",
          instructions: "Lesen Sie den Text und die Aufgaben 6 bis 10. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Lee el artículo de prensa y elige la opción correcta (detailverstehen). Las preguntas siguen el orden del texto. Tiempo recomendado: 12 minutos.</i>",
          blocks: [
            { type: "reading", title: "Wenn die Sirene heult – Freiwillige Feuerwehr Eschenbach", de: "Es ist kurz nach 14 Uhr, als in Eschenbach die Sirene losgeht. Ein Dachstuhl brennt am Dorfrand. Nach elf Minuten sind die ersten Einsatzkräfte da – aber es sind nur sechs, obwohl die Feuerwehr des 3.200-Einwohner-Orts offiziell 42 aktive Mitglieder hat. Das ist ein Problem, das Kommandant Thomas Weiß gut kennt: „Nachts und am Wochenende sind wir meistens genug. Aber tagsüber arbeiten die meisten von uns in der Stadt, 30 Kilometer entfernt. Dann fehlen uns schnell die Leute.“\nVor zehn Jahren zählte die Wehr noch 65 Aktive. Viele junge Menschen sind weggezogen, andere haben schlicht keine Zeit mehr, weil Beruf und Familie sie fordern. Die Feuerwehr hat deshalb ihre Strategie geändert. Es gibt jetzt einen „Schnuppertag“ im Frühjahr, an dem alle Interessierten ab 14 Jahren die Fahrzeuge ausprobieren und beim Löschen helfen dürfen. Seit zwei Jahren gibt es außerdem eine Kinderfeuerwehr für Sechs- bis Zehnjährige. Auch der Frauenanteil ist von fünf auf 25 Prozent gestiegen.\nWichtige Partner sind die Betriebe der Region. „Die meisten Chefs lassen ihre Mitarbeiter bei Alarm sofort gehen und stellen sie nicht schlechter, nur weil sie bei der Feuerwehr sind“, sagt Weiß. Dafür bekommen die Firmen von der Gemeinde einen kleinen Zuschuss.\nWer mitmachen möchte, muss eine Grundausbildung von etwa 80 Stunden absolvieren – an Wochenenden und abends. Bezahlt wird nichts, es ist ein Ehrenamt. Dennoch: Seit der Kampagne „Dein Dorf braucht dich“ haben sich im letzten Jahr acht neue Mitglieder gemeldet. „Wir sind nicht nur Technik und Einsätze“, sagt der Kommandant, „sondern auch eine Gemeinschaft. Wir feiern zusammen, wir grillen, wir helfen uns auch privat. Das ist für viele der Hauptgrund zu bleiben.“" }
          ],
          exercises: [
            { type: "mc", q: "6. Die Feuerwehr in Eschenbach hat ein Problem, weil …", options: ["a) sie zu wenig Geld für neue Fahrzeuge hat.", "b) tagsüber oft nicht genug Mitglieder im Ort sind.", "c) es zu viele Brände im Dorf gibt."], answer: 1, explain: "b): «tagsüber … fehlen uns schnell die Leute» — de día faltan voluntarios. El texto no habla de dinero para vehículos." },
            { type: "mc", q: "7. Warum fehlen tagsüber Feuerwehrleute?", options: ["a) Viele arbeiten weit entfernt vom Dorf.", "b) Viele müssen tagsüber Prüfungen ablegen.", "c) Viele sind aus dem Ort weggezogen."], answer: 0, explain: "a): «tagsüber arbeiten die meisten von uns in der Stadt, 30 Kilometer entfernt». Que algunos se hayan ido del pueblo explica la bajada en 10 años, no la falta diurna." },
            { type: "mc", q: "8. Was hat die Feuerwehr getan, um neue Mitglieder zu gewinnen?", options: ["a) Sie bezahlt ihre Mitglieder jetzt für Einsätze.", "b) Sie bietet Möglichkeiten zum Ausprobieren und eine Kinderfeuerwehr an.", "c) Sie hat die Ausbildung kürzer gemacht."], answer: 1, explain: "b): día de prueba («Schnuppertag») y bomberos infantiles. «Bezahlt wird nichts» — es voluntariado, por eso a) es falsa." },
            { type: "mc", q: "9. Wie verhalten sich die meisten Arbeitgeber in der Region?", options: ["a) Sie lassen ihre Mitarbeiter bei einem Alarm gehen.", "b) Sie wollen keine Feuerwehrleute einstellen.", "c) Sie verlangen, dass Einsätze nachgearbeitet werden."], answer: 0, explain: "a): «lassen ihre Mitarbeiter bei Alarm sofort gehen». Además reciben una pequeña ayuda del municipio." },
            { type: "mc", q: "10. Der Kommandant sagt, dass die Mitglieder vor allem bleiben, weil …", options: ["a) die Technik so interessant ist.", "b) sie dort gut bezahlt werden.", "c) die Feuerwehr eine Gemeinschaft ist."], answer: 2, explain: "c): «eine Gemeinschaft … das ist für viele der Hauptgrund zu bleiben». La técnica la menciona, pero no como motivo principal." }
          ]
        },
        {
          title: "Lesen Teil 3 – Anzeigen",
          instructions: "Lesen Sie die Situationen 11 bis 20 und die Anzeigen a bis l. Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn es keine passende Anzeige gibt, wählen Sie x.<br><i>Relaciona cada situación con un anuncio (selektives Verstehen). Hay 12 anuncios; una situación no tiene anuncio (x). Busca las DOS condiciones de cada situación. Tiempo recomendado: 15 minutos.</i>",
          blocks: [
            { type: "reading", title: "Anzeigen", de: "a) Sprachcafé International: Jeden Mittwoch um 19 Uhr im Jugendzentrum. Üben Sie Deutsch mit Muttersprachlern bei Kaffee und Kuchen! Eintritt frei.\nb) Kfz-Werkstatt Doğan: Reifenwechsel ohne Termin, auch samstags bis 14 Uhr. Einlagerung der Winterreifen für nur 25 Euro.\nc) Nachhilfe in Mathe und Physik: Studentin gibt Schülern der Klassen 7–10 Unterricht, bei Ihnen zu Hause oder online. 15 Euro pro Stunde.\nd) Gitarrenkurs für Erwachsene: Anfänger und Fortgeschrittene. Instrumente können geliehen werden. Dienstags um 18.30 Uhr in der Musikschule Nord. Erste Schnupperstunde gratis!\ne) Zahnarztpraxis Dr. Lindner: Neue Patienten willkommen! Notfallsprechstunde täglich von 8 bis 9 Uhr ohne Anmeldung. Wir sprechen Deutsch, Englisch und Türkisch.\nf) Flohmarkt am Rathausplatz: Jeden zweiten Samstag, 8–14 Uhr. Privatverkäufer melden ihren Stand bis Freitag im Bürgerbüro an. Standgebühr: 5 Euro.\ng) Pension „Zur Linde“: Zimmer mit Frühstück im Schwarzwald. Hunde erlaubt, Liegewiese und Grillplatz im Garten. Ab 49 Euro pro Person.\nh) Steuerhilfe im Rathaus: Kostenlose Beratung für Rentner und Geringverdiener bei der Steuererklärung. Donnerstags, 14–17 Uhr, Raum 12. Bitte Unterlagen mitbringen.\ni) Umzug leicht gemacht: Transporter mit Fahrer ab 39 Euro pro Stunde. Auch Möbelmontage.\nj) Schwimmkurs für erwachsene Nichtschwimmer: Acht Termine, montags um 20 Uhr im Hallenbad. Anmeldung bei der Volkshochschule.\nk) Kinderkino im Filmhaus: Sonntags um 15 Uhr laufen Filme für Kinder ab vier Jahren. Eintritt 4 Euro, Begleitpersonen frei.\nl) Fotokurs „Digital fotografieren“: Samstag, 10–16 Uhr, Volkshochschule. Bringen Sie Ihre eigene Kamera mit. 30 Euro." }
          ],
          exercises: [
            { type: "mc", q: "11. Ihr Nachbar möchte Gitarre lernen, hat aber kein eigenes Instrument.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 3, explain: "d): curso de guitarra donde se pueden alquilar/prestar instrumentos («Instrumente können geliehen werden»)." },
            { type: "mc", q: "12. Eine Kollegin sucht für ihren vierzehnjährigen Sohn Hilfe in Mathematik, am liebsten bei ihr zu Hause.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 2, explain: "c): clases particulares para cursos 7–10 (13–16 años) a domicilio o en línea." },
            { type: "mc", q: "13. Sie möchten mit Ihrem Hund ein Wochenende auf dem Land verbringen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 6, explain: "g): la pensión admite perros («Hunde erlaubt») y está en la Selva Negra." },
            { type: "mc", q: "14. Ihre Eltern sind Rentner und brauchen Hilfe bei der Steuererklärung, möchten dafür aber nichts bezahlen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 7, explain: "h): asesoramiento fiscal gratuito para jubilados («kostenlose Beratung für Rentner»)." },
            { type: "mc", q: "15. Sie möchten alte Möbel und Bücher verkaufen, die Sie nicht mehr brauchen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 5, explain: "f): mercadillo donde los particulares pueden poner un puesto (Privatverkäufer, Stand)." },
            { type: "mc", q: "16. Ihr Freund hat starke Zahnschmerzen und braucht schnell einen Arzt, ohne vorher anzurufen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 4, explain: "e): consulta de urgencias diaria de 8 a 9 sin cita previa («ohne Anmeldung»)." },
            { type: "mc", q: "17. Sie möchten Ihr Deutsch beim Sprechen verbessern, haben aber nur abends unter der Woche Zeit.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 0, explain: "a): café de idiomas los miércoles a las 19 h, con hablantes nativos." },
            { type: "mc", q: "18. Ihre Freundin hat nie schwimmen gelernt und möchte das jetzt als Erwachsene nachholen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 9, explain: "j): curso de natación para adultos que no saben nadar («Nichtschwimmer»)." },
            { type: "mc", q: "19. Ihre Tante möchte am Sonntagnachmittag etwas mit ihrer vierjährigen Enkelin unternehmen.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 10, explain: "k): cine infantil los domingos a las 15 h para niños desde cuatro años; el acompañante no paga." },
            { type: "mc", q: "20. Sie suchen einen Kurs, in dem man lernt, ein Segelboot zu steuern.", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x (keine Anzeige)"], answer: 12, explain: "x: ningún anuncio ofrece un curso de vela (Segeln). Los cursos de la lista son de guitarra, fotografía, natación, etc." }
          ]
        },
        {
          title: "Sprachbausteine Teil 1 – Grammatik",
          instructions: "Lesen Sie den Brief und wählen Sie für jede Lücke 21 bis 25 die richtige Lösung a, b oder c.<br><i>Elige la palabra que encaja gramaticalmente (preposiciones, conectores, etc.). Lee la frase entera hasta el verbo final antes de decidir. (En el examen real hay 10 huecos; aquí 5.) Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Brief an einen Vermieter", de: "Sehr geehrter Herr Keller,\nich habe gestern Ihre Anzeige (21) ___ der Zeitung gelesen und möchte mich gern (22) ___ die Zweizimmerwohnung in der Gartenstraße bewerben. Die Wohnung gefällt mir sehr, (23) ___ sie nicht weit von meinem Arbeitsplatz entfernt ist. Leider kann ich am Samstag nicht zur Besichtigung kommen, (24) ___ ich bin an diesem Tag auf eine Hochzeit eingeladen. Wären Sie damit einverstanden, (25) ___ wir einen Termin unter der Woche vereinbaren? Ich bin ab 17 Uhr frei.\nMit freundlichen Grüßen\nAna Torres" }
          ],
          exercises: [
            { type: "mc", q: "21. … Ihre Anzeige ___ der Zeitung gelesen", options: ["a) auf", "b) an", "c) in"], answer: 2, explain: "c) in: «in der Zeitung» (Dativo, ubicación dentro del periódico). En español: «en el periódico»." },
            { type: "mc", q: "22. … mich gern ___ die Zweizimmerwohnung bewerben", options: ["a) für", "b) um", "c) an"], answer: 1, explain: "b) um: el verbo es «sich bewerben um + Akk.» (solicitar algo). «Sich bewerben bei» se usa para la empresa." },
            { type: "mc", q: "23. Die Wohnung gefällt mir sehr, ___ sie nicht weit von meinem Arbeitsplatz entfernt ist.", options: ["a) weil", "b) obwohl", "c) damit"], answer: 0, explain: "a) weil: expresa el motivo y el verbo va al final («entfernt ist»). «Obwohl» sería contradictorio y «damit» expresa finalidad." },
            { type: "mc", q: "24. … nicht zur Besichtigung kommen, ___ ich bin an diesem Tag auf eine Hochzeit eingeladen.", options: ["a) weil", "b) dass", "c) denn"], answer: 2, explain: "c) denn: es una conjunción de coordinación y NO cambia el orden (ich bin …). Con «weil» o «dass» el verbo iría al final." },
            { type: "mc", q: "25. Wären Sie damit einverstanden, ___ wir einen Termin unter der Woche vereinbaren?", options: ["a) dass", "b) ob", "c) wenn"], answer: 0, explain: "a) dass: «damit einverstanden sein, dass …» (el «damit» anticipa la subordinada con dass)." }
          ]
        },
        {
          title: "Sprachbausteine Teil 2 – Wortschatz",
          instructions: "Lesen Sie den Brief und die Wörter a bis h. Welches Wort passt in welche Lücke 26 bis 30? Sie können jedes Wort nur einmal verwenden. Drei Wörter bleiben übrig.<br><i>Elige la palabra adecuada de la lista para cada hueco. Primero decide si falta un sustantivo, verbo o adverbio. Tres palabras sobran. (En el examen real: 10 huecos y 15 palabras.) Tiempo recomendado: 10 minutos.</i>",
          blocks: [
            { type: "reading", title: "Brief an eine Freundin", de: "Liebe Katrin,\nvielen Dank für deine (26) ___ zur Hochzeit deiner Schwester! Ich habe mich sehr darüber gefreut. (27) ___ kann ich nicht kommen, denn ich muss an diesem Wochenende arbeiten. Ich habe versucht, die Schicht mit einer Kollegin zu (28) ___, aber niemand hatte Zeit. Die Feier wird (29) ___ wunderschön! Ich wünsche euch ein schönes Fest und schicke euch (30) ___ ein kleines Geschenk per Post.\nBis bald und liebe Grüße\nMarta\n\nWörter: a) Antwort  b) bestimmt  c) Einladung  d) Gäste  e) Leider  f) tauschen  g) trotzdem  h) Urlaub" }
          ],
          exercises: [
            { type: "mc", q: "26. vielen Dank für deine ___ zur Hochzeit", options: ["a) Antwort", "b) bestimmt", "c) Einladung", "d) Gäste", "e) Leider", "f) tauschen", "g) trotzdem", "h) Urlaub"], answer: 2, explain: "c) Einladung: «Danke für deine Einladung zur Hochzeit». «Antwort» no combina con «zur Hochzeit»." },
            { type: "mc", q: "27. ___ kann ich nicht kommen, denn ich muss arbeiten.", options: ["a) Antwort", "b) bestimmt", "c) Einladung", "d) Gäste", "e) Leider", "f) tauschen", "g) trotzdem", "h) Urlaub"], answer: 4, explain: "e) Leider: empieza la frase y expresa pesar («lamentablemente no puedo venir»). Va con mayúscula por estar al inicio." },
            { type: "mc", q: "28. … die Schicht mit einer Kollegin zu ___", options: ["a) Antwort", "b) bestimmt", "c) Einladung", "d) Gäste", "e) Leider", "f) tauschen", "g) trotzdem", "h) Urlaub"], answer: 5, explain: "f) tauschen: falta un infinitivo tras «zu»; «die Schicht tauschen» = cambiar el turno." },
            { type: "mc", q: "29. Die Feier wird ___ wunderschön!", options: ["a) Antwort", "b) bestimmt", "c) Einladung", "d) Gäste", "e) Leider", "f) tauschen", "g) trotzdem", "h) Urlaub"], answer: 1, explain: "b) bestimmt: adverbio que significa «seguro / seguramente» (la fiesta seguro será preciosa)." },
            { type: "mc", q: "30. … und schicke euch ___ ein kleines Geschenk per Post.", options: ["a) Antwort", "b) bestimmt", "c) Einladung", "d) Gäste", "e) Leider", "f) tauschen", "g) trotzdem", "h) Urlaub"], answer: 6, explain: "g) trotzdem: «a pesar de todo / aun así»: no puede ir, pero de todos modos envía un regalo." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 30,
      description: "3 partes, 20 tareas «richtig/falsch»: cinco opiniones breves (se oyen una vez), una entrevista de radio (dos veces) y cinco avisos cortos (dos veces cada uno). En el examen real la grabación no se interrumpe; lee las afirmaciones durante el tiempo de lectura.",
      parts: [
        {
          title: "Hören Teil 1 – Fünf Meinungen",
          instructions: "Sie hören fünf kurze Texte. Sie hören jeden Text einmal. Zu jedem Text lösen Sie eine Aufgabe. Wählen Sie: Sind die Aussagen richtig oder falsch? Fünf Personen sprechen über das Fernsehen und das Streaming.<br><i>Escucha cinco opiniones cortas (globalverstehen). En el examen real solo se oyen UNA vez, así que decide enseguida. Aquí puedes repetir el audio para practicar.</i>",
          exercises: [
            { type: "tf", audio: "Ich schaue fast nie Fernsehen. Abends lese ich lieber oder gehe mit meinem Hund spazieren. Nur am Wochenende sehe ich manchmal einen Film auf dem Tablet.", q: "1. Monika sieht jeden Abend fern.", answer: false, explain: "Falsch: «fast nie Fernsehen»; por la noche lee o pasea al perro, y solo el fin de semana ve alguna película." },
            { type: "tf", audio: "Bei mir läuft der Fernseher den ganzen Abend, aber eher nebenbei. Eigentlich suche ich nur Nachrichten und Fußball. Serien finde ich zu lang, da verliere ich schnell die Lust.", q: "2. Ibrahim schaut gern Serien.", answer: false, explain: "Falsch: «Serien finde ich zu lang» — solo le interesan las noticias y el fútbol." },
            { type: "tf", audio: "Seit wir Streaming haben, diskutieren meine Kinder und ich viel öfter darüber, was wir schauen. Aber ich finde es gut, dass sie sich ihre Lieblingssendungen jetzt selbst aussuchen können.", q: "3. Heike findet es gut, dass ihre Kinder selbst auswählen, was sie sehen.", answer: true, explain: "Richtig: «Ich finde es gut, dass sie sich … selbst aussuchen können». Que discutan más es una consecuencia, no su opinión sobre la elección." },
            { type: "tf", audio: "Ich habe keinen Fernseher mehr, seit ich umgezogen bin. Die meisten Sendungen interessieren mich nicht, und die Werbung nervt. Ich vermisse eigentlich gar nichts.", q: "4. Jonas vermisst das Fernsehen.", answer: false, explain: "Falsch: «Ich vermisse eigentlich gar nichts» — no echa nada de menos." },
            { type: "tf", audio: "Ich lerne mit Serien Deutsch. Ich schaue sie auf Deutsch, mit deutschen Untertiteln. Das hilft mir beim Verstehen sehr, und ich lerne ganz nebenbei neue Wörter.", q: "5. Sibel benutzt Serien, um Deutsch zu lernen.", answer: true, explain: "Richtig: «Ich lerne mit Serien Deutsch»; usa subtítulos en alemán y aprende vocabulario." }
          ]
        },
        {
          title: "Hören Teil 2 – Radiointerview",
          instructions: "Sie hören ein Gespräch. Sie hören das Gespräch zweimal. Dazu lösen Sie zehn Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch? Ein Radiomoderator spricht mit Nadine Koç, Mitgründerin einer Initiative zur Rettung von Lebensmitteln.<br><i>Escucha la entrevista (detailverstehen). En el examen real se oye dos veces. Lee antes las 10 afirmaciones.</i>",
          blocks: [
            { type: "audio", title: "Radiointerview: „Lebensmittelretter“", lines: [
              { s: "Moderator", de: "Frau Koç, Sie retten Lebensmittel. Was genau machen Sie?" },
              { s: "Nadine Koç", de: "Wir holen Brot, Obst und Gemüse bei Bäckereien und Supermärkten ab, die sie sonst wegwerfen würden – meistens am Abend kurz vor Ladenschluss. Die Sachen sind noch völlig in Ordnung, sie sehen nur nicht mehr perfekt aus, oder das Datum ist fast erreicht." },
              { s: "Moderator", de: "Und wer macht das alles?" },
              { s: "Nadine Koç", de: "Heute sind es etwa sechzig Freiwillige in unserer Stadt. Angefangen haben wir vor vier Jahren zu dritt, mit zwei Freundinnen und mir. Inzwischen arbeiten wir mit zwölf Betrieben zusammen." },
              { s: "Moderator", de: "Und was passiert mit dem Essen?" },
              { s: "Nadine Koç", de: "Einen Teil verteilen wir direkt an Familien, die wenig Geld haben. Den Rest legen wir in sogenannte „Fairteiler“, das sind öffentliche Kühlschränke. Dort kann sich jeder kostenlos bedienen. Der größte steht vor der Stadtbibliothek." },
              { s: "Moderator", de: "Gibt es da keine Probleme mit der Hygiene?" },
              { s: "Nadine Koç", de: "Nein, wir haben klare Regeln. Rohes Fleisch und Fisch nehmen wir zum Beispiel gar nicht. Alle Freiwilligen machen vorher ein kleines Training, und die Kühlschränke werden jeden Tag kontrolliert." },
              { s: "Moderator", de: "Kostet Sie das nicht viel Zeit?" },
              { s: "Nadine Koç", de: "Eigentlich arbeite ich als Krankenschwester, hauptsächlich nachts. Ich fahre zweimal pro Woche vor der Schicht zu den Geschäften, das dauert ungefähr eine Stunde. Ehrlich gesagt macht es süchtig, weil man sofort sieht, dass man etwas bewirkt." },
              { s: "Moderator", de: "Was wünschen Sie sich für die Zukunft?" },
              { s: "Nadine Koç", de: "Dass es uns bald nicht mehr braucht. Wenn Supermärkte ihre Waren früher billiger verkaufen oder verschenken würden, müssten wir nicht einspringen. Dafür wünschen wir uns ein Gesetz. Und natürlich mehr Freiwillige, vor allem im Winter, denn da fällt es vielen schwerer, abends noch rauszugehen." },
              { s: "Moderator", de: "Und wo kann man sich melden?" },
              { s: "Nadine Koç", de: "Auf unserer Internetseite, oder man spricht uns einfach an einem der Fairteiler an. Wir freuen uns über jede Hilfe." }
            ], es: "Nadine Koç, enfermera y cofundadora de una iniciativa contra el desperdicio, cuenta que recogen alimentos aún buenos de panaderías y supermercados: unos 60 voluntarios y 12 comercios, empezaron hace cuatro años siendo tres. Reparten comida a familias con pocos recursos y la dejan en neveras públicas («Fairteiler»), la mayor delante de la biblioteca. Hay reglas de higiene (nada de carne ni pescado crudos). Ella dedica unas dos horas semanales. Desea una ley que obligue a los supermercados a vender más barato o regalar, y más voluntarios en invierno." }
          ],
          exercises: [
            { type: "tf", q: "6. Frau Koç holt Lebensmittel ab, die noch gut sind, aber nicht mehr verkauft werden.", answer: true, explain: "Richtig: los alimentos «sind noch völlig in Ordnung», pero ya no se ven perfectos o la fecha está cerca." },
            { type: "tf", q: "7. Die Initiative hat vor vier Jahren mit drei Personen begonnen.", answer: true, explain: "Richtig: «vor vier Jahren zu dritt, mit zwei Freundinnen und mir»." },
            { type: "tf", q: "8. Heute arbeiten etwa sechzig Freiwillige mit zwölf Betrieben zusammen.", answer: true, explain: "Richtig: «etwa sechzig Freiwillige» y «mit zwölf Betrieben»." },
            { type: "tf", q: "9. Die Lebensmittel werden an alle Kunden verkauft.", answer: false, explain: "Falsch: no se venden; se regalan a familias y se ponen gratis en las neveras públicas («kostenlos bedienen»)." },
            { type: "tf", q: "10. Der größte öffentliche Kühlschrank steht vor dem Rathaus.", answer: false, explain: "Falsch: «Der größte steht vor der Stadtbibliothek» (la biblioteca), no el ayuntamiento." },
            { type: "tf", q: "11. Rohes Fleisch und Fisch werden nicht verteilt.", answer: true, explain: "Richtig: «Rohes Fleisch und Fisch nehmen wir … gar nicht»." },
            { type: "tf", q: "12. Frau Koç verbringt jeden Tag mehrere Stunden mit dem Abholen der Lebensmittel.", answer: false, explain: "Falsch: va solo «zweimal pro Woche», aproximadamente una hora." },
            { type: "tf", q: "13. Frau Koç gefällt die Arbeit, weil sie direkt sieht, dass sie etwas bewirkt.", answer: true, explain: "Richtig: «macht es süchtig, weil man sofort sieht, dass man etwas bewirkt» (se engancha porque ves el resultado enseguida)." },
            { type: "tf", q: "14. Frau Koç wünscht sich ein Gesetz für Supermärkte.", answer: true, explain: "Richtig: «Dafür wünschen wir uns ein Gesetz» — para que los supermercados vendan antes más barato o regalen." },
            { type: "tf", q: "15. Im Winter ist es einfacher, neue Freiwillige zu finden.", answer: false, explain: "Falsch: «vor allem im Winter, denn da fällt es vielen schwerer» — en invierno cuesta más, por eso necesitan más gente." }
          ]
        },
        {
          title: "Hören Teil 3 – Fünf Ansagen",
          instructions: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie eine Aufgabe. Wählen Sie: Sind die Aussagen richtig oder falsch?<br><i>Escucha cinco avisos breves (selektives Verstehen): tiempo, contestador, estación, cine y centro de formación. Atento a números, días y horas.</i>",
          exercises: [
            { type: "tf", audio: "Und nun das Wetter für morgen: Im Norden und Osten ist es am Vormittag stark bewölkt, am Nachmittag kommt es zu Schauern. Im Süden scheint dagegen die Sonne bei Temperaturen bis 24 Grad. Am Abend ziehen aber auch dort Wolken auf. Für das Wochenende ist ein deutlicher Temperaturrückgang angekündigt.", q: "16. Im Süden ist es morgen den ganzen Tag sonnig.", answer: false, explain: "Falsch: allí hay sol, pero «am Abend ziehen aber auch dort Wolken auf» — por la tarde-noche llegan nubes." },
            { type: "tf", audio: "Guten Tag, Sie sind verbunden mit der Praxis Doktor Reiter. Unsere Praxis ist vom 5. bis zum 16. August wegen Urlaubs geschlossen. In dringenden Fällen wenden Sie sich bitte an Frau Doktor Schmitt in der Bahnhofstraße 12, Telefon 040 55 66 77. Rezepte können Sie auch in dieser Zeit per E-Mail bestellen.", q: "17. Rezepte kann man auch während der Urlaubszeit per E-Mail bestellen.", answer: true, explain: "Richtig: «Rezepte können Sie auch in dieser Zeit per E-Mail bestellen»." },
            { type: "tf", audio: "Achtung, eine Durchsage für die Reisenden nach Nürnberg: Der Regionalexpress um 17.42 Uhr fällt heute leider aus. Bitte benutzen Sie den ICE um 17.58 Uhr auf Gleis 7. Ihre Fahrkarte gilt auch in diesem Zug. Wir bitten um Ihr Verständnis.", q: "18. Reisende nach Nürnberg können mit ihrer Fahrkarte den ICE benutzen.", answer: true, explain: "Richtig: «Ihre Fahrkarte gilt auch in diesem Zug» — su billete también vale en el ICE." },
            { type: "tf", audio: "Willkommen beim Programm des Filmtheaters Capitol. Heute Abend zeigen wir um 20 Uhr die Komödie „Zwei Koffer für Lissabon“. Die Vorstellung ist fast ausverkauft, es gibt nur noch wenige Plätze in der ersten Reihe. Der Eintritt kostet 9 Euro. Reservierte Karten müssen bis 19 Uhr an der Kasse abgeholt werden.", q: "19. Reservierte Karten muss man bis 19 Uhr abholen.", answer: true, explain: "Richtig: «bis 19 Uhr an der Kasse abgeholt werden». La película empieza a las 20 h." },
            { type: "tf", audio: "Hier ist die Volkshochschule Weidenau. Der Computerkurs für Senioren beginnt nicht wie geplant am Montag, sondern erst am Mittwoch, dem 12. März, um 10 Uhr. Der Kursraum bleibt unverändert Raum 4. Wer an diesem Tag keine Zeit hat, kann sich im Sekretariat für einen späteren Kurs vormerken lassen.", q: "20. Der Computerkurs beginnt wie geplant am Montag.", answer: false, explain: "Falsch: empieza «nicht … am Montag, sondern erst am Mittwoch» (miércoles 12 de marzo). La sala no cambia." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 30,
      description: "Un correo electrónico informal o semiformal con 4 puntos (Leitpunkte), 30 minutos. En el examen real solo hay UNA tarea, sin número de palabras fijo (unas 80–100 son suficientes) y se evalúa: Aufgabenbewältigung (cuántos puntos tratas), Kommunikative Gestaltung (saludo, estructura, conectores, registro) y Formale Richtigkeit. Aquí tienes 3 variantes para practicar.",
      parts: [
        {
          title: "Schreiben – Aufgabe A (informelle E-Mail)",
          instructions: "Schreiben Sie eine E-Mail. Gehen Sie auf alle vier Leitpunkte ein. Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss) und auf die Form (Du/Sie). (30 Minuten)<br><i>Escribe un correo informal que trate los cuatro puntos con saludo, introducción, orden lógico y despedida.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihre Freundin Mara hat Sie eingeladen, im Sommer eine Woche gemeinsam an der Ostsee Urlaub zu machen. Schreiben Sie ihr eine E-Mail:\n– Bedanken Sie sich für die Einladung.\n– Erklären Sie, wann Sie Zeit haben.\n– Machen Sie einen Vorschlag für die Unterkunft und mögliche Aktivitäten.\n– Fragen Sie, wie Sie am besten dorthin kommen.\n(Agradece la invitación, di cuándo tienes tiempo, propón alojamiento y actividades y pregunta cómo llegar.)",
              minWords: 70,
              checklist: [
                { label: "Informelle Anrede und Gruß", keywords: ["liebe mara", "hallo mara", "hi mara", "liebe grüße", "liebe gruesse", "bis bald"] },
                { label: "Dank für die Einladung", keywords: ["danke", "dank", "einladung", "gefreut", "freue"] },
                { label: "Zeit / Zeitraum", keywords: ["august", "juli", "juni", "september", "woche", "zeit", "urlaub", "ab dem", "vom"] },
                { label: "Vorschlag Unterkunft", keywords: ["ferienwohnung", "unterkunft", "zimmer", "jugendherberge", "hotel", "campingplatz", "pension", "vorschlag", "wie wäre", "wie waere"] },
                { label: "Vorschlag Aktivitäten", keywords: ["strand", "schwimmen", "radfahren", "fahrrad", "wandern", "segeln", "baden", "ausflug", "spazieren"] },
                { label: "Frage zur Anreise", keywords: ["zug", "auto", "anreise", "fahren", "wie komme", "wie kommen", "flug", "bahn"] }
              ],
              model: "Liebe Mara,\nvielen Dank für deine Einladung! Ich habe mich sehr gefreut, denn ich war schon lange nicht mehr an der Ostsee.\nIch hätte vom 10. bis 17. August Zeit, weil ich in dieser Woche Urlaub habe. Passt dir das auch? Als Unterkunft könnten wir vielleicht eine kleine Ferienwohnung mieten, das ist billiger als ein Hotel. Tagsüber könnten wir am Strand liegen, schwimmen und mit dem Fahrrad an der Küste entlangfahren.\nWie kommen wir am besten dorthin? Fährst du mit dem Auto, oder sollen wir lieber den Zug nehmen?\nIch freue mich schon sehr auf die Reise!\nLiebe Grüße\nIsabel"
            }
          ]
        },
        {
          title: "Schreiben – Aufgabe B (halbformelle E-Mail)",
          instructions: "Schreiben Sie eine E-Mail. Gehen Sie auf alle vier Leitpunkte ein. Achten Sie auf Anrede, Gruß und das richtige Register (hier: Sie, freundlich). (30 Minuten)<br><i>Variante semiformal: te diriges a un vecino/conocido con «Sie». Mantén un tono amable y trata los cuatro puntos.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihr Nachbar, Herr Brandt, hat Sie per E-Mail gefragt, ob Sie im Urlaub seine Wohnung im Auge behalten und seine Katze versorgen können. Schreiben Sie Herrn Brandt:\n– Sagen Sie zu und nennen Sie einen Grund, warum Sie gern helfen.\n– Fragen Sie, wann und wo Sie den Schlüssel bekommen.\n– Fragen Sie nach Futter und Gewohnheiten der Katze.\n– Schlagen Sie ein kurzes Treffen vor dem Urlaub vor.\n(Acepta cuidar de su piso y su gato, pregunta por la llave y la comida del gato y propón quedar antes de las vacaciones.)",
              minWords: 70,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrter herr brandt", "guten tag herr brandt", "lieber herr brandt", "geehrter"] },
                { label: "Zusage mit Grund", keywords: ["gern", "gerne", "kann ich", "helfe", "weil", "da ich", "katzen", "tiere"] },
                { label: "Frage nach dem Schlüssel", keywords: ["schlüssel", "schluessel", "wann", "wo "] },
                { label: "Frage nach Futter / Gewohnheiten", keywords: ["futter", "fressen", "füttern", "fuettern", "mal am tag", "täglich", "gewohnheit", "katze"] },
                { label: "Vorschlag für ein Treffen", keywords: ["treffen", "vorbeikommen", "besprechen", "kaffee", "vor ihrer abreise", "vor dem urlaub"] },
                { label: "Höflicher Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "beste grüße", "beste gruesse", "viele grüße"] }
              ],
              model: "Sehr geehrter Herr Brandt,\nvielen Dank für Ihre Nachricht. Natürlich helfe ich Ihnen gern, denn ich mag Katzen sehr und habe im August keine Reisepläne.\nKönnten Sie mir bitte sagen, wann und wo ich den Schlüssel bekomme? Außerdem würde ich gern wissen, wie oft die Katze gefüttert werden muss und ob sie bestimmtes Futter bekommt oder besondere Gewohnheiten hat.\nVielleicht könnten wir uns kurz vor Ihrer Abreise auf einen Kaffee treffen und alles besprechen. Ich bin am Donnerstag nach 18 Uhr zu Hause.\nMit freundlichen Grüßen\nCarlos Ruiz"
            }
          ]
        },
        {
          title: "Schreiben – Aufgabe C (informelle E-Mail)",
          instructions: "Schreiben Sie eine E-Mail. Gehen Sie auf alle vier Leitpunkte ein. Achten Sie auf Anrede, Aufbau und Gruß. (30 Minuten)<br><i>Otra variante informal con otro tema: cuenta novedades, responde a preguntas y haz una invitación.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Sie haben vor Kurzem eine neue Stelle angefangen. Ihr Freund Felix möchte wissen, wie es Ihnen geht. Schreiben Sie ihm eine E-Mail:\n– Beschreiben Sie Ihre Arbeit.\n– Erzählen Sie von den Kollegen.\n– Berichten Sie von einem Problem (zum Beispiel Arbeitsweg oder Arbeitszeiten).\n– Laden Sie Felix zum Abendessen ein.\n(Describe tu trabajo, habla de los compañeros, cuenta un problema y invita a Felix a cenar.)",
              minWords: 70,
              checklist: [
                { label: "Informelle Anrede und Gruß", keywords: ["lieber felix", "hallo felix", "hi felix", "liebe grüße", "liebe gruesse", "bis bald"] },
                { label: "Beschreibung der Arbeit", keywords: ["arbeit", "aufgabe", "stelle", "job", "firma", "büro", "buero", "interessant"] },
                { label: "Kollegen", keywords: ["kollegen", "kollegin", "team", "chef", "chefin", "nett"] },
                { label: "Problem", keywords: ["problem", "leider", "schwierig", "anstrengend", "weg", "stau", "zeiten", "stress"] },
                { label: "Einladung zum Essen", keywords: ["einladen", "einladung", "abendessen", "essen", "kochen", "vorbeikommen", "besuchen"] },
                { label: "Begründungen / Konnektoren", keywords: ["weil", "denn", "deshalb", "deswegen", "aber", "außerdem", "ausserdem"] }
              ],
              model: "Lieber Felix,\nschön, von dir zu hören! Meine neue Stelle gefällt mir wirklich gut. Ich arbeite jetzt als Buchhalterin in einer kleinen Firma und bin für die Rechnungen zuständig. Die Aufgaben sind abwechslungsreich, deshalb wird es nie langweilig.\nDie Kollegen sind sehr nett. Am ersten Tag hat mich das ganze Team zum Mittagessen eingeladen. Ein Problem ist leider mein Arbeitsweg: Ich brauche mit dem Bus fast eine Stunde, weil die Firma am Stadtrand liegt.\nHast du Lust, am Samstag zum Abendessen zu kommen? Ich koche etwas Leckeres, und dann erzähle ich dir alles.\nLiebe Grüße\nMarta"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes en pareja (unos 15 minutos + 20 min de preparación en el examen real): Kontaktaufnahme (presentarse y conversar), Gespräch über ein Thema (una breve exposición con preguntas del compañero) y Gemeinsam etwas planen (planificar algo juntos). En la app grabas cada respuesta; compara con el modelo.",
      parts: [
        {
          title: "Teil 1 – Kontaktaufnahme",
          instructions: "Sie lernen Ihren Gesprächspartner kennen. Stellen Sie sich vor und sprechen Sie über Ihren Alltag. Stellen Sie auch Fragen. (circa 3 Minuten)<br><i>Presentación personal: nombre, origen, trabajo o estudios, tiempo libre y alemán. Haz también preguntas a tu compañero/a.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Stellen Sie sich vor: Name, Herkunft, Wohnort, Familie, Beruf oder Ausbildung.\n(Preséntate: nombre, procedencia, lugar de residencia, familia, profesión o estudios.)",
              checklist: [
                { label: "Name und Herkunft", keywords: ["ich heiße", "ich heisse", "mein name", "ich komme aus", "ich bin"] },
                { label: "Wohnort", keywords: ["wohne", "lebe", "stadt"] },
                { label: "Beruf / Ausbildung", keywords: ["arbeite", "beruf", "studiere", "ausbildung", "student", "als "] },
                { label: "Familie", keywords: ["familie", "verheiratet", "kinder", "geschwister", "bruder", "schwester"] }
              ],
              model: "Guten Tag, mein Name ist Lucía García. Ich komme aus Sevilla in Spanien, wohne aber seit zwei Jahren in Leipzig. Ich bin verheiratet und habe eine kleine Tochter. Von Beruf bin ich Grafikerin und arbeite in einer Werbeagentur."
            },
            {
              type: "speak",
              prompt: "Erzählen Sie, was Sie in Ihrer Freizeit machen und was Sie am Wochenende gern unternehmen.\n(Cuenta qué haces en tu tiempo libre y qué te gusta hacer los fines de semana.)",
              checklist: [
                { label: "Freizeitaktivitäten", keywords: ["freizeit", "gern", "hobby", "sport", "lese", "koche", "wandere", "spiele"] },
                { label: "Häufigkeit", keywords: ["oft", "manchmal", "jede woche", "am wochenende", "meistens", "selten", "einmal"] },
                { label: "Begründung", keywords: ["weil", "denn", "deshalb", "macht spaß", "macht spass"] }
              ],
              model: "In meiner Freizeit mache ich gern Sport. Zweimal pro Woche gehe ich schwimmen, weil mir das hilft, nach der Arbeit abzuschalten. Am Wochenende koche ich oft mit Freunden oder wir machen einen Ausflug an den See. Manchmal gehe ich auch ins Kino, wenn es einen guten Film gibt."
            },
            {
              type: "speak",
              prompt: "Sprechen Sie darüber, warum und wie Sie Deutsch lernen und was für Sie am schwierigsten ist.\n(Habla de por qué y cómo aprendes alemán y qué es lo más difícil para ti.)",
              checklist: [
                { label: "Grund für das Lernen", keywords: ["weil", "um zu", "um ", "arbeit", "beruf", "leben", "freunde", "prüfung", "pruefung"] },
                { label: "Wie / womit", keywords: ["kurs", "app", "serien", "bücher", "buecher", "podcast", "sprachpartner", "lerne"] },
                { label: "Schwierigkeit", keywords: ["schwierig", "schwer", "grammatik", "artikel", "aussprache", "kasus"] }
              ],
              model: "Ich lerne Deutsch, weil ich in Leipzig arbeite und mit meinen Kollegen sprechen möchte. Ich besuche zweimal pro Woche einen Abendkurs und höre jeden Tag einen deutschen Podcast. Am schwierigsten finde ich die Artikel, weil ich nie weiß, ob es der, die oder das heißt."
            },
            {
              type: "speak",
              prompt: "Stellen Sie Ihrem Partner drei Fragen (zum Beispiel zu Wohnort, Arbeit, Freizeit oder Deutschlernen) und reagieren Sie auf seine Antworten.\n(Hazle a tu compañero/a tres preguntas y reacciona a sus respuestas.)",
              checklist: [
                { label: "Fragen mit W-Wort", keywords: ["wo ", "was ", "wie ", "warum", "wann", "woher", "wohin"] },
                { label: "Du-Form / höfliche Form", keywords: ["du ", "dir ", "dein", "sie ", "ihnen", "ihr "] },
                { label: "Reaktion", keywords: ["interessant", "wirklich", "das klingt", "schön", "schoen", "ach so", "toll", "oh"] }
              ],
              model: "Woher kommst du eigentlich? … Ach, wirklich? Das klingt schön. Und was machst du in deiner Freizeit? … Interessant! Wie lange lernst du schon Deutsch? … Oh, das ist ja gar nicht lange, du sprichst schon sehr gut."
            }
          ]
        },
        {
          title: "Teil 2 – Gespräch über ein Thema",
          instructions: "Wählen Sie eines der beiden Themen (A oder B). Sprechen Sie über das Thema: Erzählen Sie von Ihrer Situation, nennen Sie Vor- und Nachteile, berichten Sie aus Ihrem Heimatland und äußern Sie Ihre Meinung. Danach stellt Ihr Partner Fragen. (circa 4 Minuten)<br><i>Elige un tema, haz una exposición de 1–2 minutos con los puntos de la tarjeta y luego responde a la pregunta de tu compañero/a.</i>",
          blocks: [
            { type: "reading", title: "Thema A: Haustiere", de: "– Haben Sie ein Haustier, oder hätten Sie gern eines?\n– Welche Vorteile und welche Nachteile hat ein Haustier?\n– Wie ist das in Ihrem Heimatland?\n– Wie ist Ihre Meinung?" },
            { type: "reading", title: "Thema B: Online einkaufen", de: "– Was kaufen Sie im Internet, und was kaufen Sie lieber im Geschäft?\n– Welche Vorteile und welche Nachteile hat das Online-Shopping?\n– Wie ist das in Ihrem Heimatland?\n– Wie ist Ihre Meinung?" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Thema A „Haustiere“: Halten Sie Ihre kurze Präsentation (Situation, Vor- und Nachteile, Heimatland, Meinung).\n(Tema A: exposición breve con situación personal, ventajas y desventajas, tu país y tu opinión.)",
              checklist: [
                { label: "Eigene Situation", keywords: ["ich habe", "ich hatte", "ich hätte", "ich haette", "mein hund", "meine katze", "kein haustier"] },
                { label: "Vorteile", keywords: ["vorteil", "freude", "gesellschaft", "nie allein", "bewegung", "spazieren", "kinder"] },
                { label: "Nachteile", keywords: ["nachteil", "kosten", "teuer", "zeit", "urlaub", "tierarzt", "schmutz", "allergie"] },
                { label: "Heimatland", keywords: ["in spanien", "in meinem land", "bei uns", "heimat", "in mexiko", "in kolumbien"] },
                { label: "Meinung", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "meiner ansicht"] }
              ],
              model: "In meiner Präsentation geht es um Haustiere. Ich habe selbst eine Katze, sie heißt Luna. Ein Vorteil ist, dass man nie ganz allein ist und das Tier einen zum Lachen bringt. Ein Nachteil sind die Kosten, zum Beispiel für den Tierarzt, und im Urlaub braucht man jemanden, der sich kümmert. Bei uns in Spanien haben viele Familien einen Hund, besonders auf dem Land. Meiner Meinung nach ist ein Haustier eine große Verantwortung, aber es lohnt sich, wenn man genug Zeit hat. Vielen Dank fürs Zuhören."
            },
            {
              type: "speak",
              prompt: "Thema B „Online einkaufen“: Halten Sie Ihre kurze Präsentation (Situation, Vor- und Nachteile, Heimatland, Meinung).\n(Tema B: exposición breve sobre las compras por internet.)",
              checklist: [
                { label: "Eigene Situation", keywords: ["ich kaufe", "ich bestelle", "im internet", "online", "meistens", "ich benutze"] },
                { label: "Vorteile", keywords: ["vorteil", "bequem", "billiger", "günstiger", "guenstiger", "zeit sparen", "auswahl", "vergleichen"] },
                { label: "Nachteile", keywords: ["nachteil", "zurückschicken", "zurueckschicken", "anprobieren", "verpackung", "lieferung", "nicht sehen"] },
                { label: "Heimatland", keywords: ["in spanien", "in meinem land", "bei uns", "heimat", "in mexiko", "in kolumbien"] },
                { label: "Meinung", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "meiner ansicht"] }
              ],
              model: "Ich möchte über das Thema „Online einkaufen“ sprechen. Ich bestelle vor allem Bücher und Elektronik im Internet, aber Kleidung und Lebensmittel kaufe ich lieber im Geschäft. Ein Vorteil ist, dass es bequem und oft billiger ist. Ein Nachteil ist, dass man die Sachen nicht anprobieren kann und sie manchmal zurückschicken muss. In meinem Heimatland kaufen immer mehr Leute online ein, vor allem junge Menschen. Meiner Meinung nach sollte man die kleinen Geschäfte in der Stadt trotzdem unterstützen. Danke für Ihre Aufmerksamkeit."
            },
            {
              type: "speak",
              prompt: "Reagieren Sie auf die Frage Ihres Partners: „Würden Sie sich ein Haustier kaufen oder eher eines aus dem Tierheim holen?“ (oder eine ähnliche Frage zu Ihrem Thema).\n(Responde a la pregunta de tu compañero/a: ¿comprarías un animal o adoptarías uno del refugio?)",
              checklist: [
                { label: "Direkte Antwort", keywords: ["ich würde", "ich wuerde", "ich möchte", "ich moechte", "eher", "lieber", "auf jeden fall"] },
                { label: "Begründung", keywords: ["weil", "denn", "da ", "deshalb"] },
                { label: "Beispiel / Ergänzung", keywords: ["zum beispiel", "außerdem", "ausserdem", "übrigens", "uebrigens"] }
              ],
              model: "Ich würde eher ein Tier aus dem Tierheim holen, weil dort viele Tiere ein neues Zuhause suchen. Außerdem sind Tiere aus dem Tierheim meistens schon geimpft. Zum Beispiel hat eine Freundin von mir dort einen sehr lieben Hund gefunden."
            },
            {
              type: "speak",
              prompt: "Stellen Sie nach der Präsentation Ihres Partners eine Frage und bedanken Sie sich oder geben Sie eine kurze Rückmeldung.\n(Tras la exposición de tu compañero/a, hazle una pregunta y da una breve valoración o agradece.)",
              checklist: [
                { label: "Rückmeldung", keywords: ["danke", "interessant", "gefallen", "gut erklärt", "gut erklaert", "hat mir"] },
                { label: "Frage", keywords: ["wie ", "was ", "warum", "hast du", "haben sie", "würdest", "wuerdest", "würden sie", "wuerden sie"] }
              ],
              model: "Vielen Dank für deine Präsentation, sie hat mir gut gefallen. Ich habe noch eine Frage: Hast du schon einmal schlechte Erfahrungen gemacht, zum Beispiel mit einer Bestellung, die nicht angekommen ist?"
            }
          ]
        },
        {
          title: "Teil 3 – Gemeinsam etwas planen",
          instructions: "Sie planen gemeinsam mit Ihrem Partner etwas. Machen Sie Vorschläge, reagieren Sie auf die Vorschläge des Partners und einigen Sie sich. (circa 4 Minuten)<br><i>Situación: tu clase de alemán termina y queréis organizar una excursión de despedida. Proponed, reaccionad y poneos de acuerdo.</i>",
          blocks: [
            { type: "reading", title: "Aufgabe: Ausflug zum Kursende", de: "Ihr Deutschkurs endet in zwei Wochen. Sie möchten zusammen mit Ihrem Partner einen gemeinsamen Ausflug für die ganze Klasse planen. Sprechen Sie über:\n– Wohin soll der Ausflug gehen?\n– Wann und wie fahren wir hin?\n– Was machen wir dort?\n– Wer organisiert was (Essen, Eintritt, Informationen für die Klasse)?" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Machen Sie einen ersten Vorschlag für Ziel und Zeitpunkt des Ausflugs und begründen Sie ihn.\n(Haz una primera propuesta de destino y fecha y justifícala.)",
              checklist: [
                { label: "Vorschlag-Redemittel", keywords: ["wie wäre", "wie waere", "ich schlage vor", "wir könnten", "wir koennten", "was hältst", "was haeltst"] },
                { label: "Ziel", keywords: ["see", "berg", "museum", "stadt", "park", "schloss", "wald", "ausflug nach"] },
                { label: "Zeitpunkt", keywords: ["samstag", "sonntag", "wochenende", "freitag", "uhr", "nächste woche", "naechste woche"] },
                { label: "Begründung", keywords: ["weil", "denn", "deshalb", "dort"] }
              ],
              model: "Hallo, wir sollten zum Kursende unbedingt etwas zusammen unternehmen. Wie wäre es mit einem Ausflug zum Schloss Moritzburg? Es ist nicht weit weg, und man kann dort im Park spazieren gehen. Ich schlage Samstag in zwei Wochen vor, weil dann die meisten Zeit haben. Was hältst du davon?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner schlägt stattdessen vor: „Lass uns lieber an einem Wochentag nach dem Unterricht ins Museum gehen.“ Reagieren Sie, machen Sie einen Kompromissvorschlag und klären Sie die Anreise.\n(Tu compañero/a prefiere un museo entre semana. Reacciona, propón un compromiso y acordad cómo ir.)",
              checklist: [
                { label: "Höfliche Reaktion", keywords: ["gute idee", "das ist", "einerseits", "ich verstehe", "stimmt", "ich weiß nicht", "ich weiss nicht"] },
                { label: "Kompromiss", keywords: ["wir könnten", "wir koennten", "vielleicht beides", "dann", "alternativ", "oder"] },
                { label: "Anreise", keywords: ["zug", "bus", "auto", "fahren", "treffen", "bahnhof", "fahrgemeinschaft", "ticket", "gruppenticket"] },
                { label: "Zustimmung / Einigung", keywords: ["einverstanden", "abgemacht", "machen wir so", "okay", "gut so"] }
              ],
              model: "Ein Museum ist eine gute Idee, aber unter der Woche haben einige Kollegen aus dem Kurs keine Zeit. Wir könnten vielleicht am Samstag das Museum besuchen und danach im Park Kaffee trinken. Fahren wir mit dem Zug? Es gibt ein Gruppenticket, das ist billiger. Wir treffen uns um neun am Bahnhof. Okay, einverstanden?"
            },
            {
              type: "speak",
              prompt: "Verteilen Sie die Aufgaben (Essen, Eintritt, Information an die Klasse) und beenden Sie das Gespräch mit einer Zusammenfassung.\n(Repartid las tareas (comida, entradas, aviso a la clase) y cierra la conversación con un resumen.)",
              checklist: [
                { label: "Aufgaben verteilen", keywords: ["ich kümmere", "ich kuemmere", "kannst du", "übernimmst", "uebernimmst", "ich mache", "ich bringe", "ich schreibe"] },
                { label: "Essen / Eintritt / Information", keywords: ["essen", "picknick", "eintritt", "karten", "tickets", "nachricht", "gruppe", "klasse", "informieren"] },
                { label: "Zusammenfassung / Abschluss", keywords: ["also", "dann machen wir", "abgemacht", "zusammen", "bis dann", "super"] }
              ],
              model: "Dann verteilen wir noch die Aufgaben: Ich kümmere mich um die Gruppenfahrkarten und schreibe der Klasse eine Nachricht. Kannst du das Picknick organisieren? Der Eintritt ins Museum ist für Gruppen billiger, ich rufe dort an. Also, wir treffen uns am Samstag um neun am Bahnhof, fahren zum Museum und machen danach ein Picknick im Park. Abgemacht? Super, ich freue mich schon!"
            }
          ]
        }
      ]
    }
  ]
});

// ===================================================================
// SIMULACRO B1 — formato ÖSD Zertifikat B1 (ZB1)
// ===================================================================
COURSE.exams.push({
  id: "exam-b1-osd",
  code: "B1",
  provider: "ÖSD",
  order: 3,
  title: "Simulacro de examen B1 (formato ÖSD Zertifikat B1)",
  description: "SIMULACRO NO OFICIAL con contenido ORIGINAL creado para esta app: los modelos oficiales del ÖSD son material con copyright y no se han copiado; aquí solo se reproduce la ESTRUCTURA del ÖSD Zertifikat B1 (ZB1), un examen desarrollado conjuntamente por el ÖSD, el Goethe-Institut y la Universidad de Friburgo, y por eso muy parecido al Goethe-Zertifikat B1. Módulos: Lesen (comprensión lectora, 65 min, 5 tareas: blog, dos textos de prensa, anuncios, opiniones de lectores y normas/instrucciones), Hören (unos 40 min, 4 tareas: avisos breves, charla, conversación y debate de radio), Schreiben (60 min, 3 textos: correo informal, opinión en un foro y una breve carta formal de disculpa) y Sprechen (unos 15 min en pareja: planificar algo juntos, exposición breve sobre un tema y reacción con pregunta al compañero). Los textos reflejan el contexto de Austria, Alemania y Suiza. En el examen real cada módulo se puntúa sobre 100 y se aprueba con 60 puntos; los módulos pueden presentarse por separado. En la app también se aprueba cada módulo con un 60 %. Antes de inscribirte, haz el Modellsatz oficial gratuito del ÖSD (enlace abajo).",
  requires: "b1-2",
  officialName: "ÖSD Zertifikat B1 (ZB1)",
  officialUrl: "https://osd.at/portfolio-item/osd-zertifikat-b1-zb1/",
  extraLinks: [
    { label: "Modellsatz oficial ZB1 (ZIP gratuito con audios y soluciones)", url: "https://osd.at/wp-content/uploads/2026/09/ZB1_Modellsatz.zip" },
    { label: "ÖSD: descargas de modelos de examen y materiales", url: "https://osd.at/downloads/" },
    { label: "ÖSD Test-Training digital (práctica online)", url: "https://test-training-digital.osd.at/" },
    { label: "ÖSD Probeprüfung", url: "https://osd.at/probepruefung/" },
    { label: "Criterios de evaluación ZB1: Schreiben (PDF)", url: "https://www.osd.at/wp-content/uploads/2018/10/zb1_kriterien_schreiben.pdf" },
    { label: "Criterios de evaluación ZB1: Sprechen (PDF)", url: "https://www.osd.at/wp-content/uploads/2018/10/zb1_kriterien_sprechen.pdf" },
    { label: "Centros examinadores ÖSD (inscripción y fechas)", url: "https://osd.at/pruefungszentren/" },
    { label: "Goethe-Institut: preparación y modelos de examen B1", url: "https://www.goethe.de/de/spr/prf/ueb.html" }
  ],
  modules: [
    {
      id: "lesen", section: "reading", title: "Lesen (Comprensión lectora)", minutes: 65,
      description: "5 tareas, 30 ítems: un blog (verdadero/falso), dos textos de prensa (opción múltiple), anuncios, opiniones de lectores (Ja/Nein) y unas normas de uso. En el examen real son 65 minutos para todo.",
      parts: [
        {
          title: "Lesen Aufgabe 1 – Blogeintrag",
          instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 1 bis 6. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.<br><i>Lee el blog y decide si cada frase es verdadera o falsa según el texto.</i>",
          blocks: [
            { type: "reading", title: "Ein Sommer auf der Alp", de: "Hallo zusammen! Seit drei Wochen bin ich nun hoch oben auf einer Alp im Berner Oberland, und ich muss sagen: Ich hätte nie gedacht, dass mir das Leben ohne Stadt so gut gefallen würde.\nDie Idee kam eigentlich von meiner Schwester, die vor zwei Jahren denselben Job gemacht hat. Ich bin Lehrerin und hatte im Sommer sechs Wochen Ferien, aber keine Lust auf Strandurlaub. Also habe ich mich als Helferin bei einer Käserei gemeldet. Bezahlt wird nicht viel, dafür bekomme ich ein Zimmer und alle Mahlzeiten.\nMein Tag beginnt um halb fünf. Zuerst melken wir die Kühe, dann hilft mir Peter, der Senn, beim Käsen. Am Anfang taten mir abends alle Knochen weh, inzwischen habe ich mich daran gewöhnt. Besonders schön ist die Ruhe: Außer den Kuhglocken hört man nichts. Handyempfang gibt es nur auf einem einzigen Hügel hinter der Hütte, aber ehrlich gesagt vermisse ich ihn kaum.\nHeute Nachmittag kommen die ersten Wanderer vorbei und probieren unseren Käse. Das ist für mich der lustigste Teil, denn viele wollen unbedingt ein Foto mit den Kühen. Nächste Woche erzähle ich euch, wie man einen Laib Käse wendet – das ist übrigens schwerer, als es aussieht!\nEure Annika" }
          ],
          exercises: [
            { type: "tf", q: "1. Annika arbeitet im Sommer auf einer Alp in der Schweiz.", answer: true, explain: "Richtig: «auf einer Alp im Berner Oberland» (Suiza)." },
            { type: "tf", q: "2. Annika hatte die Idee für diesen Job ganz allein.", answer: false, explain: "Falsch: «Die Idee kam eigentlich von meiner Schwester», que hizo lo mismo dos años antes." },
            { type: "tf", q: "3. Für ihre Arbeit bekommt sie viel Geld.", answer: false, explain: "Falsch: «Bezahlt wird nicht viel»; recibe alojamiento y comidas." },
            { type: "tf", q: "4. Am Anfang war die Arbeit körperlich sehr anstrengend.", answer: true, explain: "Richtig: «taten mir abends alle Knochen weh» (le dolían todos los huesos), aunque ahora se ha acostumbrado." },
            { type: "tf", q: "5. Annika vermisst ihr Handy sehr.", answer: false, explain: "Falsch: «ich vermisse ihn kaum» (casi no lo echa de menos)." },
            { type: "tf", q: "6. Annika erklärt im nächsten Eintrag, wie man Käse wendet.", answer: true, explain: "Richtig: «Nächste Woche erzähle ich euch, wie man einen Laib Käse wendet»." }
          ]
        },
        {
          title: "Lesen Aufgabe 2 – Zwei Zeitungstexte",
          instructions: "Lesen Sie die beiden Texte und lösen Sie die Aufgaben 7 bis 12. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Dos artículos de prensa; en cada pregunta marca la única respuesta correcta (a, b o c).</i>",
          blocks: [
            { type: "reading", title: "Text 1: Der Dorfladen lebt wieder", de: "Im oberösterreichischen Ort Sankt Georgen gab es zwei Jahre lang keinen Lebensmittelladen mehr. Wer Milch oder Brot brauchte, musste elf Kilometer ins nächste Städtchen fahren. Für die älteren Bewohner, die kein Auto haben, war das ein echtes Problem.\nDarum haben sich im vergangenen Frühjahr 140 Einwohner zusammengetan und eine Genossenschaft gegründet. Jeder kaufte einen Anteil für 100 Euro. Mit dem Geld wurde das leer stehende Gasthaus im Ortszentrum umgebaut. Seit Oktober gibt es dort wieder einen Laden mit regionalen Produkten, ein kleines Café und einen Tisch, an dem man Zeitung lesen kann.\nGeführt wird der Laden von einer Angestellten, unterstützt von Freiwilligen, die stundenweise an der Kasse sitzen. „Es geht nicht nur ums Einkaufen“, sagt die Obfrau Gerda Hinterleitner. „Hier treffen sich jetzt wieder die Leute.“ Die Genossenschaft hofft, dass sich der Laden in zwei Jahren selbst trägt. Schon jetzt kommen auch Kunden aus Nachbarorten." },
            { type: "reading", title: "Text 2: Leihen statt kaufen", de: "In der Zürcher Bibliothek in Altstetten kann man neuerdings nicht nur Bücher ausleihen, sondern auch eine Bohrmaschine, eine Nähmaschine oder ein Zelt. Die „Bibliothek der Dinge“ gibt es seit Januar, und sie ist ein Erfolg: Schon über 800 Personen haben sich angemeldet.\nDie Idee ist einfach. Viele Geräte braucht man im Jahr nur wenige Stunden. Warum sollte sie dann jeder besitzen? Wer eine Wand streichen möchte, leiht sich eine Leiter für eine Woche und bringt sie zurück. Die Ausleihe kostet je nach Gegenstand zwischen zwei und zehn Franken.\nDie Initiatorin, die Sozialarbeiterin Lena Bucher, sieht noch einen weiteren Vorteil: „Man spart nicht nur Geld und Platz in der Wohnung, sondern kommt auch mit Nachbarn ins Gespräch.“ Gespendet wurden die meisten Geräte von Bewohnern des Quartiers. Probleme gibt es bisher nur selten, etwa wenn jemand ein Werkzeug zu spät oder beschädigt zurückbringt. Bald sollen auch Spielsachen für Kinder dazukommen." }
          ],
          exercises: [
            { type: "mc", q: "7. Warum gründeten die Einwohner von Sankt Georgen eine Genossenschaft?", options: ["Sie wollten ein Café eröffnen.", "Sie hatten seit zwei Jahren kein Geschäft für Lebensmittel mehr.", "Das Gasthaus sollte verkauft werden."], answer: 1, explain: "«Zwei Jahre lang keinen Lebensmittelladen» → por eso fundaron la cooperativa. El café es solo parte del proyecto." },
            { type: "mc", q: "8. Wie wurde der Umbau bezahlt?", options: ["Die Gemeinde hat das gesamte Geld gegeben.", "Die Einwohner haben Anteile gekauft.", "Eine Bank hat einen großen Kredit gegeben."], answer: 1, explain: "«Jeder kaufte einen Anteil für 100 Euro»: cada vecino compró una participación." },
            { type: "mc", q: "9. Wer arbeitet im Laden?", options: ["Nur Freiwillige.", "Eine Angestellte, unterstützt von Freiwilligen.", "Die Mitglieder der Genossenschaft verteilen sich ganztägig."], answer: 1, explain: "«Geführt wird der Laden von einer Angestellten, unterstützt von Freiwilligen»." },
            { type: "mc", q: "10. Was kann man in der „Bibliothek der Dinge“ ausleihen?", options: ["Nur Bücher und Zeitungen.", "Bücher und auch Werkzeuge oder Campingausrüstung.", "Nur Geräte für den Haushalt."], answer: 1, explain: "Además de libros: «Bohrmaschine, Nähmaschine oder ein Zelt»." },
            { type: "mc", q: "11. Welchen Vorteil nennt Lena Bucher?", options: ["Man verdient mit dem Verleih Geld.", "Man hat mehr Platz zu Hause und Kontakt zu den Nachbarn.", "Man bekommt immer neue Geräte."], answer: 1, explain: "«Man spart nicht nur Geld und Platz …, sondern kommt auch mit Nachbarn ins Gespräch»." },
            { type: "mc", q: "12. Was ist bisher manchmal ein Problem?", options: ["Es gibt zu wenige Geräte.", "Manche Leute bringen Dinge zu spät oder kaputt zurück.", "Die Bibliothek ist zu teuer."], answer: 1, explain: "«wenn jemand ein Werkzeug zu spät oder beschädigt zurückbringt»." }
          ]
        },
        {
          title: "Lesen Aufgabe 3 – Anzeigen",
          instructions: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Finden Sie für jede Situation die passende Anzeige. Sie können jede Anzeige nur einmal benutzen. Für eine Situation gibt es keine passende Anzeige. Dann wählen Sie x.<br><i>Sitúa cada situación en el anuncio adecuado (selektives Lesen). Hay 10 anuncios para 7 situaciones y una situación no tiene anuncio (x). Cada anuncio solo se usa una vez.</i>",
          blocks: [
            { type: "reading", title: "Anzeigen a–j", de: "a) Fahrradwerkstatt Zehetner: Reparatur und Wartung aller Marken. Kostenvoranschlag gratis. Kleine Reparaturen sofort, während Sie warten. Mo–Fr 8–18 Uhr.\nb) Sprachcafé im Stadtteilzentrum: Jeden Donnerstag, 18 Uhr, Konversation auf Deutsch in lockerer Runde. Keine Anmeldung nötig, Getränke gratis.\nc) Umzugshelfer gesucht! Wir ziehen am 30. April um und suchen vier kräftige Freiwillige. Bezahlung: Pizza und 40 Euro pro Person. Tel. 0664 55 21 98.\nd) Möbelflohmarkt in der Messehalle: Am Samstag 9–16 Uhr gebrauchte Möbel, Lampen und Geschirr zu kleinen Preisen. Eintritt frei, Parkplätze vorhanden.\ne) Nachhilfe Mathematik: Studentin (Lehramt) hilft Schülern der 5. bis 9. Klasse. Erste Stunde kostenlos, danach 15 Euro pro Stunde. Auch in den Ferien.\nf) Computerhilfe zu Hause: Mein Service für Senioren: Ich richte Ihren neuen Laptop ein, erkläre E-Mail und Videotelefonie. Geduldig und verständlich. Ab 20 Euro.\ng) Gesangschor Harmonie sucht neue Stimmen! Proben jeden Dienstag, 19.30 Uhr, in der Aula der Realschule. Notenkenntnisse sind nicht nötig, Probesingen jederzeit möglich.\nh) Yoga im Park: Von Mai bis September jeden Mittwoch um 7 Uhr früh auf der Wiese hinter dem Stadtmuseum. Bitte Matte mitbringen. Bei Regen fällt der Kurs aus.\ni) Hundepension Waldblick: Ihr Hund ist bei uns in guten Händen, während Sie im Urlaub sind. Großer Garten, täglich Spaziergänge, Preis pro Nacht 18 Euro.\nj) Kochkurs „Italienisch für Anfänger“: Vier Abende im Mai, jeweils 18–21 Uhr in der Lehrküche der Volkshochschule. Zutaten sind im Preis (89 Euro) enthalten." }
          ],
          exercises: [
            { type: "mc", q: "13. Ihr Fahrrad hat einen platten Reifen, und Sie brauchen es heute Abend noch.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 0, explain: "Anzeige a: «Kleine Reparaturen sofort, während Sie warten»." },
            { type: "mc", q: "14. Ihre Mutter hat sich einen Laptop gekauft und weiß nicht, wie man damit Videoanrufe macht.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 5, explain: "Anzeige f: Computerhilfe für Senioren («erkläre E-Mail und Videotelefonie»)." },
            { type: "mc", q: "15. Sie fahren zwei Wochen in den Urlaub, aber Ihr Hund darf nicht mit.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 8, explain: "Anzeige i: Hundepension, «während Sie im Urlaub sind»." },
            { type: "mc", q: "16. Sie möchten Ihr Deutsch verbessern, haben aber nur donnerstags Zeit.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 1, explain: "Anzeige b: Sprachcafé, «jeden Donnerstag, 18 Uhr»." },
            { type: "mc", q: "17. Sie singen gern in einer Gruppe, können aber keine Noten lesen.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 6, explain: "Anzeige g: Chor, «Notenkenntnisse sind nicht nötig»." },
            { type: "mc", q: "18. Ihre Tochter hat in Mathe schlechte Noten und braucht Unterstützung.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 4, explain: "Anzeige e: Nachhilfe Mathematik für Schüler der 5. bis 9. Klasse." },
            { type: "mc", q: "19. Sie suchen eine Rechtsberatung, weil Ihr Vermieter die Kaution nicht zurückzahlt.", options: ["a (Fahrradwerkstatt)", "b (Sprachcafé)", "c (Umzugshelfer)", "d (Möbelflohmarkt)", "e (Nachhilfe)", "f (Computerhilfe)", "g (Chor)", "h (Yoga)", "i (Hundepension)", "j (Kochkurs)", "x (keine passende Anzeige)"], answer: 10, explain: "Ninguno de los anuncios ofrece asesoría jurídica → x. Los anuncios c, d, h y j son distractores." }
          ]
        },
        {
          title: "Lesen Aufgabe 4 – Leserkommentare",
          instructions: "Lesen Sie die Kommentare 20 bis 26 und die Aufgabe. Sind die Personen für oder gegen die Idee? Kreuzen Sie an: Ja oder Nein.<br><i>Opiniones de lectores sobre «domingos sin coches». ¿Está la persona a favor (Ja) o en contra (Nein)?</i>",
          blocks: [
            { type: "reading", title: "Leserforum: Soll es in unserer Stadt jeden ersten Sonntag im Monat ein Autoverbot in der Innenstadt geben?", de: "Lukas: Eine tolle Idee! Wenn die Straßen leer sind, kann man mit den Kindern endlich in Ruhe Rad fahren, ohne ständig Angst zu haben.\nMelike: Ich wohne in der Altstadt und habe im Rollstuhl wenig Möglichkeiten. Mein Pflegedienst kommt mit dem Auto. Wenn er nicht mehr durchfahren darf, ist das für mich eine Katastrophe.\nBernhard: Ein Tag im Monat ohne Autos – das ist doch nur Symbolpolitik. Wichtiger wären mehr Busse und billigere Tickets, und zwar jeden Tag!\nSusanne: Ich habe so etwas in Bogotá erlebt, und es war wunderbar. Die Leute treffen sich, es gibt Musik und Märkte. Das sollten wir hier unbedingt ausprobieren.\nGünter: Am Sonntag besuchen wir immer meine Schwester auf dem Land. Wir haben keinen Bus, der dorthin fährt. Soll ich zu Fuß gehen?\nElif: Weniger Lärm und bessere Luft, wenigstens einmal im Monat. Ich unterschreibe sofort, wenn es eine Unterschriftenliste gibt.\nStefan: Meine Bäckerei lebt vom Sonntagsgeschäft. Wenn die Kunden nicht mehr mit dem Auto kommen können, sind es weniger. Ich bin dagegen, jedenfalls ohne Entschädigung." }
          ],
          exercises: [
            { type: "tf", q: "20. Lukas ist für das Autoverbot.", answer: true, explain: "Ja: «Eine tolle Idee!» — calles vacías, más seguras para ir en bici con los niños." },
            { type: "tf", q: "21. Melike ist für das Autoverbot.", answer: false, explain: "Nein: el servicio de cuidados no podría pasar, «eine Katastrophe»." },
            { type: "tf", q: "22. Bernhard ist für das Autoverbot.", answer: false, explain: "Nein: lo considera «nur Symbolpolitik»; prefiere más autobuses y billetes baratos." },
            { type: "tf", q: "23. Susanne ist für das Autoverbot.", answer: true, explain: "Ja: lo vivió en Bogotá y fue «wunderbar»; «sollten wir unbedingt ausprobieren»." },
            { type: "tf", q: "24. Günter ist für das Autoverbot.", answer: false, explain: "Nein: no hay autobús a casa de su hermana el domingo, necesita el coche." },
            { type: "tf", q: "25. Elif ist für das Autoverbot.", answer: true, explain: "Ja: «Weniger Lärm und bessere Luft»; firmaría enseguida." },
            { type: "tf", q: "26. Stefan ist für das Autoverbot.", answer: false, explain: "Nein: «Ich bin dagegen» (teme perder clientes los domingos)." }
          ]
        },
        {
          title: "Lesen Aufgabe 5 – Ferienwohnung: Hausordnung",
          instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 27 bis 30. Wählen Sie die richtige Lösung a, b oder c.<br><i>Normas de uso (Hausordnung) de un alojamiento vacacional: detalles concretos. Busca la información exacta en el texto.</i>",
          blocks: [
            { type: "reading", title: "Hausordnung – Ferienwohnung „Bergblick“, Tirol", de: "Herzlich willkommen! Damit Ihr Aufenthalt für alle Gäste angenehm ist, bitten wir Sie, Folgendes zu beachten:\n1. Anreise und Abreise: Der Schlüssel kann ab 15 Uhr im Schlüsselkasten neben der Haustür abgeholt werden (Code erhalten Sie per SMS). Am Abreisetag bitten wir Sie, bis 10 Uhr auszuziehen.\n2. Ruhezeiten: Zwischen 22 Uhr und 7 Uhr sowie am Sonntag von 12 bis 14 Uhr bitten wir um Rücksicht. Auf der Terrasse darf bis 22 Uhr gegrillt werden, aber nur mit dem Elektrogrill, der im Schrank steht.\n3. Müll: Bitte trennen Sie den Abfall. Die Behälter für Papier, Glas und Plastik finden Sie hinter dem Haus. Biomüll bitte nur in die braune Tonne.\n4. Haustiere: Hunde sind nach Absprache erlaubt (Aufpreis 8 Euro pro Nacht). Sie dürfen nicht allein in der Wohnung bleiben und nicht auf die Betten.\n5. Gästekarte: Mit der Gästekarte, die Sie bei der Ankunft erhalten, fahren Sie kostenlos mit den Bussen und der Bergbahn. Bitte verlieren Sie sie nicht, eine Ersatzkarte kostet 10 Euro.\n6. Schäden: Bitte melden Sie Schäden sofort, damit wir sie schnell reparieren können. Kleine Missgeschicke sind kein Problem!" }
          ],
          exercises: [
            { type: "mc", q: "27. Wann muss man die Wohnung am letzten Tag verlassen?", options: ["Bis 10 Uhr.", "Bis 12 Uhr.", "Bis 15 Uhr."], answer: 0, explain: "«Am Abreisetag bitten wir Sie, bis 10 Uhr auszuziehen». Las 15 h son la hora de llegada." },
            { type: "mc", q: "28. Was gilt für das Grillen?", options: ["Es ist nur mit Holzkohle erlaubt.", "Man darf bis 22 Uhr mit dem Elektrogrill grillen.", "Es ist generell verboten."], answer: 1, explain: "«Auf der Terrasse darf bis 22 Uhr gegrillt werden, aber nur mit dem Elektrogrill»." },
            { type: "mc", q: "29. Was gilt für Hunde?", options: ["Sie sind nicht erlaubt.", "Sie sind nach Absprache erlaubt und kosten extra.", "Sie dürfen alleine in der Wohnung bleiben."], answer: 1, explain: "«nach Absprache erlaubt (Aufpreis 8 Euro pro Nacht)»; solos no pueden quedarse." },
            { type: "mc", q: "30. Was bekommen die Gäste mit der Gästekarte?", options: ["Gratis Eintritt ins Museum.", "Kostenlose Fahrten mit Bus und Bergbahn.", "Einen Rabatt auf die Miete."], answer: 1, explain: "«fahren Sie kostenlos mit den Bussen und der Bergbahn»." }
          ]
        }
      ]
    }
    ,{
      id: "hoeren", section: "listening", title: "Hören (Comprensión auditiva)", minutes: 40,
      description: "4 tareas, 30 ítems: cinco avisos breves (2 preguntas cada uno), una charla corta, una conversación entre dos amigos y un debate de radio. En el examen real los audios se oyen una o dos veces según la tarea; aquí puedes repetirlos para practicar.",
      parts: [
        {
          title: "Hören Aufgabe 1 – Kurze Ansagen",
          instructions: "Sie hören fünf Texte. Zu jedem Text lösen Sie zwei Aufgaben: eine mit a, b oder c und eine mit richtig oder falsch.<br><i>Cinco mensajes breves (Durchsage, contestador, radio…). Para cada uno: una pregunta de opción múltiple y una de verdadero/falso.</i>",
          exercises: [
            { type: "mc", audio: "Liebe Fahrgäste, wegen Bauarbeiten fährt die Straßenbahnlinie 5 von Montag bis Freitag nicht bis zum Hauptbahnhof, sondern nur bis zum Marktplatz. Zwischen Marktplatz und Hauptbahnhof fährt ein Ersatzbus, der alle zehn Minuten an der gleichen Haltestelle abfährt. Die Bauarbeiten dauern voraussichtlich drei Wochen.", q: "1. Was ist das Problem?", options: ["Die Straßenbahn fährt nur bis zum Marktplatz.", "Der Hauptbahnhof ist gesperrt.", "Die Linie 5 fährt nur am Wochenende."], answer: 0, explain: "«fährt … nur bis zum Marktplatz»; el resto del trayecto se hace en autobús de sustitución." },
            { type: "tf", audio: "Liebe Fahrgäste, wegen Bauarbeiten fährt die Straßenbahnlinie 5 von Montag bis Freitag nicht bis zum Hauptbahnhof, sondern nur bis zum Marktplatz. Zwischen Marktplatz und Hauptbahnhof fährt ein Ersatzbus, der alle zehn Minuten an der gleichen Haltestelle abfährt. Die Bauarbeiten dauern voraussichtlich drei Wochen.", q: "2. Die Bauarbeiten dauern etwa einen Monat.", answer: false, explain: "Falsch: «voraussichtlich drei Wochen», no un mes." },
            { type: "mc", audio: "Hallo Tamara, hier ist Jörg von der Autowerkstatt Kern. Ich wollte dir nur sagen, dass dein Auto fertig ist. Es war nicht nur die Bremse, wir mussten auch einen Reifen wechseln. Das kostet insgesamt 280 Euro. Du kannst es bis 17 Uhr abholen, dann machen wir zu. Samstags haben wir auch bis 12 Uhr geöffnet.", q: "3. Was soll Tamara tun?", options: ["Die Rechnung überweisen.", "Ihr Auto in der Werkstatt abholen.", "Einen neuen Termin vereinbaren."], answer: 1, explain: "«dein Auto ist fertig … Du kannst es bis 17 Uhr abholen»." },
            { type: "tf", audio: "Hallo Tamara, hier ist Jörg von der Autowerkstatt Kern. Ich wollte dir nur sagen, dass dein Auto fertig ist. Es war nicht nur die Bremse, wir mussten auch einen Reifen wechseln. Das kostet insgesamt 280 Euro. Du kannst es bis 17 Uhr abholen, dann machen wir zu. Samstags haben wir auch bis 12 Uhr geöffnet.", q: "4. An der Bremse war nichts kaputt.", answer: false, explain: "Falsch: «Es war nicht nur die Bremse, wir mussten auch einen Reifen wechseln»; la freno también estaba mal." },
            { type: "mc", audio: "Und jetzt noch ein Tipp für alle Gartenfreunde: Am kommenden Samstag findet im Botanischen Garten der große Pflanzentauschmarkt statt. Bringen Sie Ihre überzähligen Setzlinge, Samen oder Blumenzwiebeln mit und tauschen Sie sie gegen neue Pflanzen. Der Eintritt ist an diesem Tag frei. Beginn ist um 10 Uhr, bei schlechtem Wetter findet der Markt im Gewächshaus statt.", q: "5. Was kann man am Samstag im Botanischen Garten machen?", options: ["Pflanzen kaufen.", "Pflanzen tauschen.", "Einen Gartenkurs besuchen."], answer: 1, explain: "«Pflanzentauschmarkt»: se traen plantas y se cambian; no se compran." },
            { type: "tf", audio: "Und jetzt noch ein Tipp für alle Gartenfreunde: Am kommenden Samstag findet im Botanischen Garten der große Pflanzentauschmarkt statt. Bringen Sie Ihre überzähligen Setzlinge, Samen oder Blumenzwiebeln mit und tauschen Sie sie gegen neue Pflanzen. Der Eintritt ist an diesem Tag frei. Beginn ist um 10 Uhr, bei schlechtem Wetter findet der Markt im Gewächshaus statt.", q: "6. Bei Regen fällt der Markt aus.", answer: false, explain: "Falsch: con mal tiempo se hace «im Gewächshaus» (en el invernadero)." },
            { type: "mc", audio: "Guten Tag, hier spricht der automatische Anrufbeantworter des Bürgeramts Linz-Süd. Unsere Öffnungszeiten haben sich geändert. Ab dem ersten Juni sind wir montags bis mittwochs von 7.30 bis 13 Uhr und donnerstags von 12 bis 18 Uhr für Sie da. Freitags bleibt das Amt geschlossen. Termine können Sie jederzeit auf unserer Internetseite vereinbaren.", q: "7. Was ist neu ab dem 1. Juni?", options: ["Man braucht einen Termin.", "Die Öffnungszeiten sind anders.", "Das Amt zieht um."], answer: 1, explain: "«Unsere Öffnungszeiten haben sich geändert». Los turnos se pueden pedir por web, pero no es obligatorio." },
            { type: "tf", audio: "Guten Tag, hier spricht der automatische Anrufbeantworter des Bürgeramts Linz-Süd. Unsere Öffnungszeiten haben sich geändert. Ab dem ersten Juni sind wir montags bis mittwochs von 7.30 bis 13 Uhr und donnerstags von 12 bis 18 Uhr für Sie da. Freitags bleibt das Amt geschlossen. Termine können Sie jederzeit auf unserer Internetseite vereinbaren.", q: "8. Am Freitag ist das Amt geschlossen.", answer: true, explain: "Richtig: «Freitags bleibt das Amt geschlossen»." },
            { type: "mc", audio: "Mama, ich bin’s, Nico. Du, ich komme heute doch nicht zum Mittagessen, weil mein Zug Verspätung hat. Der Fahrer hat gesagt, es dauert mindestens eine Stunde, weil ein Baum auf den Gleisen liegt. Ich nehme dann den nächsten Zug und bin gegen vier da. Kannst du mir bitte etwas im Kühlschrank lassen? Ich habe riesigen Hunger! Bis später, ich ruf dich nochmal an, wenn ich abfahre.", q: "9. Warum kommt Nico später?", options: ["Er hat den Zug verpasst.", "Der Zug hat Verspätung.", "Er muss noch arbeiten."], answer: 1, explain: "«weil mein Zug Verspätung hat» (un árbol sobre las vías)." },
            { type: "tf", audio: "Mama, ich bin’s, Nico. Du, ich komme heute doch nicht zum Mittagessen, weil mein Zug Verspätung hat. Der Fahrer hat gesagt, es dauert mindestens eine Stunde, weil ein Baum auf den Gleisen liegt. Ich nehme dann den nächsten Zug und bin gegen vier da. Kannst du mir bitte etwas im Kühlschrank lassen? Ich habe riesigen Hunger! Bis später, ich ruf dich nochmal an, wenn ich abfahre.", q: "10. Nico möchte, dass seine Mutter ihm etwas zu essen aufhebt.", answer: true, explain: "Richtig: «Kannst du mir bitte etwas im Kühlschrank lassen?»." }
          ]
        },
        {
          title: "Hören Aufgabe 2 – Vortrag",
          instructions: "Sie hören einen Vortrag. Zu jeder Aufgabe lösen Sie die richtige Lösung a, b oder c. Lesen Sie zuerst die Aufgaben 11 bis 15.<br><i>Una charla breve para el público de una biblioteca: lee antes las 5 preguntas y fíjate en datos concretos.</i>",
          blocks: [
            { type: "audio", title: "Vortrag: Bienen in der Stadt", lines: [
              { s: "Sprecher", de: "Guten Abend, meine Damen und Herren, und herzlich willkommen zu unserem Vortrag über Stadtimker. Ich heiße Martin Aigner und bin seit sieben Jahren Hobbyimker in Wien." },
              { s: "Sprecher", de: "Viele Menschen glauben, Bienen leben besser auf dem Land. Das stimmt nicht unbedingt. In der Stadt gibt es von Frühling bis Herbst Parks, Balkone und Gärten mit vielen verschiedenen Blumen, während auf dem Land oft riesige Felder mit nur einer einzigen Pflanze stehen. Außerdem werden in Städten weniger Pestizide eingesetzt." },
              { s: "Sprecher", de: "Wie fange ich an? Zuerst sollten Sie einen Kurs besuchen. Er dauert ein Jahr und kostet etwa 250 Euro. Dort lernen Sie, wie Sie die Bienen pflegen und gesund halten. Wer ohne Ausbildung anfängt, macht meistens Fehler und verliert das Volk im Winter." },
              { s: "Sprecher", de: "Als Zweites brauchen Sie einen Standort. Er muss ruhig und sonnig sein, und die Nachbarn sollten wissen, dass dort Bienen sind. Meine Erfahrung: Wenn man jedem Nachbarn im Herbst ein Glas Honig schenkt, hat man nie Probleme." },
              { s: "Sprecher", de: "Und dann natürlich die Frage, wie viel Honig man bekommt. Ein Volk liefert pro Jahr etwa 20 bis 30 Kilo Honig, in guten Jahren sogar mehr. Mit der Zeit ist das Hobby aber kein Geschäft, denn die Ausrüstung und der Zuckerersatz für den Winter kosten Geld. Mir geht es um die Natur und das Gefühl, etwas Sinnvolles zu tun." },
              { s: "Sprecher", de: "Nach dem Vortrag haben wir noch Zeit für Fragen, und im Foyer können Sie unseren Honig probieren. Vielen Dank!" }
            ], es: "Charla de Martin Aigner, apicultor aficionado en Viena. En la ciudad las abejas están mejor que en el campo (más variedad de flores y menos pesticidas). Para empezar hace falta un curso de un año (≈250 €), un lugar tranquilo y soleado, y avisar a los vecinos (un tarro de miel ayuda). Una colonia da 20–30 kg de miel; no es un negocio, sino un hobby con sentido." }
          ],
          exercises: [
            { type: "mc", q: "11. Warum ist die Stadt für Bienen oft besser als das Land?", options: ["Es gibt dort mehr verschiedene Pflanzen.", "Es ist dort wärmer.", "Es gibt dort keine Nachbarn."], answer: 0, explain: "Ciudad: «viele verschiedene Blumen»; campo: «riesige Felder mit nur einer Pflanze» (y menos pesticidas)." },
            { type: "mc", q: "12. Was sollte man zuerst machen, wenn man Imker werden möchte?", options: ["Ein Volk kaufen.", "Einen Kurs besuchen.", "Honig verkaufen."], answer: 1, explain: "«Zuerst sollten Sie einen Kurs besuchen»; sin formación se pierde la colonia en invierno." },
            { type: "mc", q: "13. Was sagt der Sprecher über den Standort?", options: ["Er muss ruhig und sonnig sein.", "Er muss weit vom Haus entfernt sein.", "Er muss im Schatten liegen."], answer: 0, explain: "«Er muss ruhig und sonnig sein»." },
            { type: "mc", q: "14. Was empfiehlt der Sprecher gegen Probleme mit Nachbarn?", options: ["Sie umzuziehen.", "Ihnen im Herbst Honig zu schenken.", "Sie nicht zu informieren."], answer: 1, explain: "«wenn man jedem Nachbarn im Herbst ein Glas Honig schenkt, hat man nie Probleme»." },
            { type: "mc", q: "15. Warum macht der Sprecher das Hobby?", options: ["Er will viel Geld verdienen.", "Es ist ihm wichtig für die Natur und er findet es sinnvoll.", "Er hat es von seinem Vater gelernt."], answer: 1, explain: "«Mir geht es um die Natur und das Gefühl, etwas Sinnvolles zu tun»; «kein Geschäft»." }
          ]
        },
        {
          title: "Hören Aufgabe 3 – Gespräch",
          instructions: "Sie hören ein Gespräch zwischen zwei Freunden. Lesen Sie zuerst die Aufgaben 16 bis 22. Sind die Aussagen richtig oder falsch?<br><i>Conversación informal entre dos amigas que planean un fin de semana en Zúrich. Hay 7 afirmaciones.</i>",
          blocks: [
            { type: "audio", title: "Gespräch: Wochenende in Zürich", lines: [
              { s: "Jana", de: "Du, Ceyda, hast du schon überlegt, ob du im Mai mit nach Zürich kommst? Mein Bruder wohnt ja dort und hat uns eingeladen." },
              { s: "Ceyda", de: "Ja, ich hab schon nachgedacht. Ich würde total gern mitkommen, aber ich muss am Freitag noch bis zwei Uhr arbeiten. Kann man danach noch fahren?" },
              { s: "Jana", de: "Klar, mit dem Zug dauert es von hier knapp sieben Stunden. Wir wären dann gegen zehn Uhr abends dort, vielleicht etwas später. Aber ein Flug wäre viel teurer, das lohnt sich bei dieser Entfernung nicht." },
              { s: "Ceyda", de: "Stimmt. Und wo schlafen wir? Dein Bruder hat doch nur eine kleine Wohnung." },
              { s: "Jana", de: "Er hat ein Gästezimmer mit einem Doppelbett und einem Sofa. Das reicht für uns beide. Wir müssen ihm nur noch sagen, ob wir Essen mitbringen sollen, weil er ziemlich selten kocht." },
              { s: "Ceyda", de: "Ach, das machen wir lieber in einem Restaurant. In Zürich ist ja alles teuer, aber ein Abendessen können wir uns einmal leisten. Was möchtest du denn sehen?" },
              { s: "Jana", de: "Am Samstag können wir durch die Altstadt gehen und eine Bootsfahrt auf dem See machen. Das Wetter soll gut werden. Und am Sonntag besuchen wir ein Museum, bevor wir um sechs den Zug zurück nehmen." },
              { s: "Ceyda", de: "Das klingt gut. Das Kunsthaus hat sonntags, glaube ich, geöffnet, aber wir prüfen es nochmal online." },
              { s: "Jana", de: "Super, dann buche ich jetzt schon die Zugtickets, denn das Sparticket gibt es nur bis morgen. Soll ich dir deins dann auch gleich mitbuchen?" },
              { s: "Ceyda", de: "Ja, gern! Ich überweise dir das Geld heute Abend." }
            ], es: "Jana y Ceyda planean un fin de semana en Zúrich en mayo, en casa del hermano de Jana. Ceyda trabaja el viernes hasta las 14 h, el viaje en tren dura casi 7 horas. El hermano tiene un cuarto de invitados; cenarán en un restaurante. El sábado: casco antiguo y paseo en barco; el domingo un museo antes del tren de las 18 h. Jana reservará los billetes (oferta hasta mañana) y Ceyda le pagará." }
          ],
          exercises: [
            { type: "tf", q: "16. Ceyda arbeitet am Freitag den ganzen Tag.", answer: false, explain: "Falsch: solo «bis zwei Uhr»." },
            { type: "tf", q: "17. Die Reise mit dem Zug dauert fast sieben Stunden.", answer: true, explain: "Richtig: «knapp sieben Stunden»." },
            { type: "tf", q: "18. Jana findet einen Flug zu teuer.", answer: true, explain: "Richtig: «ein Flug wäre viel teurer, das lohnt sich nicht»." },
            { type: "tf", q: "19. Die beiden schlafen in einem Hotel.", answer: false, explain: "Falsch: duermen en la habitación de invitados del hermano." },
            { type: "tf", q: "20. Sie wollen an einem Abend im Restaurant essen.", answer: true, explain: "Richtig: «ein Abendessen können wir uns einmal leisten» en un restaurante." },
            { type: "tf", q: "21. Am Samstag machen sie eine Bootsfahrt auf dem See.", answer: true, explain: "Richtig: «durch die Altstadt gehen und eine Bootsfahrt auf dem See»." },
            { type: "tf", q: "22. Jana bucht auch Ceydas Zugticket.", answer: true, explain: "Richtig: «Soll ich dir deins auch gleich mitbuchen?» – «Ja, gern!»." }
          ]
        },
        {
          title: "Hören Aufgabe 4 – Diskussion im Radio",
          instructions: "Sie hören eine Diskussion im Radio. Lesen Sie zuerst die Aufgaben 23 bis 30. Sind die Personen für oder gegen die Aussage? Kreuzen Sie an: Ja oder Nein.<br><i>Debate de radio con un moderador y tres invitados sobre el teletrabajo. Para cada afirmación decide si la persona nombrada está de acuerdo (Ja) o no (Nein).</i>",
          blocks: [
            { type: "audio", title: "Radiodiskussion: Arbeiten von zu Hause", lines: [
              { s: "Moderatorin", de: "Willkommen bei „Mittagsrunde“. Heute diskutieren wir über das Arbeiten im Homeoffice. Bei mir im Studio sind die Personalleiterin Frau Neumann, der Softwareentwickler Herr Demir und die Krankenpflegerin Frau Kovač. Frau Neumann, Sie zuerst: Wie erleben Sie das in Ihrer Firma?" },
              { s: "Frau Neumann", de: "Wir haben vor drei Jahren erlaubt, dass die Mitarbeiter zwei Tage pro Woche zu Hause arbeiten. Das Ergebnis ist positiv: Die Leute sind zufriedener und seltener krank. Ich würde sogar sagen, dass wir damit leichter neue Fachkräfte finden. Ein Nachteil ist, dass man die Kollegen weniger sieht. Deshalb haben wir jetzt einen festen Teamtag im Büro." },
              { s: "Herr Demir", de: "Für mich ist Homeoffice ein Segen. Ich spare täglich zwei Stunden Fahrzeit, und zu Hause kann ich viel konzentrierter arbeiten, weil mich niemand stört. Ich finde sogar, dass es für meine Arbeit keinen Grund gibt, jeden Tag ins Büro zu gehen. Die wichtigen Besprechungen kann man doch online machen." },
              { s: "Frau Kovač", de: "Das glaube ich Ihnen, Herr Demir, aber nicht jeder hat so ein Glück. Ich arbeite im Krankenhaus, da geht Homeoffice nicht. Ich ärgere mich manchmal, dass einige Berufe viel mehr Freiheiten bekommen als andere. Das ist nicht gerecht. Ich finde, wir sollten auch für Berufe wie meinen bessere Arbeitszeiten und mehr Gehalt anbieten." },
              { s: "Moderatorin", de: "Frau Neumann, was sagen Sie dazu?" },
              { s: "Frau Neumann", de: "Das Argument verstehe ich. Es gibt eben Tätigkeiten, die man nur vor Ort machen kann. Aber ich denke, dass Homeoffice auch Probleme mit sich bringt: Nicht jeder hat zu Hause einen ruhigen Arbeitsplatz, und manche Mitarbeiter fühlen sich allein." },
              { s: "Herr Demir", de: "Das ist richtig, am Anfang habe ich die Gespräche mit den Kollegen auch vermisst. Aber ich treffe sie jetzt zweimal im Monat zum Mittagessen. Das reicht mir, ich brauche nicht mehr." },
              { s: "Frau Kovač", de: "Bei uns im Krankenhaus ist es genau andersherum: Wir sind den ganzen Tag mit Menschen zusammen, und ich genieße es, am Wochenende ruhig zu Hause zu sein. Ich würde nie freiwillig noch mehr zu Hause bleiben." },
              { s: "Moderatorin", de: "Vielen Dank für diese Einblicke. Und nach den Nachrichten sprechen wir über die Frage: Muss das Büro der Zukunft anders aussehen?" }
            ], es: "Debate sobre el teletrabajo: la jefa de personal (Neumann) lo permite dos días por semana y está satisfecha (empleados más contentos, menos bajas, pero menos contacto → día de equipo en la oficina). El programador Demir está entusiasmado (ahorra dos horas de viaje, trabaja concentrado, reuniones online). La enfermera Kovač no puede teletrabajar y considera injusto que unos oficios tengan más libertad; pide mejores horarios y sueldo. Neumann menciona problemas (falta de espacio tranquilo, soledad); Demir echó de menos a sus compañeros pero ahora queda con ellos dos veces al mes." }
          ],
          exercises: [
            { type: "tf", q: "23. Frau Neumann: Homeoffice hat in ihrer Firma gute Ergebnisse gebracht.", answer: true, explain: "Ja: «Das Ergebnis ist positiv»: más satisfechos y menos bajas." },
            { type: "tf", q: "24. Frau Neumann: Alle Mitarbeiter sollen nur noch zu Hause arbeiten.", answer: false, explain: "Nein: solo dos días por semana y además hay un día fijo de equipo en la oficina." },
            { type: "tf", q: "25. Herr Demir: Er kann zu Hause besser arbeiten als im Büro.", answer: true, explain: "Ja: «viel konzentrierter … weil mich niemand stört»." },
            { type: "tf", q: "26. Herr Demir: Er findet, dass die Kollegen im Büro unbedingt jeden Tag nötig sind.", answer: false, explain: "Nein: «keinen Grund, jeden Tag ins Büro zu gehen»; los ve dos veces al mes." },
            { type: "tf", q: "27. Frau Kovač: Sie kann im Krankenhaus im Homeoffice arbeiten.", answer: false, explain: "Nein: «im Krankenhaus … geht Homeoffice nicht»." },
            { type: "tf", q: "28. Frau Kovač: Sie findet es ungerecht, dass einige Berufe mehr Freiheiten haben.", answer: true, explain: "Ja: «Das ist nicht gerecht»." },
            { type: "tf", q: "29. Frau Neumann: Homeoffice kann auch Nachteile haben.", answer: true, explain: "Ja: «Homeoffice … bringt auch Probleme mit sich» (sitio tranquilo, soledad)." },
            { type: "tf", q: "30. Frau Kovač: Sie würde gern noch mehr Zeit zu Hause verbringen.", answer: false, explain: "Nein: «Ich würde nie freiwillig noch mehr zu Hause bleiben»." }
          ]
        }
      ]
    }
    ,{
      id: "schreiben", section: "writing", title: "Schreiben (Expresión escrita)", minutes: 60,
      description: "3 textos en 60 minutos: un correo informal a un amigo (unos 80 palabras), un comentario de opinión en un foro (unos 80 palabras) y una breve carta o correo formal de disculpa (unas 40 palabras). En el examen real los tres textos puntúan 40 + 40 + 20 puntos.",
      parts: [
        {
          title: "Schreiben Aufgabe 1 – Persönliche E-Mail (circa 80 Wörter)",
          instructions: "Schreiben Sie eine E-Mail an einen Freund oder eine Freundin. Schreiben Sie zu allen drei Punkten. Achten Sie auf Anrede und Gruß.<br><i>Correo informal: trata los tres puntos con saludo y despedida (unas 80 palabras, 20 min aprox.).</i>",
          exercises: [
            {
              type: "write",
              prompt: "Ihr Freund Daniel hat Ihnen geschrieben, dass er nächsten Monat in Ihre Stadt kommt, weil er dort ein Vorstellungsgespräch hat. Schreiben Sie ihm:\n– Gratulieren Sie ihm und fragen Sie nach der Stelle.\n– Bieten Sie ihm an, bei Ihnen zu übernachten, und erklären Sie, wo Ihre Wohnung liegt.\n– Schlagen Sie vor, was Sie nach dem Gespräch zusammen unternehmen können.\n(Felicítale y pregunta por el puesto; ofrécele alojamiento y explica dónde vives; propón qué hacer juntos después de la entrevista.)",
              minWords: 70,
              checklist: [
                { label: "Anrede und Gruß", keywords: ["lieber daniel", "hallo daniel", "hi daniel", "liebe grüße", "liebe gruesse", "bis bald", "dein", "deine"] },
                { label: "Gratulation und Frage zur Stelle", keywords: ["glückwunsch", "glueckwunsch", "gratuliere", "freue mich", "stelle", "job", "firma", "was für", "als was"] },
                { label: "Übernachtung und Wohnung", keywords: ["übernachten", "uebernachten", "schlafen", "gästezimmer", "gaestezimmer", "sofa", "wohnung", "wohne", "straßenbahn", "strassenbahn", "bahnhof", "minuten"] },
                { label: "Vorschlag für danach", keywords: ["danach", "nach dem gespräch", "nach dem gespraech", "zusammen", "wir könnten", "wir koennten", "wie wäre", "wie waere", "stadt", "essen"] },
                { label: "Konnektoren", keywords: ["weil", "denn", "deshalb", "dann", "außerdem", "ausserdem", "aber"] }
              ],
              model: "Lieber Daniel,\nvielen Dank für deine Nachricht! Herzlichen Glückwunsch zum Vorstellungsgespräch, ich drücke dir die Daumen. Als was würdest du denn dort arbeiten, und wie groß ist die Firma?\nDu kannst gern bei mir übernachten, weil ich ein Gästezimmer habe. Meine Wohnung ist nicht weit vom Bahnhof: Du nimmst die Straßenbahn Linie 4, sie fährt zehn Minuten bis zur Haltestelle „Rosengarten“, und dann bist du schon fast da.\nNach dem Gespräch könnten wir zusammen essen gehen und danach durch die Altstadt spazieren, denn du kennst sie noch nicht.\nIch freue mich schon auf dich!\nLiebe Grüße\nPaula"
            }
          ]
        },
        {
          title: "Schreiben Aufgabe 2 – Meinungsäußerung (circa 80 Wörter)",
          instructions: "Lesen Sie den Beitrag in einem Internetforum und schreiben Sie Ihre Meinung dazu (circa 80 Wörter). Begründen Sie Ihre Meinung und geben Sie Beispiele.<br><i>Comentario de opinión en un foro: da tu opinión, justifícala y pon ejemplos. Estructura: introducción, argumentos con ejemplos y conclusión.</i>",
          exercises: [
            {
              type: "write",
              prompt: "Forum „Gesundes Leben“ – Beitrag von Katharina: „In Schulen sollte es keine Süßigkeiten- und Getränkeautomaten mehr geben. Das Essen in der Pause ist doch meistens ungesund. Wenn die Kinder Obst und Brötchen statt Schokolade und Cola kaufen müssten, wären sie gesünder. Seht ihr das auch so?“\nSchreiben Sie Ihre Meinung zu diesem Thema.\n(Escribe tu opinión sobre si deberían retirarse las máquinas expendedoras de dulces y bebidas de los colegios; justifica y da ejemplos.)",
              minWords: 70,
              checklist: [
                { label: "Meinung deutlich nennen", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "ich bin der meinung", "ich bin dafür", "ich bin dagegen", "ich sehe das"] },
                { label: "Begründung / Argumente", keywords: ["weil", "denn", "deshalb", "da ", "ein grund", "erstens", "zweitens", "ein argument"] },
                { label: "Beispiel", keywords: ["zum beispiel", "beispielsweise", "z. b.", "z.b.", "in meiner schule", "bei uns"] },
                { label: "Gegenargument oder Alternative", keywords: ["aber", "andererseits", "allerdings", "trotzdem", "stattdessen", "besser wäre", "besser waere", "verbieten"] },
                { label: "Schluss / Fazit", keywords: ["deshalb", "insgesamt", "zusammenfassend", "also", "fazit", "zum schluss", "abschließend", "abschliessend"] }
              ],
              model: "Hallo Katharina,\nich bin nur teilweise deiner Meinung. Natürlich ist Schokolade nicht gesund, aber ein Verbot ändert nicht viel. Die Kinder kaufen ihre Süßigkeiten dann einfach im Supermarkt gegenüber der Schule. Ich finde es besser, wenn man in den Automaten auch Obst, Nüsse und Wasser anbietet. In der Schule meines Sohnes gibt es zum Beispiel einen Obstautomaten, und die Kinder nutzen ihn gern. Außerdem sollte man im Unterricht über gesunde Ernährung sprechen. Insgesamt hilft Information mehr als ein Verbot.\nViele Grüße\nMiguel"
            }
          ]
        },
        {
          title: "Schreiben Aufgabe 3 – Formelle Entschuldigung (circa 40 Wörter)",
          instructions: "Schreiben Sie eine kurze, formelle Nachricht. Entschuldigen Sie sich, erklären Sie den Grund und machen Sie einen Vorschlag. Achten Sie auf Anrede und Gruß (circa 40 Wörter).<br><i>Mensaje breve y formal (Sie): pide disculpas, explica el motivo y propón una solución. Unas 40 palabras (10 min aprox.).</i>",
          exercises: [
            {
              type: "write",
              prompt: "Sie hatten heute einen Termin bei Ihrem Zahnarzt, Dr. Hofer, haben ihn aber vergessen, weil Sie eine Grippe haben. Schreiben Sie ihm eine E-Mail:\n– Entschuldigen Sie sich für den verpassten Termin.\n– Erklären Sie, warum Sie nicht gekommen sind.\n– Bitten Sie um einen neuen Termin und nennen Sie mögliche Tage.\n(Discúlpate con el dentista por la cita perdida, explica el motivo y pide una nueva cita indicando días posibles.)",
              minWords: 35,
              checklist: [
                { label: "Formelle Anrede", keywords: ["sehr geehrter herr dr. hofer", "sehr geehrter herr doktor hofer", "sehr geehrter herr hofer", "guten tag herr", "geehrter"] },
                { label: "Entschuldigung", keywords: ["entschuldigung", "entschuldigen", "tut mir leid", "leid", "verzeihung", "bedaure"] },
                { label: "Grund", keywords: ["grippe", "krank", "fieber", "bett", "vergessen"] },
                { label: "Neuer Termin / Tage", keywords: ["neuen termin", "neuer termin", "montag", "dienstag", "mittwoch", "donnerstag", "freitag", "nächste woche", "naechste woche", "termin"] },
                { label: "Höflicher Gruß", keywords: ["freundlichen grüßen", "freundlichen gruessen", "mit freundlichen", "vielen dank", "danke"] }
              ],
              model: "Sehr geehrter Herr Dr. Hofer,\nbitte entschuldigen Sie, dass ich heute meinen Termin um 10 Uhr nicht wahrgenommen habe. Ich habe seit gestern eine starke Grippe und Fieber, deshalb habe ich ihn leider vergessen. Könnte ich bitte einen neuen Termin bekommen? Ich hätte nächste Woche am Dienstag oder Donnerstag Zeit.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nAna Torres"
            }
          ]
        }
      ]
    }
    ,{
      id: "sprechen", section: "speaking", title: "Sprechen (Expresión oral)", minutes: 15,
      description: "3 partes (unos 15 minutos en pareja, con preparación): planificar algo juntos, una exposición breve sobre un tema cotidiano (Kurzvortrag) y una reacción con pregunta a la exposición del compañero. En la app grabas cada intervención y la comparas con el modelo.",
      parts: [
        {
          title: "Aufgabe 1 – Gemeinsam etwas planen",
          instructions: "Sie wollen mit Ihrem Partner gemeinsam etwas planen. Besprechen Sie die Punkte, machen Sie Vorschläge, reagieren Sie und einigen Sie sich. (circa 3–4 Minuten)<br><i>Situación: organizáis un taller de cocina internacional para los vecinos del edificio. Proponed, reaccionad y llegad a un acuerdo.</i>",
          blocks: [
            { type: "reading", title: "Aufgabe: Internationales Kochfest im Haus", de: "Sie wohnen in einem Mehrfamilienhaus und möchten mit den Nachbarn ein internationales Kochfest im Innenhof organisieren. Sprechen Sie über:\n– Termin und Uhrzeit\n– Essen und Getränke (Wer bringt was mit?)\n– Einladung der Nachbarn\n– Musik, Tische und Regenplan" }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Beginnen Sie das Gespräch: Schlagen Sie Termin und Uhrzeit vor und begründen Sie Ihren Vorschlag. Fragen Sie Ihren Partner nach seiner Meinung.\n(Abre la conversación proponiendo fecha y hora, justifícalo y pregunta la opinión de tu compañero/a.)",
              checklist: [
                { label: "Vorschlag-Redemittel", keywords: ["wie wäre", "wie waere", "ich schlage vor", "wir könnten", "wir koennten", "was hältst", "was haeltst", "lass uns"] },
                { label: "Datum / Uhrzeit", keywords: ["samstag", "sonntag", "freitag", "uhr", "abend", "nachmittag", "juni", "juli"] },
                { label: "Begründung", keywords: ["weil", "denn", "deshalb", "dann"] },
                { label: "Partner nach Meinung fragen", keywords: ["was meinst", "was denkst", "findest du", "einverstanden", "oder"] }
              ],
              model: "Hallo, ich habe mir überlegt, dass wir bald ein Kochfest im Hof machen könnten. Wie wäre es mit einem Samstag Ende Juni, zum Beispiel ab 18 Uhr? Dann ist es lange hell, und die meisten Nachbarn arbeiten nicht. Was meinst du dazu? Oder hast du einen besseren Termin im Kopf?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner möchte, dass jeder Nachbar zum Fest ein warmes Gericht mitbringt. Reagieren Sie, machen Sie einen Gegenvorschlag und klären Sie Getränke und Geschirr.\n(Tu compañero/a quiere que cada vecino traiga un plato caliente. Reacciona, haz una contrapropuesta y aclara bebidas y vajilla.)",
              checklist: [
                { label: "Reaktion auf den Vorschlag", keywords: ["gute idee", "ich verstehe", "einerseits", "ich weiß nicht", "ich weiss nicht", "stimmt", "das finde ich"] },
                { label: "Gegenvorschlag", keywords: ["lieber", "stattdessen", "besser", "wir könnten", "wir koennten", "vielleicht"] },
                { label: "Essen / Getränke / Geschirr", keywords: ["salat", "kuchen", "essen", "getränke", "getraenke", "geschirr", "teller", "becher", "wasser", "saft"] },
                { label: "Aufgabenverteilung", keywords: ["ich kümmere", "ich kuemmere", "kannst du", "übernimmst", "uebernimmst", "ich bringe", "ich besorge"] }
              ],
              model: "Ein warmes Gericht ist eine schöne Idee, aber ich glaube, das ist für manche Nachbarn zu kompliziert, weil man es im Hof nicht warm halten kann. Wie wäre es stattdessen mit kalten Speisen, zum Beispiel Salaten, Brot und Kuchen? Jeder bringt etwas aus seiner Heimat mit. Ich besorge die Getränke und kümmere mich um das Geschirr, und du fragst bitte, ob jemand einen Grill hat. Einverstanden?"
            },
            {
              type: "speak",
              prompt: "Klären Sie, wie Sie die Nachbarn einladen und was Sie bei Regen machen. Fassen Sie am Ende kurz zusammen.\n(Aclara cómo invitar a los vecinos y qué hacer si llueve. Termina con un breve resumen.)",
              checklist: [
                { label: "Einladung der Nachbarn", keywords: ["einladung", "zettel", "aushang", "briefkasten", "treppenhaus", "klingeln", "nachricht", "gruppe", "einladen"] },
                { label: "Regenplan / Musik / Tische", keywords: ["regen", "keller", "waschküche", "waschkueche", "zelt", "plan b", "musik", "tische", "bänke", "baenke"] },
                { label: "Zusammenfassung", keywords: ["also", "dann machen wir", "abgemacht", "zusammenfassend", "wir treffen uns", "super"] }
              ],
              model: "Für die Einladung schreibe ich einen Zettel und hänge ihn im Treppenhaus auf. Kannst du ihn bitte ins Türkische und ins Spanische übersetzen? Wenn es regnet, könnten wir in den Keller gehen, dort gibt es einen großen Raum. Tische und Bänke leihen wir von der Hausverwaltung, und für die Musik bringe ich eine kleine Box mit. Also, wir feiern am letzten Samstag im Juni um 18 Uhr im Hof. Abgemacht?"
            }
          ]
        },
        {
          title: "Aufgabe 2 – Kurzvortrag",
          instructions: "Halten Sie eine kurze Präsentation (circa 3 Minuten) zu dem Thema auf der Karte. Folgen Sie den fünf Punkten. Ihr Partner hört zu und stellt danach eine Frage.<br><i>Prepara una exposición de unos 3 minutos con los cinco puntos. En la app, grábate cada punto por separado.</i>",
          blocks: [
            { type: "reading", title: "Thema: Regionale Lebensmittel kaufen", de: "Punkt 1: Stellen Sie Ihr Thema vor und nennen Sie die Gliederung Ihres Vortrags.\nPunkt 2: Berichten Sie von Ihrer eigenen Erfahrung (Was kaufen Sie, wo kaufen Sie ein?).\nPunkt 3: Berichten Sie von der Situation in Ihrer Heimat (Märkte, Supermärkte, Preise).\nPunkt 4: Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung.\nPunkt 5: Beenden Sie Ihren Vortrag und bedanken Sie sich." }
          ],
          exercises: [
            {
              type: "speak",
              prompt: "Punkt 1: Stellen Sie Ihr Thema „Regionale Lebensmittel kaufen“ vor und nennen Sie die Gliederung.\n(Presenta el tema y la estructura.)",
              checklist: [
                { label: "Thema nennen", keywords: ["thema", "regional", "lebensmittel", "vortrag", "präsentation", "praesentation"] },
                { label: "Gliederung", keywords: ["zuerst", "dann", "danach", "anschließend", "anschliessend", "zum schluss", "am ende"] }
              ],
              model: "Guten Tag, mein Thema ist „Regionale Lebensmittel kaufen“. Zuerst erzähle ich, wo ich selbst einkaufe. Dann berichte ich über die Situation in Chile. Danach spreche ich über Vor- und Nachteile, und zum Schluss sage ich meine Meinung."
            },
            {
              type: "speak",
              prompt: "Punkt 2: Berichten Sie von Ihrer eigenen Erfahrung. Was kaufen Sie, und wo?\n(Cuenta tu experiencia: qué compras y dónde.)",
              checklist: [
                { label: "Eigene Erfahrung", keywords: ["ich kaufe", "ich gehe", "ich bestelle", "meistens", "oft", "manchmal"] },
                { label: "Ort / Produkte", keywords: ["markt", "bauernmarkt", "hofladen", "supermarkt", "obst", "gemüse", "gemuese", "käse", "kaese", "eier", "brot"] },
                { label: "Begründung", keywords: ["weil", "denn", "deshalb"] }
              ],
              model: "Ich kaufe Obst, Gemüse und Eier meistens auf dem Wochenmarkt, weil dort alles frisch ist. Manchmal fahre ich auch zu einem Hofladen außerhalb der Stadt. Fleisch und Käse kaufe ich lieber beim Metzger und in der kleinen Käserei an der Ecke, weil ich die Besitzer kenne."
            },
            {
              type: "speak",
              prompt: "Punkt 3: Berichten Sie von der Situation in Ihrer Heimat.\n(Explica la situación en tu país.)",
              checklist: [
                { label: "Heimatland", keywords: ["in chile", "in spanien", "in meinem land", "bei uns", "in meiner heimat", "in mexiko", "in kolumbien", "in argentinien"] },
                { label: "Märkte / Supermärkte / Preise", keywords: ["markt", "märkte", "maerkte", "supermarkt", "supermärkte", "supermaerkte", "preise", "teuer", "billig", "günstig", "guenstig"] },
                { label: "Beispiel", keywords: ["zum beispiel", "viele leute", "die meisten", "vor allem"] }
              ],
              model: "In meinem Heimatland gibt es in fast jeder Stadt große Märkte, auf denen Bauern ihre Produkte verkaufen. Die Preise sind dort oft niedriger als im Supermarkt. Vor allem ältere Leute gehen gern dorthin. Die jungen Leute kaufen aber immer mehr in großen Supermärkten ein, weil sie dort alles auf einmal bekommen."
            },
            {
              type: "speak",
              prompt: "Punkt 4: Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung.\n(Menciona ventajas y desventajas y da tu opinión.)",
              checklist: [
                { label: "Vorteil", keywords: ["vorteil", "frisch", "unterstützen", "kurze wege", "umwelt", "qualität", "qualitaet"] },
                { label: "Nachteil", keywords: ["nachteil", "teurer", "teuer", "zeit", "weniger auswahl", "nicht immer"] },
                { label: "Meinung", keywords: ["meiner meinung", "ich finde", "ich denke", "ich glaube", "meiner ansicht"] }
              ],
              model: "Ein großer Vorteil ist, dass regionale Produkte frisch sind und kurze Transportwege haben. Außerdem unterstützt man die Bauern aus der Umgebung. Ein Nachteil ist, dass sie oft teurer sind und man mehr Zeit zum Einkaufen braucht. Meiner Meinung nach lohnt es sich trotzdem, wenigstens einen Teil der Lebensmittel regional zu kaufen."
            },
            {
              type: "speak",
              prompt: "Punkt 5: Beenden Sie Ihren Vortrag und bedanken Sie sich bei den Zuhörern.\n(Termina la exposición y da las gracias.)",
              checklist: [
                { label: "Abschluss", keywords: ["zum schluss", "abschließend", "abschliessend", "zusammenfassend", "ich fasse", "am ende"] },
                { label: "Dank", keywords: ["danke", "vielen dank", "aufmerksamkeit", "zuhören", "zugehört"] }
              ],
              model: "Zum Schluss möchte ich sagen: Wer ab und zu regional einkauft, tut etwas für die Umwelt und für die Bauern aus der Gegend. Vielen Dank für Ihre Aufmerksamkeit."
            }
          ]
        },
        {
          title: "Aufgabe 3 – Reaktion und Frage",
          instructions: "Reagieren Sie auf den Vortrag Ihres Partners und stellen Sie eine Frage. Beantworten Sie anschließend eine Frage zu Ihrem eigenen Vortrag. (circa 2 Minuten)<br><i>Da una breve reacción a la exposición del compañero/a, haz una pregunta y responde a una pregunta sobre la tuya.</i>",
          exercises: [
            {
              type: "speak",
              prompt: "Ihr Partner hat einen Vortrag über „Mit dem Rad zur Arbeit fahren“ gehalten. Geben Sie eine kurze Rückmeldung und stellen Sie eine Frage.\n(Tu compañero/a ha hablado de ir al trabajo en bici. Da tu valoración y haz una pregunta.)",
              checklist: [
                { label: "Rückmeldung", keywords: ["danke", "interessant", "gefallen", "gut erklärt", "gut erklaert", "hat mir"] },
                { label: "Frage", keywords: ["wie ", "was ", "warum", "wie oft", "hast du", "haben sie", "fährst du", "faehrst du", "fahren sie"] }
              ],
              model: "Danke für deinen Vortrag, er war sehr interessant. Ich habe dabei viel Neues gehört. Ich habe noch eine Frage: Fährst du auch im Winter mit dem Rad, wenn es kalt ist oder schneit?"
            },
            {
              type: "speak",
              prompt: "Ihr Partner fragt Sie: „Würden Sie in Zukunft mehr regionale Produkte kaufen?“ Antworten Sie und begründen Sie Ihre Antwort.\n(Tu compañero/a te pregunta si comprarás más productos regionales. Responde y justifica.)",
              checklist: [
                { label: "Direkte Antwort", keywords: ["ja", "nein", "ich würde", "ich wuerde", "ich möchte", "ich moechte", "vielleicht", "eher"] },
                { label: "Begründung", keywords: ["weil", "denn", "da ", "deshalb"] },
                { label: "Beispiel oder Einschränkung", keywords: ["zum beispiel", "aber", "allerdings", "außerdem", "ausserdem", "wenn"] }
              ],
              model: "Ja, das möchte ich auf jeden Fall tun, weil die Qualität besser ist und ich die Bauern unterstützen möchte. Allerdings kann ich nicht alles auf dem Markt kaufen, denn ich arbeite bis spät, und die Stände schließen früh. Zum Beispiel Eier und Gemüse kaufe ich aber ab jetzt jeden Samstag dort."
            },
            {
              type: "speak",
              prompt: "Sie haben das Gespräch beendet. Bedanken Sie sich bei Ihrem Partner und verabschieden Sie sich höflich.\n(Da las gracias a tu compañero/a y despídete con cortesía.)",
              checklist: [
                { label: "Dank", keywords: ["danke", "vielen dank", "hat spaß gemacht", "hat spass gemacht", "gern gemacht"] },
                { label: "Verabschiedung", keywords: ["tschüss", "tschuess", "auf wiedersehen", "bis bald", "alles gute", "schönen tag", "schoenen tag"] }
              ],
              model: "Vielen Dank für das nette Gespräch, es hat wirklich Spaß gemacht. Ich wünsche dir noch einen schönen Tag. Bis bald und alles Gute!"
            }
          ]
        }
      ]
    }
  ]
});
