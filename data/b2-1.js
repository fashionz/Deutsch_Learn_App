window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "b2-1",
  code: "B2.1",
  cefr: "B2",
  order: 7,
  title: "Alemán avanzado: estilo formal y textos complejos",
  description: "Primera mitad del nivel B2. Aprenderás el estilo nominal y los participios ampliados de la lengua escrita, las formas sustitutivas de la pasiva, las preposiciones con genitivo, las oraciones de relativo avanzadas, los conectores de causa, consecuencia, concesión y finalidad, y la declinación y comparación avanzada del adjetivo. Además, entrenarás las cuatro destrezas y la mediación con tareas del tipo Goethe-Zertifikat B2: artículos de prensa, entrevistas de radio, cartas de queja, comentarios en foros, presentaciones con gráficos y resúmenes ES↔DE.",
  goals: [
    "Pasar de un estilo verbal a un estilo nominal y reconocer ambos en textos escritos",
    "Entender y construir participios ampliados antes del sustantivo (die im Jahr 2020 veröffentlichte Studie)",
    "Expresar la pasiva con man, sich lassen, sein + zu + infinitivo, -bar y sein + participio",
    "Usar preposiciones con genitivo del registro formal (aufgrund, angesichts, hinsichtlich, seitens…)",
    "Construir oraciones de relativo con wer, was, wo(r)-, preposición + relativo y dessen/deren",
    "Elegir el conector adecuado de causa, consecuencia, concesión y finalidad y colocar bien el verbo",
    "Declinar adjetivos en casos difíciles y comparar con je…desto, immer + comparativo, doppelt so…wie",
    "Comprender artículos de prensa, reportajes, entrevistas y debates de radio de nivel B2",
    "Escribir una carta formal de reclamación y un comentario de opinión argumentado",
    "Describir un gráfico, presentar un tema y debatir; mediar resumiendo textos entre español y alemán"
  ],
  lessons: [
    // ===================== GRAMMAR 1: NOMINALISIERUNG =====================
    {
      id: "b2-1-g01",
      section: "grammar",
      title: "Nominalisierung y Nominalstil",
      summary: "Convertir verbos y adjetivos en sustantivos (-ung, -keit, infinitivo) y pasar de subordinadas a grupos nominales con genitivo.",
      theory: [
        { type: "text", title: "Verbalstil y Nominalstil", html: "El alemán formal (periódicos, informes, textos oficiales, ciencia) prefiere el <b>Nominalstil</b>: en lugar de decir <i>qué hace alguien</i> con un verbo, se usa un <b>sustantivo abstracto</b> que resume la acción. Compara:<br><b>Verbalstil</b> (más oral y natural): <i>Nachdem die Regierung das Gesetz beschlossen hatte, protestierten viele Bürger.</i><br><b>Nominalstil</b> (más compacto y formal): <i>Nach dem Beschluss des Gesetzes protestierten viele Bürger.</i><br><br>El estilo nominal condensa la información: una subordinada entera se convierte en un grupo nominal. En el examen B2 necesitas <b>entenderlo</b> en textos de prensa y <b>usarlo</b> con moderación en cartas formales y presentaciones. En conversación, en cambio, suena rebuscado: ahí domina el estilo verbal." },
        { type: "table", title: "Cómo se forman los sustantivos", headers: ["Origen", "Terminación", "Ejemplos", "Género"], rows: [
          ["verbos (la mayoría)", "-ung", "entscheiden → die Entscheidung; entwickeln → die Entwicklung; verbessern → die Verbesserung", "die"],
          ["verbos (solo la raíz)", "raíz, a veces con cambio vocálico", "ansteigen → der Anstieg; vergleichen → der Vergleich; beginnen → der Beginn; fahren → die Fahrt; besuchen → der Besuch; verlieren → der Verlust", "varía: hay que aprenderlo"],
          ["verbos en -ieren", "-ion / -ation", "diskutieren → die Diskussion; organisieren → die Organisation; reduzieren → die Reduktion", "die"],
          ["adjetivos", "-keit / -heit", "möglich → die Möglichkeit; schwierig → die Schwierigkeit; sicher → die Sicherheit; frei → die Freiheit", "die"],
          ["adjetivos de origen latino", "-ität", "flexibel → die Flexibilität; aktiv → die Aktivität", "die"],
          ["cualquier verbo", "das + infinitivo", "lesen → das Lesen (beim Lesen); schlafen → das Schlafen (zum Schlafen)", "das"]
        ], note: "Regla útil: <b>-ung, -keit, -heit, -ion, -ität son siempre femeninos</b> (die). El infinitivo sustantivado es siempre neutro (das) y se escribe con mayúscula." },
        { type: "table", title: "De la subordinada al grupo nominal", headers: ["Estilo verbal (subordinada)", "Estilo nominal (grupo nominal)"], rows: [
          ["<i>Nachdem er die Wohnung besichtigt hatte,</i> unterschrieb er den Vertrag.", "<i>Nach der Besichtigung der Wohnung</i> unterschrieb er den Vertrag."],
          ["<i>Weil die Preise gestiegen sind,</i> kaufen viele weniger.", "<i>Wegen des Preisanstiegs</i> kaufen viele weniger."],
          ["<i>Obwohl er sich sehr bemüht hat,</i> hat er verloren.", "<i>Trotz seiner großen Bemühungen</i> hat er verloren."],
          ["<i>Wenn man regelmäßig Sport treibt,</i> bleibt man gesund.", "<i>Bei regelmäßigem Sport</i> bleibt man gesund."],
          ["Man kann Energie sparen, <i>indem man das Licht ausschaltet.</i>", "<i>Durch das Ausschalten des Lichts</i> kann man Energie sparen."],
          ["Ich hoffe, <i>dass du bald kommst.</i>", "Ich hoffe <i>auf dein baldiges Kommen.</i>"]
        ] },
        { type: "text", title: "Reglas de la transformación", html: "1. <b>El sujeto del verbo → genitivo</b> (o <i>von</i> + dativo, o posesivo): <i>Die Preise steigen.</i> → <i>der Anstieg <b>der Preise</b></i>.<br>2. <b>El objeto en acusativo → genitivo</b>: <i>Man renoviert das Haus.</i> → <i>die Renovierung <b>des Hauses</b></i>.<br>3. Si aparecen <b>los dos</b>, el objeto va en genitivo y el agente con <i>durch</i> o <i>von</i>: <i>die Eröffnung <b>des Museums</b> durch den Bürgermeister</i>.<br>4. <b>Los adverbios se convierten en adjetivos</b>: <i>Die Preise steigen <u>stark</u>.</i> → <i>ein <u>starker</u> Anstieg der Preise</i>.<br>5. <b>Los complementos con preposición se mantienen</b>: <i>sich auf die Prüfung vorbereiten</i> → <i>die Vorbereitung <b>auf die Prüfung</b></i>; <i>sich ärgern über</i> → <i>der Ärger <b>über</b></i>.<br>6. <b>Las conjunciones se transforman en preposiciones</b>: <i>nachdem → nach; bevor → vor; weil → wegen; obwohl → trotz; wenn → bei; indem → durch</i> (más en la lección de preposiciones con genitivo)." },
        { type: "table", title: "Verbos de apoyo (Funktionsverbgefüge)", headers: ["Expresión nominal", "Verbo equivalente", "Español"], rows: [
          ["eine Entscheidung treffen", "entscheiden", "tomar una decisión"],
          ["zur Verfügung stellen", "bereitstellen", "poner a disposición"],
          ["in Betracht ziehen", "berücksichtigen", "tener en cuenta"],
          ["Kritik üben an + D", "kritisieren", "criticar"],
          ["in Kauf nehmen", "akzeptieren", "asumir (un inconveniente)"],
          ["zum Ausdruck bringen", "ausdrücken", "expresar"],
          ["unter Beweis stellen", "beweisen", "demostrar"],
          ["Rücksicht nehmen auf + A", "berücksichtigen", "tener consideración con"]
        ], note: "Estas combinaciones son muy típicas del alemán formal. Se aprenden como bloques fijos: el sustantivo es lo que da el significado y el verbo es «de apoyo»." },
        { type: "examples", title: "Del verbo al sustantivo en frases", items: [
          { de: "Die <b>Entwicklung</b> neuer Medikamente dauert oft viele Jahre.", es: "El desarrollo de nuevos medicamentos suele durar muchos años.", note: "entwickeln → die Entwicklung; objeto → genitivo plural." },
          { de: "Der <b>Anstieg</b> der Mieten bereitet vielen Familien Sorgen.", es: "La subida de los alquileres preocupa a muchas familias." },
          { de: "Nach der <b>Ankunft</b> des Zuges kontrolliert die Polizei die Ausweise.", es: "Tras la llegada del tren, la policía controla los documentos de identidad.", note: "nachdem der Zug angekommen ist" },
          { de: "Wegen der <b>Verspätung</b> des Flugzeugs verpassten wir den Anschluss.", es: "A causa del retraso del avión perdimos la conexión." },
          { de: "Beim <b>Lesen</b> des Vertrags sollte man auf die Kündigungsfristen achten.", es: "Al leer el contrato conviene fijarse en los plazos de rescisión.", note: "beim = bei dem; infinitivo sustantivado." },
          { de: "Die <b>Flexibilität</b> der Mitarbeiter ist für das Unternehmen sehr wichtig.", es: "La flexibilidad de los empleados es muy importante para la empresa." },
          { de: "Trotz seiner <b>Müdigkeit</b> arbeitete er bis spät in die Nacht.", es: "A pesar de su cansancio, trabajó hasta altas horas de la noche." },
          { de: "Das Parlament hat eine <b>Entscheidung getroffen</b>.", es: "El parlamento ha tomado una decisión.", note: "Funktionsverbgefüge." }
        ] },
        { type: "tip", title: "Truco para leer frases nominales largas", html: "Si ves una frase muy cargada, busca primero el <b>verbo conjugado</b> y el <b>núcleo</b> de cada grupo nominal (el sustantivo en nominativo o acusativo). Después «desdobla» cada sustantivo en -ung / -keit en un verbo o un adjetivo: <i>die Verbesserung der Arbeitsbedingungen</i> → «que las condiciones de trabajo mejoren / se mejoren». Los genitivos que van detrás (<i>der Arbeitsbedingungen</i>) son el objeto o el sujeto de ese verbo." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Die Verbesserung von die Qualität</i> → ✅ <i>die Verbesserung <b>der</b> Qualität</i> (genitivo, no <i>von</i> + nominativo). Con sustantivos sin artículo o plurales sin determinante se usa <i>von</i>: <i>die Entwicklung <b>von</b> Medikamenten</i>.<br>❌ <i>das Entscheidung</i> → ✅ <i><b>die</b> Entscheidung</i>: <i>-ung</i> es siempre femenino.<br>❌ Usar el estilo nominal en una conversación con amigos: suena demasiado rígido. ✅ En conversación di: <i>Ich hoffe, dass du bald kommst.</i><br>❌ Encadenar genitivos: <i>die Verbesserung der Qualität der Produkte der Firma</i> es pesado. Mejor: <i>die Qualitätsverbesserung der Firmenprodukte</i> o volver a una subordinada." }
      ],
      vocab: [
        { de: "die Entscheidung, -en", es: "la decisión" },
        { de: "der Anstieg, -e", es: "la subida, el aumento" },
        { de: "die Verbesserung, -en", es: "la mejora" },
        { de: "die Verspätung, -en", es: "el retraso" },
        { de: "die Besichtigung, -en", es: "la visita (a una vivienda, un edificio)" },
        { de: "die Bemühung, -en", es: "el esfuerzo" },
        { de: "die Vorbereitung, -en", es: "la preparación" },
        { de: "die Kündigungsfrist, -en", es: "el plazo de preaviso / rescisión" },
        { de: "zur Verfügung stellen", es: "poner a disposición" },
        { de: "in Kauf nehmen", es: "asumir, aceptar (un inconveniente)" },
        { de: "bereiten (Sorgen bereiten)", es: "causar (preocupaciones)" },
        { de: "die Zunahme", es: "el aumento, el incremento" }
      ],
      exercises: [
        { type: "mc", q: "¿Cuál es la versión en estilo nominal de «Die Preise steigen stark»?", options: ["Ein starker Anstieg der Preise ist zu beobachten.", "Ein stark Anstieg der Preise ist zu beobachten.", "Ein starker Anstieg den Preisen ist zu beobachten.", "Ein starkes Anstieg der Preise ist zu beobachten."], answer: 0, explain: "El adverbio <i>stark</i> pasa a adjetivo (<i>starker</i>, con terminación masculina porque <i>der Anstieg</i> es masculino) y el sujeto <i>die Preise</i> pasa a genitivo plural: <i>der Preise</i>." },
        { type: "fill", q: "Sobald sie ankommt, rufen wir dich an. → Nach ihrer ___ rufen wir dich an.", answers: ["Ankunft"], explain: "El sustantivo de <i>ankommen</i> es <b>die Ankunft</b>. Es de los sustantivos que se forman con la raíz, no con -ung." },
        { type: "fill", q: "Er ist sehr höflich. → Seine ___ fällt allen auf.", answers: ["Höflichkeit"], explain: "Adjetivo + <b>-keit</b>: höflich → die Höflichkeit." },
        { type: "fill", q: "Wenn man Deutsch liest, lernt man neue Wörter. → Beim ___ von deutschen Texten lernt man neue Wörter.", answers: ["Lesen"], explain: "Infinitivo sustantivado con <i>bei dem = beim</i>: <b>beim Lesen</b> (neutro, mayúscula)." },
        { type: "fill", q: "Wir müssen jetzt eine Entscheidung ___. (treffen)", answers: ["treffen"], explain: "<b>eine Entscheidung treffen</b> es un Funktionsverbgefüge (= entscheiden). El verbo <i>treffen</i> se queda en infinitivo tras <i>müssen</i>." },
        { type: "translate", q: "La renovación del edificio duró tres meses.", answers: ["Die Renovierung des Gebäudes dauerte drei Monate.", "Die Renovierung des Gebäudes hat drei Monate gedauert.", "Die Renovierung des Hauses dauerte drei Monate.", "Die Renovierung des Hauses hat drei Monate gedauert.", "Die Sanierung des Gebäudes dauerte drei Monate.", "Die Sanierung des Gebäudes hat drei Monate gedauert.", "Die Renovierung des Gebäudes dauerte drei Monate lang."], explain: "<i>renovieren → die Renovierung</i> (también <i>Sanierung</i>, más técnico). El objeto del verbo pasa a genitivo: <b>des Gebäudes</b>." },
        { type: "translate", q: "El aumento del número de turistas causa problemas.", answers: ["Die Zunahme der Touristenzahl bereitet Probleme.", "Die Zunahme der Touristenzahl führt zu Problemen.", "Die Zunahme der Zahl der Touristen führt zu Problemen.", "Der Anstieg der Touristenzahl führt zu Problemen.", "Der Anstieg der Touristenzahlen führt zu Problemen.", "Die Zunahme der Touristen führt zu Problemen.", "Die steigende Zahl der Touristen führt zu Problemen.", "Die Zunahme der Touristenzahlen führt zu Problemen.", "Die Zunahme der Touristenzahlen verursacht Probleme.", "Der Anstieg der Touristenzahl verursacht Probleme."], explain: "Varias opciones: <i>die Zunahme / der Anstieg + genitivo</i>. «Causar problemas» = <i>zu Problemen führen</i> o <i>Probleme verursachen / bereiten</i>." },
        { type: "order", q: "Ordena: «Tras la visita al piso, él firmó el contrato.»", words: ["Nach", "der", "Besichtigung", "der", "Wohnung", "unterschrieb", "er", "den", "Vertrag."], answers: ["Er unterschrieb nach der Besichtigung der Wohnung den Vertrag.", "Nach der Besichtigung der Wohnung hat er den Vertrag unterschrieben."], explain: "Un grupo nominal con <i>nach der Besichtigung der Wohnung</i> ocupa la posición 1, así que el verbo conjugado va en segundo lugar: <i>unterschrieb er</i>." },
        { type: "order", q: "Ordena: «El aumento del paro preocupa al gobierno.»", words: ["Die", "Zunahme", "der", "Arbeitslosigkeit", "bereitet", "der", "Regierung", "Sorgen."], answers: ["Der Regierung bereitet die Zunahme der Arbeitslosigkeit Sorgen."], explain: "<i>Sorgen bereiten</i> + dativo: <i>der Regierung</i>. El sujeto es <i>die Zunahme der Arbeitslosigkeit</i> (genitivo: <i>der Arbeitslosigkeit</i>)." },
        { type: "mc", q: "¿Qué grupo nominal equivale a «Nachdem der Zug abgefahren war, begann es zu regnen»?", options: ["Nach der Abfahrt des Zuges begann es zu regnen.", "Wegen der Abfahrt des Zuges begann es zu regnen.", "Bei dem Abfahren des Zuges begann es zu regnen.", "Vor der Abfahrt des Zuges begann es zu regnen."], answer: 0, explain: "<i>nachdem</i> → <b>nach</b> + dativo. <i>vor</i> significaría «antes de»; <i>wegen</i> indicaría causa." },
        { type: "match", q: "Une cada verbo con su sustantivo.", pairs: [
          ["entscheiden", "die Entscheidung"],
          ["vorschlagen", "der Vorschlag"],
          ["beginnen", "der Beginn"],
          ["sich bewerben", "die Bewerbung"],
          ["verbinden", "die Verbindung"],
          ["vergleichen", "der Vergleich"]
        ] },
        { type: "tf", q: "El estilo nominal es típico de la conversación coloquial entre amigos.", answer: false, explain: "Falso. El estilo nominal es propio del alemán <b>escrito y formal</b> (prensa, informes, textos oficiales). En conversación se usa el estilo verbal." }
      ]
    },
    // ===================== GRAMMAR 2: PARTIZIPIALATTRIBUTE =====================
    {
      id: "b2-1-g02",
      section: "grammar",
      title: "Partizipialattribute ampliados",
      summary: "Participio I y II con complementos delante del sustantivo: die im Jahr 2020 veröffentlichte Studie; zu + Partizip I.",
      theory: [
        { type: "text", title: "¿Qué son los Partizipialattribute?", html: "En el alemán escrito (periódicos, textos científicos, textos jurídicos) es muy frecuente colocar toda la información de una oración de relativo <b>delante del sustantivo</b>, convertida en un participio con terminación de adjetivo. Equivale al español «el estudio <i>publicado en 2020</i>», pero con un orden invertido: en español el participio va detrás del sustantivo y en alemán <b>delante</b>, y todos sus complementos (fecha, lugar, agente…) se colocan <b>entre el artículo y el participio</b>:<br><br><i>die Studie, die im Jahr 2020 veröffentlicht wurde</i> → <i>die <b>im Jahr 2020 veröffentlichte</b> Studie</i><br><br>Es el recurso del <b>Nominalstil</b> (lección anterior) más típico: comprime una subordinada en un solo grupo nominal." },
        { type: "table", title: "Estructura", headers: ["Artículo", "Complementos", "Participio + terminación", "Sustantivo"], rows: [
          ["die", "im Jahr 2020", "veröffentlichte", "Studie"],
          ["der", "seit Jahren", "steigende", "Preis"],
          ["das", "von der Regierung", "geplante", "Gesetz"],
          ["die", "gerade erst", "eingetroffenen", "Gäste"],
          ["eine", "nur schwer", "zu lösende", "Aufgabe"]
        ], note: "La terminación del participio se rige por las reglas de los adjetivos: <i>die veröffentlichte Studie, eine veröffentlichte Studie, mit der veröffentlichten Studie, der Titel der veröffentlichten Studie.</i>" },
        { type: "table", title: "Qué participio se usa", headers: ["Relativsatz", "Partizipialattribut", "Regla"], rows: [
          ["die Kinder, <i>die gerade spielen</i>", "die gerade <b>spielenden</b> Kinder", "Partizip I (infinitivo + d): activo y simultáneo"],
          ["der Preis, <i>der ständig steigt</i>", "der ständig <b>steigende</b> Preis", "Partizip I: proceso en curso"],
          ["die Studie, <i>die 2020 veröffentlicht wurde</i>", "die 2020 <b>veröffentlichte</b> Studie", "Partizip II: pasivo y acabado"],
          ["die Gäste, <i>die schon eingetroffen sind</i>", "die schon <b>eingetroffenen</b> Gäste", "Partizip II de verbo intransitivo con <i>sein</i>: activo y acabado"],
          ["die Aufgabe, <i>die gelöst werden muss</i>", "die <b>zu lösende</b> Aufgabe", "zu + Partizip I: pasivo con necesidad o posibilidad"],
          ["ein Fehler, <i>der kaum zu vermeiden ist</i>", "ein kaum <b>zu vermeidender</b> Fehler", "zu + Partizip I (sein + zu + infinitivo)"]
        ] },
        { type: "text", title: "Paso a paso: de la relativa al participio", html: "Parte de la subordinada: <i>die Studie, die im Jahr 2020 von einem Forscherteam veröffentlicht wurde.</i><br>1. Quita el <b>pronombre relativo</b> y el <b>auxiliar</b> (<i>die … wurde</i>).<br>2. Decide el participio: si la oración es <b>pasiva</b> (<i>wurde veröffentlicht, ist veröffentlicht worden</i>) → <b>Partizip II</b>; si es <b>activa en presente</b> → <b>Partizip I</b>; si es pasiva con <i>muss / kann / soll</i> → <b>zu + Partizip I</b>.<br>3. Coloca el participio delante del sustantivo, con todos los complementos entre el artículo y él: <i>die <u>im Jahr 2020 von einem Forscherteam</u> veröffentlichte Studie</i>.<br>4. Añade la terminación del adjetivo según artículo, género, número y caso.<br><br><b>Límites:</b> el pronombre relativo tiene que ser el <b>sujeto</b> de la oración activa o el sujeto de la pasiva. No se puede transformar <i>der Mann, den ich gestern gesehen habe</i> (el relativo es objeto de una activa). Tampoco se usan Partizip II de verbos con <i>haben</i> intransitivos (<i>✗ der geschlafene Mann</i>; di <i>der schlafende Mann</i>). Los verbos reflexivos admiten Partizip I (<i>die sich schnell entwickelnde Technik</i>), pero no Partizip II." },
        { type: "examples", title: "Partizipialattribute en frases", items: [
          { de: "Die <b>im Jahr 2020 veröffentlichte</b> Studie zeigt einen deutlichen Trend.", es: "El estudio publicado en 2020 muestra una tendencia clara.", note: "Partizip II, pasivo." },
          { de: "Die <b>seit Jahren steigenden</b> Mieten belasten viele Familien.", es: "Los alquileres, que suben desde hace años, suponen una carga para muchas familias.", note: "Partizip I, proceso en curso." },
          { de: "Wir haben das <b>von der Regierung geplante</b> Gesetz kritisiert.", es: "Criticamos la ley planeada por el gobierno." },
          { de: "Die <b>zu lösenden</b> Probleme sind komplex.", es: "Los problemas que hay que resolver son complejos.", note: "zu + Partizip I = pasivo con modal." },
          { de: "Der Bericht enthält Zahlen zu den <b>gerade erst eingestellten</b> Mitarbeitern.", es: "El informe contiene cifras sobre los empleados contratados hace poco.", note: "Dativo plural: terminación -en." },
          { de: "Das <b>in der Presse viel diskutierte</b> Thema beschäftigt die Politik.", es: "El tema muy debatido en la prensa ocupa a la política." },
          { de: "Die Ergebnisse der <b>laufenden</b> Untersuchung werden im Herbst erwartet.", es: "Los resultados de la investigación en curso se esperan para el otoño.", note: "Genitivo femenino: -en." },
          { de: "Das <b>vor allen Teilnehmern auszufüllende</b> Formular liegt am Empfang.", es: "El formulario que todos los participantes deben rellenar está en recepción.", note: "Verbo separable: zu va entre prefijo y verbo → auszufüllende." }
        ] },
        { type: "tip", title: "Truco para leerlos", html: "Cuando veas un artículo («die», «der», «das») seguido de una cadena larga, <b>salta hasta el sustantivo</b> (la última palabra del grupo) y retrocede: justo delante estará el participio con terminación (-d- o ge-…-t / -en). Todo lo que hay entre el artículo y el participio son complementos del participio. Lee ese grupo como una frase: «die … veröffentlichte Studie» = «el estudio publicado … ».<br>Para producirlos en B2 no hace falta abusar: un participio con dos o tres palabras de complemento ya da muy buena impresión en un texto escrito." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>die Studie veröffentlichte im Jahr 2020</i> (orden español: participio detrás) → ✅ <i>die im Jahr 2020 <b>veröffentlichte</b> Studie</i>.<br>❌ <i>die steigende Preise</i> → ✅ <i>die steigen<b>den</b> Preise</i>: ¡no olvides la terminación del adjetivo!<br>❌ <i>die gelöste zu Aufgabe</i> / <i>die zu gelöste Aufgabe</i> → ✅ <i>die zu <b>lösende</b> Aufgabe</i>: con <i>zu</i> se usa Partizip I (infinitivo + d), no Partizip II.<br>❌ Confundir <i>die lesenden Kinder</i> (están leyendo) con <i>die gelesenen Bücher</i> (libros que han sido leídos)." }
      ],
      vocab: [
        { de: "veröffentlichen", es: "publicar" },
        { de: "die Studie, -n", es: "el estudio" },
        { de: "die Untersuchung, -en", es: "la investigación, el examen" },
        { de: "das Ergebnis, -se", es: "el resultado" },
        { de: "steigend", es: "creciente, que sube" },
        { de: "laufend", es: "en curso, corriente" },
        { de: "belasten", es: "cargar, suponer una carga para" },
        { de: "der Trend, -s", es: "la tendencia" },
        { de: "erwarten", es: "esperar" },
        { de: "eintreffen (traf ein, eingetroffen)", es: "llegar" },
        { de: "das Formular, -e", es: "el formulario" },
        { de: "ausfüllen", es: "rellenar" }
      ],
      exercises: [
        { type: "fill", q: "Die Kinder, die auf dem Spielplatz spielen, sind laut. → Die auf dem Spielplatz ___ Kinder sind laut.", answers: ["spielenden"], explain: "Acción activa y simultánea → <b>Partizip I</b>: spielen + d + terminación <i>-en</i> (plural, después de artículo)." },
        { type: "fill", q: "Das Haus, das vor 100 Jahren gebaut wurde, ist denkmalgeschützt. → Das vor 100 Jahren ___ Haus ist denkmalgeschützt.", answers: ["gebaute"], explain: "Pasiva acabada → <b>Partizip II</b> + terminación <i>-e</i> (neutro nominativo después de artículo definido)." },
        { type: "fill", q: "Die Aufgabe, die gelöst werden muss, ist schwierig. → Die zu ___ Aufgabe ist schwierig.", answers: ["lösende"], explain: "Necesidad con pasiva → <b>zu + Partizip I</b>: zu lösen + d + <i>e</i> = <i>zu lösende</i>." },
        { type: "fill", q: "Wir haben mit den kürzlich ___ Mitarbeitern gesprochen. (einstellen)", answers: ["eingestellten"], explain: "Los empleados <i>fueron contratados</i> → Partizip II <i>eingestellt</i>. Dativo plural después de artículo (<i>den</i>) → terminación <b>-en</b>: <i>eingestellten</i>." },
        { type: "mc", q: "„Der Zug, der gerade angekommen ist, hat Verspätung.“ ¿Cuál es la versión con participio?", options: ["Der gerade angekommene Zug hat Verspätung.", "Der gerade ankommende Zug hat Verspätung.", "Der gerade angekommende Zug hat Verspätung.", "Der gerade anzukommende Zug hat Verspätung."], answer: 0, explain: "<i>ankommen</i> es intransitivo y forma el Perfekt con <i>sein</i>: Partizip II <b>angekommen</b> (acción acabada). <i>ankommend</i> significaría «que está llegando»; <i>anzukommende</i> no tiene sentido pasivo." },
        { type: "mc", q: "„die seit Jahren steigenden Mieten“ equivale a …", options: ["die Mieten, die seit Jahren steigen", "die Mieten, die seit Jahren gestiegen werden", "die Mieten, die seit Jahren steigen werden", "die Mieten, die seit Jahren steigen müssen"], answer: 0, explain: "Partizip I = activo y simultáneo: <i>steigen</i> es intransitivo, se convierte en <i>die steigen</i> en la relativa." },
        { type: "translate", q: "El informe publicado el año pasado es muy interesante.", answers: ["Der im letzten Jahr veröffentlichte Bericht ist sehr interessant.", "Der letztes Jahr veröffentlichte Bericht ist sehr interessant.", "Der im vergangenen Jahr veröffentlichte Bericht ist sehr interessant.", "Der im Vorjahr veröffentlichte Bericht ist sehr interessant.", "Der im letzten Jahr publizierte Bericht ist sehr interessant.", "Der im vorigen Jahr veröffentlichte Bericht ist sehr interessant."], explain: "El participio va delante del sustantivo con sus complementos: <i>der <b>im letzten Jahr veröffentlichte</b> Bericht</i>." },
        { type: "translate", q: "Los problemas que hay que resolver son complejos.", answers: ["Die zu lösenden Probleme sind komplex.", "Die zu lösenden Probleme sind kompliziert.", "Die zu lösenden Probleme sind schwierig.", "Die zu lösenden Probleme sind vielschichtig."], explain: "<b>zu + Partizip I</b> con terminación de plural: <i>die zu lösenden Probleme</i> = die Probleme, die gelöst werden müssen." },
        { type: "order", q: "Ordena: «La reforma planeada por el gobierno recibe críticas.»", words: ["Die", "von", "der", "Regierung", "geplante", "Reform", "stößt", "auf", "Kritik."], answers: [], explain: "<i>von der Regierung geplante</i> va entre el artículo y el sustantivo. <i>auf Kritik stoßen</i> = recibir críticas." },
        { type: "order", q: "Ordena: «El tema muy debatido en la prensa ocupa a la política.»", words: ["Das", "in", "der", "Presse", "viel", "diskutierte", "Thema", "beschäftigt", "die", "Politik."], answers: [], explain: "El grupo <i>in der Presse viel diskutierte</i> es un Partizip II (pasivo) con sus complementos: <i>das Thema, das in der Presse viel diskutiert wird</i>." },
        { type: "match", q: "Une cada oración de relativo con su participio ampliado.", pairs: [
          ["der Mann, der dort wartet", "der dort wartende Mann"],
          ["der Brief, der gestern geschrieben wurde", "der gestern geschriebene Brief"],
          ["das Problem, das gelöst werden muss", "das zu lösende Problem"],
          ["die Gäste, die schon eingetroffen sind", "die schon eingetroffenen Gäste"],
          ["die Preise, die ständig steigen", "die ständig steigenden Preise"]
        ] },
        { type: "tf", q: "Se puede decir «der die Prüfung bestanden habende Student» para «el estudiante que ha aprobado el examen».", answer: false, explain: "Falso. Los tiempos compuestos activos con <i>haben</i> no se pueden convertir en participio atributo. Se mantiene la relativa: <i>der Student, der die Prüfung bestanden hat.</i>" }
      ]
    },
            // ===================== GRAMMAR 3: PASSIVERSATZFORMEN =====================
            {
              id: "b2-1-g03",
              section: "grammar",
              title: "Formas sustitutivas de la pasiva",
              summary: "man, sich lassen + infinitivo, sein + zu + infinitivo, adjetivos en -bar / -lich, sein + participio, sich + verbo y bekommen-Passiv.",
              theory: [
                { type: "text", title: "¿Por qué sustituir la pasiva?", html: "La pasiva con <i>werden</i> es muy frecuente en alemán formal, pero encadenada resulta pesada. Por eso el alemán dispone de varias <b>formas sustitutivas</b> (Passiversatzformen) que se pueden usar en lugar de la pasiva. Muchas de ellas añaden además un matiz de <b>posibilidad</b> («se puede») o de <b>necesidad</b> («hay que»), algo que <i>werden + participio</i> no expresa por sí solo.<br>Conocerlas es importante en B2: aparecen en instrucciones, normas, textos científicos y artículos, y puntúan como recurso variado en la expresión escrita." },
                { type: "table", title: "Las formas sustitutivas", headers: ["Forma", "Matiz", "Ejemplo", "Equivalente con pasiva"], rows: [
                  ["<b>man</b> + verbo activo", "agente indeterminado, general", "Hier spricht man Deutsch.", "Hier wird Deutsch gesprochen."],
                  ["<b>sich lassen</b> + infinitivo", "posibilidad («se puede»)", "Das Problem lässt sich lösen.", "Das Problem kann gelöst werden."],
                  ["<b>sein + zu + infinitivo</b>", "posibilidad o necesidad", "Der Fehler ist leicht zu erkennen. / Die Rechnung ist bis Freitag zu bezahlen.", "Der Fehler kann leicht erkannt werden. / Die Rechnung muss bis Freitag bezahlt werden."],
                  ["<b>sein + adjetivo en -bar / -lich</b>", "posibilidad", "Das Wasser ist trinkbar. / Der Text ist verständlich.", "Das Wasser kann getrunken werden. / Der Text kann verstanden werden."],
                  ["<b>sein + participio II</b> (Zustandspassiv)", "estado resultante", "Das Geschäft ist geschlossen.", "Das Geschäft wurde geschlossen."],
                  ["<b>sich</b> + verbo (sujeto: cosa) + adverbio", "cualidad o facilidad", "Das Buch liest sich leicht.", "Das Buch kann leicht gelesen werden."],
                  ["<b>bekommen / erhalten / kriegen</b> + participio II", "el beneficiario es sujeto", "Er bekommt das Auto repariert.", "Ihm wird das Auto repariert."]
                ] },
                { type: "text", title: "sich lassen: posibilidad", html: "<b>sich + lassen + infinitivo</b> expresa que algo <i>se puede</i> hacer. El sujeto es lo que sufre la acción (no se menciona al agente): <i>Die Tür <b>lässt sich</b> nur schwer öffnen.</i> (La puerta se abre con dificultad.) Sirve también para la negación: <i>Das <b>lässt sich</b> nicht erklären.</i> (No se puede explicar.)<br>Tiempos: <i>Das Problem <b>ließ sich</b> leicht lösen</i> (Präteritum); <i>Das Problem <b>hat sich</b> leicht <b>lösen lassen</b></i> (Perfekt, con doble infinitivo: nunca <i>gelassen</i>); <i>Das <b>ließe sich</b> ändern</i> (Konjunktiv II: «eso se podría cambiar»).<br>¡Atención! No lo confundas con <i>lassen</i> = «dejar / hacer que»: <i>Ich lasse mir die Haare schneiden.</i>" },
                { type: "text", title: "sein + zu + infinitivo: ¿«puede» o «debe»?", html: "<b>sein + zu + infinitivo</b> es ambiguo a propósito: según el contexto equivale a <i>kann … werden</i> o a <i>muss … werden</i>.<br>• Con <b>leicht, schwer, kaum, nicht, gut</b> suele significar posibilidad: <i>Das Ziel ist leicht zu erreichen.</i> (= se puede alcanzar fácilmente) / <i>Der Fehler ist nicht zu übersehen.</i> (= no se puede pasar por alto)<br>• Con <b>plazos, órdenes y normas</b> suele significar obligación: <i>Das Formular ist bis Montag abzugeben.</i> (= hay que entregarlo)<br>En los verbos separables <i>zu</i> va entre el prefijo y el verbo: <i>abzugeben, auszufüllen, mitzubringen</i>." },
                { type: "table", title: "Adjetivos que sustituyen a la pasiva", headers: ["Terminación", "Ejemplos", "Significado"], rows: [
                  ["-bar", "lösbar, erreichbar, machbar, vermeidbar, erkennbar, nutzbar", "se puede + verbo (kann … werden)"],
                  ["un- … -bar", "unlösbar, unvermeidbar, unerreichbar, unbezahlbar", "no se puede"],
                  ["-lich", "verständlich, erhältlich, unvermeidlich, erklärlich, unersetzlich", "se puede / se consigue; también «inevitable»"],
                  ["-fähig / -würdig / -wert", "lernfähig, empfehlenswert, bemerkenswert, glaubwürdig", "digno de / capaz de"]
                ], note: "<i>erreichbar</i> = que puede alcanzarse; <i>erhältlich</i> = que se puede conseguir (en tiendas); <i>unbezahlbar</i> = que no se puede pagar (o «impagable»)." },
                { type: "examples", title: "Formas sustitutivas en acción", items: [
                  { de: "Das Problem <b>lässt sich</b> nicht so leicht <b>lösen</b>.", es: "El problema no se puede resolver tan fácilmente." },
                  { de: "Der Antrag <b>ist</b> bis zum 15. Mai <b>einzureichen</b>.", es: "La solicitud debe presentarse antes del 15 de mayo.", note: "sein + zu + Inf. con plazo = obligación." },
                  { de: "Dieses Medikament <b>ist</b> nur in Apotheken <b>erhältlich</b>.", es: "Este medicamento solo se vende en farmacias.", note: "-lich = se puede conseguir." },
                  { de: "Der Unfall <b>wäre</b> leicht <b>vermeidbar gewesen</b>.", es: "El accidente se habría podido evitar fácilmente." },
                  { de: "In der Schweiz <b>spricht man</b> vier Sprachen.", es: "En Suiza se hablan cuatro idiomas." },
                  { de: "Der Roman <b>liest sich</b> wie ein Krimi.", es: "La novela se lee como una novela negra.", note: "sich + verbo: cualidad." },
                  { de: "Ich habe mein Fahrrad <b>repariert bekommen</b>.", es: "Me han arreglado la bicicleta.", note: "bekommen-Passiv: el sujeto es el beneficiario." },
                  { de: "Das <b>hat sich</b> leider nicht mehr <b>ändern lassen</b>.", es: "Lamentablemente, ya no se pudo cambiar.", note: "Perfekt: doble infinitivo." }
                ] },
                { type: "tip", title: "Cómo elegir", html: "• Instrucciones y normas generales → <i>man</i> o <i>sein + zu + Inf.</i><br>• «Se puede / no se puede» → <i>sich lassen</i> o adjetivos en <i>-bar</i>.<br>• Describir cómo es una cosa al usarla (un libro, un coche, un vino) → <i>sich + verbo</i>: <i>Der Wein trinkt sich gut.</i><br>• Algo que pasa a una persona y le beneficia → <i>bekommen + participio</i>.<br>Truco de comprobación: reescribe la frase con <i>kann … werden</i> o <i>muss … werden</i>. Si el sentido se mantiene, la sustitución es correcta." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Das Problem lässt sich gelöst.</i> → ✅ <i>lässt sich <b>lösen</b></i> (infinitivo, nunca participio).<br>❌ <i>Das Formular ist zu gefüllt aus.</i> → ✅ <i>Das Formular ist <b>auszufüllen</b>.</i><br>❌ <i>Das Problem hat sich leicht gelöst gelassen.</i> → ✅ <i>hat sich leicht <b>lösen lassen</b></i> (doble infinitivo).<br>❌ Calcar el «se» español: <i>Hier sich spricht Deutsch</i> → ✅ <i>Hier spricht <b>man</b> Deutsch / wird Deutsch gesprochen.</i><br>❌ Añadir el agente: <i>✗ Das lässt sich von dem Techniker lösen</i> (<i>sich lassen</i> no admite agente expreso; para eso usa <i>werden</i>)." }
              ],
              vocab: [
                { de: "vermeiden (vermied, vermieden)", es: "evitar" },
                { de: "erkennen (erkannte, erkannt)", es: "reconocer, detectar" },
                { de: "machbar", es: "factible" },
                { de: "erreichbar", es: "alcanzable, localizable" },
                { de: "verständlich", es: "comprensible" },
                { de: "erhältlich", es: "disponible, que se puede conseguir" },
                { de: "einreichen", es: "presentar (un documento)" },
                { de: "abgeben (gab ab, abgegeben)", es: "entregar" },
                { de: "der Antrag, ¨-e", es: "la solicitud" },
                { de: "die Frist, -en", es: "el plazo" },
                { de: "unersetzlich", es: "insustituible" },
                { de: "übersehen (übersah, übersehen)", es: "pasar por alto" }
              ],
              exercises: [
                { type: "fill", q: "Das Problem kann leicht gelöst werden. → Das Problem lässt ___ leicht lösen.", answers: ["sich"], explain: "<b>sich lassen + infinitivo</b> equivale a <i>kann … werden</i>. El pronombre es reflexivo, 3.ª persona: <i>sich</i>." },
                { type: "fill", q: "Die Aufgabe muss bis morgen erledigt werden. → Die Aufgabe ist bis morgen ___ erledigen.", answers: ["zu"], explain: "<b>sein + zu + infinitivo</b>: <i>ist … zu erledigen</i>. El plazo (<i>bis morgen</i>) indica obligación." },
                { type: "fill", q: "Das Ziel kann man erreichen. → Das Ziel ist erreich___.", answers: ["bar"], explain: "Los adjetivos en <b>-bar</b> expresan «que se puede …»: <i>erreichbar</i> = que puede alcanzarse." },
                { type: "fill", q: "Das Problem hat sich leicht ___ lassen. (lösen)", answers: ["lösen"], explain: "En Perfekt, <i>lassen</i> con otro verbo forma el <b>doble infinitivo</b>: <i>hat sich lösen lassen</i> (no <i>gelassen</i>)." },
                { type: "mc", q: "„Die Rechnung ist sofort zu bezahlen.“ significa …", options: ["Die Rechnung muss sofort bezahlt werden.", "Die Rechnung kann sofort bezahlt werden.", "Die Rechnung darf nicht bezahlt werden.", "Die Rechnung wurde sofort bezahlt."], answer: 0, explain: "<i>sofort</i> (de inmediato) da un tono de obligación: <i>muss … werden</i>. Con <i>leicht, kaum, nicht</i> habría matiz de posibilidad." },
                { type: "mc", q: "„Der Text ist leicht verständlich.“ equivale a …", options: ["Der Text kann leicht verstanden werden.", "Der Text muss leicht verstanden werden.", "Der Text wird leicht verstanden.", "Der Text hat leicht verstanden."], answer: 0, explain: "Los adjetivos en <i>-lich</i> y <i>-bar</i> expresan posibilidad: <i>verständlich = kann verstanden werden</i>." },
                { type: "translate", q: "Este error no se puede evitar.", answers: ["Dieser Fehler lässt sich nicht vermeiden.", "Dieser Fehler ist nicht zu vermeiden.", "Dieser Fehler ist unvermeidbar.", "Dieser Fehler ist unvermeidlich.", "Dieser Fehler kann nicht vermieden werden.", "Dieser Fehler lässt sich nicht verhindern.", "Dieser Fehler ist nicht zu verhindern.", "Dieser Fehler ist nicht vermeidbar."], explain: "Todas las variantes son posibles: <i>sich lassen</i>, <i>sein + zu</i>, adjetivos en <i>-bar / -lich</i> o la pasiva con modal." },
                { type: "translate", q: "El libro se lee fácilmente.", answers: ["Das Buch liest sich leicht.", "Das Buch lässt sich leicht lesen.", "Das Buch ist leicht zu lesen.", "Das Buch liest sich gut.", "Das Buch ist gut lesbar.", "Das Buch ist leicht lesbar.", "Das Buch lässt sich gut lesen."], explain: "<i>sich + verbo + adverbio</i> describe la facilidad: <i>liest sich leicht</i>." },
                { type: "translate", q: "Me han arreglado el coche.", answers: ["Ich habe mein Auto repariert bekommen.", "Ich habe das Auto repariert bekommen.", "Mein Auto wurde repariert.", "Mein Auto ist repariert worden.", "Man hat mein Auto repariert.", "Mir wurde das Auto repariert.", "Mir ist das Auto repariert worden."], explain: "<i>bekommen + participio II</i> (bekommen-Passiv): el beneficiario es el sujeto. También son válidas la pasiva y <i>man</i>." },
                { type: "order", q: "Ordena: «La puerta solo se puede abrir con una llave.»", words: ["Die", "Tür", "lässt", "sich", "nur", "mit", "einem", "Schlüssel", "öffnen."], answers: [], explain: "<i>lässt sich … öffnen</i>: <i>lässt</i> en posición 2, <i>sich</i> detrás del sujeto, y el infinitivo al final." },
                { type: "order", q: "Ordena: «Este problema no es tan fácil de resolver.»", words: ["Dieses", "Problem", "ist", "nicht", "so", "leicht", "zu", "lösen."], answers: [], explain: "<i>sein + zu + infinitivo</i> con <i>nicht so leicht</i> → posibilidad." },
                { type: "match", q: "Une cada pasiva con su forma sustitutiva.", pairs: [
                  ["Hier wird nicht geraucht.", "Hier raucht man nicht."],
                  ["Das kann erklärt werden.", "Das lässt sich erklären."],
                  ["Das muss noch gemacht werden.", "Das ist noch zu machen."],
                  ["Das kann gegessen werden.", "Das ist essbar."],
                  ["Das Buch kann gut verkauft werden.", "Das Buch verkauft sich gut."]
                ] },
                { type: "tf", q: "„Das Fenster lässt sich nicht öffnen“ significa que alguien no quiere abrir la ventana.", answer: false, explain: "Falso. <i>sich lassen</i> expresa <b>posibilidad</b>, no voluntad: «la ventana no se puede abrir» (está atascada o bloqueada)." }
              ]
            },
            // ===================== GRAMMAR 4: PRÄPOSITIONEN MIT GENITIV =====================
            {
              id: "b2-1-g04",
              section: "grammar",
              title: "Preposiciones con genitivo y registro formal",
              summary: "aufgrund, angesichts, infolge, trotz, während, anstelle, mithilfe, hinsichtlich, bezüglich, seitens, dank… y su paso de la subordinada a la preposición.",
              theory: [
                { type: "text", title: "El genitivo en el lenguaje formal", html: "Ya conoces <i>wegen, trotz, während</i>. En B2 amplías la lista con preposiciones que se usan sobre todo en la <b>lengua escrita</b>: cartas oficiales, informes, noticias, textos jurídicos. Todas rigen <b>genitivo</b> (algunas también dativo en el uso oral). Son el motor del <b>Nominalstil</b>: sustituyen a conjunciones como <i>weil, obwohl, indem, nachdem</i> en el grupo nominal.<br>En español se traducen con «debido a, a causa de, ante, a pesar de, gracias a, con respecto a…»." },
                { type: "table", title: "Causa, consecuencia y condición", headers: ["Preposición + G", "Significado", "Ejemplo"], rows: [
                  ["wegen", "por, a causa de", "Wegen des Streiks fallen viele Züge aus."],
                  ["aufgrund / auf Grund", "debido a (más formal)", "Aufgrund der hohen Kosten wurde das Projekt gestoppt."],
                  ["angesichts", "ante, dado (+ situación)", "Angesichts der steigenden Preise sparen viele Haushalte."],
                  ["infolge", "a consecuencia de", "Infolge des starken Regens trat der Fluss über die Ufer."],
                  ["dank", "gracias a (causa positiva)", "Dank der guten Planung wurde alles rechtzeitig fertig."],
                  ["mangels", "por falta de", "Mangels Beweisen wurde das Verfahren eingestellt."]
                ] },
                { type: "table", title: "Concesión, sustitución y medio", headers: ["Preposición + G", "Significado", "Ejemplo"], rows: [
                  ["trotz", "a pesar de", "Trotz des Regens fand das Fest statt."],
                  ["ungeachtet", "sin tener en cuenta, a pesar de", "Ungeachtet aller Warnungen fuhr er weiter."],
                  ["anstelle / statt", "en lugar de", "Anstelle eines Telefonats schrieb sie eine E-Mail."],
                  ["mithilfe / mit Hilfe", "con la ayuda de", "Mithilfe eines Dolmetschers verlief das Gespräch problemlos."],
                  ["mittels", "mediante", "Die Daten werden mittels einer App erfasst."],
                  ["zugunsten / zulasten", "a favor de / a costa de", "Zugunsten der Umwelt verzichten wir auf Plastik."]
                ] },
                { type: "table", title: "Tema, tiempo y lugar", headers: ["Preposición + G", "Significado", "Ejemplo"], rows: [
                  ["hinsichtlich / bezüglich", "con respecto a, en cuanto a", "Bezüglich Ihrer Anfrage teilen wir Ihnen mit, dass …"],
                  ["seitens", "por parte de", "Seitens der Firma gibt es keine Einwände."],
                  ["während", "durante", "Während der Verhandlungen blieben die Türen geschlossen."],
                  ["innerhalb / außerhalb", "dentro de / fuera de", "Innerhalb einer Woche erhalten Sie eine Antwort."],
                  ["anlässlich", "con motivo de", "Anlässlich des Jubiläums gibt es ein Fest."],
                  ["im Rahmen / im Falle", "en el marco de / en caso de", "Im Falle eines Defekts erhalten Sie Ersatz."]
                ] },
                { type: "table", title: "De la subordinada a la preposición", headers: ["Subordinada", "Preposición", "Ejemplo"], rows: [
                  ["weil / da", "wegen / aufgrund / infolge + G", "Weil es stürmte, … → Wegen des Sturms …"],
                  ["obwohl", "trotz + G", "Obwohl er krank war, … → Trotz seiner Krankheit …"],
                  ["wenn … nicht vorhanden ist", "mangels + G", "Da keine Zeit vorhanden war → Mangels Zeit"],
                  ["indem / dadurch, dass", "durch + A / mithilfe + G", "Indem man spart → Durch Sparen / Mithilfe von …"],
                  ["während", "während + G", "Während die Ferien dauern → Während der Ferien"],
                  ["anstatt dass", "anstelle / statt + G", "Statt dass er anruft → Anstelle eines Anrufs"]
                ] },
                { type: "text", title: "Cómo declinar el grupo nominal", html: "• Masculino y neutro: el sustantivo toma <b>-(e)s</b>: <i>des Wetters, des Streiks, des Problems</i>. Los masculinos de la n-Deklination toman -(e)n: <i>des Studenten, des Kollegen</i>.<br>• Femenino y plural: <i>der</i> (sin cambio en el sustantivo): <i>der Verspätung, der Kosten</i>.<br>• <b>Sin artículo</b>, el adjetivo marca el genitivo: <i>wegen starken Regens</i> (m./n. -en), <i>wegen starker Regenfälle</i> (plural -er), <i>dank guter Planung</i> (f. -er). Los masculinos y neutros sin artículo conservan el -s: <i>wegen Umbaus geschlossen</i>. Con plurales sin determinante el genitivo no se nota y a menudo se usa el dativo: <i>mangels Beweisen</i>, <i>trotz Bauarbeiten</i>.<br>• En lengua hablada es muy frecuente <i>wegen / trotz + dativo</i> (<i>wegen dem Wetter</i>). En el examen escrito y en textos formales usa el <b>genitivo</b>." },
                { type: "examples", title: "Ejemplos", items: [
                  { de: "<b>Aufgrund</b> eines technischen Defekts wurde der Flug gestrichen.", es: "Debido a un fallo técnico, el vuelo fue cancelado." },
                  { de: "<b>Angesichts</b> der aktuellen Lage verschiebt die Firma die Eröffnung.", es: "Ante la situación actual, la empresa aplaza la inauguración." },
                  { de: "<b>Trotz</b> ihrer Erfahrung machte sie einen Fehler.", es: "A pesar de su experiencia, cometió un error." },
                  { de: "Der Verein wurde <b>dank</b> großzügiger Spenden gerettet.", es: "La asociación fue salvada gracias a generosas donaciones.", note: "Sin artículo: adjetivo en genitivo plural -er → großzügiger Spenden." },
                  { de: "<b>Mithilfe</b> eines Kollegen konnte er das Problem lösen.", es: "Con la ayuda de un colega pudo resolver el problema." },
                  { de: "<b>Hinsichtlich</b> der Kosten gibt es noch keine Einigung.", es: "En cuanto a los costes, todavía no hay acuerdo." },
                  { de: "<b>Während</b> der Sitzung sind Handys auszuschalten.", es: "Durante la reunión hay que apagar los móviles." },
                  { de: "<b>Seitens</b> der Stadt wurden keine Maßnahmen angekündigt.", es: "Por parte del ayuntamiento no se han anunciado medidas." }
                ] },
                { type: "tip", title: "Cuál elegir", html: "• <b>wegen</b> = neutro y universal; <b>aufgrund</b> = más formal, para causas concretas; <b>angesichts</b> = ante una situación o un hecho llamativo (precios, cifras, crisis).<br>• <b>dank</b> solo para causas <b>positivas</b> (o irónicas): <i>dank deiner Hilfe</i>. Para algo negativo, usa <i>wegen / infolge</i>.<br>• <b>hinsichtlich / bezüglich</b> introducen un tema en cartas y correos: <i>Bezüglich Ihrer Anfrage …</i> (al comienzo de un correo formal).<br>• <b>statt / anstelle</b>: <i>statt</i> es más corto y corriente; <i>anstelle</i> es más formal y puede escribirse <i>an Stelle</i>." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Wegen die Kosten</i> → ✅ <i>Wegen <b>der</b> Kosten</i>: ¡genitivo, no acusativo!<br>❌ <i>Aufgrund von dem Problem</i> → ✅ <i>Aufgrund <b>des</b> Problems</i> (o <i>aufgrund von Problemen</i> con plural sin artículo).<br>❌ <i>Dank des Unfalls kam er zu spät.</i> (dank = causa positiva) → ✅ <i>Wegen / Infolge des Unfalls kam er zu spät.</i><br>❌ Olvidar la <b>-s</b> del genitivo masculino y neutro: <i>wegen des Wetter</i> → <i>des Wetter<b>s</b></i>.<br>❌ <i>Trotz dass …</i> → ✅ <i>Trotz</i> + sustantivo; con verbo conjugado se usa <i>obwohl</i>." }
              ],
              vocab: [
                { de: "der Streik, -s", es: "la huelga" },
                { de: "der Defekt, -e", es: "el defecto, la avería" },
                { de: "die Lage", es: "la situación" },
                { de: "der Einwand, ¨-e", es: "la objeción" },
                { de: "die Einigung, -en", es: "el acuerdo" },
                { de: "die Spende, -n", es: "la donación" },
                { de: "streichen (strich, gestrichen)", es: "cancelar, tachar" },
                { de: "verschieben (verschob, verschoben)", es: "aplazar" },
                { de: "die Anfrage, -n", es: "la consulta, la petición de información" },
                { de: "der Ersatz", es: "la sustitución, el recambio" },
                { de: "das Jubiläum, Jubiläen", es: "el aniversario (señalado)" },
                { de: "die Maßnahme, -n", es: "la medida" }
              ],
              exercises: [
                { type: "fill", q: "Wegen ___ schlechten Wetters wurde das Konzert abgesagt.", answers: ["des"], explain: "<i>wegen</i> + genitivo; <i>das Wetter</i> (neutro) → <b>des</b> schlechten Wetters." },
                { type: "fill", q: "___ des Regens fand das Fest statt. (a pesar de)", answers: ["Trotz"], explain: "<b>trotz</b> + genitivo = a pesar de. Es la versión nominal de <i>obwohl es regnete</i>." },
                { type: "fill", q: "Mithilfe eines ___ konnte er das Problem lösen. (der Kollege)", answers: ["Kollegen"], explain: "<i>der Kollege</i> es de la n-Deklination: en genitivo singular toma <b>-n</b>: <i>des / eines Kollegen</i>." },
                { type: "fill", q: "Innerhalb ___ Woche erhalten Sie eine Antwort. (eine)", answers: ["einer"], explain: "<i>innerhalb</i> + genitivo; <i>die Woche</i> (femenino) → <b>einer</b> Woche." },
                { type: "mc", q: "Quieres decir «gracias a» con valor positivo: «___ der guten Planung wurde das Projekt rechtzeitig fertig.»", options: ["Dank", "Trotz", "Mangels", "Statt"], answer: 0, explain: "<b>dank</b> = gracias a, solo con causas positivas. <i>trotz</i> = a pesar de, <i>mangels</i> = por falta de, <i>statt</i> = en lugar de." },
                { type: "mc", q: "„Obwohl es stark regnete, gingen wir spazieren.“ → ¿Cuál es la versión nominal correcta?", options: ["Trotz des starken Regens gingen wir spazieren.", "Wegen des starken Regens gingen wir spazieren.", "Trotz dem starke Regen gingen wir spazieren.", "Statt des starken Regens gingen wir spazieren."], answer: 0, explain: "<i>obwohl</i> → <b>trotz</b> + genitivo. <i>der Regen</i> (masculino) → <i>des starken Regens</i> (con -s y adjetivo en -en)." },
                { type: "mc", q: "¿Qué frase está formulada de manera INCORRECTA?", options: ["Dank des Unfalls kam er zu spät.", "Dank deiner Hilfe habe ich die Prüfung bestanden.", "Infolge des Unfalls kam er zu spät.", "Wegen des Unfalls kam er zu spät."], answer: 0, explain: "<i>dank</i> expresa una causa positiva (o irónica). Un accidente no es una causa positiva: se dice <i>wegen / infolge des Unfalls</i>." },
                { type: "translate", q: "Debido a la huelga, los trenes no circulan.", answers: ["Aufgrund des Streiks fahren die Züge nicht.", "Aufgrund des Streiks fahren keine Züge.", "Aufgrund des Streiks verkehren die Züge nicht.", "Aufgrund des Streiks verkehren keine Züge.", "Wegen des Streiks fahren die Züge nicht.", "Wegen des Streiks fahren keine Züge.", "Wegen des Streiks verkehren keine Züge.", "Infolge des Streiks fahren die Züge nicht.", "Infolge des Streiks fahren keine Züge.", "Auf Grund des Streiks fahren die Züge nicht.", "Auf Grund des Streiks fahren keine Züge."], explain: "<i>aufgrund / wegen / infolge</i> + <i>des Streiks</i> (masculino, genitivo con -s). Después de la preposición, el verbo va en posición 2." },
                { type: "translate", q: "Con respecto a su solicitud (de empleo), le informamos de lo siguiente.", answers: ["Bezüglich Ihrer Bewerbung teilen wir Ihnen Folgendes mit.", "Hinsichtlich Ihrer Bewerbung teilen wir Ihnen Folgendes mit.", "Bezüglich Ihrer Bewerbung informieren wir Sie über Folgendes.", "Hinsichtlich Ihrer Bewerbung informieren wir Sie über Folgendes.", "Bezüglich Ihrer Bewerbung möchten wir Ihnen Folgendes mitteilen.", "Hinsichtlich Ihrer Bewerbung möchten wir Ihnen Folgendes mitteilen.", "Bezüglich Ihrer Bewerbung möchten wir Sie über Folgendes informieren.", "Hinsichtlich Ihrer Bewerbung möchten wir Sie über Folgendes informieren."], explain: "<i>bezüglich / hinsichtlich</i> + genitivo femenino: <i>Ihrer Bewerbung</i> (con mayúscula, trato formal). Se usan al comienzo de cartas formales." },
                { type: "order", q: "Ordena: «Ante la subida de los precios de la energía, muchos hogares ahorran electricidad.»", words: ["Angesichts", "der", "steigenden", "Energiepreise", "sparen", "viele", "Haushalte", "Strom."], answers: [], explain: "<i>angesichts</i> + genitivo plural: <i>der steigenden Energiepreise</i>. El grupo nominal ocupa la posición 1 y el verbo va en 2.ª posición: <i>sparen</i>." },
                { type: "order", q: "Ordena: «En cuanto a los costes, todavía no hay acuerdo.»", words: ["Hinsichtlich", "der", "Kosten", "gibt", "es", "noch", "keine", "Einigung."], answers: [], explain: "<i>Hinsichtlich der Kosten</i> (posición 1) + verbo <i>gibt</i> en posición 2: <i>gibt es noch keine Einigung</i>." },
                { type: "match", q: "Une cada preposición con su significado.", pairs: [
                  ["wegen", "a causa de"],
                  ["trotz", "a pesar de"],
                  ["während", "durante"],
                  ["anstelle", "en lugar de"],
                  ["hinsichtlich", "con respecto a"],
                  ["mithilfe", "con la ayuda de"]
                ] }
              ]
            },
            // ===================== GRAMMAR 5: RELATIVSÄTZE =====================
            {
              id: "b2-1-g05",
              section: "grammar",
              title: "Relativsätze avanzados",
              summary: "Preposición + relativo, dessen/deren, wer/was, was tras alles/nichts/superlativo, wo(r)- + preposición y wo / wie.",
              theory: [
                { type: "text", title: "Repaso y ampliación", html: "Ya sabes que una <b>oración de relativo</b> da más información sobre un sustantivo y que el verbo va al <b>final</b>, entre comas: <i>Der Mann, <b>der</b> dort steht, ist mein Chef.</i> El pronombre relativo concuerda en <b>género y número</b> con el sustantivo al que se refiere (el antecedente) y toma su <b>caso</b> de la función que tiene en la oración de relativo. En B2 se añaden estructuras que aparecen constantemente en prensa y en exámenes: relativo con preposición, genitivo, <i>wer / was</i>, <i>wo(r)-</i> y <i>wo / wie</i>." },
                { type: "table", title: "Pronombres relativos", headers: ["Caso", "masc.", "fem.", "neutro", "plural"], rows: [
                  ["Nominativo", "der", "die", "das", "die"],
                  ["Acusativo", "den", "die", "das", "die"],
                  ["Dativo", "dem", "der", "dem", "denen"],
                  ["Genitivo", "dessen", "deren", "dessen", "deren"]
                ], note: "Solo cambian respecto a los artículos el <b>dativo plural</b> (<i>denen</i>) y el <b>genitivo</b> (<i>dessen / deren</i>)." },
                { type: "text", title: "1. Preposición + relativo", html: "La preposición se coloca <b>delante</b> del pronombre relativo y le da el caso: <i>Die Firma, <b>bei der</b> ich arbeite, …</i> (bei + dativo); <i>Das Thema, <b>über das</b> wir gesprochen haben, …</i> (über + acusativo); <i>Die Stadt, <b>in der</b> ich geboren wurde, …</i> (wo: dativo) / <i>in die ich ziehe</i> (adonde: acusativo).<br>Para elegir el caso, pregúntate qué exige el verbo o la preposición: <i>arbeiten bei + D</i>, <i>sprechen über + A</i>, <i>sich freuen auf + A</i>: <i>Das Konzert, <b>auf das</b> ich mich freue, …</i>" },
                { type: "text", title: "2. El genitivo: dessen y deren", html: "Equivalen al español «cuyo / cuya»: expresan <b>posesión</b>. El pronombre se determina por el <b>antecedente</b> (género y número), no por el sustantivo que sigue, y ese sustantivo va <b>sin artículo</b>:<br><i>Der Kollege, <b>dessen</b> Auto gestohlen wurde, …</i> (masculino)<br><i>Die Studentin, <b>deren</b> Eltern in Spanien leben, …</i> (femenino)<br><i>Die Kinder, <b>deren</b> Schule geschlossen ist, …</i> (plural)<br>Con preposición: <i>Die Stadt, <b>in deren</b> Zentrum ich wohne, …</i> (en cuyo centro).<br>El sustantivo que sigue conserva su propio caso: <i>Das Unternehmen, <b>dessen</b> Gründer<u>in</u> …</i>; <i>die Firma, mit <b>deren</b> Hilfe …</i> (dativo)." },
                { type: "table", title: "3. wer / wen / wem / wessen: «quien»", headers: ["Caso", "Forma", "Ejemplo", "Español"], rows: [
                  ["Nominativo", "wer", "Wer rechtzeitig bucht, spart Geld.", "Quien reserva a tiempo, ahorra dinero."],
                  ["Acusativo", "wen", "Wen du kennst, den kannst du fragen.", "A quien conoces, a ese puedes preguntarle."],
                  ["Dativo", "wem", "Wem das nicht gefällt, der kann gehen.", "A quien no le guste, que se vaya."],
                  ["Genitivo", "wessen", "Wessen Auto im Hof steht, der muss es wegfahren.", "Aquel cuyo coche esté en el patio, que lo aparque en otro sitio."]
                ], note: "Se usa sin antecedente (para personas en general). Después puede aparecer <i>der / den / dem</i> como pronombre demostrativo; es opcional cuando el caso coincide: <i>Wer lacht, (der) lebt länger.</i>" },
                { type: "text", title: "4. was: «lo que»", html: "<b>was</b> es el relativo cuando el antecedente <b>no es un sustantivo concreto</b>:<br>• Tras <b>alles, nichts, etwas, vieles, einiges, manches, das</b>: <i>Alles, <b>was</b> du brauchst, findest du hier.</i> / <i>Das ist etwas, <b>was</b> mich stört.</i><br>• Tras <b>adjetivos sustantivados en superlativo</b> o neutros: <i>das Beste, was; das Einzige, was; das Schönste, was; das Wichtigste, was</i>: <i>Das Schönste, <b>was</b> ich erlebt habe, war die Reise.</i><br>• Referido a <b>toda una frase anterior</b> («lo cual»): <i>Er hat die Prüfung bestanden, <b>was</b> mich sehr freut.</i><br>Después de un sustantivo neutro concreto se usa <i>das</i>, no <i>was</i>: <i>Das Buch, <b>das</b> ich lese, …</i>" },
                { type: "text", title: "5. wo(r)- + preposición, wo y wie", html: "• Cuando <i>was</i> necesitaría una preposición, se forma <b>wo(r)- + preposición</b> (<i>wo-</i> + consonante, <i>wor-</i> + vocal): <i>Alles, <b>worauf</b> es ankommt, …</i> (en lo que importa); <i>Das ist das Einzige, <b>wofür</b> ich Zeit habe.</i>; <i>Er kam zu spät, <b>worüber</b> sich der Chef ärgerte.</i> (por lo cual).<br>• <b>wo</b> sustituye a «preposición + relativo» en lugares y momentos: <i>die Stadt, <b>wo</b> ich wohne</i> (= in der); <i>der Moment, <b>wo</b> …</i> (= in dem). Es obligatorio con nombres propios geográficos: <i>In Hamburg, <b>wo</b> ich studiert habe, …</i> y tras <i>dort, überall, da</i>: <i>Ich bleibe dort, <b>wo</b> ich bin.</i><br>• <b>wie</b> sustituye a «in der» para la manera: <i>die Art, <b>wie</b> er spricht</i> (= die Art, in der). " },
                { type: "examples", title: "Relativsätze avanzados en frases", items: [
                  { de: "Das ist die Firma, <b>bei der</b> meine Schwester arbeitet.", es: "Esta es la empresa en la que trabaja mi hermana." },
                  { de: "Der Autor, <b>dessen</b> Buch ich gerade lese, kommt aus Wien.", es: "El autor cuyo libro estoy leyendo es de Viena." },
                  { de: "Die Politikerin, <b>deren</b> Rede viel Applaus bekam, sprach über Bildung.", es: "La política cuyo discurso recibió muchos aplausos habló sobre educación." },
                  { de: "Die Stadt, <b>in deren</b> Zentrum wir wohnen, hat 80 000 Einwohner.", es: "La ciudad en cuyo centro vivimos tiene 80 000 habitantes." },
                  { de: "<b>Wer</b> viel liest, lernt auch viele neue Wörter.", es: "Quien lee mucho aprende también muchas palabras nuevas." },
                  { de: "Das <b>Einzige, was</b> mich stört, ist der Lärm.", es: "Lo único que me molesta es el ruido." },
                  { de: "Er hat kein Wort gesagt, <b>worüber</b> ich mich sehr gewundert habe.", es: "No dijo ni una palabra, lo cual me sorprendió mucho." },
                  { de: "In Salzburg, <b>wo</b> Mozart geboren wurde, ist immer viel los.", es: "En Salzburgo, donde nació Mozart, siempre hay mucho movimiento." }
                ] },
                { type: "tip", title: "Cómo elegir el pronombre en tres pasos", html: "1. ¿Hay un sustantivo concreto delante? → su <b>género y número</b> te da la forma (der / die / das / die).<br>2. ¿Qué papel hace el relativo en su oración? (sujeto → nominativo; objeto → acusativo; con <i>mit, bei, von</i> → dativo; posesión → genitivo). Con una preposición, esa preposición manda sobre el caso.<br>3. ¿No hay sustantivo concreto (<i>alles, nichts, das Beste</i>) o se refiere a una frase entera? → <b>was / wo(r)-</b>." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Alles, das ich weiß …</i> → ✅ <i>Alles, <b>was</b> ich weiß …</i><br>❌ <i>Das Beste, das ich kenne …</i> → ✅ <i>Das Beste, <b>was</b> ich kenne …</i><br>❌ <i>Der Mann, dessen das Auto …</i> → ✅ <i>Der Mann, <b>dessen</b> Auto …</i> (sin artículo detrás de <i>dessen / deren</i>).<br>❌ <i>Die Frau, dessen Kinder …</i> → ✅ <i>Die Frau, <b>deren</b> Kinder …</i> (el género lo marca <i>die Frau</i>, no <i>Kinder</i>).<br>❌ No poner coma: en alemán la oración de relativo va <b>siempre entre comas</b>.<br>❌ <i>Das Thema, über was wir sprechen …</i> → ✅ <i>das Thema, <b>worüber</b> / <b>über das</b> wir sprechen</i>." }
              ],
              vocab: [
                { de: "der Einwohner, -", es: "el habitante" },
                { de: "der Applaus", es: "el aplauso" },
                { de: "stören", es: "molestar" },
                { de: "sich wundern über + A", es: "sorprenderse de" },
                { de: "es kommt auf + A an", es: "depende de, lo que importa es" },
                { de: "sich ärgern über + A", es: "enfadarse por" },
                { de: "das Einzige", es: "lo único" },
                { de: "gestohlen", es: "robado" },
                { de: "der Gründer, -", es: "el fundador" },
                { de: "die Rede, -n", es: "el discurso" }
              ],
              exercises: [
                { type: "fill", q: "Der Kollege, ___ Auto gestohlen wurde, ist krank.", answers: ["dessen"], explain: "Posesión (cuyo coche): masculino → <b>dessen</b>, sin artículo detrás." },
                { type: "fill", q: "Die Studentin, ___ Eltern in Spanien leben, studiert in Wien.", answers: ["deren"], explain: "Posesión con antecedente femenino (<i>die Studentin</i>) → <b>deren</b>." },
                { type: "fill", q: "Alles, ___ du brauchst, findest du in diesem Laden.", answers: ["was"], explain: "Tras <i>alles</i> se usa <b>was</b>." },
                { type: "fill", q: "Das Beste, ___ ich je gegessen habe, war die Paella meiner Oma.", answers: ["was"], explain: "Tras un superlativo sustantivado (<i>das Beste</i>) se usa <b>was</b>." },
                { type: "fill", q: "Das Thema, über ___ wir gestern gesprochen haben, ist sehr wichtig.", answers: ["das"], explain: "Antecedente neutro concreto (<i>das Thema</i>) + <i>sprechen über + Akk.</i> → <b>über das</b>." },
                { type: "fill", q: "Er hat die Prüfung bestanden, ___ mich sehr freut.", answers: ["was"], explain: "Se refiere a toda la frase anterior («lo cual») → <b>was</b>." },
                { type: "fill", q: "Das ist etwas, ___ ich nicht gerechnet hatte. (mit)", answers: ["womit"], explain: "<i>rechnen mit</i> + <i>etwas</i> → <b>womit</b> (wo + mit)." },
                { type: "mc", q: "„Das Einzige, ___ mich stört, ist der Lärm.“", options: ["was", "das", "dass", "wo"], answer: 0, explain: "Tras <i>das Einzige</i> (superlativo/adjetivo sustantivado) el relativo es <b>was</b>. <i>dass</i> es una conjunción, no un relativo." },
                { type: "mc", q: "„___ rechtzeitig bucht, bekommt einen Rabatt.“", options: ["Wer", "Was", "Wen", "Wem"], answer: 0, explain: "Sin antecedente y con función de sujeto (nominativo) → <b>wer</b> («quien»)." },
                { type: "translate", q: "Quien no estudia, no aprueba.", answers: ["Wer nicht lernt, besteht nicht.", "Wer nicht lernt, der besteht nicht.", "Wer nicht lernt, besteht die Prüfung nicht.", "Wer nicht lernt, der besteht die Prüfung nicht.", "Wer nicht studiert, besteht nicht.", "Wer nicht studiert, besteht die Prüfung nicht.", "Wer nicht lernt, besteht nicht die Prüfung.", "Wer nicht lernt, besteht auch nicht."], explain: "<b>wer</b> + verbo al final, coma, y la frase principal. Se puede añadir <i>der</i> como pronombre demostrativo (opcional)." },
                { type: "translate", q: "La ciudad en cuyo centro vivo es muy bonita.", answers: ["Die Stadt, in deren Zentrum ich wohne, ist sehr schön.", "Die Stadt, in deren Zentrum ich lebe, ist sehr schön.", "Die Stadt, in deren Mitte ich wohne, ist sehr schön.", "Die Stadt, in deren Mitte ich lebe, ist sehr schön.", "Die Stadt, in deren Zentrum ich wohne, ist sehr hübsch.", "Die Stadt, in deren Zentrum ich lebe, ist sehr hübsch."], explain: "Genitivo con preposición: <b>in deren Zentrum</b> (<i>die Stadt</i> es femenino; <i>Zentrum</i> va sin artículo)." },
                { type: "order", q: "Ordena: «La empresa en la que trabaja mi hermana fue fundada en 1990.»", words: ["Das", "Unternehmen,", "bei", "dem", "meine", "Schwester", "arbeitet,", "wurde", "1990", "gegründet."], answers: ["Das Unternehmen, bei dem meine Schwester arbeitet, wurde 1990 gegründet."], explain: "<i>bei dem</i> (dativo neutro, <i>arbeiten bei + D</i>). El verbo <i>arbeitet</i> va al final de la oración de relativo y luego sigue la principal." },
                { type: "match", q: "Completa cada oración con el pronombre relativo adecuado.", pairs: [
                  ["Der Chef, ___ Frau Ärztin ist, …", "dessen"],
                  ["Die Ärztin, ___ ich vertraue, …", "der"],
                  ["Das ist alles, ___ ich weiß.", "was"],
                  ["Die Idee, ___ mich begeistert, …", "die"],
                  ["Das Haus, in ___ wir wohnen, …", "dem"]
                ] }
              ]
            },
            // ===================== GRAMMAR 6: KONNEKTOREN =====================
            {
              id: "b2-1-g06",
              section: "grammar",
              title: "Conectores: causa, consecuencia, concesión y finalidad",
              summary: "da, zumal, indem, sodass, so … dass, obwohl, obgleich, wenngleich, trotzdem, dennoch, folglich, demzufolge, damit, um … zu y la posición del verbo.",
              theory: [
                { type: "text", title: "Tres familias de conectores", html: "En B2 se espera que expreses relaciones lógicas con precisión: causa, consecuencia, concesión y finalidad. Lo decisivo es la <b>posición del verbo</b>, que depende del tipo de conector:<br>1. <b>Conjunciones subordinantes</b> (<i>weil, da, zumal, obwohl, damit, indem, sodass…</i>): el verbo conjugado va <b>al final</b> de la subordinada.<br>2. <b>Conjunciones coordinantes</b> (<i>denn, aber, und, oder, sondern</i>): ocupan la «posición 0»; el orden de la frase siguiente no cambia (verbo en 2.ª posición).<br>3. <b>Adverbios conjuntivos</b> (<i>deshalb, daher, trotzdem, dennoch, folglich, demzufolge…</i>): ocupan la posición 1 y provocan la <b>inversión</b>: el verbo va en 2.ª posición, delante del sujeto." },
                { type: "table", title: "Causa y finalidad", headers: ["Función", "Conector", "Verbo", "Ejemplo"], rows: [
                  ["causa conocida", "da", "final", "Da die Mieten steigen, ziehen viele aufs Land."],
                  ["causa (respuesta a «¿por qué?»)", "weil", "final", "Ich bleibe zu Hause, weil ich krank bin."],
                  ["causa adicional («sobre todo porque»)", "zumal", "final", "Wir bleiben, zumal es regnet."],
                  ["causa (explicación)", "denn", "posición 0 + verbo 2.º", "Ich bleibe zu Hause, denn ich bin krank."],
                  ["causa → consecuencia", "deshalb / deswegen / daher / darum", "verbo 2.º", "Ich bin krank. Deshalb bleibe ich zu Hause."],
                  ["finalidad (sujetos distintos o iguales)", "damit", "final", "Der Lehrer spricht langsam, damit alle ihn verstehen."],
                  ["finalidad (mismo sujeto)", "um … zu + infinitivo", "infinitivo al final", "Ich spare Geld, um ein Auto zu kaufen."],
                  ["medio, modo", "indem", "final", "Man spart Energie, indem man das Licht ausschaltet."]
                ] },
                { type: "table", title: "Consecuencia y concesión", headers: ["Función", "Conector", "Verbo", "Ejemplo"], rows: [
                  ["consecuencia", "sodass / so dass", "final", "Es regnete stark, sodass das Fest ausfiel."],
                  ["consecuencia con grado", "so + adj./adv. … dass", "final", "Er sprach so leise, dass ihn niemand hörte."],
                  ["consecuencia lógica", "folglich / demzufolge / infolgedessen / somit", "verbo 2.º", "Die Straße war gesperrt. Folglich mussten wir einen Umweg fahren."],
                  ["consecuencia imposible", "zu … um … zu / zu … als dass + Konj. II", "inf. / final", "Er ist zu müde, um noch zu arbeiten. / …, als dass er noch arbeiten könnte."],
                  ["concesión", "obwohl / obgleich / obschon / wenngleich / wenn auch", "final", "Obwohl er müde war, arbeitete er weiter."],
                  ["concesión", "trotzdem / dennoch / gleichwohl", "verbo 2.º", "Er war müde. Trotzdem arbeitete er weiter."],
                  ["concesión + contraste", "zwar … aber / doch", "verbo 2.º", "Er war zwar müde, aber er arbeitete weiter."],
                  ["contraste", "während / wohingegen", "final", "Ich trinke Kaffee, während mein Bruder Tee mag."]
                ], note: "<i>obgleich, obschon, wenngleich</i> pertenecen al registro escrito y formal; en el habla se usa <i>obwohl</i>. <i>sodass</i> también se escribe <i>so dass</i>." },
                { type: "text", title: "Matices que conviene dominar", html: "• <b>da</b> presenta una razón que el oyente ya conoce y suele <b>abrir la frase</b>: <i>Da du morgen früh aufstehen musst, solltest du jetzt schlafen gehen.</i> <b>weil</b> da la información nueva y responde a <i>warum?</i>.<br>• <b>zumal</b> añade un motivo <b>adicional y de peso</b>: <i>Ich möchte nicht umziehen, zumal die Wohnung so günstig ist.</i><br>• <b>damit</b> o <b>um … zu</b>: <i>um … zu</i> solo cuando el sujeto de las dos partes es el mismo. Si los sujetos son distintos, es obligatorio <i>damit</i>: <i>Ich erkläre es dir, damit du es verstehst.</i><br>• <b>sodass</b> expresa el resultado sin enfatizar; <b>so … dass</b> resalta el grado: <i>Der Film war so spannend, dass ich nicht schlafen konnte.</i><br>• <b>indem</b> indica el <b>medio</b> con el que se consigue algo: <i>Er lernt Vokabeln, indem er Karteikarten schreibt.</i> Sinónimo: <i>dadurch, dass</i>.<br>• <b>zu … als dass</b> + Konjunktiv II: algo es «demasiado … como para que …»: <i>Das Risiko ist zu groß, als dass wir es eingehen könnten.</i>" },
                { type: "examples", title: "Conectores en frases", items: [
                  { de: "<b>Da</b> die Preise ständig steigen, ziehen viele Menschen aufs Land.", es: "Como los precios suben constantemente, mucha gente se muda al campo.", note: "da en posición 1: verbo al final de la subordinada y después verbo conjugado de la principal." },
                  { de: "Ich möchte nicht umziehen, <b>zumal</b> die Wohnung so günstig ist.", es: "No quiero mudarme, sobre todo porque el piso es muy barato." },
                  { de: "Man kann viel Geld sparen, <b>indem</b> man regelmäßig die Verträge vergleicht.", es: "Se puede ahorrar mucho dinero comparando los contratos con regularidad." },
                  { de: "Der Zug fiel aus, <b>sodass</b> wir zu spät zur Besprechung kamen.", es: "El tren se canceló, de modo que llegamos tarde a la reunión." },
                  { de: "<b>Obwohl</b> es stark geregnet hat, fand das Fest statt.", es: "Aunque llovió mucho, la fiesta se celebró." },
                  { de: "Es hat stark geregnet, <b>trotzdem</b> fand das Fest statt.", es: "Llovió mucho; aun así, la fiesta se celebró.", note: "trotzdem en posición 1 → inversión: fand das Fest." },
                  { de: "Die Firma machte Verluste. <b>Folglich</b> mussten Stellen gestrichen werden.", es: "La empresa tuvo pérdidas. En consecuencia, hubo que suprimir puestos." },
                  { de: "Sie lernt Deutsch, <b>um</b> in Wien <b>zu</b> studieren.", es: "Aprende alemán para estudiar en Viena." }
                ] },
                { type: "tip", title: "Cómo no equivocarte con el verbo", html: "Antes de escribir un conector, clasifícalo con esta pregunta: <b>¿puedo poner un sujeto y un verbo justo después?</b><br>• Después de <i>weil / obwohl / da / damit / indem / sodass</i> → el verbo va <b>al final</b>.<br>• Después de <i>trotzdem / deshalb / folglich / dennoch</i> → el verbo va <b>inmediatamente después</b> del conector (<i>trotzdem arbeitete er …</i>).<br>• Después de <i>denn / aber</i> → el orden normal (sujeto + verbo).<br>Además, cuando la subordinada abre la frase, toda ella cuenta como «posición 1» y el verbo de la principal va justo detrás de la coma: <i>Obwohl er müde war, <b>arbeitete</b> er weiter.</i>" },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Trotzdem er war müde, …</i> → ✅ <i><b>Obwohl</b> er müde war, …</i> / <i>Trotzdem <b>war</b> er müde</i> es otra cosa: <i>trotzdem</i> no es una conjunción subordinante.<br>❌ <i>Deshalb ich bleibe zu Hause.</i> → ✅ <i>Deshalb <b>bleibe ich</b> zu Hause.</i><br>❌ <i>Ich lerne Deutsch, um dass ich arbeiten kann.</i> → ✅ <i>…, <b>damit</b> ich arbeiten kann</i> / <i>…, <b>um</b> zu arbeiten.</i><br>❌ <i>Er ist zu müde, um dass er arbeitet.</i> → ✅ <i>…, um zu arbeiten</i> o <i>…, als dass er arbeiten könnte</i>.<br>❌ <i>Er lernt viel, damit er besteht die Prüfung.</i> → verbo al final: <i>…, damit er die Prüfung <b>besteht</b>.</i>" }
              ],
              vocab: [
                { de: "ausfallen (fiel aus, ausgefallen)", es: "cancelarse, no tener lugar" },
                { de: "der Umweg, -e", es: "el rodeo, el desvío" },
                { de: "gesperrt", es: "cortado, cerrado" },
                { de: "der Verlust, -e", es: "la pérdida" },
                { de: "das Risiko, Risiken", es: "el riesgo" },
                { de: "eingehen (ging ein, eingegangen)", es: "asumir (un riesgo), contraer" },
                { de: "vergleichen (verglich, verglichen)", es: "comparar" },
                { de: "die Karteikarte, -n", es: "la ficha" },
                { de: "ständig", es: "constantemente" },
                { de: "günstig", es: "barato, favorable" },
                { de: "die Stelle, -n", es: "el puesto de trabajo" },
                { de: "streichen (strich, gestrichen)", es: "suprimir, tachar" }
              ],
              exercises: [
                { type: "mc", q: "„Er arbeitet viel, ___ er krank ist.“", options: ["obwohl", "trotzdem", "deshalb", "denn"], answer: 0, explain: "Concesión con verbo al final (<i>krank ist</i>): <b>obwohl</b>. <i>trotzdem</i> y <i>deshalb</i> exigirían inversión (verbo en 2.ª posición); <i>denn</i> daría una causa, no una concesión." },
                { type: "mc", q: "„Er ist krank. ___ arbeitet er.“", options: ["Trotzdem", "Obwohl", "Weil", "Damit"], answer: 0, explain: "Dos frases independientes; el verbo (<i>arbeitet</i>) está justo tras el conector: <b>Trotzdem</b> (adverbio conjuntivo)." },
                { type: "mc", q: "„Die Straße war gesperrt. ___ mussten wir einen Umweg fahren.“", options: ["Folglich", "Sodass", "Obwohl", "Zumal"], answer: 0, explain: "Consecuencia lógica y verbo en 2.ª posición (<i>mussten wir</i>): <b>folglich</b>. <i>sodass, obwohl, zumal</i> son subordinantes y llevarían el verbo al final." },
                { type: "mc", q: "„Wir bleiben zu Hause, ___ es heute sowieso regnet.“", options: ["zumal", "obwohl", "damit", "trotzdem"], answer: 0, explain: "Se añade un argumento más (además llueve): <b>zumal</b> = sobre todo porque." },
                { type: "fill", q: "Der Lehrer spricht langsam, ___ alle ihn verstehen.", answers: ["damit"], explain: "Finalidad con sujetos distintos (<i>der Lehrer / alle</i>) → <b>damit</b> + verbo al final." },
                { type: "fill", q: "Ich spare Geld, ___ ein Auto ___ kaufen.", blanks: [["um"], ["zu"]], explain: "Mismo sujeto (<i>ich</i>) → <b>um … zu</b> + infinitivo." },
                { type: "fill", q: "Er ist zu müde, ___ dass er heute noch Sport treiben könnte.", answers: ["als"], explain: "<b>zu … als dass</b> + Konjunktiv II = demasiado … como para que …" },
                { type: "order", q: "Ordena: «Como los alquileres suben constantemente, muchas personas se mudan al campo.»", words: ["Da", "die", "Mieten", "ständig", "steigen,", "ziehen", "viele", "Menschen", "aufs", "Land."], answers: ["Viele Menschen ziehen aufs Land, da die Mieten ständig steigen."], explain: "Subordinada con <i>da</i> en posición 1: verbo al final (<i>steigen</i>) y, después de la coma, verbo conjugado de la principal (<i>ziehen</i>)." },
                { type: "order", q: "Ordena: «Llovió mucho; aun así, la fiesta se celebró.»", words: ["Es", "hat", "stark", "geregnet,", "trotzdem", "fand", "das", "Fest", "statt."], answers: [], explain: "<i>trotzdem</i> en posición 1 → <b>inversión</b>: <i>fand das Fest statt</i> (verbo separable: <i>stattfinden</i>)." },
                { type: "translate", q: "Aunque estaba cansado, siguió trabajando.", answers: ["Obwohl er müde war, arbeitete er weiter.", "Obwohl er müde war, hat er weitergearbeitet.", "Obwohl er müde war, machte er weiter.", "Obgleich er müde war, arbeitete er weiter.", "Obgleich er müde war, hat er weitergearbeitet.", "Wenngleich er müde war, arbeitete er weiter.", "Er war zwar müde, arbeitete aber weiter.", "Er war müde, trotzdem arbeitete er weiter.", "Er war müde, dennoch arbeitete er weiter.", "Obwohl er müde war, hat er weiter gearbeitet.", "Obwohl er müde war, arbeitete er trotzdem weiter."], explain: "Concesión: <i>obwohl</i> (o <i>obgleich / wenngleich</i>) + verbo al final y, después, el verbo de la principal en 2.ª posición (<i>arbeitete er</i>)." },
                { type: "translate", q: "Se ahorra energía apagando la luz.", answers: ["Man spart Energie, indem man das Licht ausschaltet.", "Man spart Energie, indem man das Licht ausmacht.", "Energie spart man, indem man das Licht ausschaltet.", "Man spart Energie, indem man das Licht abschaltet.", "Man spart Energie, dadurch dass man das Licht ausschaltet.", "Man spart Energie, dadurch, dass man das Licht ausschaltet.", "Man kann Energie sparen, indem man das Licht ausschaltet.", "Energie wird gespart, indem man das Licht ausschaltet.", "Man spart Strom, indem man das Licht ausschaltet.", "Man spart Strom, indem man das Licht ausmacht."], explain: "<b>indem</b> indica el medio: <i>indem man das Licht ausschaltet</i>, con el verbo separable al final y unido (<i>ausschaltet</i>)." },
                { type: "match", q: "Une cada conector con su función.", pairs: [
                  ["da", "causa conocida por todos"],
                  ["zumal", "causa adicional («sobre todo porque»)"],
                  ["obgleich", "concesión (registro formal)"],
                  ["indem", "medio («haciendo algo»)"],
                  ["sodass", "consecuencia"],
                  ["damit", "finalidad con sujetos distintos"]
                ] }
              ]
            },
            // ===================== GRAMMAR 7: ADJEKTIVE & KOMPARATION =====================
            {
              id: "b2-1-g07",
              section: "grammar",
              title: "Adjetivos: declinación, preposiciones y comparación avanzada",
              summary: "Casos difíciles de declinación, adjetivos con preposición + caso, immer + comparativo, doppelt so … wie, möglichst y superlativos.",
              theory: [
                { type: "text", title: "Tres bloques en una lección", html: "En B2 los adjetivos plantean tres retos: (1) <b>declinarlos sin dudar</b> en los casos difíciles (<i>viele gute Freunde, alles Gute, etwas Neues</i>), (2) conocer los <b>adjetivos que exigen preposición</b> y su caso (<i>stolz auf + Akk., zufrieden mit + Dat.</i>), y (3) usar la <b>comparación avanzada</b> (<i>je … desto, immer + comparativo, doppelt so … wie</i>)." },
                { type: "table", title: "1. Terminaciones del adjetivo (repaso)", headers: ["Caso", "masculino", "femenino", "neutro", "plural"], rows: [
                  ["Nominativo", "-e / -er / -er", "-e / -e / -e", "-e / -es / -es", "-en / -en / -e"],
                  ["Acusativo", "-en / -en / -en", "-e / -e / -e", "-e / -es / -es", "-en / -en / -e"],
                  ["Dativo", "-en / -en / -em", "-en / -en / -er", "-en / -en / -em", "-en / -en / -en"],
                  ["Genitivo", "-en / -en / -en", "-en / -en / -er", "-en / -en / -en", "-en / -en / -er"]
                ], note: "En cada casilla, de izquierda a derecha: <b>después de der-Wort</b> (der, dieser, jeder…) / <b>después de ein-Wort</b> (ein, mein, kein…) / <b>sin artículo</b>. En plural, el segundo valor se aplica a <i>keine, meine…</i>. Ejemplos: <i>der gute Wein – ein guter Wein – guter Wein</i>." },
                { type: "table", title: "Casos difíciles", headers: ["Situación", "Regla", "Ejemplo"], rows: [
                  ["alle, beide, sämtliche", "el adjetivo sigue la declinación débil (-en)", "alle neuen Kollegen; beide kleinen Kinder"],
                  ["viele, wenige, einige, mehrere, ein paar, zahlreiche", "el adjetivo sigue la declinación fuerte (como sin artículo)", "viele gute Freunde; mit vielen guten Freunden; einige neue Regeln"],
                  ["números cardinales", "declinación fuerte", "zwei kleine Kinder; die zwei kleinen Kinder"],
                  ["alles, nichts, etwas, viel, wenig + adjetivo", "adjetivo sustantivado: mayúscula y terminación -e / -es", "alles Gute; nichts Besonderes; etwas Neues; viel Interessantes"],
                  ["adjetivos sustantivados", "se declinan como adjetivos", "der Deutsche / ein Deutscher; die Angestellte; die Angestellten"],
                  ["dos adjetivos seguidos", "ambos con la misma terminación", "ein großer, schöner Garten"],
                  ["adjetivos en -el, -er, -en y hoch", "pierden la -e al declinarse", "ein dunkles Zimmer; ein teures Auto; ein hohes Haus"]
                ] },
                { type: "table", title: "2. Adjetivos con preposición y caso", headers: ["Adjetivo + preposición", "Caso", "Ejemplo"], rows: [
                  ["stolz auf", "Akk.", "Sie ist stolz auf ihre Tochter."],
                  ["zufrieden mit", "Dat.", "Wir sind mit dem Ergebnis zufrieden."],
                  ["abhängig von", "Dat.", "Der Preis ist von der Nachfrage abhängig."],
                  ["verantwortlich für", "Akk.", "Er ist für das Projekt verantwortlich."],
                  ["interessiert an", "Dat.", "Ich bin an dieser Stelle interessiert."],
                  ["überzeugt von", "Dat.", "Sie ist von ihrer Idee überzeugt."],
                  ["neugierig auf", "Akk.", "Wir sind neugierig auf die Ergebnisse."],
                  ["angewiesen auf", "Akk.", "Viele sind auf öffentliche Verkehrsmittel angewiesen."],
                  ["gewöhnt an", "Akk.", "Er ist an die Kälte gewöhnt."],
                  ["enttäuscht von / über", "Dat. / Akk.", "Ich bin von ihm / über sein Verhalten enttäuscht."],
                  ["typisch für", "Akk.", "Das ist typisch für diese Region."],
                  ["beliebt bei", "Dat.", "Das Café ist bei Studenten beliebt."],
                  ["fähig zu", "Dat.", "Sie ist zu großen Leistungen fähig."],
                  ["zuständig für", "Akk.", "Wer ist für die Reklamationen zuständig?"]
                ], note: "Con una oración subordinada o un infinitivo se usa <b>da(r)- + preposición</b>: <i>Ich bin <b>stolz darauf</b>, dass du es geschafft hast.</i> / <i>Wir sind <b>darauf angewiesen</b>, pünktlich zu sein.</i>" },
                { type: "table", title: "3. Comparación avanzada", headers: ["Estructura", "Ejemplo", "Español"], rows: [
                  ["je + comparativo …, desto / umso + comparativo", "Je länger ich hier wohne, desto wohler fühle ich mich.", "cuanto más tiempo vivo aquí, mejor me siento"],
                  ["immer + comparativo", "Immer mehr Menschen arbeiten im Homeoffice.", "cada vez más personas…"],
                  ["so + positivo + wie", "Sie ist so groß wie ihr Bruder.", "tan … como"],
                  ["doppelt / halb / dreimal so + positivo + wie", "Seine Wohnung ist doppelt so groß wie meine.", "el doble de grande que"],
                  ["comparativo + als", "Das Auto ist um 2 000 Euro teurer als das andere.", "más … que (con diferencia: um + cantidad)"],
                  ["möglichst + positivo", "Bitte antworten Sie möglichst schnell.", "lo más rápido posible (= so schnell wie möglich)"],
                  ["am + superlativo (predicado) / der + superlativo", "Er ist am schnellsten. / Er ist der schnellste Läufer.", "el más rápido"],
                  ["comparativo absoluto", "eine ältere Dame; ein längerer Aufenthalt", "una señora mayor; una estancia bastante larga"]
                ], note: "<i>je … desto</i>: la parte con <i>je</i> es una subordinada (verbo al final) y la parte con <i>desto / umso</i> es la principal (el verbo va justo después del comparativo): <i>Je mehr du übst, desto besser <b>sprichst</b> du.</i>" },
                { type: "examples", title: "Ejemplos", items: [
                  { de: "Er hat <b>viele gute</b> Freunde.", es: "Tiene muchos buenos amigos.", note: "viele → declinación fuerte: gute." },
                  { de: "Ich wünsche dir <b>alles Gute</b>!", es: "¡Te deseo todo lo mejor!" },
                  { de: "Hast du <b>etwas Interessantes</b> gelesen?", es: "¿Has leído algo interesante?" },
                  { de: "Wir sind <b>auf</b> die Hilfe der Nachbarn <b>angewiesen</b>.", es: "Dependemos de la ayuda de los vecinos." },
                  { de: "Sie ist <b>zu</b> großen Leistungen <b>fähig</b>.", es: "Es capaz de grandes logros." },
                  { de: "<b>Je früher</b> du anfängst, <b>desto weniger</b> Stress hast du.", es: "Cuanto antes empieces, menos estrés tendrás." },
                  { de: "<b>Immer mehr</b> Menschen kaufen online ein.", es: "Cada vez más personas compran por internet." },
                  { de: "Die Mieten sind <b>doppelt so hoch wie</b> vor zehn Jahren.", es: "Los alquileres son el doble de altos que hace diez años." }
                ] },
                { type: "tip", title: "Cómo recordar las preposiciones", html: "Aprende el adjetivo <b>junto con su preposición y su caso</b> en una frase corta y con sentido, no por separado: <i>stolz auf mein Land, zufrieden mit meiner Arbeit, abhängig vom Wetter</i>. Muchas coinciden con el verbo del mismo campo (<i>sich freuen auf → gespannt auf</i>, <i>sich interessieren für → interessiert an</i>); pero <b>no coinciden con el español</b>, por eso conviene practicar con ejemplos propios." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>viele gut Freunde</i> / <i>viele guten Freunde</i> → ✅ <i>viele <b>gute</b> Freunde</i> (nominativo y acusativo plural, declinación fuerte).<br>❌ <i>alles gut</i> → ✅ <i>alles <b>Gute</b></i> (sustantivado, mayúscula).<br>❌ <i>stolz über</i> / <i>stolz von</i> → ✅ <i>stolz <b>auf</b> + Akk.</i><br>❌ <i>Er ist so groß als sein Bruder.</i> → ✅ <i>so groß <b>wie</b></i> (igualdad = wie; desigualdad = als).<br>❌ <i>desto besser ich spreche</i> → el verbo va justo después del comparativo: <i>desto besser <b>spreche ich</b></i>." }
              ],
              vocab: [
                { de: "die Nachfrage", es: "la demanda" },
                { de: "die Leistung, -en", es: "el logro, el rendimiento" },
                { de: "die Reklamation, -en", es: "la reclamación" },
                { de: "gespannt auf + A", es: "con curiosidad por, expectante" },
                { de: "das Verkehrsmittel, -", es: "el medio de transporte" },
                { de: "das Verhalten", es: "el comportamiento" },
                { de: "gewöhnt an + A", es: "acostumbrado a" },
                { de: "die Region, -en", es: "la región" },
                { de: "beliebt", es: "popular, querido" },
                { de: "möglichst", es: "lo más … posible" },
                { de: "doppelt so …", es: "el doble de …" },
                { de: "umso", es: "tanto más, más (en je … umso)" }
              ],
              exercises: [
                { type: "fill", q: "Wir haben mehrere ___ (neu) Kollegen bekommen.", answers: ["neue"], explain: "Tras <i>mehrere</i> la declinación es fuerte: acusativo plural → <b>neue</b>." },
                { type: "fill", q: "Alle ___ (neu) Kollegen sind sehr nett.", answers: ["neuen"], explain: "Tras <i>alle</i> la declinación es débil: plural → <b>-en</b>." },
                { type: "fill", q: "Er hat viele ___ (gut) Freunde.", answers: ["gute"], explain: "Tras <i>viele</i> la declinación es fuerte; en acusativo plural la terminación es <b>-e</b>: <i>viele gute Freunde</i>.", hint: "Piensa en la terminación del plural sin artículo en acusativo." },
                { type: "fill", q: "Ich wünsche dir alles ___ (gut)!", answers: ["Gute"], explain: "Adjetivo sustantivado tras <i>alles</i>: mayúscula y terminación <b>-e</b>: <i>alles Gute</i>." },
                { type: "fill", q: "Hast du etwas ___ (interessant) gelesen?", answers: ["Interessantes"], explain: "<i>etwas / nichts / viel</i> + adjetivo sustantivado → terminación <b>-es</b> y mayúscula: <i>etwas Interessantes</i>." },
                { type: "mc", q: "„Er ist stolz ___ seine Tochter.“", options: ["auf", "an", "über", "von"], answer: 0, explain: "<b>stolz auf + Akk.</b>: <i>Er ist stolz auf seine Tochter.</i>" },
                { type: "mc", q: "„Sie ist verantwortlich ___ das Projekt.“", options: ["für", "von", "bei", "zu"], answer: 0, explain: "<b>verantwortlich für + Akk.</b>" },
                { type: "fill", q: "Je länger ich hier wohne, ___ wohler fühle ich mich.", answers: ["desto", "umso"], explain: "<b>je + comparativo …, desto / umso + comparativo</b>. Fíjate en el verbo: <i>desto wohler fühle ich mich</i> (verbo en 2.ª posición tras el comparativo)." },
                { type: "translate", q: "Cada vez más gente trabaja desde casa.", answers: ["Immer mehr Menschen arbeiten von zu Hause aus.", "Immer mehr Leute arbeiten von zu Hause aus.", "Immer mehr Menschen arbeiten im Homeoffice.", "Immer mehr Leute arbeiten im Homeoffice.", "Immer mehr Menschen arbeiten zu Hause.", "Immer mehr Leute arbeiten zu Hause.", "Immer mehr Menschen arbeiten von zuhause aus.", "Immer mehr Menschen arbeiten von zu Hause."], explain: "<b>immer + comparativo</b> = cada vez más: <i>immer mehr</i>." },
                { type: "translate", q: "Su piso es el doble de grande que el mío.", answers: ["Seine Wohnung ist doppelt so groß wie meine.", "Ihre Wohnung ist doppelt so groß wie meine.", "Seine Wohnung ist doppelt so groß wie mein Apartment.", "Seine Wohnung ist zweimal so groß wie meine.", "Ihre Wohnung ist zweimal so groß wie meine.", "Seine Wohnung ist doppelt so groß wie meine Wohnung.", "Ihre Wohnung ist doppelt so groß wie meine Wohnung.", "Seine Wohnung ist doppelt so groß wie die meine.", "Seine Wohnung ist doppelt so groß wie meine eigene.", "Ihre Wohnung ist doppelt so groß wie die meine."], explain: "<b>doppelt so … wie</b> = el doble de … que. Igualdad y proporción se construyen con <i>wie</i>, no con <i>als</i>." },
                { type: "order", q: "Ordena: «Cuanto antes empieces, menos estrés tendrás.»", words: ["Je", "früher", "du", "anfängst,", "desto", "weniger", "Stress", "hast", "du."], answers: ["Je früher du anfängst, umso weniger Stress hast du."], explain: "Subordinada con <i>je</i> (verbo al final) + principal con <i>desto / umso</i>: el verbo conjugado va tras el comparativo + sustantivo." },
                { type: "match", q: "Une cada adjetivo con su preposición y su caso.", pairs: [
                  ["stolz", "auf + Akk."],
                  ["zufrieden", "mit + Dat."],
                  ["verantwortlich", "für + Akk."],
                  ["abhängig", "von + Dat."],
                  ["gewöhnt", "an + Akk."]
                ] }
              ]
            },
            // ===================== READING 1 =====================
            {
              id: "b2-1-r01",
              section: "reading",
              title: "Reportaje: Fachkräfte aus dem Ausland",
              summary: "Un reportaje sobre mano de obra cualificada y migración, con preguntas de opción múltiple y de verdadero/falso como en las pruebas de lectura de B2.",
              theory: [
                { type: "text", title: "Estrategia para reportajes en B2", html: "Los textos de B2 son más largos y densos: periodistas, citas de expertos, cifras y opiniones contrapuestas. Para no perderte:<br>1. Lee el <b>título y la entradilla</b>: anticipan la tesis.<br>2. Distingue <b>hechos</b> (cifras, fechas) de <b>opiniones</b> (citas, <i>nach Ansicht von…, laut…</i>). Las preguntas de B2 suelen preguntar «¿quién piensa qué?».<br>3. Marca <b>conectores</b> que cambian el sentido: <i>jedoch, dennoch, obwohl, zwar … aber, während</i>.<br>4. Las respuestas correctas usan <b>paráfrasis y nominalización</b>: <i>weil es zu wenig Bewerber gibt</i> → <i>aufgrund des Bewerbermangels</i>.<br>5. Si dos opciones parecen válidas, comprueba cuál es <b>completa</b> y cuál solo recoge una parte del texto." },
                { type: "tip", title: "Vocabulario de actualidad", html: "En artículos sobre trabajo y migración se repiten: <i>der Fachkräftemangel, die Einwanderung, die Anerkennung von Abschlüssen, die Integration, die Bürokratie, der Arbeitsmarkt</i>. Aprenderlos juntos te ahorra tiempo en el examen y en la expresión escrita." },
                { type: "reading", title: "Gesucht: Fachkräfte – und die Hürden auf dem Weg", de: "In deutschen Krankenhäusern, Handwerksbetrieben und IT-Firmen fehlen Zehntausende Fachkräfte. Nach Schätzungen von Wirtschaftsverbänden bleiben bundesweit mehr als eine Million Stellen unbesetzt, sodass viele Betriebe Aufträge ablehnen müssen. Die Politik hat deshalb die Regeln für die Einwanderung gelockert: Wer einen anerkannten Abschluss und ein Jobangebot vorweisen kann, erhält schneller ein Visum als früher.\n\nIn der Praxis aber sieht es oft anders aus. Die Krankenpflegerin Marta Ruiz, die vor zwei Jahren aus Spanien nach Hamburg kam, musste fast ein Jahr warten, bis ihr Diplom anerkannt wurde. „Die Unterlagen mussten übersetzt und beglaubigt werden, und jede Behörde wollte ein anderes Formular“, erzählt sie. Während sie auf die Genehmigung wartete, arbeitete sie als Aushilfe in einem Pflegeheim – deutlich unter ihrer Qualifikation.\n\nExperten betonen, dass nicht nur die Verfahren schneller werden müssen. „Wer Fachkräfte gewinnen will, muss auch dafür sorgen, dass sie bleiben“, sagt die Arbeitsmarktforscherin Dr. Eva Lindner. Dazu gehörten bezahlbarer Wohnraum, Sprachkurse am Arbeitsplatz und ein Umfeld, in dem sich Zugewanderte willkommen fühlen. Zwar entscheiden sich viele zunächst wegen des Gehalts für Deutschland, doch ob sie langfristig bleiben, hänge vor allem vom Betriebsklima und von den Perspektiven der Familie ab.\n\nMarta Ruiz hat sich entschieden zu bleiben, obwohl ihr die ersten Monate schwerfielen. Ihre Stationsleiterin hat ihr einen Deutschkurs bezahlt und einen festen Ansprechpartner zur Seite gestellt. „Ohne diese Unterstützung wäre ich wahrscheinlich längst zurückgegangen“, sagt sie.", es: "Se busca mano de obra cualificada, y los obstáculos del camino\n\nEn los hospitales, talleres artesanales y empresas informáticas alemanas faltan decenas de miles de profesionales. Según las estimaciones de las asociaciones empresariales, en todo el país quedan sin cubrir más de un millón de puestos, de modo que muchas empresas tienen que rechazar encargos. Por eso la política ha flexibilizado las normas de inmigración: quien pueda presentar un título reconocido y una oferta de empleo obtiene el visado más rápido que antes.\n\nEn la práctica, sin embargo, la realidad suele ser distinta. La enfermera Marta Ruiz, que llegó de España a Hamburgo hace dos años, tuvo que esperar casi un año hasta que se le reconoció su título. «Los documentos tuvieron que traducirse y legalizarse, y cada administración quería un formulario distinto», cuenta. Mientras esperaba la autorización, trabajó como auxiliar en una residencia de ancianos, muy por debajo de su cualificación.\n\nLos expertos subrayan que no solo deben agilizarse los trámites. «Quien quiera atraer profesionales debe procurar también que se queden», dice la investigadora del mercado laboral Dra. Eva Lindner. Para ello hacen falta vivienda asequible, cursos de idioma en el lugar de trabajo y un entorno en el que los recién llegados se sientan bienvenidos. Es cierto que muchos se deciden por Alemania al principio por el sueldo, pero que se queden a largo plazo depende sobre todo del ambiente en la empresa y de las perspectivas de la familia.\n\nMarta Ruiz ha decidido quedarse, aunque los primeros meses se le hicieron difíciles. Su jefa de planta le pagó un curso de alemán y le asignó una persona de contacto fija. «Sin ese apoyo probablemente ya habría vuelto hace tiempo», dice." }
              ],
              vocab: [
                { de: "die Fachkraft, ¨-e", es: "el / la profesional cualificado/a" },
                { de: "die Hürde, -n", es: "el obstáculo" },
                { de: "lockern", es: "flexibilizar, relajar" },
                { de: "vorweisen (wies vor, vorgewiesen)", es: "presentar, poder demostrar" },
                { de: "beglaubigen", es: "legalizar, autenticar" },
                { de: "die Behörde, -n", es: "la administración, el organismo público" },
                { de: "die Genehmigung, -en", es: "la autorización" },
                { de: "die Aushilfe, -n", es: "el / la auxiliar, trabajo temporal" },
                { de: "bezahlbar", es: "asequible" },
                { de: "das Betriebsklima", es: "el ambiente de trabajo" },
                { de: "der Ansprechpartner, -", es: "la persona de contacto" },
                { de: "unbesetzt", es: "sin cubrir (un puesto)" }
              ],
              exercises: [
                { type: "mc", q: "Worum geht es in dem Text hauptsächlich?", options: ["Um die Schwierigkeiten und Bedingungen bei der Gewinnung ausländischer Fachkräfte.", "Um die Gehälter in deutschen Krankenhäusern.", "Um die Abschaffung des Visums für Fachkräfte.", "Um die Geschichte der spanischen Einwanderung in Deutschland."], answer: 0, explain: "El texto trata de la falta de profesionales, la burocracia (caso de Marta) y de lo que hace falta para que se queden." },
                { type: "mc", q: "Viele Betriebe müssen Aufträge ablehnen, weil …", options: ["sie nicht genug Personal haben.", "sie zu wenig Geld für Maschinen haben.", "die Politik Aufträge verbietet.", "die Kunden ausländische Firmen bevorzugen."], answer: 0, explain: "«Mehr als eine Million Stellen bleiben unbesetzt, sodass viele Betriebe Aufträge ablehnen müssen»: causa = falta de personal." },
                { type: "mc", q: "Was hat die Politik getan?", options: ["Sie hat die Einwanderungsregeln erleichtert.", "Sie hat die Anerkennung von Abschlüssen abgeschafft.", "Sie hat die Gehälter erhöht.", "Sie hat Sprachkurse zur Pflicht gemacht."], answer: 0, explain: "«Die Politik hat … die Regeln für die Einwanderung gelockert» = <i>erleichtert</i>." },
                { type: "mc", q: "Marta Ruiz musste lange warten, weil …", options: ["ihr Diplom übersetzt, beglaubigt und anerkannt werden musste.", "sie kein Jobangebot hatte.", "sie kein Deutsch sprach.", "ihr Krankenhaus kein Visum beantragt hatte."], answer: 0, explain: "Cuenta que los documentos tuvieron que traducirse y legalizarse y cada administración pedía un formulario distinto." },
                { type: "mc", q: "Dr. Lindner meint, dass …", options: ["Fachkräfte nur durch gute Rahmenbedingungen langfristig bleiben.", "das Gehalt allein den Ausschlag für ein langes Bleiben gibt.", "Zugewanderte keine Sprachkurse brauchen.", "der Wohnungsmarkt keine Rolle spielt."], answer: 0, explain: "Vivienda, cursos, ambiente y familia deciden si se quedan. El sueldo solo explica la decisión inicial." },
                { type: "tf", q: "Marta Ruiz arbeitete während der Wartezeit in ihrem Beruf als Krankenpflegerin.", answer: false, explain: "Falso: trabajó como auxiliar en una residencia, «deutlich unter ihrer Qualifikation»." },
                { type: "tf", q: "Marta Ruiz wäre ohne die Hilfe ihrer Vorgesetzten vermutlich nicht in Deutschland geblieben.", answer: true, explain: "Verdadero: «Ohne diese Unterstützung wäre ich wahrscheinlich längst zurückgegangen» (Konjunktiv II irreal)." },
                { type: "mc", q: "„Zwar entscheiden sich viele wegen des Gehalts für Deutschland, doch …“ – Was drückt dieser Satz aus?", options: ["Ein Gegensatz: Das Gehalt lockt, aber andere Faktoren entscheiden über das Bleiben.", "Eine Ursache: Das Gehalt ist der einzige Grund.", "Eine Folge: Wegen des Gehalts bleiben alle.", "Eine Bedingung: Wenn das Gehalt hoch ist, kommen alle."], answer: 0, explain: "<i>zwar … doch</i> expresa concesión + contraste." },
                { type: "mc", q: "Welche Formulierung ist eine Nominalisierung von „weil es zu wenig Bewerber gibt“?", options: ["aufgrund des Bewerbermangels", "obwohl es keine Bewerber gibt", "damit es mehr Bewerber gibt", "indem man Bewerber sucht"], answer: 0, explain: "La causa con <i>weil</i> se convierte en grupo nominal con <i>aufgrund + Genitiv</i>: <i>aufgrund des Bewerbermangels</i>." },
                { type: "match", q: "Une cada palabra del texto con su significado.", pairs: [
                  ["die Hürde", "el obstáculo"],
                  ["beglaubigen", "legalizar, autenticar"],
                  ["die Behörde", "la administración pública"],
                  ["bezahlbar", "asequible"],
                  ["der Ansprechpartner", "la persona de contacto"],
                  ["lockern", "flexibilizar"]
                ] }
              ]
            },
            // ===================== READING 2 =====================
            {
              id: "b2-1-r02",
              section: "reading",
              title: "Opinión y análisis: la IA en las aulas",
              summary: "Un texto argumentativo sobre inteligencia artificial en la escuela con ejercicios «richtig / falsch / steht nicht im Text» y de comprensión de posturas.",
              theory: [
                { type: "text", title: "Estrategia: «richtig, falsch, steht nicht im Text»", html: "En esta tarea tienes que decidir si una afirmación es <b>verdadera</b>, <b>falsa</b> o si el texto <b>no dice nada</b> sobre ella.<br>• <b>richtig</b>: el texto lo dice, normalmente con otras palabras.<br>• <b>falsch</b>: el texto dice <b>lo contrario</b> o cambia un dato (cifra, persona, tiempo).<br>• <b>steht nicht im Text</b>: el tema aparece, pero <b>no hay información</b> para confirmarlo ni negarlo. No uses tu conocimiento del mundo: solo cuenta lo que dice el texto.<br>Trampas frecuentes: palabras absolutas (<i>alle, nie, immer, nur</i>), comparaciones inventadas y cifras alteradas." },
                { type: "tip", title: "Postura del autor", html: "Fíjate en <b>cómo</b> escribe el autor: los adverbios modales (<i>leider, glücklicherweise, zweifellos</i>), los verbos de opinión (<i>halte für, bezweifle, plädiere für</i>) y las preguntas retóricas. Te indican si está <b>a favor, en contra o matizando</b>." },
                { type: "reading", title: "Künstliche Intelligenz im Klassenzimmer: Chance oder Gefahr?", de: "Seit Chatprogramme in Sekunden Aufsätze schreiben und Matheaufgaben lösen können, streiten Lehrkräfte, Eltern und Bildungspolitiker darüber, wie Schulen damit umgehen sollen. Während einige Bundesländer den Einsatz solcher Programme im Unterricht zunächst einschränken wollten, ermutigen andere die Schulen ausdrücklich, sie auszuprobieren.\n\nDie Befürworter weisen darauf hin, dass sich die Arbeitswelt längst verändert hat. Wer später im Beruf mit künstlicher Intelligenz arbeiten werde, müsse schon in der Schule lernen, deren Ergebnisse kritisch zu prüfen. Außerdem könnten die Programme Schülerinnen und Schüler individuell fördern: Sie erklären einen Stoff so oft, bis er verstanden wird, und das ohne Ungeduld.\n\nDie Kritiker halten dagegen, dass genau darin die Gefahr liege. Wenn Texte automatisch entstehen, würden grundlegende Fähigkeiten wie Argumentieren und eigenständiges Formulieren verkümmern. Hinzu komme, dass die Programme gelegentlich falsche Informationen erfinden, die überzeugend klingen. „Wer sich nicht auskennt, kann solche Fehler gar nicht erkennen“, warnt der Lehrer Jonas Becker.\n\nEinig sind sich beide Seiten in einem Punkt: Die Schulen brauchen klare Regeln und gut ausgebildete Lehrkräfte. Bisher wurde nur ein kleiner Teil des Kollegiums fortgebildet. Manche Schulen lassen Hausaufgaben deshalb wieder im Klassenzimmer schreiben, andere bewerten künftig stärker mündliche Leistungen. Ob sich das Lernen dadurch wirklich verbessert, ist wissenschaftlich noch nicht geklärt.", es: "Inteligencia artificial en el aula: ¿oportunidad o peligro?\n\nDesde que los programas de chat pueden escribir redacciones y resolver problemas de matemáticas en segundos, profesores, padres y políticos de educación discuten cómo deben actuar los colegios. Mientras algunas comunidades federadas querían limitar al principio el uso de estos programas en clase, otras animan expresamente a los centros a probarlos.\n\nLos partidarios señalan que el mundo laboral ya ha cambiado hace tiempo. Quien vaya a trabajar después con inteligencia artificial debe aprender ya en el colegio a revisar críticamente sus resultados. Además, los programas podrían apoyar de forma individual a los alumnos: explican una materia tantas veces como haga falta hasta que se entienda, y sin impaciencia.\n\nLos críticos replican que justo ahí está el peligro. Si los textos surgen automáticamente, capacidades básicas como argumentar y formular por uno mismo se atrofiarían. A ello se añade que los programas a veces inventan información falsa que suena convincente. «Quien no domina el tema no puede reconocer esos errores», advierte el profesor Jonas Becker.\n\nAmbos bandos coinciden en un punto: los colegios necesitan normas claras y profesores bien formados. Hasta ahora solo se ha formado a una pequeña parte del claustro. Por eso algunos colegios vuelven a hacer que los deberes se escriban en el aula, y otros valorarán más los resultados orales. Si con ello el aprendizaje mejora realmente, todavía no está demostrado científicamente." }
              ],
              vocab: [
                { de: "die Künstliche Intelligenz (KI)", es: "la inteligencia artificial (IA)" },
                { de: "umgehen mit + D", es: "manejar, tratar con" },
                { de: "der Befürworter, -", es: "el partidario, el defensor" },
                { de: "der Kritiker, -", es: "el crítico" },
                { de: "prüfen", es: "comprobar, examinar" },
                { de: "fördern", es: "apoyar, fomentar" },
                { de: "verkümmern", es: "atrofiarse, languidecer" },
                { de: "erfinden (erfand, erfunden)", es: "inventar" },
                { de: "sich auskennen (kannte sich aus, sich ausgekannt)", es: "dominar un tema, estar al tanto" },
                { de: "das Kollegium, Kollegien", es: "el claustro de profesores" },
                { de: "fortbilden", es: "dar formación continua" },
                { de: "bewerten", es: "valorar, calificar" }
              ],
              exercises: [
                { type: "mc", q: "Alle Bundesländer wollten den Einsatz von KI im Unterricht zunächst einschränken.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 1, explain: "Falso: «<b>einige</b> Bundesländer … zunächst einschränken, andere ermutigen die Schulen ausdrücklich…». <i>Alle</i> exagera." },
                { type: "mc", q: "Die Befürworter finden, dass Schüler lernen sollen, Ergebnisse von KI kritisch zu prüfen.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 0, explain: "Verdadero: «müsse schon in der Schule lernen, deren Ergebnisse kritisch zu prüfen»." },
                { type: "mc", q: "KI-Programme werden von allen Schülern täglich für Hausaufgaben benutzt.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 2, explain: "El texto no ofrece ninguna cifra sobre el uso diario. Es el caso típico de «steht nicht im Text»." },
                { type: "mc", q: "Nach Meinung der Kritiker können KI-Programme falsche Informationen erzeugen.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 0, explain: "Verdadero: «gelegentlich falsche Informationen erfinden, die überzeugend klingen»." },
                { type: "mc", q: "Die meisten Lehrkräfte haben bereits eine Fortbildung zum Thema KI besucht.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 1, explain: "Falso: «Bisher wurde nur ein kleiner Teil des Kollegiums fortgebildet»." },
                { type: "mc", q: "Wissenschaftlich ist bewiesen, dass die neuen Regeln das Lernen verbessern.", options: ["richtig", "falsch", "steht nicht im Text"], answer: 1, explain: "Falso: «ist wissenschaftlich noch nicht geklärt» = todavía no demostrado." },
                { type: "mc", q: "Welche Position vertritt der Autor des Textes?", options: ["Er stellt beide Standpunkte dar und bleibt neutral.", "Er lehnt KI in der Schule entschieden ab.", "Er fordert, KI sofort überall einzuführen.", "Er hält Hausaufgaben für überflüssig."], answer: 0, explain: "Es un texto equilibrado: presenta argumentos a favor y en contra sin tomar partido." },
                { type: "mc", q: "„Hinzu komme, dass …“ leitet im Text ein …", options: ["zusätzliches Argument ein.", "Gegenbeispiel ein.", "Fazit ein.", "Zitat des Lehrers Becker ein."], answer: 0, explain: "<i>Hinzu kommt, dass …</i> = «a esto se añade que…»: aporta un argumento adicional. Aquí aparece en <b>Konjunktiv I</b> (<i>komme</i>) por ser discurso indirecto." },
                { type: "tf", q: "Beide Seiten sind sich einig, dass es klare Regeln braucht.", answer: true, explain: "Verdadero: «Einig sind sich beide Seiten in einem Punkt: Die Schulen brauchen klare Regeln…»" },
                { type: "match", q: "Une cada palabra con su significado.", pairs: [
                  ["der Befürworter", "el partidario"],
                  ["verkümmern", "atrofiarse"],
                  ["fördern", "apoyar, fomentar"],
                  ["das Kollegium", "el claustro de profesores"],
                  ["erfinden", "inventar"],
                  ["bewerten", "valorar, calificar"]
                ] }
              ]
            },
            // ===================== LISTENING 1 =====================
            {
              id: "b2-1-l01",
              section: "listening",
              title: "Entrevista de radio: dormir mejor",
              summary: "Una entrevista radiofónica con una investigadora del sueño: opción múltiple y verdadero/falso con paráfrasis, como en las pruebas de comprensión auditiva de B2.",
              theory: [
                { type: "text", title: "Estrategia para entrevistas y conversaciones largas", html: "En B2 escucharás entrevistas de radio con un experto. Normalmente lo oyes <b>una o dos veces</b>.<br>1. Antes de escuchar, lee las preguntas y subraya palabras clave; imagina <b>sinónimos</b>.<br>2. La entrevistadora suele <b>resumir o reformular</b>; lo que importa es la respuesta del experto.<br>3. Atención a los <b>conectores de matiz</b>: <i>allerdings, jedoch, dagegen, im Gegenteil, zumindest</i>. Una respuesta puede empezar con «sí…» y acabar diciendo «no».<br>4. Anota cifras y comparaciones: <i>doppelt so viele, rund ein Drittel, mindestens sieben Stunden</i>.<br>5. Los distractores repiten palabras del audio pero cambian la idea (por ejemplo, <i>nie</i> en lugar de <i>selten</i>)." },
                { type: "audio", title: "Radiosendung „Gesundheit aktuell“: Warum wir schlecht schlafen", lines: [
                  { s: "Moderator", de: "Willkommen bei „Gesundheit aktuell“. Wir sprechen heute über ein Thema, das fast jeden betrifft: den Schlaf. Bei mir im Studio ist die Schlafforscherin Dr. Annika Roth. Frau Roth, Umfragen zufolge schläft rund ein Drittel der Deutschen schlecht. Woran liegt das?" },
                  { s: "Dr. Roth", de: "Das hat mehrere Gründe. Der wichtigste ist der Stress, gefolgt vom Bildschirm vor dem Einschlafen. Das blaue Licht von Handys und Tablets signalisiert dem Gehirn, dass es noch Tag ist, und bremst die Ausschüttung des Schlafhormons Melatonin." },
                  { s: "Moderator", de: "Dann ist es also keine Lösung, abends noch schnell die Nachrichten zu lesen?" },
                  { s: "Dr. Roth", de: "Im Gegenteil. Ich empfehle, mindestens eine Stunde vor dem Zubettgehen auf Bildschirme zu verzichten. Wer das nicht schafft, sollte zumindest die Helligkeit reduzieren und den Nachtmodus einschalten." },
                  { s: "Moderator", de: "Wie viel Schlaf braucht ein Erwachsener eigentlich?" },
                  { s: "Dr. Roth", de: "Im Durchschnitt sieben bis acht Stunden, allerdings gibt es große individuelle Unterschiede. Entscheidend ist weniger die Zahl der Stunden als die Frage, ob man sich tagsüber erholt fühlt. Wer morgens ausgeruht aufwacht und tagsüber leistungsfähig ist, schläft vermutlich genug." },
                  { s: "Moderator", de: "Viele Hörer fragen, ob man Schlaf am Wochenende nachholen kann." },
                  { s: "Dr. Roth", de: "Nur begrenzt. Wenn man unter der Woche ständig zu wenig schläft und am Wochenende lange liegen bleibt, gerät die innere Uhr durcheinander. Wirklich hilfreich ist ein regelmäßiger Rhythmus, auch am Sonntag." },
                  { s: "Moderator", de: "Was raten Sie Menschen, die nachts wach liegen und grübeln?" },
                  { s: "Dr. Roth", de: "Auf keinen Fall ständig auf die Uhr schauen, das erhöht den Druck. Besser ist es, aufzustehen, etwas Ruhiges zu tun, zum Beispiel ein paar Seiten zu lesen, und erst wieder ins Bett zu gehen, wenn man müde ist. Hält das Problem länger als einen Monat an, sollte man ärztlichen Rat einholen." },
                  { s: "Moderator", de: "Vielen Dank, Frau Roth, und Ihnen allen eine gute Nacht!" }
                ], es: "Moderador: Bienvenidos a «Salud actual». Hoy hablamos de un tema que afecta a casi todos: el sueño. Conmigo en el estudio está la investigadora del sueño Dra. Annika Roth. Señora Roth, según las encuestas, alrededor de un tercio de los alemanes duerme mal. ¿A qué se debe?\nDra. Roth: Hay varias razones. La más importante es el estrés, seguido de la pantalla antes de dormir. La luz azul de móviles y tabletas le indica al cerebro que todavía es de día y frena la liberación de la hormona del sueño, la melatonina.\nModerador: ¿Entonces no es una solución leer las noticias rápidamente por la noche?\nDra. Roth: Al contrario. Recomiendo prescindir de las pantallas al menos una hora antes de acostarse. Quien no lo consiga, debería al menos reducir el brillo y activar el modo nocturno.\nModerador: ¿Cuánto sueño necesita un adulto en realidad?\nDra. Roth: De media, de siete a ocho horas, aunque hay grandes diferencias individuales. Lo decisivo no es tanto el número de horas como si uno se siente descansado durante el día. Quien se despierta descansado por la mañana y rinde durante el día probablemente duerme lo suficiente.\nModerador: Muchos oyentes preguntan si se puede recuperar sueño el fin de semana.\nDra. Roth: Solo de forma limitada. Si entre semana se duerme constantemente poco y el fin de semana se queda uno mucho tiempo en la cama, el reloj interno se desajusta. Lo realmente útil es un ritmo regular, también el domingo.\nModerador: ¿Qué aconseja a quienes se quedan despiertos por la noche dándole vueltas a las cosas?\nDra. Roth: En ningún caso mirar constantemente el reloj, eso aumenta la presión. Es mejor levantarse, hacer algo tranquilo, por ejemplo leer unas páginas, y volver a la cama solo cuando uno tenga sueño. Si el problema dura más de un mes, conviene consultar al médico.\nModerador: Muchas gracias, señora Roth, ¡y a todos ustedes, buenas noches!" }
              ],
              vocab: [
                { de: "der Schlaf", es: "el sueño" },
                { de: "betreffen (betraf, betroffen)", es: "afectar, concernir" },
                { de: "das Einschlafen", es: "el quedarse dormido" },
                { de: "bremsen", es: "frenar" },
                { de: "die Ausschüttung", es: "la liberación (de hormonas)" },
                { de: "verzichten auf + A", es: "renunciar a, prescindir de" },
                { de: "leistungsfähig", es: "con capacidad de rendimiento" },
                { de: "nachholen", es: "recuperar (lo perdido)" },
                { de: "die innere Uhr", es: "el reloj biológico" },
                { de: "durcheinandergeraten", es: "desajustarse, desordenarse" },
                { de: "grübeln", es: "darle vueltas a algo, cavilar" },
                { de: "ärztlichen Rat einholen", es: "consultar a un médico" }
              ],
              exercises: [
                { type: "mc", q: "Wie viele Deutsche schlafen laut Umfragen schlecht?", audio: "Umfragen zufolge schläft rund ein Drittel der Deutschen schlecht.", options: ["etwa ein Drittel", "etwa die Hälfte", "fast alle", "nur wenige"], answer: 0, explain: "«rund ein Drittel» = alrededor de un tercio." },
                { type: "mc", q: "Was ist laut Dr. Roth der wichtigste Grund für schlechten Schlaf?", audio: "Der wichtigste ist der Stress, gefolgt vom Bildschirm vor dem Einschlafen.", options: ["Stress", "Bildschirme", "Lärm", "Ernährung"], answer: 0, explain: "El estrés es el primero; la pantalla viene «después» (<i>gefolgt von</i>)." },
                { type: "mc", q: "Warum stört das Licht von Handys den Schlaf?", audio: "Das blaue Licht von Handys und Tablets signalisiert dem Gehirn, dass es noch Tag ist, und bremst die Ausschüttung des Schlafhormons Melatonin.", options: ["Es hemmt die Bildung eines Schlafhormons.", "Es macht die Augen müde.", "Es erzeugt Hitze im Zimmer.", "Es erhöht den Blutdruck."], answer: 0, explain: "«bremst die Ausschüttung des Schlafhormons» = hemmt die Bildung (frena la producción)." },
                { type: "mc", q: "Was empfiehlt Dr. Roth abends?", audio: "Ich empfehle, mindestens eine Stunde vor dem Zubettgehen auf Bildschirme zu verzichten. Wer das nicht schafft, sollte zumindest die Helligkeit reduzieren und den Nachtmodus einschalten.", options: ["Eine Stunde vor dem Schlafen keine Bildschirme benutzen.", "Nur noch kurz die Nachrichten lesen.", "Das Handy ausschalten und im Bett lassen.", "Helles Licht im Schlafzimmer anlassen."], answer: 0, explain: "«mindestens eine Stunde … auf Bildschirme verzichten». El modo nocturno es solo el plan B." },
                { type: "tf", q: "Alle Erwachsenen brauchen genau acht Stunden Schlaf.", audio: "Im Durchschnitt sieben bis acht Stunden, allerdings gibt es große individuelle Unterschiede.", answer: false, explain: "Falso: «im Durchschnitt sieben bis acht Stunden, allerdings … große individuelle Unterschiede»." },
                { type: "mc", q: "Woran erkennt man laut Dr. Roth, dass man genug schläft?", audio: "Entscheidend ist weniger die Zahl der Stunden als die Frage, ob man sich tagsüber erholt fühlt. Wer morgens ausgeruht aufwacht und tagsüber leistungsfähig ist, schläft vermutlich genug.", options: ["Man fühlt sich tagsüber fit.", "Man schläft mindestens neun Stunden.", "Man schläft sofort ein.", "Man träumt viel."], answer: 0, explain: "Lo decisivo es sentirse descansado y rendir durante el día." },
                { type: "tf", q: "Am Wochenende kann man den fehlenden Schlaf der Woche problemlos nachholen.", audio: "Nur begrenzt. Wenn man unter der Woche ständig zu wenig schläft und am Wochenende lange liegen bleibt, gerät die innere Uhr durcheinander.", answer: false, explain: "Falso: «Nur begrenzt»; dormir mucho el fin de semana desajusta el reloj biológico." },
                { type: "mc", q: "Was sollte man tun, wenn man nachts wach liegt?", audio: "Auf keinen Fall ständig auf die Uhr schauen. Besser ist es, aufzustehen, etwas Ruhiges zu tun und erst wieder ins Bett zu gehen, wenn man müde ist.", options: ["Aufstehen und etwas Ruhiges tun.", "Ständig auf die Uhr schauen.", "Die Nachrichten lesen.", "Sofort einen Arzt anrufen."], answer: 0, explain: "Se aconseja levantarse y hacer algo tranquilo. Mirar el reloj está desaconsejado." },
                { type: "tf", q: "Wenn Schlafprobleme länger als einen Monat andauern, rät Dr. Roth zum Arztbesuch.", audio: "Hält das Problem länger als einen Monat an, sollte man ärztlichen Rat einholen.", answer: true, explain: "Verdadero: «länger als einen Monat … ärztlichen Rat einholen»." },
                { type: "dictation", audio: "Entscheidend ist weniger die Zahl der Stunden als die Frage, ob man sich tagsüber erholt fühlt." }
              ]
            },
            // ===================== LISTENING 2 =====================
            {
              id: "b2-1-l02",
              section: "listening",
              title: "Reportaje: el huerto urbano del barrio",
              summary: "Un reportaje radiofónico con voces de varias personas sobre un huerto comunitario: ideas principales, detalles y opiniones.",
              theory: [
                { type: "text", title: "Estrategia para reportajes con varias voces", html: "Un reportaje combina a <b>un locutor</b> con <b>declaraciones breves</b> de varias personas. Tienes que saber <b>quién dice qué</b> y distinguir <b>hechos</b> de <b>opiniones</b>.<br>1. Escribe las iniciales de cada persona y una palabra clave de lo que dice.<br>2. El locutor da el <b>contexto</b> (cifras, fechas); los testimonios dan <b>valoraciones</b>.<br>3. Escucha los <b>cambios de postura</b>: <i>Anfangs war ich skeptisch, inzwischen…</i><br>4. Las preguntas de B2 suelen pedir el <b>motivo</b> o la <b>consecuencia</b>: busca <i>weil, deshalb, dadurch, sodass</i>." },
                { type: "audio", title: "Reportage: Gemeinsam gärtnern in der Stadt", lines: [
                  { s: "Sprecherin", de: "Mitten im Stuttgarter Osten, auf einer ehemaligen Brachfläche zwischen zwei Wohnblöcken, wachsen heute Tomaten, Kürbisse und Kräuter. Vor drei Jahren hat eine Nachbarschaftsinitiative das Grundstück von der Stadt gepachtet. Inzwischen gärtnern hier rund siebzig Menschen zwischen sechs und achtzig Jahren." },
                  { s: "Sprecherin", de: "Jeder Hobbygärtner zahlt einen Jahresbeitrag von dreißig Euro, davon werden Saatgut und Werkzeug gekauft. Geerntet wird gemeinsam, und was übrig bleibt, wird an die Nachbarn verschenkt." },
                  { s: "Frau Hartmann", de: "Ich wohne im vierten Stock und habe keinen Balkon. Hier kann ich zum ersten Mal in meinem Leben selbst Gemüse anbauen. Das macht mich unglaublich zufrieden." },
                  { s: "Sprecherin", de: "Doch das Projekt ist nicht nur ein Freizeitvergnügen. Die Organisatorin Lena Maurer sieht darin auch einen Beitrag zum Klimaschutz." },
                  { s: "Lena Maurer", de: "Bepflanzte Flächen kühlen die Umgebung an heißen Sommertagen spürbar ab, und das Regenwasser versickert, statt die Kanalisation zu überlasten. Außerdem lernen die Kinder aus der Grundschule bei uns, woher ihr Essen eigentlich kommt." },
                  { s: "Sprecherin", de: "Nicht alle Anwohner waren anfangs begeistert. Manche befürchteten Lärm und Müll." },
                  { s: "Herr Yilmaz", de: "Ich war zunächst skeptisch. Inzwischen bin ich selbst Mitglied, denn gerade hier kommt man mit Leuten ins Gespräch, die man sonst nie getroffen hätte." },
                  { s: "Sprecherin", de: "Die Zukunft des Gartens ist allerdings ungewiss: Der Pachtvertrag läuft Ende nächsten Jahres aus, und die Stadt hat angekündigt, auf dem Gelände könnten Wohnungen gebaut werden. Die Initiative sammelt deshalb Unterschriften, damit der Garten bleiben kann." }
                ], es: "Locutora: En pleno Stuttgart Este, en un solar abandonado entre dos bloques de viviendas, crecen hoy tomates, calabazas y hierbas aromáticas. Hace tres años, una iniciativa vecinal alquiló el terreno al ayuntamiento. Hoy cultivan aquí unas setenta personas de entre seis y ochenta años. Cada hortelano aficionado paga una cuota anual de treinta euros, con la que se compran semillas y herramientas. La cosecha se hace en común y lo que sobra se regala a los vecinos.\nSra. Hartmann: Vivo en un cuarto piso y no tengo balcón. Aquí puedo cultivar verdura por primera vez en mi vida. Me hace increíblemente feliz.\nLocutora: Pero el proyecto no es solo un pasatiempo. La organizadora Lena Maurer ve en él también una contribución a la protección del clima.\nLena Maurer: Las superficies plantadas refrescan notablemente el entorno en los días calurosos de verano, y el agua de lluvia se filtra en lugar de sobrecargar el alcantarillado. Además, los niños de primaria aprenden aquí de dónde viene realmente su comida.\nLocutora: No todos los vecinos estaban entusiasmados al principio. Algunos temían ruido y basura.\nSr. Yilmaz: Al principio era escéptico. Ahora soy miembro yo mismo, porque precisamente aquí uno se pone a hablar con gente que de otro modo nunca habría conocido.\nLocutora: El futuro del huerto es, sin embargo, incierto: el contrato de arrendamiento termina a finales del próximo año y el ayuntamiento ha anunciado que en el terreno podrían construirse viviendas. Por eso la iniciativa recoge firmas para que el huerto pueda quedarse." }
              ],
              vocab: [
                { de: "die Brachfläche, -n", es: "el solar abandonado" },
                { de: "pachten", es: "arrendar, alquilar (un terreno)" },
                { de: "der Jahresbeitrag, ¨-e", es: "la cuota anual" },
                { de: "das Saatgut", es: "las semillas" },
                { de: "ernten", es: "cosechar" },
                { de: "abkühlen", es: "refrescar, enfriar" },
                { de: "versickern", es: "filtrarse (agua)" },
                { de: "die Kanalisation", es: "el alcantarillado" },
                { de: "befürchten", es: "temer" },
                { de: "der Pachtvertrag, ¨-e", es: "el contrato de arrendamiento" },
                { de: "auslaufen (lief aus, ausgelaufen)", es: "expirar, terminar" },
                { de: "die Unterschrift, -en", es: "la firma" }
              ],
              exercises: [
                { type: "mc", q: "Wer hat das Grundstück gepachtet?", audio: "Vor drei Jahren hat eine Nachbarschaftsinitiative das Grundstück von der Stadt gepachtet.", options: ["Eine Nachbarschaftsinitiative.", "Die Stadt Stuttgart.", "Eine Wohnungsfirma.", "Die Grundschule."], answer: 0, explain: "«eine Nachbarschaftsinitiative … von der Stadt gepachtet»: la ciudad es la propietaria, no la arrendataria." },
                { type: "mc", q: "Wofür wird der Jahresbeitrag verwendet?", audio: "Jeder Hobbygärtner zahlt einen Jahresbeitrag von dreißig Euro, davon werden Saatgut und Werkzeug gekauft.", options: ["Für Saatgut und Werkzeug.", "Für die Miete des Grundstücks.", "Für Gehälter.", "Für Schulprojekte."], answer: 0, explain: "«davon werden Saatgut und Werkzeug gekauft» (pasiva)." },
                { type: "mc", q: "Warum ist Frau Hartmann von dem Garten begeistert?", lines: [{ s: "Frau Hartmann", de: "Ich wohne im vierten Stock und habe keinen Balkon. Hier kann ich zum ersten Mal in meinem Leben selbst Gemüse anbauen." }], options: ["Sie kann hier erstmals selbst Gemüse anbauen.", "Sie verkauft das Gemüse.", "Sie arbeitet dort beruflich.", "Sie wohnt direkt neben dem Garten im Erdgeschoss."], answer: 0, explain: "Vive en un cuarto piso sin balcón; por primera vez cultiva sus propias verduras." },
                { type: "mc", q: "Welchen ökologischen Vorteil nennt Lena Maurer?", lines: [{ s: "Lena Maurer", de: "Bepflanzte Flächen kühlen die Umgebung an heißen Sommertagen spürbar ab, und das Regenwasser versickert, statt die Kanalisation zu überlasten." }], options: ["Die Umgebung wird im Sommer kühler.", "Der Garten produziert Strom.", "Es gibt weniger Verkehr.", "Der Lärm nimmt ab."], answer: 0, explain: "«kühlen die Umgebung … spürbar ab» = die Umgebung wird kühler. También se filtra el agua de lluvia." },
                { type: "tf", q: "Alle Anwohner waren von Anfang an für das Projekt.", audio: "Nicht alle Anwohner waren anfangs begeistert. Manche befürchteten Lärm und Müll.", answer: false, explain: "Falso: «Nicht alle Anwohner waren anfangs begeistert»." },
                { type: "mc", q: "Warum ist Herr Yilmaz inzwischen Mitglied?", lines: [{ s: "Herr Yilmaz", de: "Ich war zunächst skeptisch. Inzwischen bin ich selbst Mitglied, denn gerade hier kommt man mit Leuten ins Gespräch, die man sonst nie getroffen hätte." }], options: ["Er schätzt den Kontakt zu neuen Menschen.", "Er will billiges Gemüse.", "Er arbeitet bei der Stadt.", "Er hat den Garten gegründet."], answer: 0, explain: "Valora conocer gente nueva: «man kommt mit Leuten ins Gespräch, die man sonst nie getroffen hätte» (Konjunktiv II irreal en pasado)." },
                { type: "mc", q: "Was droht dem Garten?", audio: "Der Pachtvertrag läuft Ende nächsten Jahres aus, und die Stadt hat angekündigt, auf dem Gelände könnten Wohnungen gebaut werden.", options: ["Auf dem Gelände könnten Wohnungen entstehen.", "Er wird in einen Park umgewandelt.", "Die Kosten werden erhöht.", "Die Kinder dürfen nicht mehr kommen."], answer: 0, explain: "El contrato expira y el ayuntamiento habla de construir viviendas en el terreno." },
                { type: "tf", q: "Die Initiative sammelt Unterschriften, um den Garten zu erhalten.", audio: "Die Initiative sammelt deshalb Unterschriften, damit der Garten bleiben kann.", answer: true, explain: "Verdadero: <i>damit der Garten bleiben kann</i> (finalidad)." },
                { type: "dictation", audio: "Bepflanzte Flächen kühlen die Umgebung an heißen Sommertagen spürbar ab." },
                { type: "dictation", audio: "Der Pachtvertrag läuft Ende nächsten Jahres aus." }
              ]
            },
            // ===================== WRITING 1 =====================
            {
              id: "b2-1-w01",
              section: "writing",
              title: "Carta formal: reclamación y solicitud",
              summary: "Redactar una carta o correo formal de reclamación o de solicitud con estructura clara y registro formal (unas 120 palabras), como en las tareas de escritura de B2.",
              theory: [
                { type: "text", title: "La tarea", html: "En B2 se te pide un texto formal de <b>unas 100–150 palabras</b>: una <b>reclamación</b> (producto defectuoso, servicio deficiente, retraso), una <b>solicitud</b> (plaza en un curso, prácticas) o una <b>petición de información</b>. Se evalúa: <b>cumplimiento de la tarea</b> (todos los puntos que se piden), <b>coherencia</b> y estructura, <b>vocabulario</b> adecuado al registro y <b>corrección gramatical</b>. En B2 se espera que uses nominalización, conectores variados y fórmulas formales, no solo frases sencillas." },
                { type: "table", title: "Estructura de una carta de reclamación", headers: ["Parte", "Fórmulas útiles"], rows: [
                  ["Asunto (Betreff)", "Betreff: Reklamation der Bestellung Nr. 4711 / Beschwerde über …"],
                  ["Saludo", "Sehr geehrte Damen und Herren, / Sehr geehrter Herr Müller,"],
                  ["Motivo", "hiermit möchte ich mich über … beschweren. / ich wende mich an Sie, da …"],
                  ["Hechos (fechas, datos)", "Am 12. März habe ich … bestellt. / Bis heute wurde die Ware nicht geliefert. / Das Gerät weist einen Defekt auf."],
                  ["Consecuencias", "Dadurch ist mir ein Schaden entstanden. / Aufgrund der Verspätung konnte ich nicht …"],
                  ["Exigencia", "Ich bitte Sie, den Mangel umgehend zu beheben. / Ich fordere Sie auf, mir den Kaufpreis zu erstatten. / Ich erwarte eine Rückmeldung bis zum 20. April."],
                  ["Cierre y despedida", "Für Ihr Entgegenkommen danke ich Ihnen im Voraus. / Mit freundlichen Grüßen"]
                ] },
                { type: "table", title: "Estilo formal (Nominalstil) y fórmulas de solicitud", headers: ["Intención", "Fórmula"], rows: [
                  ["Solicitar", "Hiermit bewerbe ich mich um einen Platz im Sprachkurs. / Ich möchte mich um … bewerben."],
                  ["Pedir información", "Ich wäre Ihnen dankbar, wenn Sie mir nähere Informationen zu … zusenden könnten."],
                  ["Justificar", "Aufgrund meines Studiums … / Im Hinblick auf …"],
                  ["Adjuntar documentos", "Anbei sende ich Ihnen meinen Lebenslauf. / Als Anlage finden Sie …"],
                  ["Plazo", "bis spätestens zum … / innerhalb von zehn Tagen"],
                  ["Amenaza cortés", "Andernfalls sehe ich mich gezwungen, rechtliche Schritte einzuleiten."],
                  ["Despedida", "Ich freue mich auf Ihre baldige Antwort."]
                ] },
                { type: "examples", title: "Ejemplos de frases B2", items: [
                  { de: "Hiermit möchte ich mich über die mangelhafte Qualität des gelieferten Geräts beschweren.", es: "Por la presente quiero quejarme de la deficiente calidad del aparato entregado." },
                  { de: "Obwohl ich das Produkt bereits vor drei Wochen zurückgeschickt habe, wurde mir der Kaufpreis bisher nicht erstattet.", es: "Aunque devolví el producto hace tres semanas, hasta ahora no se me ha reembolsado el precio." },
                  { de: "Ich bitte Sie, den Betrag innerhalb von sieben Tagen auf mein Konto zu überweisen.", es: "Le ruego que ingrese el importe en mi cuenta en un plazo de siete días." },
                  { de: "Aufgrund der Verspätung des Zuges habe ich meinen Anschluss verpasst, sodass mir zusätzliche Kosten entstanden sind.", es: "A causa del retraso del tren perdí mi conexión, de modo que me han surgido gastos adicionales." },
                  { de: "Ich wäre Ihnen dankbar, wenn Sie mir die Teilnahmebedingungen zusenden würden.", es: "Le agradecería que me enviara las condiciones de participación." }
                ] },
                { type: "tip", title: "Cómo suena a B2", html: "Sustituye frases simples por estructuras más ricas: <i>Ich bin sehr unzufrieden</i> → <i>Mit der Leistung Ihres Unternehmens bin ich keineswegs zufrieden</i>. Combina causas y consecuencias con <b>da, sodass, daher, folglich</b>, e incluye al menos una nominalización (<i>aufgrund der Verspätung</i>, <i>wegen des Defekts</i>) y una forma de Konjunktiv II de cortesía (<i>Ich wäre Ihnen dankbar, wenn …</i>)." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Estimado señor</i> traducido por <i>Liebe Herr</i> → ✅ <i>Sehr geehrter Herr …</i><br>❌ <i>Ich habe bestellt ein Handy</i> → verbo en 2.ª posición: <i>Ich habe ein Handy bestellt.</i><br>❌ <i>Ich verlange von Ihnen, dass Sie mir geben das Geld zurück</i> → <i>…, dass Sie mir das Geld zurückgeben.</i><br>❌ <i>Ich bin enttäuscht mit dem Service</i> → ✅ <i>enttäuscht <b>von</b> dem Service / <b>über</b> den Service</i>.<br>❌ Tono demasiado agresivo (<i>Das ist eine Frechheit!</i>): en una carta formal se exige con firmeza, pero con corrección." }
              ],
              vocab: [
                { de: "die Beschwerde, -n", es: "la queja, la reclamación" },
                { de: "der Mangel, ¨-", es: "el defecto, la deficiencia" },
                { de: "mangelhaft", es: "defectuoso, deficiente" },
                { de: "liefern", es: "entregar, suministrar" },
                { de: "erstatten", es: "reembolsar" },
                { de: "umgehend", es: "de inmediato" },
                { de: "beheben", es: "subsanar, reparar" },
                { de: "überweisen", es: "transferir (dinero)" },
                { de: "das Entgegenkommen", es: "la amabilidad, la disposición a colaborar" },
                { de: "die Anlage, -n", es: "el anexo, el documento adjunto" },
                { de: "rechtliche Schritte einleiten", es: "emprender acciones legales" },
                { de: "sich bewerben um + A", es: "solicitar, optar a" }
              ],
              exercises: [
                { type: "mc", q: "¿Qué fórmula es la más adecuada para iniciar una reclamación formal?", options: ["Hiermit möchte ich mich über … beschweren.", "Hallo, ich habe ein Problem.", "Ich bin total sauer wegen …", "Du musst mir helfen."], answer: 0, explain: "<i>Hiermit möchte ich mich über … beschweren</i> es la apertura estándar y formal." },
                { type: "fill", q: "Ich bitte Sie, den Betrag innerhalb von sieben Tagen ___ mein Konto ___ überweisen.", blanks: [["auf"], ["zu"]], explain: "<i>auf mein Konto überweisen</i>; y tras <i>bitten</i> se usa infinitivo con <i>zu</i>: <i>zu überweisen</i>." },
                { type: "fill", q: "Aufgrund ___ Verspätung (die) habe ich meinen Anschluss verpasst.", answers: ["der"], explain: "<i>aufgrund</i> + genitivo: <i>aufgrund der Verspätung</i>." },
                { type: "fill", q: "Ich wäre Ihnen dankbar, ___ Sie mir die Unterlagen zusenden würden.", answers: ["wenn"], explain: "<i>Ich wäre Ihnen dankbar, wenn …</i> + Konjunktiv II: fórmula de cortesía." },
                { type: "order", q: "Ordena: «Hasta hoy no se me ha reembolsado el precio de compra.»", words: ["Bis", "heute", "wurde", "mir", "der", "Kaufpreis", "nicht", "erstattet."], answers: ["Der Kaufpreis wurde mir bis heute nicht erstattet.", "Mir wurde der Kaufpreis bis heute nicht erstattet."], explain: "Pasiva con <i>wurde … erstattet</i>: el verbo en 2.ª posición y el participio al final." },
                { type: "translate", q: "Le ruego que subsane el defecto de inmediato.", answers: ["Ich bitte Sie, den Mangel umgehend zu beheben.", "Ich bitte Sie, den Mangel sofort zu beheben.", "Ich bitte Sie, den Defekt umgehend zu beheben.", "Ich bitte Sie, den Defekt sofort zu beheben.", "Ich bitte Sie, den Mangel unverzüglich zu beheben.", "Bitte beheben Sie den Mangel umgehend.", "Ich bitte Sie, den Mangel umgehend zu beseitigen.", "Ich bitte Sie darum, den Mangel umgehend zu beheben."], explain: "<i>bitten + Akk. + zu + Infinitiv</i>. <i>beheben</i> = subsanar; <i>umgehend</i> = de inmediato." },
                { type: "match", q: "Une cada parte de la carta con su fórmula.", pairs: [
                  ["Saludo", "Sehr geehrte Damen und Herren,"],
                  ["Motivo", "Hiermit möchte ich mich über … beschweren."],
                  ["Exigencia", "Ich fordere Sie auf, mir den Kaufpreis zu erstatten."],
                  ["Documento adjunto", "Anbei sende ich Ihnen …"],
                  ["Despedida", "Mit freundlichen Grüßen"]
                ] },
                { type: "mc", q: "¿Qué opción conecta correctamente causa y consecuencia en una reclamación?", options: ["Der Zug hatte Verspätung, sodass ich meinen Anschluss verpasste.", "Der Zug hatte Verspätung, obwohl ich meinen Anschluss verpasste.", "Der Zug hatte Verspätung, damit ich meinen Anschluss verpasste.", "Der Zug hatte Verspätung, indem ich meinen Anschluss verpasste."], answer: 0, explain: "<b>sodass</b> introduce la consecuencia. <i>obwohl</i> = concesión, <i>damit</i> = finalidad y <i>indem</i> = medio." },
                { type: "write", prompt: "Hace tres semanas compraste en internet una cafetera en la tienda «HausTechnik24». El aparato llegó con una pieza rota y, aunque enviaste dos correos, nadie ha contestado. Escribe una carta de reclamación formal (unas 120 palabras): describe el problema, cuenta lo que has hecho y exige una solución (reparación, cambio o reembolso) con un plazo.", minWords: 100, checklist: [
                  { label: "Saludo y asunto formales", keywords: ["sehr geehrte", "betreff"] },
                  { label: "Motivo de la carta (queja)", keywords: ["beschwer", "reklam"] },
                  { label: "Descripción del defecto", keywords: ["kaffeemaschine", "defekt", "kaputt", "mangel", "beschädigt"] },
                  { label: "Contacto previo sin respuesta", keywords: ["e-mail", "mail", "bisher", "bislang", "keine antwort", "keine rückmeldung"] },
                  { label: "Exigencia concreta", keywords: ["erstatt", "ersatz", "umtausch", "reparatur", "behebe", "überweis"] },
                  { label: "Plazo", keywords: ["innerhalb", "spätestens", "bis zum", "frist"] },
                  { label: "Despedida formal", keywords: ["freundlichen grüßen", "freundlichen gruessen"] }
                ], model: "Betreff: Reklamation der Bestellung Nr. 58213\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über die mangelhafte Lieferung meiner Kaffeemaschine beschweren. Ich habe das Gerät am 3. März bei Ihnen bestellt. Als das Paket nach einer Woche ankam, stellte ich fest, dass der Wassertank gebrochen war, sodass die Maschine nicht benutzt werden kann.\n\nObwohl ich Ihnen bereits am 12. und am 18. März eine E-Mail geschrieben habe, habe ich bis heute keine Antwort erhalten. Das finde ich inakzeptabel.\n\nIch bitte Sie daher, mir entweder umgehend ein neues Gerät zuzusenden oder den Kaufpreis von 129 Euro zu erstatten. Ich erwarte Ihre Rückmeldung innerhalb von zehn Tagen. Andernfalls sehe ich mich gezwungen, rechtliche Schritte einzuleiten.\n\nMit freundlichen Grüßen\nLaura Sánchez" },
                { type: "write", prompt: "Quieres inscribirte en un curso de verano de alemán en la Universidad de Heidelberg. Escribe un correo formal (unas 100 palabras) a la secretaría: preséntate brevemente, explica por qué quieres hacer el curso, pregunta por las fechas, el precio y las posibilidades de alojamiento, y menciona que adjuntas tu certificado de nivel.", minWords: 90, checklist: [
                  { label: "Saludo formal", keywords: ["sehr geehrte"] },
                  { label: "Presentación y motivo", keywords: ["bewerbe", "interesse", "möchte", "moechte", "teilnehmen"] },
                  { label: "Pregunta por fechas y precio", keywords: ["termin", "datum", "kosten", "preis", "gebühr", "gebuehr"] },
                  { label: "Alojamiento", keywords: ["unterkunft", "wohnen", "zimmer", "wohnheim", "unterbringung"] },
                  { label: "Documento adjunto", keywords: ["anbei", "anlage", "zertifikat", "nachweis", "anhang"] },
                  { label: "Fórmula de cortesía", keywords: ["dankbar", "würden", "wuerden", "könnten", "koennten"] },
                  { label: "Despedida formal", keywords: ["freundlichen grüßen", "freundlichen gruessen"] }
                ], model: "Sehr geehrte Damen und Herren,\n\nich interessiere mich für Ihren Sommerkurs „Deutsch als Fremdsprache“ im August und möchte mich dafür anmelden. Ich arbeite als Übersetzerin in Madrid und möchte mein Deutsch im Hinblick auf meine berufliche Weiterentwicklung verbessern.\n\nIch wäre Ihnen dankbar, wenn Sie mir mitteilen könnten, wann genau der Kurs beginnt und wie hoch die Gebühren sind. Außerdem würde mich interessieren, ob die Universität bei der Suche nach einer Unterkunft behilflich ist.\n\nAnbei sende ich Ihnen mein Sprachzertifikat (Niveau B1) sowie meinen Lebenslauf.\n\nVielen Dank im Voraus für Ihre Bemühungen.\n\nMit freundlichen Grüßen\nIrene Castillo" }
              ]
            },
            // ===================== WRITING 2 =====================
            {
              id: "b2-1-w02",
              section: "writing",
              title: "Comentario de opinión y entrada de foro",
              summary: "Argumentar por escrito: introducción, argumentos con ejemplos, contraargumento y conclusión (unas 150 palabras), con conectores de B2.",
              theory: [
                { type: "text", title: "La tarea", html: "En B2 es habitual escribir un <b>comentario de opinión</b> o una <b>entrada de foro / carta al director</b> (<i>Leserbrief, Forumsbeitrag, Kommentar</i>) a partir de una afirmación o un artículo. Se esperan unas <b>150 palabras</b> y debes: (1) <b>tomar postura</b>, (2) dar <b>al menos dos argumentos con ejemplos</b>, (3) tener en cuenta <b>el punto de vista contrario</b> y (4) <b>concluir</b>. La coherencia (conectores) y la variedad de estructuras (subordinadas, nominalización, pasiva) pesan mucho." },
                { type: "table", title: "Estructura y fórmulas", headers: ["Parte", "Fórmulas útiles"], rows: [
                  ["Introducción", "Das Thema … ist derzeit in aller Munde. / In der aktuellen Diskussion um … geht es darum, ob … / Zu diesem Thema möchte ich Stellung nehmen."],
                  ["Postura", "Meiner Meinung nach … / Ich bin der Ansicht, dass … / Ich vertrete die Auffassung, dass …"],
                  ["Argumento 1", "Zunächst einmal … / Ein wichtiges Argument dafür ist, dass … / Erstens …"],
                  ["Argumento 2 + ejemplo", "Darüber hinaus … / Hinzu kommt, dass … / Ein Beispiel dafür ist …"],
                  ["Contraargumento", "Natürlich kann man einwenden, dass … / Zwar stimmt es, dass …, aber … / Dagegen spricht allerdings, dass …"],
                  ["Conclusión", "Zusammenfassend lässt sich sagen, dass … / Alles in allem überwiegen für mich … / Abschließend möchte ich betonen, dass …"]
                ] },
                { type: "table", title: "Conectores y matices para argumentar", headers: ["Función", "Ejemplos"], rows: [
                  ["Añadir", "außerdem, zudem, darüber hinaus, überdies, nicht nur … sondern auch"],
                  ["Contraste", "dagegen, hingegen, andererseits, jedoch, allerdings"],
                  ["Concesión", "obwohl, zwar … aber, trotzdem, dennoch, wenngleich"],
                  ["Causa / consecuencia", "da, zumal, aufgrund, folglich, daher, sodass"],
                  ["Ejemplificar", "beispielsweise, zum Beispiel, etwa, so ist … / so gibt es …"],
                  ["Resumir", "zusammenfassend, insgesamt, letztlich, alles in allem"]
                ] },
                { type: "examples", title: "Frases modelo", items: [
                  { de: "Meiner Meinung nach sollte der Staat öffentliche Verkehrsmittel stärker fördern.", es: "En mi opinión, el Estado debería fomentar más el transporte público." },
                  { de: "Zwar sind die Fahrkarten für viele Menschen zu teuer, doch dagegen lässt sich durch Rabatte für Studierende und Senioren etwas tun.", es: "Es cierto que los billetes son demasiado caros para muchos, pero eso se puede mejorar con descuentos para estudiantes y mayores." },
                  { de: "Hinzu kommt, dass weniger Autos zu weniger Lärm und sauberer Luft führen würden.", es: "A ello se añade que menos coches supondrían menos ruido y aire más limpio." },
                  { de: "Abschließend möchte ich betonen, dass jede Investition in den Nahverkehr langfristig der Gesellschaft nützt.", es: "Para terminar, quiero subrayar que toda inversión en transporte local beneficia a la sociedad a largo plazo." }
                ] },
                { type: "tip", title: "Un esquema que funciona", html: "Antes de escribir apunta: <b>1 frase de postura</b> + <b>2 argumentos</b> (cada uno con un ejemplo) + <b>1 contraargumento y tu réplica</b> + <b>1 frase de conclusión</b>. Controla el reloj: ~5 min plan, ~20 min escritura, ~5 min revisión (verbos al final de las subordinadas, mayúsculas en sustantivos, <i>das/dass</i>)." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Yo pienso que</i> copiado literalmente: <i>Ich denke, dass es ist wichtig</i> → ✅ <i>Ich denke, dass es wichtig <b>ist</b>.</i><br>❌ Confundir <b>das / dass</b>: <i>Ich glaube, <b>dass</b> …</i> (conjunción) vs. <i>das Auto, <b>das</b> …</i> (pronombre).<br>❌ <i>In meine Meinung</i> → ✅ <i><b>Meiner</b> Meinung nach</i> / <i><b>Meines</b> Erachtens</i>.<br>❌ Listas de argumentos sin conectores: enlaza siempre las ideas con <i>außerdem, zudem, dagegen…</i><br>❌ Frases demasiado largas copiadas del español; en alemán se valora la precisión más que la longitud." }
              ],
              vocab: [
                { de: "Stellung nehmen zu + D", es: "tomar postura sobre" },
                { de: "der Ansicht sein, dass …", es: "opinar que …" },
                { de: "einwenden (wandte ein, eingewandt)", es: "objetar" },
                { de: "überwiegen (überwog, überwogen)", es: "predominar, pesar más" },
                { de: "langfristig", es: "a largo plazo" },
                { de: "die Auffassung, -en", es: "la opinión, la concepción" },
                { de: "fördern", es: "fomentar, apoyar" },
                { de: "der Nahverkehr", es: "el transporte local" },
                { de: "der Rabatt, -e", es: "el descuento" },
                { de: "die Gesellschaft, -en", es: "la sociedad" },
                { de: "betonen", es: "subrayar" },
                { de: "zusammenfassend", es: "en resumen" }
              ],
              exercises: [
                { type: "mc", q: "¿Qué conector introduce un argumento adicional?", options: ["Darüber hinaus", "Dagegen", "Trotzdem", "Folglich"], answer: 0, explain: "<i>Darüber hinaus</i> = además. <i>dagegen</i> = en cambio, <i>trotzdem</i> = aun así, <i>folglich</i> = en consecuencia." },
                { type: "mc", q: "¿Qué frase sirve para concluir un comentario?", options: ["Alles in allem überwiegen für mich die Vorteile.", "Zunächst einmal möchte ich sagen, dass …", "Natürlich kann man einwenden, dass …", "Ein Beispiel dafür ist …"], answer: 0, explain: "<i>Alles in allem</i> = en definitiva. Las demás son fórmulas de inicio, de objeción o de ejemplo." },
                { type: "fill", q: "___ Meinung nach sollte das Rauchen in Restaurants verboten sein.", answers: ["Meiner"], explain: "<i>Meiner Meinung nach</i>: <i>nach</i> pospuesto con dativo femenino." },
                { type: "fill", q: "Ich bin der Ansicht, ___ jeder Mensch das Recht auf Bildung hat.", answers: ["dass"], explain: "Oración completiva introducida por la conjunción <b>dass</b> (con -ss)." },
                { type: "fill", q: "___ stimmt es, dass das Studium teuer ist, aber es lohnt sich.", answers: ["Zwar"], explain: "<b>zwar … aber</b> expresa concesión: «es cierto que…, pero…»." },
                { type: "order", q: "Ordena: «A ello se añade que muchos jóvenes sufren estrés.»", words: ["Hinzu", "kommt,", "dass", "viele", "Jugendliche", "unter", "Stress", "leiden."], explain: "<i>Hinzu kommt, dass …</i> introduce un argumento más; tras <i>dass</i> el verbo (<i>leiden</i>) va al final." },
                { type: "translate", q: "En mi opinión, la educación debería ser gratuita.", answers: ["Meiner Meinung nach sollte Bildung kostenlos sein.", "Meiner Meinung nach sollte die Bildung kostenlos sein.", "Meiner Meinung nach sollte Bildung gratis sein.", "Meiner Meinung nach sollte die Bildung gratis sein.", "Meines Erachtens sollte Bildung kostenlos sein.", "Meines Erachtens sollte die Bildung kostenlos sein.", "Ich bin der Ansicht, dass Bildung kostenlos sein sollte.", "Ich bin der Meinung, dass Bildung kostenlos sein sollte.", "Meiner Meinung nach sollte Bildung kostenfrei sein.", "Meiner Meinung nach sollte die Ausbildung kostenlos sein."], explain: "<i>Meiner Meinung nach</i> + inversión (<i>sollte Bildung</i>). Con <i>dass</i>: <i>…, dass Bildung kostenlos sein sollte</i> (verbo modal al final)." },
                { type: "match", q: "Une cada función con una fórmula.", pairs: [
                  ["Tomar postura", "Ich vertrete die Auffassung, dass …"],
                  ["Añadir", "Darüber hinaus …"],
                  ["Objetar", "Natürlich kann man einwenden, dass …"],
                  ["Ejemplificar", "Ein Beispiel dafür ist …"],
                  ["Concluir", "Zusammenfassend lässt sich sagen, dass …"]
                ] },
                { type: "write", prompt: "En un foro de un periódico se discute: «¿Deberían los colegios prohibir el uso del móvil durante toda la jornada escolar?» Escribe tu comentario (unas 150 palabras): toma postura, da al menos dos argumentos con ejemplos, menciona un contraargumento y termina con una conclusión.", minWords: 120, checklist: [
                  { label: "Introducción y postura clara", keywords: ["meiner meinung", "meines erachtens", "ansicht", "auffassung", "ich finde", "ich denke", "ich bin der"] },
                  { label: "Argumento con ejemplo", keywords: ["beispiel", "beispielsweise", "etwa", "zum beispiel"] },
                  { label: "Conector aditivo", keywords: ["außerdem", "ausserdem", "zudem", "darüber hinaus", "hinzu kommt", "überdies"] },
                  { label: "Contraargumento", keywords: ["zwar", "einwenden", "andererseits", "dagegen", "allerdings", "jedoch"] },
                  { label: "Tema: móvil / colegio", keywords: ["handy", "smartphone", "schule", "unterricht", "schüler"] },
                  { label: "Conclusión", keywords: ["zusammenfassend", "insgesamt", "alles in allem", "abschließend", "abschliessend", "fazit"] }
                ], model: "Meiner Meinung nach sollten Schulen das Handy während des Unterrichts verbieten, in den Pausen aber erlauben.\n\nZunächst einmal lenkt das Smartphone die Schüler stark ab. Studien zeigen beispielsweise, dass bereits die bloße Anwesenheit eines Handys die Konzentration senkt. Darüber hinaus hilft ein Verbot dabei, Mobbing in Chatgruppen während der Schulzeit zu verringern.\n\nNatürlich kann man einwenden, dass Eltern ihre Kinder im Notfall erreichen wollen. Dem lässt sich jedoch entgegnen, dass dies über das Sekretariat der Schule möglich ist. Zudem können Handys im Unterricht auch sinnvoll genutzt werden, etwa für Recherchen; hier sollte die Lehrkraft aber entscheiden.\n\nAlles in allem überwiegen für mich die Vorteile einer klaren Regel: Wer in den Pausen miteinander spricht, statt auf den Bildschirm zu schauen, profitiert auch sozial." },
                { type: "write", prompt: "Lees en un periódico: «Cada vez más empresas ofrecen la semana laboral de cuatro días.» Escribe una carta al director (unas 130 palabras) en la que valores esta tendencia: expón tu opinión, explica dos ventajas o riesgos con ejemplos y concluye.", minWords: 110, checklist: [
                  { label: "Referencia al artículo / tema", keywords: ["vier-tage-woche", "vier tage", "artikel", "arbeitszeit", "arbeitswoche"] },
                  { label: "Postura personal", keywords: ["meiner meinung", "ich halte", "ich bin der", "ich finde", "meines erachtens", "ich begrüße", "ich begruesse"] },
                  { label: "Ventaja o riesgo con ejemplo", keywords: ["beispiel", "etwa", "beispielsweise", "so "] },
                  { label: "Conector argumentativo", keywords: ["außerdem", "ausserdem", "zudem", "darüber hinaus", "allerdings", "dagegen", "jedoch", "zwar"] },
                  { label: "Conclusión", keywords: ["zusammenfassend", "insgesamt", "alles in allem", "abschließend", "abschliessend", "fazit"] },
                  { label: "Fórmula de despedida", keywords: ["grüß", "gruess", "gruss"] }
                ], model: "Sehr geehrte Redaktion,\n\nzu Ihrem Artikel über die Vier-Tage-Woche möchte ich Stellung nehmen. Ich halte diese Entwicklung grundsätzlich für positiv.\n\nZunächst einmal steigt die Zufriedenheit der Beschäftigten, wenn sie mehr Zeit für Familie und Erholung haben. Dadurch sind sie, wie Studien zeigen, seltener krank und leisten mehr. Darüber hinaus machen flexible Arbeitszeiten Unternehmen für Fachkräfte attraktiver.\n\nZwar ist das Modell nicht für jeden Beruf geeignet; in Krankenhäusern oder Geschäften etwa müsste mehr Personal eingestellt werden. Dennoch sollten Firmen prüfen, wo eine kürzere Arbeitswoche möglich ist.\n\nAlles in allem wäre die Vier-Tage-Woche eine Chance, Arbeit und Leben besser zu verbinden.\n\nMit freundlichen Grüßen\nMarta Gil" }
              ]
            },
            // ===================== SPEAKING 1 =====================
            {
              id: "b2-1-s01",
              section: "speaking",
              title: "Presentar un tema y describir un gráfico",
              summary: "Estructurar una presentación de unos 4 minutos y describir cifras, porcentajes y tendencias de un gráfico con vocabulario de B2.",
              theory: [
                { type: "text", title: "La tarea", html: "En B2 el examen oral incluye una <b>presentación monológica</b> (unos 4 minutos) sobre un tema cotidiano o de actualidad, a menudo apoyada en un <b>gráfico o una estadística</b>. Debes: presentar el tema, <b>describir los datos</b>, interpretarlos, comparar con la situación en tu país, dar tu opinión y concluir. Después el examinador o tu compañero pueden hacerte preguntas." },
                { type: "table", title: "Estructura de la presentación", headers: ["Parte", "Fórmulas"], rows: [
                  ["Introducción", "Ich möchte Ihnen heute das Thema … vorstellen. / In meiner Präsentation geht es um … / Ich habe dieses Thema gewählt, weil …"],
                  ["Descripción del gráfico", "Die Grafik zeigt, wie sich … entwickelt hat. / Aus der Statistik geht hervor, dass … / Der Grafik ist zu entnehmen, dass …"],
                  ["Interpretación", "Das lässt sich damit erklären, dass … / Ein möglicher Grund dafür ist … / Auffällig ist, dass …"],
                  ["Comparación con tu país", "In Spanien sieht die Situation anders aus. / Im Vergleich zu Deutschland …"],
                  ["Opinión", "Meiner Ansicht nach … / Ich persönlich halte … für …"],
                  ["Cierre", "Zusammenfassend lässt sich sagen, dass … / Vielen Dank für Ihre Aufmerksamkeit."]
                ] },
                { type: "table", title: "Vocabulario para describir datos", headers: ["Tendencia", "Verbos y expresiones", "Ejemplo"], rows: [
                  ["subir", "steigen, zunehmen, ansteigen, sich erhöhen, wachsen", "Der Anteil stieg von 20 % auf 35 %."],
                  ["bajar", "sinken, abnehmen, zurückgehen, sich verringern, fallen", "Die Zahl ging um zehn Prozent zurück."],
                  ["estable", "gleich bleiben, stagnieren, sich kaum verändern", "Der Wert blieb nahezu konstant."],
                  ["máximo / mínimo", "den Höchststand / Tiefstand erreichen", "Im Jahr 2022 wurde der Höchststand erreicht."],
                  ["fracciones y proporciones", "die Hälfte, ein Drittel, ein Viertel, jeder Fünfte, die Mehrheit, eine Minderheit", "Jeder Dritte nutzt …"],
                  ["aproximación", "etwa, ungefähr, rund, knapp, mehr als, über, nahezu", "Rund 40 % der Befragten …"],
                  ["comparación", "doppelt so viele wie, deutlich mehr als, im Vergleich zu", "Doppelt so viele Frauen wie Männer …"]
                ], note: "Con cifras: <i>um</i> + cantidad indica la diferencia (<i>um 5 % gestiegen</i>); <i>auf</i> + cantidad indica el valor final (<i>auf 35 % gestiegen</i>); <i>von … auf …</i> marca el recorrido." },
                { type: "examples", title: "Describir un gráfico", items: [
                  { de: "Die Grafik zeigt, wie viele Menschen in Deutschland im Homeoffice arbeiten.", es: "El gráfico muestra cuántas personas trabajan desde casa en Alemania." },
                  { de: "Zwischen 2019 und 2022 ist der Anteil von 12 % auf 28 % gestiegen.", es: "Entre 2019 y 2022 el porcentaje ha subido del 12 % al 28 %." },
                  { de: "Auffällig ist, dass der Anteil danach leicht zurückgegangen ist.", es: "Llama la atención que el porcentaje después ha bajado ligeramente." },
                  { de: "Jeder vierte Befragte gab an, mindestens zwei Tage pro Woche zu Hause zu arbeiten.", es: "Uno de cada cuatro encuestados indicó que trabaja en casa al menos dos días por semana." },
                  { de: "Ein möglicher Grund dafür ist, dass viele Firmen ihre Büros verkleinert haben.", es: "Una posible razón es que muchas empresas han reducido sus oficinas." }
                ] },
                { type: "tip", title: "Cómo sonar fluido", html: "Prepara <b>palabras clave</b>, no un texto. Describe <b>2–3 datos relevantes</b> (el máximo, el mínimo, la evolución), no todos. Utiliza una frase de transición entre partes (<i>Kommen wir nun zu …, Nachdem ich die Zahlen vorgestellt habe, …</i>). Si te quedas en blanco, reformula: <i>Anders gesagt, …</i>." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>El porcentaje subió a 5 %</i> mal traducido: distingue <b>um 5 %</b> (diferencia) de <b>auf 5 %</b> (valor final).<br>❌ <i>die Mehrheit sind</i> → ✅ <i>die Mehrheit <b>ist</b> …</i> (singular) aunque en la práctica también se oye el plural en la lengua hablada.<br>❌ <i>Prozent</i> sin artículo: <i>40 Prozent der Befragten</i> con genitivo plural / <i>von</i>.<br>❌ <i>Die Grafik zeigt dass …</i> → ¡coma antes de <i>dass</i>!<br>❌ Leer un texto: el evaluador valora la <b>fluidez</b> y el contacto visual." }
              ],
              vocab: [
                { de: "der Anteil, -e", es: "el porcentaje, la proporción" },
                { de: "die Grafik, -en", es: "el gráfico" },
                { de: "die Statistik, -en", es: "la estadística" },
                { de: "der Befragte, -n", es: "el encuestado" },
                { de: "ansteigen (stieg an, angestiegen)", es: "aumentar" },
                { de: "zurückgehen (ging zurück, zurückgegangen)", es: "disminuir" },
                { de: "stagnieren", es: "estancarse" },
                { de: "auffällig", es: "llamativo" },
                { de: "der Höchststand", es: "el nivel máximo" },
                { de: "etwas entnehmen (entnahm, entnommen)", es: "deducir, extraer (datos)" },
                { de: "hervorgehen aus + D", es: "desprenderse de, deducirse de" },
                { de: "die Mehrheit / die Minderheit", es: "la mayoría / la minoría" }
              ],
              exercises: [
                { type: "mc", q: "„Der Anteil ist ___ 12 % ___ 28 % gestiegen.“", options: ["von … auf", "um … zu", "auf … von", "bei … in"], answer: 0, explain: "<b>von … auf …</b> indica el recorrido: de 12 % a 28 %." },
                { type: "mc", q: "¿Qué expresión significa «la mitad»?", options: ["die Hälfte", "ein Drittel", "ein Viertel", "die Mehrheit"], answer: 0, explain: "<i>die Hälfte</i> = 1/2; <i>ein Drittel</i> = 1/3; <i>ein Viertel</i> = 1/4. <i>Die Mehrheit</i> es más del 50 %." },
                { type: "mc", q: "„Aus der Statistik ___ hervor, dass die Zahl gesunken ist.“", options: ["geht", "gehen", "ging", "gegangen"], answer: 0, explain: "<i>hervorgehen</i> es separable: <i>Aus der Statistik geht hervor, dass …</i>" },
                { type: "fill", q: "Der Anteil ist um fünf Prozent ___ (zurückgehen, Perfekt).", answers: ["zurückgegangen"], explain: "Perfekt con <i>sein</i>: <i>ist zurückgegangen</i>." },
                { type: "fill", q: "Rund 40 Prozent ___ Befragten nutzen täglich das Internet.", answers: ["der"], explain: "<i>Prozent der Befragten</i>: genitivo plural." },
                { type: "order", q: "Ordena: «Llama la atención que el porcentaje ha bajado.»", words: ["Auffällig", "ist,", "dass", "der", "Anteil", "zurückgegangen", "ist."], explain: "Tras <i>dass</i> el verbo conjugado (<i>ist</i>) va al final, detrás del participio." },
                { type: "translate", q: "Uno de cada cuatro encuestados trabaja en casa.", answers: ["Jeder vierte Befragte arbeitet zu Hause.", "Jeder vierte Befragte arbeitet von zu Hause aus.", "Jeder vierte Befragte arbeitet im Homeoffice.", "Ein Viertel der Befragten arbeitet zu Hause.", "Ein Viertel der Befragten arbeitet im Homeoffice.", "Ein Viertel der Befragten arbeitet von zu Hause aus.", "Jeder Vierte arbeitet zu Hause.", "Jeder Vierte der Befragten arbeitet zu Hause.", "Jeder vierte Befragte arbeitet zuhause."], explain: "<i>jeder vierte</i> o <i>ein Viertel der</i> + genitivo plural." },
                { type: "speak", prompt: "Repite la frase para introducir un gráfico.", target: "Die Grafik zeigt, wie sich der Anteil der Radfahrer in den letzten zehn Jahren entwickelt hat." },
                { type: "speak", prompt: "Describe el siguiente gráfico (unos 6–8 frases). Datos: Nutzung von Streamingdiensten in Deutschland – 2015: 15 %, 2018: 32 %, 2021: 58 %, 2023: 64 %.", text: "Datos del gráfico «Nutzung von Streamingdiensten in Deutschland (% der Bevölkerung)»: 2015: 15 %, 2018: 32 %, 2021: 58 %, 2023: 64 %.", checklist: [
                  { label: "Presento el gráfico", keywords: ["grafik", "statistik", "zeigt", "geht hervor", "entnehmen"] },
                  { label: "Describo la evolución con verbos de tendencia", keywords: ["gestiegen", "ansteigen", "angestiegen", "zugenommen", "wachsen", "gewachsen", "steigt"] },
                  { label: "Cito cifras con von … auf / um", keywords: ["von ", "auf ", "um "] },
                  { label: "Señalo algo llamativo o una razón", keywords: ["auffällig", "grund", "erklären", "liegt daran", "deshalb"] },
                  { label: "Cierro con una conclusión", keywords: ["zusammenfassend", "insgesamt", "alles in allem", "abschließend", "fazit"] }
                ], model: "Die Grafik zeigt, wie sich die Nutzung von Streamingdiensten in Deutschland entwickelt hat. 2015 nutzten nur 15 Prozent der Bevölkerung solche Dienste. Bis 2018 ist der Anteil auf 32 Prozent gestiegen und hat sich damit mehr als verdoppelt. Besonders auffällig ist der Anstieg zwischen 2018 und 2021: In nur drei Jahren hat der Anteil um 26 Prozentpunkte zugenommen, auf 58 Prozent. Ein möglicher Grund dafür ist die Pandemie, in der viele Menschen mehr Zeit zu Hause verbracht haben. Danach ist das Wachstum langsamer geworden: 2023 lag der Anteil bei 64 Prozent. Zusammenfassend lässt sich sagen, dass Streaming inzwischen von der Mehrheit genutzt wird." },
                { type: "speak", prompt: "Presenta (3–4 minutos, o 10–12 frases) el tema «Wie viel Zeit verbringen wir am Smartphone?»: introduce el tema, comenta una estadística inventada (por ejemplo, el 70 % de los jóvenes pasa más de tres horas al día con el móvil), compara con España, da tu opinión y concluye.", checklist: [
                  { label: "Introduzco el tema", keywords: ["thema", "präsentation", "vorstellen", "geht es um"] },
                  { label: "Comento datos", keywords: ["prozent", "anteil", "statistik", "grafik", "jeder", "hälfte", "drittel"] },
                  { label: "Comparo con mi país", keywords: ["spanien", "bei uns", "im vergleich", "heimatland"] },
                  { label: "Doy mi opinión", keywords: ["meiner ansicht", "meiner meinung", "ich persönlich", "ich finde", "ich halte"] },
                  { label: "Cierro y doy las gracias", keywords: ["zusammenfassend", "abschließend", "insgesamt", "aufmerksamkeit", "danke"] }
                ], model: "Ich möchte Ihnen heute das Thema „Wie viel Zeit verbringen wir am Smartphone?“ vorstellen. Laut einer aktuellen Statistik verbringen rund 70 Prozent der Jugendlichen mehr als drei Stunden täglich mit dem Handy. Besonders auffällig ist, dass jeder Dritte angibt, nachts noch auf den Bildschirm zu schauen. Ein möglicher Grund dafür ist, dass soziale Netzwerke bewusst so gestaltet sind, dass man lange online bleibt. In Spanien sieht die Situation ähnlich aus; auch bei uns benutzen viele Jugendliche das Handy bis spät in die Nacht. Meiner Ansicht nach sollten Eltern und Schulen klare Regeln aufstellen, ohne das Handy komplett zu verbieten. Zusammenfassend lässt sich sagen, dass nicht die Technik das Problem ist, sondern der Umgang damit. Vielen Dank für Ihre Aufmerksamkeit!" }
              ]
            },
            // ===================== SPEAKING 2 =====================
            {
              id: "b2-1-s02",
              section: "speaking",
              title: "Discusión pro y contra",
              summary: "Argumentar, reaccionar a la opinión del otro, ceder y rebatir con cortesía en una discusión de B2 (unos 5 minutos).",
              theory: [
                { type: "text", title: "La tarea", html: "En la parte de <b>discusión</b> del examen oral tratas un tema polémico con tu compañero (por ejemplo, <i>«Sollte man Fleisch besteuern?»</i>). Se evalúa: <b>argumentar</b> con razones y ejemplos, <b>reaccionar</b> a lo que dice el otro, <b>ceder</b> o <b>rebatir</b> con cortesía, y <b>llegar a una conclusión o compromiso</b>. No se trata de ganar, sino de mantener una conversación natural y variada." },
                { type: "table", title: "Funciones y fórmulas", headers: ["Función", "Fórmulas"], rows: [
                  ["Abrir / tomar postura", "Ich bin der Meinung, dass … / Ich bin dafür / dagegen, weil … / Für mich steht fest, dass …"],
                  ["Argumentar", "Ein wichtiger Grund ist … / Man darf nicht vergessen, dass … / Das lässt sich am Beispiel von … zeigen."],
                  ["Mostrar acuerdo", "Da stimme ich Ihnen voll und ganz zu. / Genau, das sehe ich genauso. / Das ist ein guter Punkt."],
                  ["Acuerdo parcial", "Das stimmt zwar, aber … / Einerseits haben Sie recht, andererseits … / Bis zu einem gewissen Grad stimme ich zu."],
                  ["Rebatir con cortesía", "Das sehe ich anders, denn … / Ich verstehe Ihren Standpunkt, trotzdem … / Dem möchte ich widersprechen, weil …"],
                  ["Pedir aclaración", "Was meinen Sie damit genau? / Könnten Sie das näher erläutern? / Habe ich Sie richtig verstanden, dass …?"],
                  ["Compromiso / conclusión", "Wir könnten uns darauf einigen, dass … / Vielleicht wäre ein Kompromiss, … / Zusammenfassend können wir festhalten, dass …"]
                ] },
                { type: "examples", title: "Ejemplo de intercambio", items: [
                  { de: "A: Ich bin dafür, dass Fleisch höher besteuert wird, weil die Tierhaltung viel CO₂ verursacht.", es: "A: Estoy a favor de que se grave más la carne porque la ganadería genera mucho CO₂." },
                  { de: "B: Das stimmt zwar, aber dann würden vor allem Familien mit wenig Geld belastet.", es: "B: Es verdad, pero entonces se perjudicaría sobre todo a familias con pocos ingresos." },
                  { de: "A: Da haben Sie recht. Man könnte die Einnahmen aber nutzen, um Obst und Gemüse zu verbilligen.", es: "A: Tiene razón. Pero se podrían usar los ingresos para abaratar la fruta y la verdura." },
                  { de: "B: Das ist ein guter Punkt. Dann wäre ich bereit, über einen Kompromiss zu sprechen.", es: "B: Es un buen argumento. Entonces estaría dispuesto a hablar de un compromiso." }
                ] },
                { type: "tip", title: "Variedad = nota alta", html: "No repitas <i>Ich finde, dass</i> todo el rato. Alterna: <i>Meiner Ansicht nach, Ich vertrete die Auffassung, Aus meiner Sicht, Für mich steht fest, dass</i>. Usa <b>Konjunktiv II</b> para sonar cortés (<i>Ich würde sagen, …</i>, <i>Könnten Sie …?</i>) y <b>conectores</b> (<i>zwar … aber, einerseits … andererseits, zumal, dennoch</i>)." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Estoy de acuerdo</i> → <i>Ich bin einverstanden</i> / <i>Ich stimme zu</i>; ❌ <i>Ich bin einverstanden mit dir</i> → ✅ <i>Ich stimme dir zu</i> (<i>zustimmen</i> + Dativ).<br>❌ <i>Ich bin nicht einverstanden mit</i> sin continuar: da siempre la <b>razón</b> con <i>weil / denn</i>.<br>❌ Interrumpir sin fórmulas: usa <i>Darf ich kurz etwas dazu sagen?</i><br>❌ Responder solo «Ja» o «Nein»: desarrolla con una razón y un ejemplo." }
              ],
              vocab: [
                { de: "dafür / dagegen sein", es: "estar a favor / en contra" },
                { de: "zustimmen + D", es: "estar de acuerdo con" },
                { de: "widersprechen + D", es: "contradecir, discrepar" },
                { de: "der Standpunkt, -e", es: "el punto de vista" },
                { de: "erläutern", es: "explicar con detalle" },
                { de: "sich einigen auf + A", es: "ponerse de acuerdo en" },
                { de: "der Kompromiss, -e", es: "el compromiso" },
                { de: "besteuern", es: "gravar con impuestos" },
                { de: "belasten", es: "perjudicar, cargar" },
                { de: "die Einnahmen (Pl.)", es: "los ingresos" },
                { de: "festhalten", es: "dejar constancia, subrayar" },
                { de: "bis zu einem gewissen Grad", es: "hasta cierto punto" }
              ],
              exercises: [
                { type: "mc", q: "¿Qué frase expresa un acuerdo parcial?", options: ["Das stimmt zwar, aber ich sehe auch Nachteile.", "Das ist völlig falsch.", "Da stimme ich Ihnen voll und ganz zu.", "Ich habe keine Meinung."], answer: 0, explain: "<i>zwar … aber</i> concede un punto y añade una reserva." },
                { type: "mc", q: "„Ich stimme ___ zu.“ (du)", options: ["dir", "dich", "du", "dein"], answer: 0, explain: "<i>zustimmen</i> exige dativo: <i>Ich stimme dir zu.</i>" },
                { type: "mc", q: "Quieres pedir una aclaración con cortesía. ¿Cuál es la mejor opción?", options: ["Könnten Sie das bitte näher erläutern?", "Was soll das heißen?", "Das verstehe ich nicht.", "Erklären Sie das!"], answer: 0, explain: "Konjunktiv II + <i>bitte</i> = cortesía." },
                { type: "fill", q: "Einerseits haben Sie recht, ___ sehe ich ein Problem.", answers: ["andererseits"], explain: "<b>einerseits … andererseits</b> contrapone dos aspectos." },
                { type: "fill", q: "Wir könnten uns ___ einigen, dass beide Seiten nachgeben.", answers: ["darauf"], explain: "<i>sich einigen auf + Akk.</i> → <i>darauf, dass …</i>" },
                { type: "order", q: "Ordena: «Eso lo veo de otra manera, porque eso sería demasiado caro.»", words: ["Das", "sehe", "ich", "anders,", "weil", "das", "zu", "teuer", "wäre."], explain: "Principal con verbo en 2.ª posición (<i>sehe ich</i>) y subordinada con <i>weil</i> con el verbo al final (<i>wäre</i>)." },
                { type: "translate", q: "Entiendo su punto de vista, pero no estoy de acuerdo.", answers: ["Ich verstehe Ihren Standpunkt, aber ich stimme nicht zu.", "Ich verstehe Ihren Standpunkt, aber ich bin nicht einverstanden.", "Ich verstehe Ihren Standpunkt, trotzdem stimme ich nicht zu.", "Ich verstehe Ihren Standpunkt, aber ich sehe das anders.", "Ich verstehe Ihre Position, aber ich stimme nicht zu.", "Ich verstehe Ihre Meinung, aber ich bin nicht einverstanden.", "Ich verstehe Ihren Standpunkt, aber ich bin anderer Meinung.", "Ich kann Ihren Standpunkt nachvollziehen, aber ich stimme nicht zu."], explain: "Fórmula cortés para discrepar: <i>Ich verstehe …, aber …</i>. <i>zustimmen</i> con dativo; <i>einverstanden sein</i> también es válido." },
                { type: "speak", prompt: "Repite la frase para rebatir con cortesía.", target: "Ich verstehe Ihren Standpunkt, trotzdem möchte ich widersprechen, weil das auf lange Sicht zu teuer wäre." },
                { type: "speak", prompt: "Discute con un compañero imaginario el tema «Sollte man in Städten Autos aus der Innenstadt verbannen?». Toma postura (a favor o en contra), da dos argumentos, reacciona a un contraargumento («Aber dann leidet der Einzelhandel!») y propón un compromiso. (8–10 frases)", checklist: [
                  { label: "Tomo postura", keywords: ["meiner meinung", "ich bin dafür", "ich bin dagegen", "ich bin der", "ich finde", "aus meiner sicht"] },
                  { label: "Doy argumentos con razón", keywords: ["weil", "denn", "da ", "zum beispiel", "beispielsweise", "grund"] },
                  { label: "Reacciono al contraargumento", keywords: ["zwar", "einzelhandel", "das stimmt", "da haben sie recht", "einerseits", "andererseits", "ich verstehe"] },
                  { label: "Propongo un compromiso", keywords: ["kompromiss", "einigen", "könnte", "vielleicht", "wäre", "zum beispiel"] }
                ], model: "Meiner Meinung nach sollte man Autos aus der Innenstadt verbannen, weil der Verkehr viel Lärm und Abgase verursacht. Außerdem werden Straßen sicherer, zumal vor allem Kinder und ältere Menschen unter dem Autoverkehr leiden. Ihr Einwand, dass der Einzelhandel darunter leide, stimmt zwar bis zu einem gewissen Grad. Allerdings zeigen Beispiele aus anderen Städten, dass autofreie Zonen mehr Kunden anziehen, weil die Menschen entspannter einkaufen. Wir könnten uns vielleicht darauf einigen, dass Lieferverkehr am frühen Morgen erlaubt bleibt und dass es günstige Parkhäuser am Stadtrand gibt." },
                { type: "speak", prompt: "Tu compañero dice: «Ich finde, dass Hausaufgaben abgeschafft werden sollten.» Reacciona (6–8 frases): muestra acuerdo parcial o desacuerdo con una razón, pide una aclaración y cierra con tu postura final.", checklist: [
                  { label: "Reacciono a su opinión", keywords: ["stimme", "sehe", "meinung", "standpunkt", "recht", "zwar"] },
                  { label: "Doy una razón", keywords: ["weil", "denn", "da ", "grund", "beispiel"] },
                  { label: "Pido una aclaración", keywords: ["meinen sie", "meinst du", "näher", "genauer", "erläutern", "erklären"] },
                  { label: "Cierro con mi postura", keywords: ["insgesamt", "zusammenfassend", "deshalb", "daher", "letztlich", "alles in allem"] }
                ], model: "Da stimme ich dir nur teilweise zu. Einerseits sind Hausaufgaben für viele Kinder eine Belastung, andererseits üben sie dadurch den Stoff. Was meinst du genau mit „abschaffen“? Alle Hausaufgaben oder nur die in den unteren Klassen? Ich wäre dafür, sie zu reduzieren, statt sie komplett zu streichen, denn regelmäßiges Üben hilft beim Lernen. Insgesamt sollte die Qualität der Aufgaben wichtiger sein als die Menge." }
              ]
            },
            // ===================== MEDIATION 1 =====================
            {
              id: "b2-1-m01",
              section: "mediation",
              title: "Resumir un texto de un idioma a otro",
              summary: "Mediar textos informativos: extraer lo esencial de un artículo en español y explicarlo en alemán, y al revés, con un resumen claro y adaptado al destinatario.",
              theory: [
                { type: "text", title: "Mediar en B2", html: "En B2 la mediación textual consiste en <b>transmitir de forma clara y organizada la información de un texto largo</b> a alguien que no lo entiende (por idioma o por conocimiento). No se traduce frase a frase: se <b>seleccionas, reorganizas y reformulas</b>.<br>Pasos:<br>1. <b>Identifica el propósito</b>: ¿para quién y para qué lo cuentas?<br>2. <b>Subraya la información clave</b> (hechos, cifras, conclusiones); elimina ejemplos y detalles secundarios.<br>3. <b>Reorganiza</b>: tema → datos principales → consecuencia o recomendación.<br>4. <b>Reformula con tus propias palabras</b> y usa conectores.<br>5. <b>Mantén la neutralidad</b>: no añadas opiniones propias. Si quieres comentar, hazlo al final y señálalo (<i>Meiner Meinung nach …</i>)." },
                { type: "table", title: "Expresiones para resumir y reproducir", headers: ["Función", "Alemán", "Español"], rows: [
                  ["Presentar la fuente", "In dem Artikel geht es um … / Der Text behandelt …", "El artículo trata de…"],
                  ["Resumir", "Kurz gesagt, … / Zusammenfassend lässt sich sagen, dass …", "En resumen…"],
                  ["Atribuir ideas", "Laut dem Autor … / Dem Text zufolge … / Der Autor betont, dass …", "Según el autor…"],
                  ["Discurso indirecto", "Er sagt, er habe … / Sie behauptet, es gebe …", "Dice que…"],
                  ["Cifras y datos", "Es wird berichtet, dass … / Nach Angaben von … / Rund 30 % …", "Según datos de…"],
                  ["Conclusión", "Daraus folgt, dass … / Die Autorin empfiehlt, …", "De ello se deduce que…"]
                ] },
                { type: "examples", title: "Ejemplo de resumen", items: [
                  { de: "In dem Artikel geht es darum, dass immer mehr Menschen in Spanien aufs Land ziehen.", es: "El artículo trata de que cada vez más personas en España se mudan al campo." },
                  { de: "Dem Text zufolge liegt das hauptsächlich an den hohen Mieten und an der Möglichkeit, im Homeoffice zu arbeiten.", es: "Según el texto, esto se debe sobre todo a los alquileres altos y a la posibilidad de teletrabajar." },
                  { de: "Die Autorin betont, dass viele Dörfer dadurch wieder Schulen und Geschäfte bekommen.", es: "La autora subraya que muchos pueblos recuperan así escuelas y comercios." }
                ] },
                { type: "tip", title: "Menos es más", html: "Un buen resumen ocupa aproximadamente <b>entre un cuarto y un tercio</b> del texto original. Si tu resumen es casi tan largo como el original, has traducido, no mediado." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ Copiar la estructura de frases española: <i>Se dice que los jóvenes se van</i> → ✅ <i>Es heißt, dass junge Leute wegziehen</i> / <i>Man sagt, …</i><br>❌ Traducir literalmente expresiones españolas: <i>dar a luz una ley</i>… → busca el equivalente natural.<br>❌ Olvidar la fuente: añade <i>laut …</i> o <i>dem Text zufolge</i> para marcar que no es tu opinión.<br>❌ Usar solo Präsens simple: para contar lo ocurrido usa el Perfekt o el Präteritum de forma coherente." }
              ],
              vocab: [
                { de: "zusammenfassen", es: "resumir" },
                { de: "wiedergeben (gab wieder, wiedergegeben)", es: "reproducir, transmitir" },
                { de: "betonen", es: "subrayar" },
                { de: "dem Text zufolge", es: "según el texto" },
                { de: "nach Angaben von + D", es: "según datos de" },
                { de: "behandeln", es: "tratar (un tema)" },
                { de: "hauptsächlich", es: "principalmente" },
                { de: "dadurch", es: "de este modo, por ello" },
                { de: "das Dorf, ¨-er", es: "el pueblo" },
                { de: "der Adressat, -en", es: "el destinatario" },
                { de: "sinngemäß", es: "en esencia, con el mismo sentido" },
                { de: "sich beschränken auf + A", es: "limitarse a" }
              ],
              exercises: [
                { type: "mc", q: "¿Cuál es la mejor forma de empezar el resumen de un artículo?", options: ["In dem Artikel geht es darum, dass …", "Ich finde den Artikel langweilig, weil …", "Übersetzung: Satz 1 …", "Hallo, ich habe etwas gelesen."], answer: 0, explain: "Presentar el tema con <i>In dem Artikel geht es um / darum, dass</i> es la fórmula neutral y clara." },
                { type: "mc", q: "¿Qué expresión atribuye una idea al texto en lugar de presentarla como tuya?", options: ["Dem Text zufolge …", "Ich glaube, dass …", "Meiner Meinung nach …", "Ich bin sicher, dass …"], answer: 0, explain: "<i>Dem Text zufolge</i> (según el texto) marca claramente la fuente." },
                { type: "fill", q: "___ Angaben der Stadt haben im vergangenen Jahr 5 000 Menschen ihren Wohnort gewechselt.", answers: ["Nach"], explain: "<i>nach Angaben + Genitiv</i> = según datos de: <i>Nach Angaben der Stadt …</i>" },
                { type: "translate", q: "Según la autora, muchos pueblos recuperan escuelas y comercios.", answers: ["Laut der Autorin bekommen viele Dörfer wieder Schulen und Geschäfte.", "Der Autorin zufolge bekommen viele Dörfer wieder Schulen und Geschäfte.", "Laut der Autorin erhalten viele Dörfer wieder Schulen und Geschäfte.", "Der Autorin zufolge erhalten viele Dörfer wieder Schulen und Geschäfte.", "Laut der Autorin bekommen viele Dörfer wieder Schulen und Läden.", "Der Autorin zufolge bekommen viele Dörfer wieder Schulen und Läden.", "Laut der Autorin haben viele Dörfer wieder Schulen und Geschäfte."], explain: "<i>laut</i> + Dativ/Genitivo y <i>zufolge</i> pospuesto con dativo: <i>Der Autorin zufolge</i>." },
                { type: "order", q: "Ordena: «La autora subraya que esto es una oportunidad para el campo.»", words: ["Die", "Autorin", "betont,", "dass", "das", "eine", "Chance", "für", "das", "Land", "ist."], explain: "<i>betonen, dass …</i> + verbo al final (<i>ist</i>)." },
                { type: "write", prompt: "Un colega alemán, Markus, no entiende español y quiere saber de qué trata este artículo. Resume en alemán (60–80 palabras) lo esencial: tema, causas, consecuencias y qué piden los expertos.", source: "Las viviendas turísticas se han multiplicado en los últimos diez años en las grandes ciudades españolas. Según un informe municipal, en el centro de algunos barrios una de cada cuatro viviendas se destina ya al alquiler turístico. Los vecinos denuncian que los precios del alquiler de larga duración han subido un 30 % y que muchos residentes de toda la vida se ven obligados a irse. Además, se quejan del ruido y del continuo ir y venir de turistas. Los defensores del sector argumentan que el alquiler turístico genera ingresos y empleo. Los expertos piden que los ayuntamientos limiten el número de licencias y que se controle mejor el cumplimiento de las normas.", minWords: 60, checklist: [
                  { label: "Presento el tema (viviendas turísticas)", keywords: ["ferienwohnung", "touristisch", "touristen", "airbnb", "vermietung"] },
                  { label: "Doy un dato (uno de cada cuatro / 30 %)", keywords: ["viertel", "30", "prozent", "jede vierte", "jeder vierte"] },
                  { label: "Causas / problemas (alquileres, ruido, vecinos)", keywords: ["miete", "lärm", "laerm", "anwohner", "verdrängt", "vertrieben"] },
                  { label: "Menciono el argumento a favor", keywords: ["einnahmen", "arbeitsplätze", "arbeitsplaetze", "befürworter", "befuerworter", "vorteil"] },
                  { label: "Fórmula para atribuir la información", keywords: ["laut", "zufolge", "in dem artikel", "geht es", "nach angaben"] },
                  { label: "Qué piden los expertos", keywords: ["experten", "lizenzen", "begrenzen", "beschränken", "beschraenken", "kontroll"] }
                ], model: "In dem Artikel geht es um die starke Zunahme von Ferienwohnungen in spanischen Großstädten. Einem städtischen Bericht zufolge wird in manchen Vierteln bereits jede vierte Wohnung an Touristen vermietet. Die Anwohner kritisieren, dass die Mieten um 30 Prozent gestiegen sind und viele langjährige Bewohner wegziehen müssen. Zudem beschweren sie sich über Lärm. Befürworter betonen dagegen die Einnahmen und Arbeitsplätze. Experten fordern, dass die Städte die Zahl der Lizenzen begrenzen und die Regeln besser kontrollieren." },
                { type: "write", prompt: "Tu amiga española Inés no habla alemán y quiere saber qué dice el siguiente texto sobre el sistema escolar alemán. Resúmeselo en español (50–70 palabras): ideas principales y una diferencia con España.", text: "Nach der vierten Klasse der Grundschule entscheiden Eltern und Lehrkräfte in den meisten Bundesländern, auf welche weiterführende Schule ein Kind gehen soll: Hauptschule, Realschule oder Gymnasium. Kritiker bemängeln, dass diese frühe Entscheidung die Chancen von Kindern aus Familien ohne Akademiker verschlechtert. Befürworter dagegen argumentieren, dass die Schulformen die Kinder gezielter fördern können. In den letzten Jahren haben einige Länder die Schulformen zusammengelegt, um die Übergänge flexibler zu gestalten. Ein Wechsel zwischen den Schularten ist theoretisch möglich, kommt in der Praxis aber selten vor.", minWords: 50, checklist: [
                  { label: "Menciono la división tras 4.º de primaria", keywords: ["cuarto", "4", "primaria"] },
                  { label: "Menciono los tipos de escuela", keywords: ["gymnasium", "instituto", "escuela", "colegio", "realschule"] },
                  { label: "Incluyo la crítica (oportunidades)", keywords: ["crític", "critic", "oportunidad", "desigualdad", "desventaja"] },
                  { label: "Incluyo la defensa (apoyo específico)", keywords: ["defensor", "partidario", "apoyar", "fomentar", "favorec"] },
                  { label: "Comparo con España", keywords: ["españa", "en españa", "a diferencia"] }
                ], model: "El texto explica que en Alemania, tras cuarto de primaria, se decide a qué tipo de centro irá cada alumno: Hauptschule, Realschule o instituto de bachillerato (Gymnasium). Los críticos dicen que esa decisión tan temprana perjudica a los niños de familias sin estudios universitarios; los defensores creen que permite apoyar mejor a cada alumno. Algunos estados han unificado los tipos de centro. A diferencia de España, donde todos siguen juntos hasta los 16 años, el cambio de itinerario en Alemania es raro." },
                { type: "speak", prompt: "Cuéntale en alemán a un compañero (6–8 frases) qué dice este texto sobre las bicicletas eléctricas. Empieza con «In dem Text geht es um…» y menciona causa, ventaja y riesgo.", source: "Las bicicletas eléctricas se han convertido en uno de los productos más vendidos en España. El principal motivo es que facilitan los desplazamientos en ciudades con cuestas y permiten llegar al trabajo sin sudar. Además, son más baratas que un coche y no contaminan. Sin embargo, la policía advierte de que el número de accidentes ha aumentado porque muchos usuarios no llevan casco ni respetan las normas. Los expertos recomiendan un curso breve de seguridad vial y hacer obligatorio el casco.", checklist: [
                  { label: "Empiezo con la fórmula de presentación", keywords: ["geht es um", "handelt von", "der text"] },
                  { label: "Menciono la causa del éxito", keywords: ["hügel", "huegel", "schwitzen", "arbeit", "bequem", "einfach"] },
                  { label: "Menciono una ventaja (barata, ecológica)", keywords: ["günstiger", "guenstiger", "billiger", "umwelt", "ökolog", "oekolog"] },
                  { label: "Menciono el riesgo (accidentes, casco)", keywords: ["unfälle", "unfaelle", "helm", "gefahr", "risiko"] },
                  { label: "Menciono la recomendación de los expertos", keywords: ["experten", "empfehlen", "kurs", "pflicht"] }
                ], model: "In dem Text geht es um Elektrofahrräder in Spanien. Sie sind sehr beliebt, weil man damit auch in Städten mit vielen Hügeln bequem zur Arbeit kommen kann, ohne zu schwitzen. Außerdem sind sie günstiger als ein Auto und umweltfreundlich. Die Polizei warnt aber, dass es mehr Unfälle gibt, weil viele Fahrer keinen Helm tragen und sich nicht an die Regeln halten. Deshalb empfehlen Experten einen kurzen Sicherheitskurs und eine Helmpflicht." }
              ]
            },
            // ===================== MEDIATION 2 =====================
            {
              id: "b2-1-m02",
              section: "mediation",
              title: "Adaptar el registro y reformular un mensaje",
              summary: "Convertir un mensaje informal en un correo formal y explicar a un familiar el contenido de una carta oficial alemana, ajustando tono, vocabulario y estructura.",
              theory: [
                { type: "text", title: "Adaptar el mensaje al destinatario", html: "A menudo hay que <b>reformular</b> un mensaje para otra persona o situación: de una nota informal a un correo formal, o de una carta oficial llena de términos jurídicos a una explicación sencilla. Cambian:<br>• el <b>tratamiento</b> (<i>du</i> ↔ <i>Sie</i>);<br>• el <b>léxico</b> (<i>kriegen</i> ↔ <i>erhalten</i>);<br>• la <b>sintaxis</b>: frases cortas y elípticas ↔ frases completas con nominalización y Konjunktiv II de cortesía;<br>• el <b>nivel de detalle</b>: lo importante para el destinatario." },
                { type: "table", title: "De informal a formal", headers: ["Informal", "Formal", "Español"], rows: [
                  ["Hi Frau Maier, ich kann morgen nicht.", "Sehr geehrte Frau Maier, leider kann ich morgen nicht an dem Termin teilnehmen.", "No puedo mañana"],
                  ["Kannst du mir die Unterlagen schicken?", "Könnten Sie mir bitte die Unterlagen zusenden?", "¿Me envías / podría enviarme…?"],
                  ["Ich krieg das Geld nicht.", "Ich habe die Zahlung bisher nicht erhalten.", "No he recibido el dinero"],
                  ["Das ist doof gelaufen.", "Leider ist ein Fehler aufgetreten.", "Ha salido mal"],
                  ["Meld dich mal!", "Ich würde mich über eine Rückmeldung freuen.", "Ponte en contacto"],
                  ["Bis bald!", "Mit freundlichen Grüßen", "Hasta pronto / Atentamente"]
                ] },
                { type: "table", title: "De formal (jurídico) a lenguaje claro", headers: ["Formal", "Más claro", "Español"], rows: [
                  ["Wir bitten Sie, die Unterlagen bis zum 15.05. einzureichen.", "Bitte schick die Unterlagen bis zum 15. Mai.", "Entrega los documentos antes del 15 de mayo"],
                  ["Andernfalls wird der Antrag abgelehnt.", "Wenn du das nicht machst, sagt das Amt Nein.", "Si no, se rechaza la solicitud"],
                  ["Hiermit wird Ihnen mitgeteilt, dass …", "Das Amt schreibt dir, dass …", "Se le comunica que…"],
                  ["Gegen diesen Bescheid kann Widerspruch eingelegt werden.", "Wenn du damit nicht einverstanden bist, kannst du dich wehren.", "Se puede recurrir"]
                ] },
                { type: "tip", title: "Cómo explicar una carta oficial a alguien", html: "1. Empieza con <b>lo esencial</b>: <i>Das Amt schreibt, dass …</i><br>2. Di <b>qué tiene que hacer</b> la persona y <b>cuándo</b>: <i>Du musst bis … …</i><br>3. Explica las <b>consecuencias</b> de no hacerlo.<br>4. Deja de lado el lenguaje burocrático, pero conserva <b>fechas, importes y nombres</b>, que son datos críticos." },
                { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ Mantener el tuteo en un correo formal: <i>Kannst du mir …?</i> → <i>Könnten Sie mir …?</i><br>❌ Formalidad excesiva a un amigo: <i>Hiermit teile ich Ihnen mit …</i><br>❌ Traducir <i>Estimado</i> por <i>Lieber</i> en un correo formal.<br>❌ Omitir fechas y plazos al resumir un documento oficial." }
              ],
              vocab: [
                { de: "zusenden", es: "enviar, remitir" },
                { de: "einreichen", es: "presentar, entregar (documentos)" },
                { de: "der Antrag, ¨-e", es: "la solicitud" },
                { de: "ablehnen", es: "rechazar" },
                { de: "der Bescheid, -e", es: "la resolución, la notificación oficial" },
                { de: "Widerspruch einlegen", es: "presentar un recurso" },
                { de: "die Rückmeldung, -en", es: "la respuesta, la confirmación" },
                { de: "andernfalls", es: "de lo contrario" },
                { de: "die Frist, -en", es: "el plazo" },
                { de: "umformulieren", es: "reformular" },
                { de: "das Amt, ¨-er", es: "la oficina oficial, la administración" },
                { de: "der Mietvertrag, ¨-e", es: "el contrato de alquiler" }
              ],
              exercises: [
                { type: "mc", q: "¿Cuál es la versión formal de «Kannst du mir die Unterlagen schicken?»", options: ["Könnten Sie mir bitte die Unterlagen zusenden?", "Schick mir die Unterlagen!", "Hast du die Unterlagen?", "Ich will die Unterlagen."], answer: 0, explain: "Cambia <i>du</i> → <i>Sie</i>, usa Konjunktiv II (<i>könnten</i>), <i>bitte</i> y un verbo más formal (<i>zusenden</i>)." },
                { type: "mc", q: "¿Qué frase es la más apropiada para un correo a un casero al que no conoces?", options: ["Ich würde mich freuen, wenn Sie mir bis Freitag antworten könnten.", "Melde dich bis Freitag!", "Antworte bitte schnell.", "Ich warte auf dich."], answer: 0, explain: "Fórmula cortés con Konjunktiv II y <i>Sie</i>." },
                { type: "fill", q: "Ich habe die Zahlung bisher nicht ___ (erhalten / kriegen: forma formal).", answers: ["erhalten"], explain: "<i>erhalten</i> es la versión formal de <i>bekommen / kriegen</i>." },
                { type: "fill", q: "___ wird der Antrag abgelehnt. (de lo contrario)", answers: ["Andernfalls", "Anderenfalls"], explain: "<i>andernfalls</i> es un adverbio conjuntivo: provoca inversión (<i>Andernfalls wird der Antrag abgelehnt</i>)." },
                { type: "translate", q: "Le ruego que me envíe el contrato de alquiler.", answers: ["Ich bitte Sie, mir den Mietvertrag zuzusenden.", "Ich bitte Sie, mir den Mietvertrag zu schicken.", "Bitte senden Sie mir den Mietvertrag zu.", "Bitte schicken Sie mir den Mietvertrag.", "Ich bitte Sie darum, mir den Mietvertrag zuzusenden.", "Ich bitte Sie, mir den Mietvertrag zuzuschicken.", "Könnten Sie mir bitte den Mietvertrag zusenden?", "Könnten Sie mir bitte den Mietvertrag schicken?"], explain: "<i>bitten + Akk. + zu + Inf.</i> con separable: <i>zuzusenden</i>." },
                { type: "write", prompt: "Tu amigo alemán Leo te ha escrito este mensaje informal para su profesora, pero quiere que lo conviertas en un correo formal. Reescríbelo en alemán formal (unas 50–60 palabras).", text: "Hi Frau Becker, ich kann morgen nicht zur Prüfung kommen, weil ich krank bin. Hab schon beim Arzt angerufen und krieg morgen ein Attest. Kann ich die Prüfung nächste Woche nachholen? Danke und bis bald!", minWords: 40, checklist: [
                  { label: "Saludo formal", keywords: ["sehr geehrte frau becker"] },
                  { label: "Explico la ausencia con motivo", keywords: ["krank", "erkrankt", "leider", "nicht teilnehmen", "nicht kommen"] },
                  { label: "Menciono el certificado médico", keywords: ["attest", "arzt", "bescheinigung"] },
                  { label: "Petición cortés para repetir el examen", keywords: ["könnte", "koennte", "wäre es möglich", "waere es moeglich", "würde", "wuerde", "nachholen", "nachschreiben"] },
                  { label: "Despedida formal", keywords: ["freundlichen grüßen", "freundlichen gruessen"] }
                ], model: "Sehr geehrte Frau Becker,\nleider kann ich morgen aufgrund einer Erkrankung nicht an der Prüfung teilnehmen. Ich habe bereits meinen Arzt kontaktiert und werde ein Attest erhalten, das ich Ihnen nachreichen kann. Wäre es möglich, die Prüfung nächste Woche nachzuholen?\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nLeo Fischer" },
                { type: "write", prompt: "Tu padre te envía una foto de una carta alemana de la administración y no la entiende. Explícale en español de manera sencilla (unas 50 palabras) qué dice y qué debe hacer.", text: "Sehr geehrter Herr García,\nIhr Antrag auf Wohngeld vom 3. April ist bei uns eingegangen. Zur weiteren Bearbeitung benötigen wir noch Ihre aktuellen Kontoauszüge der letzten drei Monate sowie eine Kopie Ihres Mietvertrags. Bitte reichen Sie diese Unterlagen bis zum 30. April ein. Andernfalls kann Ihr Antrag nicht bearbeitet werden und wird abgelehnt.\nMit freundlichen Grüßen\nIhre Stadtverwaltung", minWords: 40, checklist: [
                  { label: "Digo que recibieron la solicitud de ayuda de alquiler", keywords: ["solicitud", "vivienda", "alquiler", "wohngeld", "ayuda"] },
                  { label: "Digo qué documentos debe presentar", keywords: ["extracto", "extractos", "cuenta", "contrato"] },
                  { label: "Doy el plazo (30 de abril)", keywords: ["30", "abril"] },
                  { label: "Explico la consecuencia", keywords: ["rechaz", "denegar", "denegada", "no se tramita", "no podrán", "no podrá"] }
                ], model: "Papá, la carta dice que han recibido tu solicitud de ayuda para el alquiler (Wohngeld) del 3 de abril. Para seguir adelante necesitan los extractos de tu cuenta de los últimos tres meses y una copia de tu contrato de alquiler. Tienes que entregarlos antes del 30 de abril. Si no lo haces, no podrán tramitar tu solicitud y la rechazarán." },
                { type: "speak", prompt: "Explícale oralmente en alemán a tu casero (formal, 4–6 frases) que la calefacción de tu piso no funciona desde hace tres días, que ya avisaste el lunes y que necesitas una reparación esta semana.", source: "Notas: calefacción rota desde hace 3 días; avisé el lunes por teléfono; nadie ha venido; necesito reparación esta semana.", checklist: [
                  { label: "Tratamiento formal (Sie / Ihnen)", keywords: ["sie", "ihnen", "ihr"] },
                  { label: "Describo el problema", keywords: ["heizung", "funktioniert nicht", "kaputt", "seit drei tagen"] },
                  { label: "Menciono que ya avisé", keywords: ["montag", "angerufen", "informiert", "gemeldet", "bescheid"] },
                  { label: "Petición cortés", keywords: ["könnten", "koennten", "wäre", "waere", "dankbar", "bitte", "würde", "wuerde"] }
                ], model: "Guten Tag, Herr Weber. Leider muss ich Ihnen mitteilen, dass die Heizung in meiner Wohnung seit drei Tagen nicht mehr funktioniert. Ich habe Sie bereits am Montag telefonisch informiert, aber es ist bisher niemand gekommen. Ich wäre Ihnen sehr dankbar, wenn Sie noch diese Woche einen Techniker schicken könnten. Vielen Dank für Ihr Verständnis." }
              ]
            }
          ]
        });

