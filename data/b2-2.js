window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "b2-2",
  code: "B2.2",
  cefr: "B2",
  order: 8,
  title: "Hacia el examen B2",
  description: "Segundo tramo del nivel B2 y preparación directa del examen: Konjunktiv I y discurso indirecto completo, Konjunktiv II avanzado, uso subjetivo de los verbos modales, Funktionsverbgefüge, construcciones de infinitivo y conectores adverbiales, partículas modales y gramática del texto. Además, entrenamiento de las cuatro destrezas con tareas del tipo Goethe-Zertifikat B2, telc y ÖSD, y mediación entre español y alemán.",
  goals: [
    "Reproducir lo dicho por otros con Konjunktiv I y Konjunktiv II en estilo periodístico",
    "Expresar irrealidad en el pasado, deseos, comparaciones irreales y cortesía con Konjunktiv II",
    "Expresar suposiciones y rumores con el uso subjetivo de los verbos modales y el Futur I/II",
    "Reconocer y usar Funktionsverbgefüge y expresiones fijas del lenguaje formal",
    "Construir infinitivos con zu y enlazar ideas con conectores adverbiales (dementsprechend, hingegen, allerdings…)",
    "Entender y usar partículas modales y marcadores del discurso hablado con naturalidad",
    "Organizar el texto: Vorfeld, Mittelfeld, Nachfeld, formación de palabras y cohesión con Pronominaladverbien",
    "Comprender artículos, opiniones de lectores, entrevistas, noticias y conferencias de nivel B2",
    "Escribir comentarios argumentativos, aportaciones a foros, cartas formales e informes",
    "Presentar un gráfico, discutir con pros y contras y mediar entre español y alemán adaptando el registro"
  ],
  lessons: [
    // ===================== GRAMMAR 1: KONJUNKTIV I =====================
    {
      id: "b2-2-g01",
      section: "grammar",
      title: "Konjunktiv I y discurso indirecto completo",
      summary: "Formas del Konjunktiv I, los tiempos del discurso indirecto, cuándo sustituirlo por Konjunktiv II o por la forma con würde, y el registro periodístico.",
      theory: [
        { type: "text", title: "Para qué sirve el Konjunktiv I", html: "En B1 viste el discurso indirecto «de andar por casa»: <i>Er sagt, dass er müde ist.</i> En <b>periódicos, noticias, informes y textos académicos</b> se usa el <b>Konjunktiv I</b> para marcar que <b>el periodista no se hace responsable</b> de lo que dice otra persona: <i>Der Minister sagte, die Reform <b>sei</b> notwendig.</i><br>El Konjunktiv I no expresa irrealidad (eso es el Konjunktiv II): expresa <b>distancia</b>: «según esta persona…». Por eso lo verás sobre todo con <i>sagen, erklären, behaupten, berichten, mitteilen, meinen, betonen, fragen…</i><br>El discurso indirecto sin <i>dass</i> mantiene el orden de una frase principal (verbo en 2.ª posición): <i>Er sagte, er <b>habe</b> keine Zeit.</i> Con <i>dass</i>, el verbo va al final: <i>Er sagte, dass er keine Zeit <b>habe</b>.</i>" },
        { type: "table", title: "Formación: raíz del infinitivo + terminaciones", headers: ["Persona", "sein", "haben", "werden", "können", "kommen"], rows: [
          ["ich", "sei", "habe", "werde", "könne", "komme"],
          ["du", "sei(e)st", "habest", "werdest", "könnest", "kommest"],
          ["er / sie / es", "sei", "habe", "werde", "könne", "komme"],
          ["wir", "seien", "haben*", "werden*", "können*", "kommen*"],
          ["ihr", "seiet", "habet", "werdet*", "könnet", "kommet"],
          ["sie / Sie", "seien", "haben*", "werden*", "können*", "kommen*"]
        ], note: "Las terminaciones son -e, -est, -e, -en, -et, -en (sin cambio de vocal; <i>sein</i> es especial: <i>er sei</i>, sin -e final). Las formas con * son <b>idénticas al indicativo</b>: en ese caso no se nota que es Konjunktiv I y se pasa a Konjunktiv II. En la práctica, <b>casi solo se usa la 3.ª persona del singular</b> (<i>er / sie / es</i>) y <i>sein</i> en plural (<i>sie seien</i>)." },
        { type: "table", title: "Los tiempos del discurso indirecto", headers: ["Habla directa", "Discurso indirecto (Konj. I)", "Regla"], rows: [
          ["„Ich bin müde.“ / „Ich war müde.“", "Er sagte, er sei müde.", "Presente: Konjunktiv I Präsens."],
          ["„Ich habe gearbeitet.“ / „Ich arbeitete.“ / „Ich hatte gearbeitet.“", "Er sagte, er habe gearbeitet.", "Cualquier pasado: <b>habe / sei + participio II</b> (Konjunktiv I Perfekt)."],
          ["„Ich bin gefahren.“", "Er sagte, er sei gefahren.", "Verbos de movimiento: <i>sei</i> + participio."],
          ["„Ich werde kommen.“", "Er sagte, er werde kommen.", "Futuro: <b>werde + infinitivo</b>."],
          ["„Komm pünktlich!“", "Er sagte, ich solle pünktlich kommen.", "Imperativo: <b>sollen</b> (o <i>mögen</i>, más literario)."],
          ["„Hast du Zeit?“", "Er fragte, ob ich Zeit habe.", "Pregunta de sí/no: <b>ob</b>."],
          ["„Wann kommst du?“", "Er fragte, wann ich komme.", "Pregunta con partícula interrogativa: se mantiene (<i>wann, wo, warum…</i>)."]
        ], note: "Los pronombres y las expresiones de tiempo se adaptan al nuevo hablante: <i>„Ich komme <u>morgen</u>.“ → Er sagte, er komme <u>am nächsten Tag</u>.</i>" },
        { type: "text", title: "Cuando el Konjunktiv I no se nota: usa Konjunktiv II", html: "Regla de oro: <b>si el Konjunktiv I coincide con el indicativo, se usa el Konjunktiv II</b> para que se vea claramente que es discurso indirecto.<br>• <i>„Wir haben Zeit.“</i> → <i>Sie sagten, sie <b>hätten</b> Zeit.</i> (no <i>haben</i>: sería indicativo).<br>• <i>„Ich komme später.“</i> (ich) → <i>Ich sagte, ich <b>käme</b> später.</i>; aquí <i>komme</i> = indicativo, por eso <i>käme</i>.<br>• <i>„Sie kommen später.“</i> → <i>Sie sagten, sie <b>kämen</b> später.</i><br>Si el Konjunktiv II de un verbo regular también coincide con el Präteritum (<i>sie kauften, sie arbeiteten</i>), se usa la <b>forma con würde</b>: <i>Sie sagten, sie <b>würden</b> morgen <b>arbeiten</b>.</i> (porque <i>sie arbeiteten</i> parecería pasado).<br>Para el pasado, en vez de <i>sie haben gearbeitet</i> se dice <i>sie <b>hätten</b> gearbeitet</i>; en vez de <i>sie sind gekommen</i>, <i>sie <b>wären</b> gekommen</i>." },
        { type: "examples", title: "Discurso indirecto en la prensa", items: [
          { de: "Der Minister sagte, die Reform <b>sei</b> dringend notwendig.", es: "El ministro dijo que la reforma era urgentemente necesaria." },
          { de: "Die Sprecherin erklärte, das Unternehmen <b>habe</b> im letzten Jahr hohe Gewinne <b>erzielt</b>.", es: "La portavoz explicó que la empresa había obtenido grandes beneficios el año pasado.", note: "Pasado → habe + participio II." },
          { de: "Der Mann behauptet, er <b>sei</b> nie dort <b>gewesen</b>.", es: "El hombre afirma que nunca estuvo allí." },
          { de: "Die Polizei teilte mit, der Täter <b>sei</b> gestern <b>festgenommen worden</b>.", es: "La policía comunicó que el autor fue detenido ayer.", note: "Pasiva: sei + participio + worden." },
          { de: "Die Experten meinen, die Preise <b>würden</b> weiter <b>steigen</b>.", es: "Los expertos opinan que los precios seguirán subiendo.", note: "sie steigen = indicativo → würde-Form." },
          { de: "Die Kollegen sagten, sie <b>hätten</b> die Nachricht nicht <b>erhalten</b>.", es: "Los compañeros dijeron que no habían recibido el mensaje.", note: "sie haben = indicativo → hätten." },
          { de: "Der Chef sagte, wir <b>sollten</b> pünktlich sein.", es: "El jefe dijo que fuéramos puntuales.", note: "wir sollen = indicativo → sollten." },
          { de: "Die Journalistin fragte den Politiker, ob er die Kritik <b>ernst nehme</b>.", es: "La periodista preguntó al político si se tomaba en serio las críticas." }
        ] },
        { type: "tip", title: "Registro y lengua hablada", html: "En la <b>lengua hablada</b> casi nadie usa el Konjunktiv I: se dice <i>Er hat gesagt, dass er keine Zeit hat.</i> o con Konjunktiv II: <i>Er hat gesagt, er hätte keine Zeit.</i> En el <b>examen B2</b> necesitas <b>entenderlo</b> a la perfección (Lesen, Hören) y <b>usarlo</b> sobre todo en el resumen y en textos escritos formales.<br>Un truco para el periodismo: una vez que empiezas el discurso indirecto, puedes seguir <b>varias frases</b> en Konjunktiv I sin repetir <i>sagte</i>: <i>Der Minister betonte, die Lage sei ernst. Man müsse jetzt handeln. Die Regierung werde Hilfe leisten.</i>" },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Er sagte, er <b>ist</b> krank.</i> (correcto en la lengua hablada, pero no en un texto formal) → ✅ <i>er <b>sei</b> krank.</i><br>❌ <i>Er sagte, sie <b>haben</b> keine Zeit.</i> → ✅ <i>sie <b>hätten</b> keine Zeit.</i> (haben = indicativo).<br>❌ <i>Er sagte, er <b>hat</b> gearbeitet gehabt.</i> → ✅ <i>er <b>habe</b> gearbeitet.</i> (un solo participio).<br>❌ Confundir Konjunktiv I con Konjunktiv II de irrealidad: <i>Er sagte, er sei müde</i> no significa «ojalá estuviera cansado»; solo cita.<br>❌ Olvidar adaptar los pronombres: <i>Er sagte: „Ich komme.“</i> → <i>Er sagte, <b>er</b> komme.</i> (no <i>ich</i>)." }
      ],
      vocab: [
        { de: "behaupten", es: "afirmar, sostener" },
        { de: "betonen", es: "subrayar, recalcar" },
        { de: "mitteilen", es: "comunicar" },
        { de: "berichten (über + A)", es: "informar, contar" },
        { de: "der Sprecher, - / die Sprecherin, -nen", es: "el / la portavoz" },
        { de: "der Gewinn, -e", es: "el beneficio" },
        { de: "festnehmen (nahm fest, festgenommen)", es: "detener" },
        { de: "die Reform, -en", es: "la reforma" },
        { de: "dringend", es: "urgente(mente)" },
        { de: "ernst nehmen", es: "tomar en serio" },
        { de: "die Kritik", es: "la crítica" },
        { de: "der Täter, - / die Täterin, -nen", es: "el autor / la autora (de un delito)" }
      ],
      exercises: [
        { type: "mc", q: "Elige la forma correcta: Der Minister erklärte, die Reform ___ notwendig.", options: ["sei", "seien", "sein", "sind"], answer: 0, explain: "Sujeto singular (<i>die Reform</i>) → 3.ª persona del singular de <i>sein</i> en Konjunktiv I: <b>sei</b>." },
        { type: "fill", q: "Die Sprecherin sagte, das Unternehmen ___ im letzten Jahr hohe Gewinne erzielt. (haben)", answers: ["habe"], explain: "Pasado en discurso indirecto: <b>habe</b> + participio II (<i>habe erzielt</i>)." },
        { type: "fill", q: "Der Experte meint, die Preise ___ weiter steigen. (forma con würde)", answers: ["würden", "wuerden"], explain: "<i>sie steigen</i> (Konj. I) = indicativo, y <i>sie stiegen</i> parecería pasado. Se usa <b>würden + infinitivo</b>." },
        { type: "mc", q: "„Ich habe keine Zeit.“ → Er sagte, er ___ keine Zeit.", options: ["habe", "hätten", "haben", "hat"], answer: 0, explain: "<i>er</i> (3.ª persona) tiene forma propia de Konjunktiv I: <b>habe</b>, distinta de <i>hat</i> (indicativo)." },
        { type: "mc", q: "„Wir haben gewonnen.“ → Sie sagten, sie ___ gewonnen.", options: ["hätten", "haben", "habe", "wären"], answer: 0, explain: "<i>sie haben</i> (Konj. I) coincide con el indicativo → se usa Konjunktiv II: <b>hätten</b> gewonnen." },
        { type: "mc", q: "Der Arzt sagte zu mir: „Ruhen Sie sich aus!“ → Der Arzt sagte, ich ___ mich ausruhen.", options: ["solle", "sollst", "sollten", "müsse"], answer: 0, explain: "El imperativo pasa al discurso indirecto con <b>sollen</b> en Konjunktiv I: <i>ich solle</i>." },
        { type: "fill", q: "Sie fragte mich, ___ ich schon gefrühstückt habe.", answers: ["ob"], explain: "Una pregunta de sí/no se convierte en subordinada con <b>ob</b>." },
        { type: "order", q: "Ordena: «Afirma que nunca estuvo allí.»", words: ["Er", "behauptet,", "er", "sei", "nie", "dort", "gewesen."], explain: "Sin <i>dass</i> el orden es el de una principal: <i>er sei</i> en 2.ª posición. El pasado se forma con <i>sei + gewesen</i>." },
        { type: "match", q: "Une cada frase directa con su versión en discurso indirecto.", pairs: [
          ["„Ich bin müde.“", "Er sagte, er sei müde."],
          ["„Wir haben gewonnen.“", "Sie sagten, sie hätten gewonnen."],
          ["„Ich komme morgen.“", "Er sagte, er komme am nächsten Tag."],
          ["„Ich bin gestern gefahren.“", "Er sagte, er sei am Vortag gefahren."],
          ["„Ich werde helfen.“", "Sie sagte, sie werde helfen."]
        ] },
        { type: "tf", q: "En un texto periodístico la frase „Sie sagten, sie haben keine Zeit“ es la forma preferida del discurso indirecto.", answer: false, explain: "Falso. <i>sie haben</i> es igual que el indicativo; en el estilo formal se usa Konjunktiv II: <i>Sie sagten, sie <b>hätten</b> keine Zeit.</i>" },
        { type: "translate", q: "El portavoz informó de que el hombre había sido detenido.", answers: ["Der Sprecher teilte mit, der Mann sei festgenommen worden.", "Der Sprecher teilte mit, dass der Mann festgenommen worden sei.", "Der Sprecher berichtete, der Mann sei festgenommen worden.", "Der Sprecher berichtete, dass der Mann festgenommen worden sei.", "Der Sprecher gab bekannt, der Mann sei festgenommen worden.", "Der Sprecher gab bekannt, dass der Mann festgenommen worden sei.", "Der Sprecher informierte, der Mann sei festgenommen worden."], explain: "Pasado + pasiva en Konjunktiv I: <b>sei festgenommen worden</b>. Sin <i>dass</i> el verbo conjugado va en 2.ª posición." },
        { type: "mc", q: "Die Kollegen sagen: „Wir kommen später.“ → Elige la mejor versión periodística.", options: ["Die Kollegen sagen, sie kämen später.", "Die Kollegen sagen, sie komme später.", "Die Kollegen sagen, sie kommt später.", "Die Kollegen sagen, wir kommen später."], answer: 0, explain: "<i>sie kommen</i> es igual al indicativo → Konjunktiv II <b>kämen</b>. Además hay que cambiar <i>wir</i> por <i>sie</i>." }
      ]
    },
    // ===================== GRAMMAR 2: KONJUNKTIV II AVANZADO =====================
    {
      id: "b2-2-g02",
      section: "grammar",
      title: "Konjunktiv II avanzado: irreales, deseos y comparaciones",
      summary: "Irreales del pasado, modales en pasado (Doppelinfinitiv), als ob / als wenn, deseos y fórmulas de cortesía.",
      theory: [
        { type: "text", title: "Repaso rápido y lo nuevo", html: "Ya sabes usar el Konjunktiv II para irreales del presente (<i>Wenn ich Zeit hätte, würde ich kommen</i>) y para el pasado en frases sencillas. Ahora lo llevamos al nivel B2:<br>• <b>irreales del pasado</b> con todos los tipos de verbos y con modales;<br>• <b>comparaciones irreales</b> con <i>als ob / als wenn / als</i>;<br>• <b>deseos</b> y reproches;<br>• <b>cortesía</b> y distancia en el registro formal;<br>• expresiones como <i>fast, beinahe, sonst, ohne, an deiner Stelle</i>.<br>Recuerda las dos fórmulas básicas: <b>presente/futuro</b> = <i>wäre, hätte, würde + infinitivo, o forma propia</i>; <b>pasado</b> = <b>hätte / wäre + participio II</b>." },
        { type: "table", title: "Konjunktiv II de verbos frecuentes", headers: ["Infinitivo", "Präteritum", "Konjunktiv II", "Ejemplo"], rows: [
          ["sein", "war", "wäre", "Wäre ich doch nur dort!"],
          ["haben", "hatte", "hätte", "Ich hätte gern einen Kaffee."],
          ["werden", "wurde", "würde", "Er würde gern kommen."],
          ["kommen", "kam", "käme", "Wenn er käme, …"],
          ["gehen", "ging", "ginge", "Es ginge mir besser, wenn …"],
          ["wissen", "wusste", "wüsste", "Wenn ich das wüsste, …"],
          ["geben", "gab", "gäbe", "Es gäbe eine Lösung."],
          ["bleiben", "blieb", "bliebe", "Ich bliebe gern."],
          ["können", "konnte", "könnte", "Ich könnte dir helfen."],
          ["müssen / dürfen", "musste / durfte", "müsste / dürfte", "Du müsstest mehr schlafen."],
          ["sollen / wollen", "sollte / wollte", "sollte / wollte", "Du solltest zum Arzt gehen."]
        ], note: "En el lenguaje hablado se prefiere <b>würde + infinitivo</b> con la mayoría de verbos; las formas propias se mantienen sobre todo con <i>sein, haben, wissen, können, müssen, dürfen, geben, kommen, gehen, bleiben, brauchen</i>." },
        { type: "text", title: "Irreales del pasado y modales en pasado", html: "<b>Irreal del pasado</b>: <i>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich nicht <b>gekommen</b>.</i> Los dos auxiliares (<i>hätte / wäre</i>) están en Konjunktiv II; el verbo principal va en participio II. Elegimos <i>hätte</i> o <i>wäre</i> según el auxiliar que el verbo usa en Perfekt.<br>Se puede <b>omitir wenn</b> y empezar con el verbo (el verbo pasa a la 1.ª posición): <i><b>Hätte</b> ich das gewusst, <b>wäre</b> ich nicht gekommen.</i><br>También sin <i>wenn</i>: <i>Ohne deine Hilfe <b>hätte</b> ich es nicht <b>geschafft</b>.</i> / <i>Sonst <b>wäre</b> ich zu spät <b>gekommen</b>.</i><br><br><b>Con verbos modales</b> se usa <b>hätte + infinitivo + infinitivo del modal</b> (¡no hay participio!): <i>Ich <b>hätte</b> früher <b>kommen können</b>.</i> (Habría podido venir antes.) <i>Du <b>hättest</b> mir das <b>sagen müssen</b>.</i> (Deberías habérmelo dicho.)<br>En una subordinada, <i>hätte</i> pasa <b>delante</b> de los dos infinitivos: <i>…, wenn du mir das <b>hättest sagen können</b>.</i>" },
        { type: "text", title: "als ob, als wenn y als: comparaciones irreales", html: "Para comparar con algo que no es real o que no sabemos si es verdad:<br>• <b>als ob / als wenn</b> + sujeto … + verbo al final en Konjunktiv II: <i>Er tut so, <b>als ob</b> er alles <b>wüsste</b>.</i><br>• <b>als</b> + verbo en 2.ª posición: <i>Er tut so, <b>als wüsste</b> er alles.</i><br>Se puede usar Konjunktiv I en estilo formal: <i>…, als ob er alles <b>wisse</b>.</i> pero lo normal es el Konjunktiv II.<br>Para el pasado: <i>Sie sieht aus, als <b>hätte</b> sie nicht <b>geschlafen</b>.</i> (Parece que no hubiera dormido.)<br>Expresiones útiles: <i>so tun, als ob … / so aussehen, als ob … / Es kommt mir vor, als ob … / Es ist, als ob …</i>" },
        { type: "text", title: "Deseos, reproches y cortesía", html: "<b>Deseos irrealizables</b>: <i>Wenn ich doch nur mehr Zeit <b>hätte</b>!</i> / <i><b>Hätte</b> ich doch nur mehr Zeit!</i> / <i><b>Wäre</b> ich doch nur schon zu Hause!</i> / <i>Ich <b>wünschte</b>, ich <b>könnte</b> dir helfen.</i> Las partículas <i>doch</i>, <i>nur</i>, <i>bloß</i> refuerzan el deseo.<br><b>Reproches</b>: <i>Du <b>hättest</b> mich anrufen <b>sollen</b>!</i> / <i>Das <b>hättest</b> du dir früher überlegen <b>können</b>.</i><br><b>Consejos</b>: <i>An deiner Stelle <b>würde</b> ich das nicht tun.</i> / <i>Du <b>solltest</b> / <b>könntest</b> …</i><br><b>Cortesía y distancia</b>: <i><b>Könnten</b> Sie mir bitte helfen?</i> / <i><b>Dürfte</b> ich kurz stören?</i> / <i>Ich <b>hätte</b> gern einen Tisch für zwei.</i> / <i>Es <b>wäre</b> schön, wenn Sie mich zurückrufen <b>könnten</b>.</i> / <i>Ich <b>wäre</b> Ihnen dankbar, wenn …</i><br><b>«Por poco»</b>: <i>Ich <b>wäre</b> fast <b>gestürzt</b>.</i> / <i>Er <b>hätte</b> beinahe den Zug <b>verpasst</b>.</i>" },
        { type: "examples", title: "Konjunktiv II avanzado en contexto", items: [
          { de: "Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich nicht gekommen.", es: "Si lo hubiera sabido, no habría venido." },
          { de: "<b>Hätte</b> ich mehr Geld gehabt, <b>hätte</b> ich das Auto gekauft.", es: "Si hubiera tenido más dinero, habría comprado el coche.", note: "Sin wenn: el verbo en 1.ª posición." },
          { de: "Ohne deine Hilfe <b>hätte</b> ich die Prüfung nicht <b>bestanden</b>.", es: "Sin tu ayuda no habría aprobado el examen." },
          { de: "Ich <b>hätte</b> gestern <b>kommen können</b>, aber ich hatte keine Lust.", es: "Habría podido venir ayer, pero no tenía ganas.", note: "Modal en pasado: hätte + Infinitiv + Modal." },
          { de: "Du <b>hättest</b> mir das früher <b>sagen müssen</b>.", es: "Deberías habérmelo dicho antes." },
          { de: "Er tut so, <b>als ob</b> er der Chef <b>wäre</b>.", es: "Se comporta como si fuera el jefe." },
          { de: "Sie sieht aus, <b>als hätte</b> sie die ganze Nacht nicht <b>geschlafen</b>.", es: "Parece que no hubiera dormido en toda la noche." },
          { de: "<b>Wenn</b> ich doch nur mehr Zeit <b>hätte</b>!", es: "¡Ojalá tuviera más tiempo!" },
          { de: "Ich <b>wäre</b> fast zu spät <b>gekommen</b>.", es: "Casi llego tarde." }
        ] },
        { type: "tip", title: "Truco: cuatro piezas en el pasado con modal", html: "Piensa «<b>hätte + (infinitivo) + (modal en infinitivo)</b>»: <i>hätte – kommen – können</i>. Nunca digas <i>gekonnt</i> ni <i>gemusst</i> en esta construcción: en el Doppelinfinitiv el modal se queda en infinitivo. En una subordinada el verbo conjugado <i>hätte</i> salta delante: <i>Ich ärgere mich, dass ich nicht früher <b>hätte</b> kommen können.</i>" },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Wenn ich <b>würde</b> Zeit haben, …</i> (calco de «si tuviera»; <i>würde</i> no se usa en la parte de <i>wenn</i>) → ✅ <i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.</i><br>❌ <i>Ich hätte kommen gekonnt.</i> → ✅ <i>Ich hätte kommen <b>können</b>.</i><br>❌ <i>Er tut so, als ob er alles weiß.</i> → ✅ <i>als ob er alles <b>wüsste</b>.</i><br>❌ <i>Wenn ich das gewusst hätte, ich wäre nicht gekommen.</i> → ✅ <i>…, <b>wäre</b> ich nicht gekommen.</i> (tras una subordinada, el verbo de la principal va en 1.ª posición)." }
      ],
      vocab: [
        { de: "ärgern (sich ärgern über + A)", es: "enfadarse (con / por)" },
        { de: "bestehen (bestand, bestanden)", es: "aprobar, superar" },
        { de: "schaffen", es: "lograr, conseguir" },
        { de: "sich überlegen", es: "pensarse, reflexionar" },
        { de: "verpassen", es: "perder (un tren), dejar escapar" },
        { de: "beinahe / fast", es: "casi, por poco" },
        { de: "so tun, als ob", es: "hacer como si" },
        { de: "aussehen, als ob", es: "parecer que" },
        { de: "an deiner Stelle", es: "en tu lugar" },
        { de: "der Vorwurf, ¨-e", es: "el reproche" },
        { de: "bedauern", es: "lamentar" },
        { de: "stören", es: "molestar, interrumpir" }
      ],
      exercises: [
        { type: "mc", q: "Wenn ich mehr Zeit gehabt ___, wäre ich gekommen.", options: ["hätte", "hatte", "wäre", "würde"], answer: 0, explain: "Irreal del pasado: <b>hätte + participio II</b> (<i>gehabt hätte</i>)." },
        { type: "fill", q: "Ohne deine Hilfe ___ ich die Prüfung nicht bestanden.", answers: ["hätte", "haette"], explain: "Irreal del pasado sin <i>wenn</i>: <b>hätte</b> + participio (<i>bestehen</i> forma el Perfekt con <i>haben</i>)." },
        { type: "fill", q: "Er tut so, als ob er alles ___. (wissen)", answers: ["wüsste", "wuesste", "wisse"], explain: "Comparación irreal: <b>wüsste</b> (Konjunktiv II de <i>wissen</i>). El Konjunktiv I <i>wisse</i> es posible en estilo formal." },
        { type: "order", q: "Ordena: «Se comporta como si lo supiera todo.»", words: ["Er", "tut", "so,", "als", "wüsste", "er", "alles."], explain: "Con <i>als</i> (sin <i>ob</i>) el verbo va justo después: <i>als wüsste er</i>." },
        { type: "mc", q: "Elige: «Ojalá tuviera más tiempo.»", options: ["Hätte ich doch nur mehr Zeit!", "Würde ich haben mehr Zeit!", "Ich hatte doch nur mehr Zeit!", "Habe ich nur mehr Zeit!"], answer: 0, explain: "Deseo irrealizable: verbo en 1.ª posición, Konjunktiv II y partículas <i>doch nur</i>." },
        { type: "fill", q: "Wenn ich das gewusst ___, ___ ich nicht gekommen.", blanks: [["hätte", "haette"], ["wäre", "waere"]], explain: "<i>wissen</i> forma el Perfekt con <i>haben</i> → <b>hätte</b> gewusst; <i>kommen</i> con <i>sein</i> → <b>wäre</b> gekommen." },
        { type: "mc", q: "¿Cuál es la forma correcta del modal en pasado?", options: ["Ich hätte früher kommen können.", "Ich hätte früher gekommen können.", "Ich wäre früher kommen können.", "Ich hätte früher kommen gekonnt."], answer: 0, explain: "<b>hätte + infinitivo + infinitivo del modal</b>. El modal se queda en infinitivo (Doppelinfinitiv)." },
        { type: "order", q: "Ordena: «Me habría alegrado si hubieras podido venir.»", words: ["Ich", "wäre", "froh", "gewesen,", "wenn", "du", "hättest", "kommen", "können."], explain: "En la subordinada, <i>hättest</i> va <b>antes</b> de los dos infinitivos: <i>hättest kommen können</i>." },
        { type: "translate", q: "Deberías habérmelo dicho antes.", answers: ["Du hättest es mir früher sagen sollen.", "Du hättest mir das früher sagen sollen.", "Du hättest es mir früher sagen müssen.", "Du hättest mir das früher sagen müssen.", "Du hättest mir es früher sagen sollen.", "Das hättest du mir früher sagen sollen.", "Das hättest du mir früher sagen müssen.", "Früher hättest du es mir sagen sollen."], explain: "Reproche con modal en pasado: <b>hättest + sagen + sollen</b>. El pronombre <i>es</i> va antes del dativo (<i>es mir</i>) o se usa <i>mir das</i>." },
        { type: "translate", q: "Si hubiera sabido que estabas enfermo, te habría visitado.", answers: ["Wenn ich gewusst hätte, dass du krank bist, hätte ich dich besucht.", "Wenn ich gewusst hätte, dass du krank warst, hätte ich dich besucht.", "Wenn ich gewusst hätte, dass du krank wärst, hätte ich dich besucht.", "Hätte ich gewusst, dass du krank bist, hätte ich dich besucht.", "Hätte ich gewusst, dass du krank warst, hätte ich dich besucht.", "Hätte ich gewusst, dass du krank wärst, hätte ich dich besucht.", "Wenn ich gewusst hätte, dass du krank bist, wäre ich zu dir gekommen.", "Wenn ich gewusst hätte, dass du krank warst, wäre ich zu dir gekommen.", "Hätte ich gewusst, dass du krank bist, wäre ich zu dir gekommen."], explain: "Irreal del pasado: <b>Wenn ich gewusst hätte …, hätte ich …</b>. También vale empezar con el verbo (<i>Hätte ich gewusst, …</i>)." },
        { type: "match", q: "Une cada situación con la frase adecuada.", pairs: [
          ["pedir con mucha cortesía", "Könnten Sie mir bitte helfen?"],
          ["pedir permiso para interrumpir", "Dürfte ich kurz stören?"],
          ["dar un consejo", "An deiner Stelle würde ich das nicht tun."],
          ["deseo irrealizable", "Wenn ich nur mehr Zeit hätte!"],
          ["«por poco»", "Ich wäre fast gestürzt."]
        ] },
        { type: "tf", q: "Se puede decir «Hätte ich Zeit gehabt, wäre ich gekommen» sin la palabra wenn.", answer: true, explain: "Verdadero: en el condicional se puede omitir <i>wenn</i> y colocar el verbo conjugado en la 1.ª posición." }
      ]
    },
    // ===================== GRAMMAR 3: MODALVERBEN SUBJEKTIV =====================
    {
      id: "b2-2-g03",
      section: "grammar",
      title: "Verbos modales: uso subjetivo, suposiciones y Futur",
      summary: "müssen, dürfte, könnte, sollen y wollen para suposiciones y rumores; Infinitiv Perfekt; Futur I y II como suposición.",
      theory: [
        { type: "text", title: "Dos usos de los verbos modales", html: "Los modales tienen un uso <b>objetivo</b> (el que ya conoces: obligación, permiso, capacidad, deseo) y un uso <b>subjetivo</b>: el hablante expresa <b>cuánto está seguro</b> de algo o <b>de dónde viene la información</b>.<br>• <b>Objetivo</b>: <i>Er <b>muss</b> heute arbeiten.</i> (Tiene que trabajar hoy: obligación.)<br>• <b>Subjetivo</b>: <i>Er <b>muss</b> krank sein.</i> (Debe de estar enfermo: deducción.)<br>El contexto decide. En el uso subjetivo el verbo principal suele ser <i>sein, haben</i> o un verbo de estado, y casi siempre va en <b>infinitivo</b>: <i>Er muss krank <b>sein</b>.</i> Para hablar del <b>pasado</b> se usa el <b>Infinitiv Perfekt</b> (<i>participio + haben / sein</i>): <i>Er muss krank <b>gewesen sein</b>.</i>" },
        { type: "table", title: "Escala de certeza: suposiciones", headers: ["Modal", "Grado", "Ejemplo", "Traducción"], rows: [
          ["müssen", "casi seguro (deducción lógica)", "Das muss ein Irrtum sein.", "Eso tiene que ser un error."],
          ["dürfte (Konj. II)", "probable", "Sie dürfte schon zu Hause sein.", "Probablemente ya esté en casa."],
          ["können / könnte", "posible", "Er kann / könnte im Stau stehen.", "Puede que esté en un atasco."],
          ["mögen", "posible (concesivo)", "Das mag sein, aber …", "Puede ser, pero…"],
          ["nicht können", "imposible", "Das kann nicht stimmen.", "Eso no puede ser verdad."],
          ["nicht müssen", "no necesariamente", "Das muss nicht stimmen.", "Eso no tiene por qué ser cierto."]
        ], note: "Atención: la negación de <i>müssen</i> en uso subjetivo es <b>nicht können</b> («es imposible») y no <i>nicht müssen</i>. Compara: <i>Er muss zu Hause sein.</i> → <i>Er <b>kann</b> nicht zu Hause sein.</i>" },
        { type: "table", title: "Fuente de la información: sollen y wollen", headers: ["Modal", "Significado", "Ejemplo", "Traducción"], rows: [
          ["sollen", "otros dicen / rumor / según los medios", "Er soll sehr reich sein.", "Dicen que es muy rico."],
          ["wollen", "el propio sujeto afirma (con duda del hablante)", "Sie will den Täter gesehen haben.", "Ella afirma haber visto al autor."],
          ["sollen + Inf. Perfekt", "rumor sobre el pasado", "Er soll gestern in Berlin gewesen sein.", "Dicen que estuvo ayer en Berlín."],
          ["wollen + Inf. Perfekt", "afirmación propia sobre el pasado", "Er will nichts gehört haben.", "Dice que no oyó nada (aunque quizá mienta)."]
        ], note: "<i>sollen</i> = «dicen que…»; <i>wollen</i> = «afirma que él/ella…» (y yo lo dudo). Con <i>sollen</i> la fuente es indeterminada; con <i>wollen</i> es el propio sujeto." },
        { type: "text", title: "Presente y pasado en el uso subjetivo", html: "<b>Presente</b> (algo que está ocurriendo ahora): modal + infinitivo: <i>Er <b>muss</b> jetzt im Büro <b>sein</b>.</i> / <i>Sie <b>dürfte</b> gerade <b>schlafen</b>.</i><br><b>Pasado</b> (algo que ya ocurrió): modal + <b>Infinitiv Perfekt</b>: <i>Er <b>muss</b> den Zug <b>verpasst haben</b>.</i> (Debe de haber perdido el tren.) / <i>Sie <b>dürfte</b> den Brief schon <b>gelesen haben</b>.</i> / <i>Das <b>kann</b> nicht <b>passiert sein</b>.</i> / <i>Er <b>soll</b> früher Fußballer <b>gewesen sein</b>.</i><br>El uso subjetivo <b>solo existe en presente</b> (y en Konjunktiv II: <i>könnte, dürfte, müsste</i>). No se dice <i>Er musste krank sein</i> con ese sentido.<br>En una subordinada: <i>Ich glaube, dass er krank gewesen sein <b>muss</b>.</i> (el modal al final)." },
        { type: "text", title: "Futur I y Futur II como suposición", html: "En alemán el Futur no se usa tanto para el futuro (para eso basta el presente + un adverbio: <i>Morgen komme ich.</i>), sino para expresar <b>suposiciones</b>:<br>• <b>Futur I</b> (<i>werden + infinitivo</i>) = suposición sobre el <b>presente</b> o futuro: <i>Er <b>wird</b> jetzt im Büro <b>sein</b>.</i> (Estará ahora en la oficina.)<br>• <b>Futur II</b> (<i>werden + participio II + haben/sein</i>) = suposición sobre el <b>pasado</b>: <i>Er <b>wird</b> den Zug <b>verpasst haben</b>.</i> (Habrá perdido el tren.)<br>Casi siempre aparecen con <b>wohl, wahrscheinlich, vermutlich, sicher, bestimmt</b>: <i>Sie wird wohl noch schlafen.</i> Equivale al «futuro de probabilidad» español: <i>Estará durmiendo; habrá perdido el tren.</i>" },
        { type: "examples", title: "Uso subjetivo en contexto", items: [
          { de: "Das Licht ist an. Er <b>muss</b> zu Hause <b>sein</b>.", es: "La luz está encendida. Tiene que estar en casa." },
          { de: "Er hat nicht geantwortet. Er <b>muss</b> die Nachricht <b>übersehen haben</b>.", es: "No ha respondido. Debe de haber pasado por alto el mensaje." },
          { de: "Die Besprechung <b>dürfte</b> bis 16 Uhr <b>dauern</b>.", es: "La reunión probablemente dure hasta las 16 h." },
          { de: "Sie <b>könnte</b> sich in der Zeit <b>geirrt haben</b>.", es: "Podría haberse equivocado con la hora." },
          { de: "Das <b>kann</b> doch nicht <b>wahr sein</b>!", es: "¡Eso no puede ser verdad!" },
          { de: "Der neue Trainer <b>soll</b> sehr streng <b>sein</b>.", es: "Dicen que el nuevo entrenador es muy estricto." },
          { de: "Der Zeuge <b>will</b> den Mann nie vorher <b>gesehen haben</b>.", es: "El testigo afirma no haber visto nunca antes a ese hombre." },
          { de: "Sie <b>wird</b> gerade im Zug <b>sitzen</b>.", es: "Estará sentada ahora en el tren.", note: "Futur I = suposición sobre el presente." },
          { de: "Er <b>wird</b> es <b>vergessen haben</b>.", es: "Se le habrá olvidado.", note: "Futur II = suposición sobre el pasado." }
        ] },
        { type: "tip", title: "Cómo distinguir objetivo y subjetivo", html: "Mira el infinitivo: si es <i>sein, haben, werden</i> o un verbo de estado y la frase es una <b>deducción</b>, es subjetivo. Si hay <b>Infinitiv Perfekt</b> (<i>gewesen sein, gemacht haben</i>), es casi siempre subjetivo. Si el hablante puede sustituir el modal por <i>vermutlich, wahrscheinlich, angeblich</i> (<i>Er ist <u>angeblich</u> sehr reich</i>), entonces es subjetivo. Además, el subjetivo suele ir <b>acentuado</b> en la voz alta." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Er <b>musste</b> krank gewesen sein.</i> → ✅ <i>Er <b>muss</b> krank gewesen sein.</i> (deducción en pasado: modal en presente + Infinitiv Perfekt).<br>❌ <i>Er <b>muss nicht</b> zu Hause sein</i> para «no puede estar en casa» → ✅ <i>Er <b>kann nicht</b> zu Hause sein.</i><br>❌ Confundir <i>sollen</i> y <i>wollen</i>: <i>Er <b>will</b> sehr reich sein</i> (él mismo lo afirma) ≠ <i>Er <b>soll</b> sehr reich sein</i> (lo dicen otros).<br>❌ <i>Er wird gestern krank gewesen.</i> → ✅ <i>Er <b>wird</b> gestern krank <b>gewesen sein</b>.</i> (hay que mantener el infinitivo <i>sein</i>)." }
      ],
      vocab: [
        { de: "der Irrtum, ¨-er", es: "el error, la equivocación" },
        { de: "sich irren", es: "equivocarse" },
        { de: "vermutlich", es: "presumiblemente" },
        { de: "angeblich", es: "supuestamente, según dicen" },
        { de: "wahrscheinlich", es: "probablemente" },
        { de: "der Zeuge, -n / die Zeugin, -nen", es: "el / la testigo" },
        { de: "der Täter, -", es: "el autor (de un delito)" },
        { de: "streng", es: "estricto" },
        { de: "verpassen", es: "perder (un tren), dejar escapar" },
        { de: "das Gerücht, -e", es: "el rumor" },
        { de: "vergessen (vergaß, vergessen)", es: "olvidar" }
      ],
      exercises: [
        { type: "mc", q: "Er ist nicht im Büro, und das Licht in seiner Wohnung ist aus. Du bist fast sicher: Er ___ krank sein.", options: ["muss", "soll", "darf", "will"], answer: 0, explain: "Deducción casi segura = <b>muss</b> (uso subjetivo). <i>soll</i> sería un rumor; <i>will</i>, una afirmación propia; <i>darf</i> es permiso." },
        { type: "mc", q: "„Er soll sehr reich sein.“ significa …", options: ["Dicen que es muy rico.", "Tiene que ser rico (obligación).", "Él afirma que es rico.", "Debe de ser muy rico (lo deduzco)."], answer: 0, explain: "<b>sollen</b> subjetivo = información de otras personas o de los medios: «dicen que…»." },
        { type: "mc", q: "„Sie will den Täter gesehen haben.“ significa …", options: ["Ella afirma haber visto al autor (pero se duda).", "Ella quiere ver al autor.", "Dicen que ella vio al autor.", "Ella tiene que ver al autor."], answer: 0, explain: "<b>wollen</b> + Infinitiv Perfekt = el propio sujeto lo afirma; el hablante lo pone en duda." },
        { type: "fill", q: "Das Paket ___ schon angekommen sein. (muy probable; modal en Konjunktiv II)", answers: ["dürfte", "duerfte", "müsste", "muesste"], explain: "<b>dürfte</b> expresa probabilidad («probablemente ya haya llegado»); <i>müsste</i> también es posible y algo más seguro." },
        { type: "order", q: "Ordena: «Debe de haber perdido el tren.»", words: ["Sie", "muss", "den", "Zug", "verpasst", "haben."], explain: "Modal en presente + Infinitiv Perfekt al final: <i>verpasst haben</i>." },
        { type: "translate", q: "Debe de haber estado enfermo.", answers: ["Er muss krank gewesen sein.", "Sie muss krank gewesen sein.", "Er wird krank gewesen sein.", "Er dürfte krank gewesen sein."], explain: "Deducción sobre el pasado: <b>muss + krank gewesen sein</b>. También son posibles <i>wird … gewesen sein</i> (Futur II) y <i>dürfte … gewesen sein</i>." },
        { type: "tf", q: "„Er kann nicht zu Hause sein“ significa que no tiene permiso para estar en casa.", answer: false, explain: "Falso. En uso subjetivo, <i>nicht können</i> = «es imposible que esté en casa»." },
        { type: "fill", q: "Er ___ den Zug verpasst haben. (suposición, Futur II de werden)", answers: ["wird"], explain: "Futur II = <b>wird + participio + haben</b>: «Habrá perdido el tren»." },
        { type: "fill", q: "Er ___ gestern in Berlin gewesen ___. (rumor)", blanks: [["soll"], ["sein"]], explain: "Rumor sobre el pasado: <b>soll + gewesen sein</b> («dicen que estuvo»)." },
        { type: "match", q: "Une cada frase con su significado.", pairs: [
          ["Er muss krank sein.", "Estoy casi seguro: está enfermo."],
          ["Er dürfte krank sein.", "Probablemente está enfermo."],
          ["Er könnte krank sein.", "Es posible que esté enfermo."],
          ["Er soll krank sein.", "Dicen que está enfermo."],
          ["Er will krank sein.", "Él afirma que está enfermo (lo dudo)."]
        ] },
        { type: "translate", q: "Dicen que el nuevo director gana mucho dinero.", answers: ["Der neue Direktor soll viel Geld verdienen.", "Der neue Direktor soll sehr viel Geld verdienen.", "Der neue Chef soll viel Geld verdienen.", "Der neue Chef soll sehr viel Geld verdienen.", "Der neue Direktor soll viel verdienen.", "Der neue Chef soll viel verdienen."], explain: "Rumor = <b>soll + infinitivo</b>." },
        { type: "mc", q: "¿En cuál de estas frases es subjetivo el uso de „müssen“?", options: ["Das Essen muss sehr gut gewesen sein, so viele Leute loben es.", "Ich muss morgen früh aufstehen.", "Alle Gäste müssen sich anmelden.", "Du musst deine Hausaufgaben machen."], answer: 0, explain: "Solo la primera es una deducción (con Infinitiv Perfekt). En las demás, <i>müssen</i> expresa obligación." }
      ]
    },
    // ===================== GRAMMAR 4: FUNKTIONSVERBGEFÜGE =====================
    {
      id: "b2-2-g04",
      section: "grammar",
      title: "Funktionsverbgefüge y estilo formal",
      summary: "Expresiones fijas de sustantivo + verbo (in Frage stellen, zur Verfügung stehen, Kritik üben…) típicas del alemán escrito y administrativo.",
      theory: [
        { type: "text", title: "¿Qué son los Funktionsverbgefüge?", html: "Un <b>Funktionsverbgefüge</b> (FVG) es una combinación fija de <b>sustantivo (normalmente con preposición) + verbo</b>. El <b>sustantivo</b> contiene el significado; el verbo casi lo ha perdido (<i>stellen, nehmen, kommen, bringen, treffen, üben, leisten…</i>) y solo aporta la información gramatical (tiempo, persona) y, a menudo, un matiz: inicio, duración, resultado, voz pasiva.<br>Ejemplo: <i>Er <b>stellt</b> die Studie <b>in Frage</b>.</i> = <i>Er bezweifelt die Studie.</i> No se trata de «poner en pregunta»: <i>stellen</i> no se traduce literalmente.<br>Los FVG son muy típicos del <b>lenguaje formal, administrativo, periodístico y científico</b> (cartas oficiales, noticias, informes). En el examen B2 aparecen mucho en Lesen y en la parte de gramática y expresión escrita. Casi siempre hay un <b>verbo simple equivalente</b>, pero el FVG suena más formal y permite añadir adjetivos: <i>Kritik üben</i> → <i>scharfe Kritik üben</i>." },
        { type: "table", title: "FVG muy frecuentes", headers: ["Funktionsverbgefüge", "Verbo simple", "Significado"], rows: [
          ["in Frage stellen", "bezweifeln", "poner en duda, cuestionar"],
          ["zur Verfügung stellen", "bereitstellen", "poner a disposición"],
          ["in Betracht ziehen", "erwägen", "considerar, tomar en consideración"],
          ["zur Kenntnis nehmen", "wahrnehmen, beachten", "tomar nota, enterarse (formal)"],
          ["in Anspruch nehmen", "nutzen, beanspruchen", "hacer uso de, requerir"],
          ["Kritik üben (an + D)", "kritisieren", "criticar"],
          ["eine Entscheidung treffen", "entscheiden", "tomar una decisión"],
          ["zur Diskussion stellen", "diskutieren", "someter a debate"],
          ["zur Sprache bringen", "ansprechen", "sacar a colación, mencionar"],
          ["Stellung nehmen (zu + D)", "sich äußern", "tomar postura, pronunciarse sobre"],
          ["in Kraft treten", "gelten (ab)", "entrar en vigor"],
          ["zum Ausdruck bringen", "ausdrücken", "expresar"],
          ["unter Beweis stellen", "beweisen", "demostrar"],
          ["Rücksicht nehmen (auf + A)", "berücksichtigen", "tener consideración con"],
          ["Einfluss nehmen (auf + A)", "beeinflussen", "influir en"],
          ["einen Beitrag leisten (zu + D)", "beitragen", "contribuir a"]
        ] },
        { type: "table", title: "Más FVG: inicio, duración, resultado, pasiva", headers: ["Matiz", "Ejemplo", "Traducción"], rows: [
          ["Inicio (in … geraten / kommen)", "Das Unternehmen geriet in Schwierigkeiten.", "La empresa entró en dificultades."],
          ["Inicio (in … treten)", "Das Gesetz tritt am 1. Januar in Kraft.", "La ley entra en vigor el 1 de enero."],
          ["Duración (stehen / bleiben)", "Die Fahrer stehen unter Druck.", "Los conductores están bajo presión."],
          ["Causativo (bringen / setzen / stellen)", "Er brachte das Thema zur Sprache.", "Sacó el tema a colación."],
          ["Pasiva (kommen / finden / gehen)", "Der Plan kommt zur Ausführung. / Der Vorschlag findet Zustimmung.", "El plan se lleva a cabo. / La propuesta obtiene aprobación."],
          ["Activa (stellen) frente a pasiva (stehen)", "Die Firma stellt Laptops zur Verfügung. / Laptops stehen zur Verfügung.", "La empresa pone portátiles a disposición. / Hay portátiles disponibles."]
        ], note: "Fíjate en los pares: <b>stellen</b> (alguien hace algo) / <b>stehen</b> (algo está así); <b>ziehen</b> (alguien considera) / <b>kommen</b> (algo es considerado): <i>Wir ziehen das in Betracht. / Das kommt in Betracht.</i>" },
        { type: "examples", title: "FVG en frases", items: [
          { de: "Die Wissenschaftler <b>stellen</b> die Ergebnisse der Studie <b>in Frage</b>.", es: "Los científicos cuestionan los resultados del estudio." },
          { de: "Die Universität <b>stellt</b> allen Studierenden einen Laptop <b>zur Verfügung</b>.", es: "La universidad pone un portátil a disposición de todos los estudiantes." },
          { de: "Wir <b>ziehen</b> auch andere Standorte <b>in Betracht</b>.", es: "También consideramos otras ubicaciones." },
          { de: "Der Verband <b>übte</b> scharfe <b>Kritik</b> an den Plänen der Regierung.", es: "La asociación criticó duramente los planes del gobierno." },
          { de: "Die Kommission muss bis Freitag eine Entscheidung <b>treffen</b>.", es: "La comisión tiene que tomar una decisión antes del viernes." },
          { de: "Die Ministerin <b>nahm</b> zu den Vorwürfen <b>Stellung</b>.", es: "La ministra se pronunció sobre las acusaciones." },
          { de: "Das neue Gesetz <b>tritt</b> am 1. Juli <b>in Kraft</b>.", es: "La nueva ley entra en vigor el 1 de julio." },
          { de: "Viele Senioren <b>nehmen</b> das Angebot <b>in Anspruch</b>.", es: "Muchos mayores aprovechan la oferta." },
          { de: "Die Firma <b>brachte</b> ihre Sorge über die Lage <b>zum Ausdruck</b>.", es: "La empresa expresó su preocupación por la situación." },
          { de: "Der Vorschlag <b>fand</b> bei den Mitarbeitern breite <b>Zustimmung</b>.", es: "La propuesta recibió un amplio apoyo entre los empleados." }
        ] },
        { type: "text", title: "Características gramaticales", html: "1. <b>Preposición + sustantivo</b> suelen ir <b>sin artículo</b> o con artículo contraído: <i>in Frage, zur Verfügung, zum Ausdruck, im Mittelpunkt, ins Gespräch</i>. No digas <i>in die Frage stellen</i>.<br>2. El sustantivo <b>no se puede sustituir</b> libremente: <i>in Kraft treten</i>, pero no <i>in Stärke treten</i>.<br>3. El verbo se conjuga normalmente y la <b>parte nominal</b> va al final (como un prefijo separable): <i>Er <b>stellt</b> alles <b>in Frage</b>.</i> En el Perfekt: <i>Er hat alles <b>in Frage gestellt</b>.</i> En una subordinada: <i>…, weil er alles in Frage stellt.</i><br>4. Se pueden <b>añadir adjetivos al sustantivo</b>: <i>massive Kritik üben, eine schnelle Entscheidung treffen</i>.<br>5. <b>Negación</b>: normalmente <i>nicht</i> antes de la parte nominal: <i>Das kommt <b>nicht</b> in Betracht.</i> / <i>Er hat <b>keine</b> Entscheidung getroffen.</i> (con sustantivo sin preposición se usa <i>kein</i>).<br>6. La preposición del sustantivo y la que exige el complemento pueden coincidir o no: <i>Kritik üben <b>an</b> + D</i>, <i>Stellung nehmen <b>zu</b> + D</i>, <i>Rücksicht nehmen <b>auf</b> + A</i>." },
        { type: "tip", title: "FVG en el examen y en tus textos", html: "• En <b>Lesen</b>, cuando veas un verbo «vacío» (<i>stellen, nehmen, bringen, treffen, leisten</i>) pregúntate: ¿qué <b>sustantivo</b> lleva el significado?<br>• En <b>Schreiben</b>, un FVG por párrafo en cartas formales o comentarios eleva el registro: <i>Ich möchte <b>Kritik üben</b>, <b>zur Sprache bringen</b>, <b>in Betracht ziehen</b>.</i><br>• Pero <b>no abuses</b>: en conversación informal suenan pesados. <i>Ich ziehe das in Betracht</i> es adecuado en una reunión; con amigos basta <i>Ich überlege mir das</i>." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Wir <b>stellen</b> den Laptop <b>zu Verfügung</b>.</i> → ✅ <i>zur Verfügung</i> (preposición + artículo contraído).<br>❌ <i>Er hat Kritik <b>gemacht</b>.</i> (calco de «hacer una crítica») → ✅ <i>Er hat Kritik <b>geübt</b>.</i><br>❌ <i>Die Entscheidung <b>nehmen</b>.</i> (calco de «tomar una decisión») → ✅ <i>eine Entscheidung <b>treffen</b>.</i><br>❌ <i>Wir müssen Rücksicht <b>zu</b> den Nachbarn nehmen.</i> → ✅ <i>Rücksicht <b>auf</b> die Nachbarn nehmen.</i><br>❌ <i>Das Gesetz <b>kommt in Kraft</b>.</i> → ✅ <i>Das Gesetz <b>tritt</b> in Kraft.</i>" }
      ],
      vocab: [
        { de: "in Frage stellen", es: "cuestionar" },
        { de: "zur Verfügung stehen / stellen", es: "estar / poner a disposición" },
        { de: "in Betracht kommen / ziehen", es: "ser considerado / considerar" },
        { de: "zur Kenntnis nehmen", es: "tomar nota" },
        { de: "in Anspruch nehmen", es: "aprovechar, hacer uso de" },
        { de: "Kritik üben (an + D)", es: "criticar" },
        { de: "Stellung nehmen (zu + D)", es: "pronunciarse sobre" },
        { de: "in Kraft treten", es: "entrar en vigor" },
        { de: "zum Ausdruck bringen", es: "expresar" },
        { de: "unter Druck stehen", es: "estar bajo presión" },
        { de: "der Verband, ¨-e", es: "la asociación, la federación" },
        { de: "die Zustimmung", es: "la aprobación, el apoyo" }
      ],
      exercises: [
        { type: "match", q: "Une cada Funktionsverbgefüge con el verbo simple equivalente.", pairs: [
          ["in Frage stellen", "bezweifeln"],
          ["zur Verfügung stellen", "bereitstellen"],
          ["Kritik üben", "kritisieren"],
          ["in Betracht ziehen", "erwägen"],
          ["eine Entscheidung treffen", "entscheiden"],
          ["zum Ausdruck bringen", "ausdrücken"]
        ] },
        { type: "fill", q: "Das Unternehmen stellt den Mitarbeitern kostenlose Parkplätze zur ___.", answers: ["Verfügung"], explain: "<b>zur Verfügung stellen</b> = poner a disposición. Es un FVG fijo." },
        { type: "fill", q: "Der Politiker übte scharfe ___ an der Regierung.", answers: ["Kritik"], explain: "<b>Kritik üben</b> (an + D): criticar. No se dice «Kritik machen»." },
        { type: "fill", q: "Das neue Gesetz tritt am 1. Januar in ___.", answers: ["Kraft"], explain: "<b>in Kraft treten</b>: entrar en vigor (el verbo es <i>treten</i>, no <i>kommen</i>)." },
        { type: "mc", q: "Die Kommission nimmt ___ den Vorwürfen Stellung.", options: ["zu", "an", "für", "über"], answer: 0, explain: "<b>Stellung nehmen zu + D</b>: pronunciarse sobre." },
        { type: "mc", q: "Der Konferenzraum ___ den Gästen den ganzen Tag zur Verfügung.", options: ["steht", "stellt", "bringt", "kommt"], answer: 0, explain: "Sentido pasivo/estado: <b>zur Verfügung stehen</b> (algo está disponible). <i>zur Verfügung stellen</i> necesita a alguien que lo ponga a disposición." },
        { type: "translate", q: "Ponemos esta decisión en cuestión.", answers: ["Wir stellen diese Entscheidung in Frage.", "Wir stellen diesen Beschluss in Frage.", "Wir stellen die Entscheidung in Frage."], explain: "<b>in Frage stellen</b>; la parte nominal (<i>in Frage</i>) va al final de la principal." },
        { type: "translate", q: "Muchos estudiantes aprovechan la oferta.", answers: ["Viele Studierende nehmen das Angebot in Anspruch.", "Viele Studenten nehmen das Angebot in Anspruch.", "Viele Studierende nehmen die Angebote in Anspruch."], explain: "<b>in Anspruch nehmen</b> = hacer uso de algo (un servicio, una oferta)." },
        { type: "order", q: "Ordena: «El gobierno expresa su preocupación.»", words: ["Die", "Regierung", "bringt", "ihre", "Besorgnis", "zum", "Ausdruck."], explain: "<b>zum Ausdruck bringen</b>: <i>zum</i> = <i>zu dem</i>; el sustantivo va al final." },
        { type: "tf", q: "En „Er stellt die Studie in Frage“ el verbo „stellen“ conserva su significado físico de poner algo de pie.", answer: false, explain: "Falso. En un Funktionsverbgefüge el verbo pierde su sentido: el significado lo da el sustantivo (<i>Frage</i>). Significa «cuestiona el estudio»." },
        { type: "fill", q: "Die Maschine wird morgen in ___ genommen. (puesta en marcha)", answers: ["Betrieb"], explain: "<b>in Betrieb nehmen</b> = poner en funcionamiento (formal)." },
        { type: "mc", q: "¿Qué frase es más adecuada en una carta formal?", options: ["Wir bitten Sie, unseren Vorschlag in Erwägung zu ziehen.", "Denk mal über unseren Vorschlag nach.", "Überleg dir das halt.", "Guck dir den Vorschlag mal an."], answer: 0, explain: "<b>in Erwägung ziehen</b> es un FVG formal. Las demás opciones son coloquiales (imperativo, partículas modales)." },
        { type: "order", q: "Ordena: «Hemos tenido en cuenta ambas posibilidades.»", words: ["Wir", "haben", "beide", "Möglichkeiten", "in", "Betracht", "gezogen."], explain: "En el Perfekt el participio <i>gezogen</i> va al final, después de la parte nominal <i>in Betracht</i>." }
      ]
    },
    // ===================== GRAMMAR 5: INFINITIVKONSTRUKTIONEN =====================
    {
      id: "b2-2-g05",
      section: "grammar",
      title: "Infinitivkonstruktionen y Verbindungsadverbien",
      summary: "um … zu, ohne … zu, (an)statt … zu, infinitivo con zu tras sustantivos y adjetivos, y conectores como dementsprechend, hingegen, allerdings, ansonsten, nämlich.",
      theory: [
        { type: "text", title: "Infinitivo con zu: la idea básica", html: "Cuando el sujeto de la oración principal y el de la acción secundaria <b>son la misma persona</b>, el alemán prefiere un <b>infinitivo con zu</b> en lugar de una subordinada completa: <i>Er arbeitet viel, <b>um</b> Geld <b>zu</b> verdienen.</i> (en vez de <i>damit er Geld verdient</i>). Si los sujetos son <b>distintos</b>, hay que usar una subordinada: <i>Er arbeitet viel, <b>damit</b> seine Kinder studieren können.</i><br>La construcción lleva siempre <b>coma</b> con <i>um, ohne, (an)statt</i>. El verbo en infinitivo va al final, precedido de <b>zu</b>; con verbos separables, <i>zu</i> va entre el prefijo y la raíz: <i>auf<b>zu</b>stehen, mit<b>zu</b>bringen, an<b>zu</b>rufen</i>." },
        { type: "table", title: "um … zu / ohne … zu / (an)statt … zu", headers: ["Construcción", "Significado", "Mismo sujeto", "Sujeto distinto"], rows: [
          ["um … zu", "para (finalidad)", "Ich lerne, um die Prüfung zu bestehen.", "…, damit du die Prüfung bestehst."],
          ["ohne … zu", "sin (hacer algo)", "Sie ging, ohne sich zu verabschieden.", "…, ohne dass sie jemand sah."],
          ["(an)statt … zu", "en lugar de", "Er schläft, anstatt zu lernen.", "…, (an)statt dass sein Bruder lernt."],
          ["zu + adjetivo + um … zu", "demasiado… para", "Er ist zu müde, um zu arbeiten.", "—"],
          ["adjetivo + genug + um … zu", "lo bastante… para", "Sie ist alt genug, um allein zu reisen.", "—"]
        ], note: "Con <b>sujeto distinto</b> se usan <i>damit, ohne dass, (an)statt dass</i> + verbo al final. <i>um … zu</i> no se usa con sujetos diferentes." },
        { type: "text", title: "Infinitivo con zu tras verbos, sustantivos y adjetivos", html: "<b>Verbos</b>: <i>beginnen, versuchen, vorhaben, hoffen, vergessen, beschließen, sich entscheiden, anfangen, aufhören, empfehlen</i> + (<i>zu</i> + infinitivo): <i>Ich habe vergessen, dich <b>anzurufen</b>.</i><br><b>Sustantivos</b>: <i>die Möglichkeit, die Absicht, der Wunsch, die Angst, die Lust, die Zeit, die Chance, das Recht, die Pflicht, die Erlaubnis</i>: <i>Ich habe nicht die Absicht, <b>umzuziehen</b>.</i><br><b>Adjetivos</b> (con <i>es ist … / ich finde es …</i>): <i>wichtig, möglich, schwierig, leicht, verboten, üblich, sinnvoll</i>: <i>Es ist wichtig, <b>pünktlich zu sein</b>.</i><br>Variantes más complejas:<br>• <b>Infinitiv Perfekt</b> (algo anterior): <i>Er behauptet, das Geld nie <b>gesehen zu haben</b>.</i><br>• <b>Infinitivo pasivo</b>: <i>Sie freut sich darauf, <b>informiert zu werden</b>.</i><br>• <b>haben / sein + zu</b>: <i>Wir haben noch viel <b>zu erledigen</b>.</i> (= müssen) / <i>Das Problem ist leicht <b>zu lösen</b>.</i> (= kann gelöst werden)<br>• <b>scheinen, drohen, pflegen + zu</b>: <i>Er scheint müde <b>zu sein</b>.</i><br>Con los <b>modales</b> y con <i>lassen, sehen, hören, gehen, bleiben</i>, el infinitivo va <b>sin zu</b>." },
        { type: "text", title: "Reglas de la coma", html: "• Con <b>um, ohne, (an)statt</b> + <i>zu</i>: la coma es <b>obligatoria</b>.<br>• Con un <b>Hinweiswort</b> (<i>es, daran, darauf…</i>) o un <b>sustantivo</b> del que depende el infinitivo: coma obligatoria: <i>Ich freue mich <b>darauf</b>, dich zu sehen.</i> / <i>Er hat <b>die Absicht</b>, zu kündigen.</i><br>• En los demás casos la coma es <b>opcional</b> (se recomienda ponerla si el infinitivo es largo): <i>Er versucht(,) pünktlich zu sein.</i><br>• Con <b>haben / sein + zu</b>, <i>scheinen</i> y <i>pflegen</i> no hay coma." },
        { type: "table", title: "Verbindungsadverbien: conectores que ocupan la posición 1", headers: ["Conector", "Función", "Ejemplo", "Traducción"], rows: [
          ["dementsprechend", "consecuencia, «de acuerdo con ello»", "Die Preise steigen. Dementsprechend müssen die Gehälter angepasst werden.", "Los precios suben. En consecuencia, hay que adaptar los sueldos."],
          ["hingegen", "contraste, «en cambio»", "Der Norden ist reich. Der Süden hingegen ist arm.", "El norte es rico. El sur, en cambio, es pobre."],
          ["allerdings", "restricción, «eso sí»", "Das Angebot ist gut. Allerdings ist es sehr teuer.", "La oferta es buena. Eso sí, es muy cara."],
          ["ansonsten / sonst", "condición negativa o «por lo demás»", "Bitte rufen Sie an, ansonsten verfällt der Termin.", "Por favor, llame; de lo contrario, la cita caduca."],
          ["nämlich", "explicación, «es que, pues»", "Ich kann nicht kommen. Ich bin nämlich krank.", "No puedo venir. Es que estoy enfermo."],
          ["außerdem / zudem", "adición, «además»", "Die Wohnung ist schön. Außerdem liegt sie zentral.", "El piso es bonito. Además está céntrico."],
          ["schließlich", "«al fin y al cabo» o «finalmente»", "Er hat recht. Schließlich ist er der Experte.", "Tiene razón. Al fin y al cabo es el experto."],
          ["dennoch / trotzdem", "concesión", "Es regnete. Dennoch gingen wir spazieren.", "Llovía. Aun así fuimos a pasear."],
          ["folglich / somit / demnach", "conclusión lógica", "Er hat nicht bezahlt, folglich bekommt er keine Ware.", "No ha pagado; por tanto, no recibe la mercancía."]
        ], note: "Estos conectores son <b>adverbios</b>, no conjunciones: <b>no cambian el orden de la frase</b> pero ocupan la posición 1 y el verbo va en 2.ª posición (inversión): <i>…, dementsprechend <b>müssen</b> wir …</i> También pueden ir en el Mittelfeld: <i>Wir müssen <b>dementsprechend</b> handeln.</i> Solo <b>nämlich</b> no puede ir en la posición 1: <i>Ich bin <b>nämlich</b> krank.</i>" },
        { type: "examples", title: "Infinitivos y conectores en contexto", items: [
          { de: "Sie spart jeden Monat Geld, <b>um</b> im Sommer eine Weltreise <b>zu machen</b>.", es: "Ahorra dinero cada mes para hacer un viaje alrededor del mundo en verano." },
          { de: "Er verließ den Raum, <b>ohne</b> ein Wort <b>zu sagen</b>.", es: "Salió de la sala sin decir una palabra." },
          { de: "<b>Anstatt</b> sich <b>zu beschweren</b>, sollten Sie eine Lösung vorschlagen.", es: "En vez de quejarse, debería proponer una solución." },
          { de: "Sie arbeitet viel, <b>damit</b> ihre Kinder studieren <b>können</b>.", es: "Trabaja mucho para que sus hijos puedan estudiar.", note: "Sujetos distintos → damit." },
          { de: "Er ging weg, <b>ohne dass</b> jemand es <b>merkte</b>.", es: "Se fue sin que nadie lo notara." },
          { de: "Es ist <b>zu</b> früh, <b>um</b> eine Entscheidung <b>zu treffen</b>.", es: "Es demasiado pronto para tomar una decisión." },
          { de: "Ich habe <b>nicht die Absicht</b>, nach Berlin <b>umzuziehen</b>.", es: "No tengo la intención de mudarme a Berlín." },
          { de: "Der Bericht ist leicht <b>zu verstehen</b>.", es: "El informe es fácil de entender." },
          { de: "Die Verkäufe sind gestiegen. <b>Hingegen</b> sind die Gewinne gesunken.", es: "Las ventas han aumentado. En cambio, los beneficios han disminuido." },
          { de: "Wir müssen uns beeilen, <b>ansonsten</b> verpassen wir den Zug.", es: "Tenemos que darnos prisa; si no, perdemos el tren.", note: "ansonsten ocupa la posición 1 → verbo en 2.ª." }
        ] },
        { type: "tip", title: "Pregunta clave antes de elegir", html: "<b>¿El sujeto es el mismo?</b> Sí → infinitivo con <i>zu</i> (<i>um … zu, ohne … zu, (an)statt … zu</i>). No → subordinada (<i>damit, ohne dass, (an)statt dass</i>).<br>Ejemplo: <i>Ich öffne das Fenster, <b>um</b> frische Luft <b>zu bekommen</b>.</i> (yo abro, yo recibo aire) / <i>Ich öffne das Fenster, <b>damit</b> du frische Luft <b>bekommst</b>.</i> (yo abro, tú recibes)." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich lerne Deutsch, <b>für</b> in Deutschland arbeiten.</i> (calco de «para trabajar») → ✅ <i>Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.</i><br>❌ <i>Er ist gegangen, ohne <b>nicht</b> zu grüßen.</i> → ✅ <i>ohne zu grüßen</i> (<i>ohne</i> ya es negativo).<br>❌ <i>Er hat angefangen <b>zu</b> aufräumen.</i> → ✅ <i>aufzuräumen</i> (con separables, <i>zu</i> va en medio).<br>❌ <i>Ich muss <b>zu</b> gehen.</i> → ✅ <i>Ich muss gehen.</i> (los modales no llevan <i>zu</i>).<br>❌ <i>Ich bin müde. Nämlich muss ich schlafen.</i> → ✅ <i>Ich muss nämlich schlafen.</i> (<i>nämlich</i> nunca va en 1.ª posición)." }
      ],
      vocab: [
        { de: "beabsichtigen", es: "tener la intención de" },
        { de: "die Absicht, -en", es: "la intención" },
        { de: "sich beschweren (über + A)", es: "quejarse (de)" },
        { de: "sich verabschieden", es: "despedirse" },
        { de: "merken", es: "notar, darse cuenta" },
        { de: "anpassen", es: "adaptar, ajustar" },
        { de: "verfallen (verfiel, verfallen)", es: "caducar, vencer" },
        { de: "der Umsatz, ¨-e", es: "la facturación, las ventas" },
        { de: "sinnvoll", es: "con sentido, razonable" },
        { de: "verlassen (verließ, verlassen)", es: "abandonar, salir de" }
      ],
      exercises: [
        { type: "fill", q: "Er arbeitet viel, ___ genug Geld zu verdienen.", answers: ["um"], explain: "Misma persona + finalidad = <b>um … zu</b>." },
        { type: "fill", q: "Sie ging weg, ___ sich zu verabschieden.", answers: ["ohne"], explain: "<b>ohne … zu</b> = sin + infinitivo. Ya es negativo; no se añade <i>nicht</i>." },
        { type: "fill", q: "___ zu lernen, hat er den ganzen Tag gespielt.", answers: ["Anstatt", "Statt"], explain: "<b>(An)statt … zu</b> = en lugar de + infinitivo." },
        { type: "mc", q: "Ich öffne das Fenster, ___ du frische Luft bekommst.", options: ["damit", "um", "ohne", "statt"], answer: 0, explain: "Sujetos distintos (yo abro / tú recibes) → <b>damit</b> + subordinada; <i>um … zu</i> solo con el mismo sujeto." },
        { type: "order", q: "Ordena: «Salió de la sala sin decir una palabra.»", words: ["Er", "verließ", "den", "Raum,", "ohne", "ein", "Wort", "zu", "sagen."], explain: "<i>ohne … zu</i> + infinitivo al final, con coma delante." },
        { type: "translate", q: "Es demasiado pronto para tomar una decisión.", answers: ["Es ist zu früh, um eine Entscheidung zu treffen.", "Es ist noch zu früh, um eine Entscheidung zu treffen.", "Es ist zu früh, um eine Entscheidung zu fällen.", "Es ist noch zu früh, um eine Entscheidung zu fällen.", "Es ist zu früh, um zu entscheiden.", "Es ist noch zu früh, um zu entscheiden."], explain: "<b>zu + adjetivo + um … zu</b>: «demasiado… para…»." },
        { type: "translate", q: "Tengo la intención de mudarme a Berlín.", answers: ["Ich habe die Absicht, nach Berlin umzuziehen.", "Ich habe die Absicht, nach Berlin zu ziehen.", "Ich habe vor, nach Berlin umzuziehen.", "Ich habe vor, nach Berlin zu ziehen.", "Ich beabsichtige, nach Berlin umzuziehen.", "Ich beabsichtige, nach Berlin zu ziehen."], explain: "Sustantivo + infinitivo con zu (<i>die Absicht, … umzuziehen</i>); con separables, <i>zu</i> va en medio." },
        { type: "mc", q: "¿Qué conector NO puede ocupar la primera posición de la frase?", options: ["nämlich", "allerdings", "außerdem", "schließlich"], answer: 0, explain: "<b>nämlich</b> (es que, pues) solo aparece en el Mittelfeld: <i>Ich bin nämlich krank.</i> Los demás pueden abrir la frase." },
        { type: "mc", q: "Der Umsatz ist gestiegen. Die Gewinne sind ___ gesunken.", options: ["hingegen", "nämlich", "ansonsten", "dementsprechend"], answer: 0, explain: "Hay un contraste entre ventas y beneficios → <b>hingegen</b> (en cambio)." },
        { type: "fill", q: "Du musst dich beeilen, ___ verpasst du den Zug.", answers: ["ansonsten", "sonst", "andernfalls"], explain: "<b>ansonsten / sonst / andernfalls</b> = de lo contrario. Ocupan la 1.ª posición y el verbo va en 2.ª." },
        { type: "match", q: "Une cada conector con su significado.", pairs: [
          ["dementsprechend", "por consiguiente, de acuerdo con ello"],
          ["hingegen", "en cambio"],
          ["allerdings", "eso sí, no obstante"],
          ["ansonsten", "de lo contrario, por lo demás"],
          ["nämlich", "es que, pues (explicación)"],
          ["schließlich", "al fin y al cabo"]
        ] },
        { type: "tf", q: "Si los sujetos de las dos acciones son distintos, se puede usar «um … zu».", answer: false, explain: "Falso. Con sujetos distintos se usa <i>damit</i> (finalidad), <i>ohne dass</i> o <i>(an)statt dass</i>." }
      ]
    },
    // ===================== GRAMMAR 6: MODALPARTIKELN =====================
    {
      id: "b2-2-g06",
      section: "grammar",
      title: "Modalpartikeln y marcadores del discurso",
      summary: "doch, mal, eben, halt, ja, denn, eigentlich, wohl, schon, aber… y los pequeños marcadores que dan naturalidad al alemán hablado.",
      theory: [
        { type: "text", title: "Las partículas modales: el «sabor» del alemán hablado", html: "Las <b>Modalpartikeln</b> son palabras pequeñas (<i>doch, mal, ja, denn, halt…</i>) que <b>no cambian el contenido</b> de la frase, pero expresan la <b>actitud del hablante</b>: sorpresa, impaciencia, resignación, suavizar una orden, recordar algo que el otro ya sabe… Son imprescindibles para sonar natural y para entender diálogos reales (y los de la parte de Hören del B2).<br>Reglas básicas:<br>1. Van en el <b>Mittelfeld</b> (nunca en la posición 1) y normalmente <b>sin acento</b>.<br>2. <b>No se pueden traducir</b> palabra por palabra; en español las expresamos con entonación o con expresiones como «anda», «pues», «¡vaya!», «a ver», «¿pero qué…?».<br>3. Se usan sobre todo en la <b>lengua hablada</b> y en textos informales; en textos formales se evitan.<br>4. Muchas tienen un homónimo con acento que es otra palabra (<i>Er hat <u>ja</u> gesagt</i>, <i>Ich habe <u>doch</u> Zeit!</i>)." },
        { type: "table", title: "Las partículas más importantes", headers: ["Partícula", "Función", "Ejemplo", "Equivalente aproximado"], rows: [
          ["doch", "anima, aconseja o recuerda lo que el otro debería saber", "Komm doch mit! / Du weißt doch, dass ich allergisch bin.", "anda, ven / ¡pero si sabes que…!"],
          ["mal", "suaviza una petición u orden", "Kannst du mal kommen? / Sieh mal!", "a ver, un momento"],
          ["eben / halt", "constata algo inevitable (resignación)", "Das ist eben so. / Dann gehe ich halt zu Fuß.", "es lo que hay; pues nada"],
          ["ja", "algo conocido por ambos / sorpresa", "Du weißt ja, wie er ist. / Das ist ja toll!", "ya sabes; ¡vaya!"],
          ["denn", "interés, impaciencia en preguntas", "Was ist denn los? / Wo warst du denn?", "¿pero qué pasa? ¿y dónde estabas?"],
          ["eigentlich", "«en realidad», suaviza una pregunta", "Wie spät ist es eigentlich? / Das wollte ich eigentlich nicht.", "por cierto; en realidad"],
          ["wohl", "suposición", "Er ist wohl krank.", "supongo que, seguramente"],
          ["schon", "tranquiliza o concede", "Das wird schon klappen. / Schön ist es schon, aber teuer.", "ya verás; sí que es… pero"],
          ["aber", "sorpresa o admiración", "Das ist aber nett von dir! / Du bist aber groß geworden!", "¡qué amable! ¡cómo has crecido!"],
          ["bloß / nur", "advertencia o deseo fuerte", "Mach das bloß nicht! / Wie konnte ich nur so dumm sein?", "¡no se te ocurra!; ¡cómo pude…!"],
          ["ruhig", "permiso, ánimo", "Du kannst ruhig fragen.", "pregunta sin problema"],
          ["vielleicht", "exclamación enfática", "Das war vielleicht ein Stress!", "¡vaya estrés que fue!"],
          ["etwa", "pregunta con sospecha", "Hast du etwa Angst?", "¿acaso tienes miedo?"],
          ["einfach", "«simplemente», énfasis", "Das ist einfach super!", "es sencillamente genial"]
        ], note: "Se pueden combinar: <i>Komm doch mal her! / Das ist ja doch nicht so einfach. / Das ist eben doch schwierig.</i>" },
        { type: "dialogue", title: "Un diálogo con partículas", lines: [
          { s: "Lena", de: "Hallo Tom! Was ist denn los? Du siehst so müde aus.", es: "¡Hola, Tom! ¿Pero qué te pasa? Tienes mala cara." },
          { s: "Tom", de: "Ach, ich habe eben kaum geschlafen. Die Nachbarn haben ja bis drei Uhr gefeiert.", es: "Bah, es que he dormido muy poco. Ya sabes, los vecinos estuvieron de fiesta hasta las tres." },
          { s: "Lena", de: "Das ist aber ärgerlich! Sprich doch mal mit ihnen.", es: "¡Vaya fastidio! Habla con ellos, anda." },
          { s: "Tom", de: "Ich habe schon mit ihnen geredet. Aber sie haben das wohl nicht ernst genommen.", es: "Ya hablé con ellos. Pero seguramente no se lo tomaron en serio." },
          { s: "Lena", de: "Dann ruf halt die Hausverwaltung an. Das wird schon helfen.", es: "Entonces llama a la administración de la finca. Ya verás que ayuda." }
        ] },
        { type: "table", title: "Marcadores del discurso hablado", headers: ["Función", "Expresiones", "Ejemplo"], rows: [
          ["Ganar tiempo / dudar", "na ja, tja, also, äh, hm, mal sehen", "Na ja, das ist schwer zu sagen …"],
          ["Matizar o corregir", "eigentlich, sozusagen, irgendwie, im Grunde", "Das ist sozusagen mein Lieblingsplatz."],
          ["Dar tu opinión con franqueza", "ehrlich gesagt, mal ehrlich, offen gesagt", "Ehrlich gesagt, finde ich das übertrieben."],
          ["Cambiar de tema", "übrigens, apropos, bevor ich es vergesse", "Übrigens, hast du Paul gesehen?"],
          ["Mostrar acuerdo", "genau, stimmt, na klar, eben, auf jeden Fall", "Genau, das sehe ich auch so."],
          ["Mostrar sorpresa o entender", "ach so, echt?, wirklich?, ach was", "Ach so, jetzt verstehe ich!"],
          ["Pedir atención / interrumpir", "hör mal, Moment mal, weißt du, schau mal", "Moment mal, das stimmt so nicht."],
          ["Reformular", "wie gesagt, das heißt, ich meine", "Wie gesagt, das ist nur meine Meinung."]
        ] },
        { type: "tip", title: "Cómo aprenderlas", html: "No memorices traducciones: memoriza <b>frases completas</b> en situaciones (<i>Was ist denn los?</i>, <i>Das ist ja toll!</i>, <i>Komm doch mal vorbei!</i>, <i>Das wird schon klappen.</i>). Y escucha cómo las dicen los nativos: la entonación es la mitad del significado. Una regla útil: <b>mal</b> suaviza órdenes, <b>doch</b> insiste o corrige, <b>ja</b> recuerda lo evidente, <b>denn</b> aparece en preguntas, <b>halt / eben</b> resignan." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ Poner la partícula en la posición 1: <i>Doch komm mit!</i> → ✅ <i>Komm <b>doch</b> mit!</i><br>❌ Usar <i>denn</i> en una afirmación: <i>Ich bin denn müde.</i> → ✅ <i>denn</i> aparece sobre todo en <b>preguntas</b>: <i>Bist du <b>denn</b> müde?</i> (como conjunción causal sí es posible: <i>Ich bleibe, denn ich bin müde.</i>)<br>❌ Responder a una pregunta negativa con <i>Ja</i>: <i>„Du hast keine Zeit?“ – „Ja, ich habe Zeit.“</i> → ✅ <i>„<b>Doch</b>, ich habe Zeit.“</i><br>❌ Abusar de las partículas en la escritura formal (cartas, exámenes escritos formales): en un comentario argumentativo se evitan.<br>❌ Traducir <i>mal</i> como «una vez»: <i>Komm mal her!</i> no es «¡ven una vez!»." }
      ],
      vocab: [
        { de: "ärgerlich", es: "fastidioso" },
        { de: "übertrieben", es: "exagerado" },
        { de: "die Hausverwaltung, -en", es: "la administración de la finca" },
        { de: "ernst nehmen", es: "tomar en serio" },
        { de: "klappen", es: "salir bien, funcionar" },
        { de: "feiern", es: "celebrar, ir de fiesta" },
        { de: "ehrlich gesagt", es: "sinceramente" },
        { de: "übrigens", es: "por cierto" },
        { de: "sozusagen", es: "por así decirlo" },
        { de: "irgendwie", es: "de algún modo" },
        { de: "auf jeden Fall", es: "en cualquier caso, por supuesto" }
      ],
      exercises: [
        { type: "mc", q: "„Was ist ___ los? Du siehst so traurig aus!“", options: ["denn", "ja", "eben", "mal"], answer: 0, explain: "<b>denn</b> en una pregunta muestra interés o preocupación: «¿pero qué te pasa?»." },
        { type: "mc", q: "„Komm ___ her, ich muss dir etwas zeigen!“", options: ["mal", "wohl", "schon", "etwa"], answer: 0, explain: "<b>mal</b> suaviza la orden: «ven un momento»." },
        { type: "fill", q: "Hast du ___ Angst? (sospecha: «¿acaso tienes miedo?»)", answers: ["etwa"], explain: "<b>etwa</b> en preguntas sí/no expresa sospecha o sorpresa: «¿acaso…?»." },
        { type: "fill", q: "Mach das ___ nicht noch einmal! (advertencia)", answers: ["bloß", "nur"], explain: "<b>bloß / nur</b> + imperativo negativo = advertencia fuerte: «¡no se te ocurra!»." },
        { type: "fill", q: "Das wird ___ klappen, mach dir keine Sorgen!", answers: ["schon"], explain: "<b>schon</b> tranquiliza: «ya verás que sale bien»." },
        { type: "mc", q: "„Du hast keine Zeit?“ – „___, ich habe Zeit!“", options: ["Doch", "Ja", "Nein", "Schon"], answer: 0, explain: "Para contradecir una pregunta o afirmación <b>negativa</b> se responde con <b>doch</b> (equivale a «sí»)." },
        { type: "mc", q: "Es regnet schon wieder, aber im Herbst ist das ___ so. (resignación)", options: ["eben", "denn", "etwa", "mal"], answer: 0, explain: "<b>eben</b> (o <i>halt</i>) expresa que algo es inevitable: «es lo que hay»." },
        { type: "match", q: "Une cada partícula con su función.", pairs: [
          ["doch", "animar, aconsejar o recordar algo evidente"],
          ["mal", "suavizar una petición"],
          ["halt", "resignación: «qué se le va a hacer»"],
          ["wohl", "suposición"],
          ["aber", "sorpresa o admiración"],
          ["denn", "interés en una pregunta"]
        ] },
        { type: "translate", q: "¿Pero qué te pasa?", answers: ["Was ist denn mit dir los?", "Was ist denn los mit dir?", "Was hast du denn?", "Was ist denn los?"], explain: "<b>denn</b> da el tono de interés o impaciencia en la pregunta. <i>Was ist los mit dir?</i> = ¿qué te pasa?" },
        { type: "order", q: "Ordena: «Ya sabes que mañana tengo que madrugar.»", words: ["Du", "weißt", "ja,", "dass", "ich", "morgen", "früh", "aufstehen", "muss."], explain: "<b>ja</b> en el Mittelfeld (justo detrás del sujeto y del verbo) recuerda algo que el otro ya sabe." },
        { type: "tf", q: "Las partículas modales suelen colocarse en la primera posición de la frase.", answer: false, explain: "Falso. Van en el Mittelfeld, normalmente sin acento. No pueden ocupar la posición 1." },
        { type: "mc", q: "„Ehrlich gesagt, finde ich den Plan übertrieben.“ ¿Para qué sirve «ehrlich gesagt»?", options: ["Para dar una opinión con franqueza.", "Para cambiar de tema.", "Para despedirse.", "Para ganar tiempo sin decir nada."], answer: 0, explain: "<i>ehrlich gesagt</i> = «sinceramente»; introduce una opinión sincera, a veces crítica." }
      ]
    },
    // ===================== GRAMMAR 7: TEXTGRAMMATIK =====================
    {
      id: "b2-2-g07",
      section: "grammar",
      title: "Textgrammatik y estilo: campos oracionales, Wortbildung y cohesión",
      summary: "Vorfeld, Mittelfeld y Nachfeld; formación de palabras con prefijos, sufijos y compuestos; pronombres y Pronominaladverbien para unir un texto. Repaso integrador B2.",
      theory: [
        { type: "text", title: "Los campos de la oración (Satzfelder)", html: "Toda oración principal alemana se organiza en <b>campos</b>:<br><b>Vorfeld</b> (antes del verbo) – <b>linke Satzklammer</b> (verbo conjugado, siempre 2.ª posición) – <b>Mittelfeld</b> – <b>rechte Satzklammer</b> (participio, infinitivo, prefijo separable) – <b>Nachfeld</b>.<br><i>Gestern | hat | mir meine Schwester ein Buch | geschenkt | .</i><br><i>Er | hat | lange | gewartet | auf seinen Bruder.</i><br>Dominar los campos te permite <b>variar el orden</b> para dar énfasis y conectar bien las frases, algo que se valora mucho en Schreiben y Sprechen del B2." },
        { type: "text", title: "El Vorfeld: tema, énfasis y enlace", html: "En el Vorfeld solo cabe <b>un elemento</b>, pero puede ser casi cualquier cosa: el sujeto, un complemento de tiempo o lugar, un objeto, una subordinada entera, un participio o un infinitivo.<br>• <i><b>Der Chef</b> hat den Plan abgelehnt.</i> (neutro, el sujeto)<br>• <i><b>Gestern</b> hat der Chef den Plan abgelehnt.</i> (marco de tiempo)<br>• <i><b>Den Plan</b> hat der Chef abgelehnt.</i> (énfasis en el objeto: «el plan, no otra cosa»)<br>• <i><b>Weil er zu teuer war</b>, hat der Chef den Plan abgelehnt.</i> (subordinada completa)<br>• <i><b>Gelesen</b> habe ich das Buch nicht, aber ich kenne die Geschichte.</i> (participio: contraste)<br>• <i><b>Darauf</b> hat der Chef nicht reagiert.</i> (enlace con la frase anterior)<br>Regla de estilo: el elemento que ya es <b>conocido</b> (tema) suele ir en el Vorfeld o al principio del Mittelfeld; la <b>información nueva</b>, hacia el final del Mittelfeld (cerca de la Satzklammer derecha)." },
        { type: "table", title: "El Mittelfeld: orden de los complementos", headers: ["Regla", "Ejemplo"], rows: [
          ["Pronombres antes que sustantivos", "Ich gebe <b>ihm</b> das Buch. / Ich gebe <b>es</b> dem Mann."],
          ["Entre pronombres: acusativo antes que dativo", "Ich gebe <b>es ihm</b>. (Nunca: ihm es)"],
          ["Entre sustantivos: dativo antes que acusativo", "Ich gebe <b>dem Mann das Buch</b>."],
          ["TeKaMoLo: tiempo – causa – modo – lugar", "Er fährt <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Wien</b>."],
          ["El sujeto normalmente va el primero tras el verbo si algo ocupa el Vorfeld", "Gestern hat <b>der Chef</b> den Plan abgelehnt."],
          ["nicht: delante del elemento negado o antes de la Satzklammer", "Er hat das Buch <b>nicht</b> gelesen. / Er kommt <b>nicht</b> heute."]
        ], note: "Estas son tendencias: el <b>énfasis</b> puede alterar el orden. Un elemento acentuado puede ir al principio del Mittelfeld o del Vorfeld: <i>Das hat <b>mir</b> keiner gesagt.</i>" },
        { type: "text", title: "El Nachfeld: lo que va detrás de la Satzklammer", html: "Después del participio o del infinitivo final pueden colocarse:<br>• <b>Subordinadas</b>: <i>Er hat gesagt, <b>dass er später kommt</b>.</i><br>• <b>Comparaciones</b> con <i>als / wie</i>: <i>Er ist größer <b>als ich</b>.</i><br>• <b>Infinitivos con zu</b>: <i>Sie hat vergessen, <b>die Tür abzuschließen</b>.</i><br>• Complementos «pesados» o añadidos (<i>Ausklammerung</i>), sobre todo en la lengua hablada o para equilibrar la frase: <i>Er hat lange gewartet <b>auf seinen Bruder</b>.</i> / <i>Wir haben darüber gesprochen <b>in der Sitzung gestern</b>.</i><br>En textos escritos conviene no abusar de la Ausklammerung: en el registro formal se prefiere mantener los complementos dentro de la Satzklammer." },
        { type: "table", title: "Wortbildung: prefijos y sufijos productivos", headers: ["Elemento", "Función / significado", "Ejemplos"], rows: [
          ["ver-", "cambio, error, terminar", "verändern, verlaufen, verbrauchen"],
          ["ent-", "separación, inicio", "entfernen, entstehen, entdecken"],
          ["er-", "resultado, inicio", "erreichen, erfinden, erkennen"],
          ["zer-", "destrucción", "zerstören, zerreißen"],
          ["miss-", "error o contrario", "das Missverständnis, missbrauchen"],
          ["un- / ur-", "negación / original", "unmöglich, der Urwald"],
          ["-ung", "verbo → sustantivo (f.)", "die Entscheidung, die Erklärung"],
          ["-heit / -keit", "adjetivo → sustantivo (f.)", "die Freiheit, die Möglichkeit"],
          ["-schaft / -tum", "colectivo, estado", "die Gesellschaft, das Eigentum"],
          ["-bar", "«se puede»", "lesbar, erreichbar, unvorstellbar"],
          ["-los / -frei", "sin", "arbeitslos, zuckerfrei"],
          ["-sam / -haft / -lich", "cualidad", "sparsam, dauerhaft, freundlich"]
        ] },
        { type: "text", title: "Compuestos y elementos de unión (Fugenelemente)", html: "Los sustantivos compuestos se forman con <b>Bestimmungswort + Grundwort</b>. El <b>último elemento</b> decide el género y el plural: <i>der Kopf + das Kissen = <b>das</b> Kopfkissen</i>. Entre ambos a veces aparece un <b>elemento de unión</b>: <b>-s-</b> (<i>der Arbeitsplatz, die Liebeserklärung</i>), <b>-(e)n-</b> (<i>die Sonnenbrille, die Straßenbahn</i>), <b>-e-</b> (<i>das Hundefutter</i>), <b>-er-</b> (<i>das Kinderzimmer</i>) o ninguno (<i>der Tischtennisball</i>). No hay una regla perfecta: se aprende con el uso. Terminaciones como <i>-ung, -heit, -keit, -schaft, -tion</i> casi siempre llevan <b>-s-</b>: <i>die Entscheidungsfreiheit, die Gesellschaftskritik</i>." },
        { type: "table", title: "Cohesión: pronombres y Pronominaladverbien", headers: ["Recurso", "Cómo funciona", "Ejemplo"], rows: [
          ["Pronombres personales", "retoman un sustantivo", "Der Plan ist gut. Er ist realistisch."],
          ["Demostrativos (dieser, jener, derselbe)", "señalan con más fuerza", "Diese Entwicklung ist beunruhigend."],
          ["der Erstere / der Letztere", "el primero / el último de dos mencionados", "Anna und Eva kamen. Die Letztere blieb lange."],
          ["da(r) + preposición", "retoma un contenido (cosas, hechos)", "Ich warte darauf. / Er hat sich darüber gefreut."],
          ["wo(r) + preposición", "pregunta o relativa sobre cosas", "Worüber sprecht ihr? / …, worüber wir gesprochen haben."],
          ["Correlato + dass / infinitivo", "anuncia la subordinada", "Ich freue mich darauf, dass du kommst. / …, dich zu sehen."],
          ["Sinónimos e hiperónimos", "evitan repeticiones", "der Arzt → der Mediziner / die Fachkraft"]
        ], note: "Con <b>personas</b> no se usa <i>da(r)-</i>: se emplea preposición + pronombre: <i>Ich warte auf <b>ihn</b>.</i> (no <i>darauf</i>). Si la preposición empieza por vocal se añade <b>r</b>: <i>darauf, daran, darüber, worauf, woran</i>." },
        { type: "examples", title: "Textgrammatik en ejemplos", items: [
          { de: "<b>Gestern</b> hat <b>mir</b> meine Schwester ein Buch geschenkt.", es: "Ayer me regaló mi hermana un libro.", note: "Vorfeld: tiempo." },
          { de: "<b>Den Bericht</b> habe ich noch nicht gelesen.", es: "El informe todavía no lo he leído.", note: "Objeto en el Vorfeld: tema/contraste." },
          { de: "Ich habe <b>es ihm</b> gestern gegeben.", es: "Se lo di ayer.", note: "Acusativo + dativo (pronombres)." },
          { de: "Sie wartet <b>darauf</b>, dass er anruft.", es: "Ella espera a que él llame." },
          { de: "<b>Worüber</b> hast du dich so geärgert?", es: "¿De qué te has enfadado tanto?" },
          { de: "Die Regierung plant Reformen. <b>Diese</b> sollen im Herbst <b>in Kraft treten</b>.", es: "El gobierno planea reformas. Estas deben entrar en vigor en otoño." },
          { de: "Die <b>Entscheidung</b> war <b>unvermeidbar</b>.", es: "La decisión era inevitable.", note: "-ung / un…bar." },
          { de: "Das <b>Kopfkissen</b> liegt auf dem <b>Bett</b>.", es: "La almohada está sobre la cama.", note: "das Kissen → das Kopfkissen." }
        ] },
        { type: "text", title: "Repaso integrador B2: checklist de estilo", html: "Antes de entregar una redacción B2, revisa:<br>✔ ¿Hay <b>variedad en el Vorfeld</b> (no empiezo todas las frases con el sujeto)?<br>✔ ¿Uso <b>conectores</b> adecuados (<i>allerdings, hingegen, dementsprechend, außerdem</i>) y <b>pronombres / Pronominaladverbien</b> para unir las frases?<br>✔ ¿Hay al menos un <b>Konjunktiv I</b> o <b>II</b> (discurso indirecto, irreal, cortesía)?<br>✔ ¿Aparece alguna <b>subordinada compleja</b> (<i>obwohl, indem, sodass, während</i>) y algún <b>infinitivo con zu</b>?<br>✔ ¿Uso algún <b>Funktionsverbgefüge</b> o estructura nominal en el registro formal?<br>✔ ¿Los <b>verbos con preposición</b> y los <b>casos</b> son correctos?<br>✔ ¿El registro es coherente (<i>Sie</i> / <i>du</i>, sin partículas modales en un texto formal)?" },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich habe ihm es gegeben.</i> → ✅ <i>Ich habe <b>es ihm</b> gegeben.</i> (acusativo pronominal antes que dativo).<br>❌ <i>Ich warte <b>darauf</b> auf meinen Bruder.</i> → ✅ <i>Ich warte <b>auf ihn</b>.</i> (personas) / <i>Ich warte <b>darauf</b>, dass …</i> (cosas o hechos).<br>❌ <i>Ich habe dem Mann es gegeben.</i> → ✅ <i>Ich habe <b>es dem Mann</b> gegeben.</i> (el pronombre va antes que el sustantivo).<br>❌ <i>Mit <b>was</b> sprechen wir?</i> con personas → ✅ <i><b>Mit wem</b> sprechen wir?</i> (<i>wo(r)- + Präposition</i> solo para cosas)." }
      ],
      vocab: [
        { de: "das Vorfeld / das Mittelfeld / das Nachfeld", es: "campo anterior / medio / posterior" },
        { de: "die Satzklammer, -n", es: "el corchete oracional (verbo + parte final)" },
        { de: "die Wortbildung", es: "la formación de palabras" },
        { de: "das Bestimmungswort / das Grundwort", es: "determinante / palabra base" },
        { de: "das Fugenelement, -e", es: "el elemento de unión" },
        { de: "unvermeidbar", es: "inevitable" },
        { de: "beunruhigend", es: "preocupante" },
        { de: "der Mediziner, -", es: "el médico, el profesional de la medicina" },
        { de: "die Entwicklung, -en", es: "el desarrollo, la evolución" },
        { de: "geschenkt bekommen", es: "recibir como regalo" }
      ],
      exercises: [
        { type: "order", q: "Ordena empezando con «Gestern»: «Ayer me regaló mi hermana un libro.»", words: ["Gestern", "hat", "mir", "meine", "Schwester", "ein", "Buch", "geschenkt."], answers: ["Gestern hat meine Schwester mir ein Buch geschenkt.", "Meine Schwester hat mir gestern ein Buch geschenkt."], explain: "Con <i>Gestern</i> en el Vorfeld, el verbo conjugado va en 2.ª posición; el pronombre <i>mir</i> suele ir antes del sujeto en sustantivo." },
        { type: "order", q: "Ordena: «Se lo di ayer.»", words: ["Ich", "habe", "es", "ihm", "gestern", "gegeben."], explain: "Entre pronombres, <b>acusativo antes que dativo</b>: <i>es ihm</i>." },
        { type: "fill", q: "Ich warte schon lange ___, dass er anruft.", answers: ["darauf"], explain: "<i>warten auf + A</i> → correlato <b>darauf</b> + subordinada con <i>dass</i>." },
        { type: "fill", q: "___ hast du dich so geärgert?", answers: ["Worüber"], explain: "<i>sich ärgern über + A</i> → pregunta sobre una cosa: <b>Worüber</b>." },
        { type: "mc", q: "Ich habe mich sehr ___ gefreut, dass du gekommen bist.", options: ["darüber", "darauf", "daran", "dafür"], answer: 0, explain: "<i>sich freuen über + A</i> (algo que ya ha ocurrido) → <b>darüber</b>. <i>sich freuen auf</i> sería algo futuro." },
        { type: "mc", q: "¿Qué significa «unlösbar»?", options: ["imposible de resolver", "fácil de resolver", "ya resuelto", "que resuelve"], answer: 0, explain: "<b>un-</b> (negación) + <b>lös(en)</b> + <b>-bar</b> («que se puede») = que no se puede resolver." },
        { type: "match", q: "Une cada elemento de formación de palabras con su función.", pairs: [
          ["-ung", "convierte verbos en sustantivos (die Entscheidung)"],
          ["-heit / -keit", "convierte adjetivos en sustantivos (die Freiheit)"],
          ["-los", "«sin» (arbeitslos)"],
          ["-bar", "«que se puede» (essbar)"],
          ["miss-", "error u opuesto (das Missverständnis)"],
          ["ur-", "original, muy antiguo (der Urwald)"]
        ] },
        { type: "mc", q: "der Kopf + das Kissen = ___ Kopfkissen", options: ["das", "der", "die", "den"], answer: 0, explain: "En los compuestos manda el <b>último elemento</b>: <i>das Kissen</i> → <i>das Kopfkissen</i>." },
        { type: "fill", q: "Completa el compuesto con el elemento de unión: Arbeit___platz", answers: ["s", "-s-", "s-"], explain: "<i>Arbeit</i> + <b>-s-</b> + <i>Platz</i> = <i>der Arbeitsplatz</i>." },
        { type: "translate", q: "Estoy esperando a que me llamen.", answers: ["Ich warte darauf, dass man mich anruft.", "Ich warte darauf, dass ich angerufen werde.", "Ich warte darauf, angerufen zu werden.", "Ich warte darauf, dass sie mich anrufen.", "Ich warte darauf, dass mich jemand anruft."], explain: "<i>warten auf + A</i> → correlato <b>darauf</b> + <i>dass</i>-Satz (o infinitivo pasivo si el sujeto es el mismo)." },
        { type: "mc", q: "„Den Bericht habe ich noch nicht gelesen.“ ¿Qué efecto tiene poner el objeto en el Vorfeld?", options: ["Da énfasis o contraste al informe (tema).", "Convierte la frase en pregunta.", "Convierte la frase en una orden.", "Indica que el informe es nuevo."], answer: 0, explain: "Un objeto en el Vorfeld lo destaca como tema o lo contrasta con otras cosas (otros textos sí los he leído)." },
        { type: "order", q: "Ordena: «Este es el tema del que hablamos ayer.»", words: ["Das", "ist", "das", "Thema,", "über", "das", "wir", "gestern", "gesprochen", "haben."], explain: "Relativa con preposición: <i>über das</i> (preposición + pronombre relativo) y el verbo conjugado (<i>haben</i>) al final." }
      ]
    },
    // ===================== READING 1 =====================
    {
      id: "b2-2-r01",
      section: "reading",
      title: "Artículo de prensa: inteligencia artificial en la oficina",
      summary: "Un artículo con opiniones de varios expertos (y mucho Konjunktiv I) y preguntas de comprensión como en Goethe B2 Lesen Teil 1–2.",
      theory: [
        { type: "text", title: "Estrategia para artículos de prensa (B2)", html: "En el examen B2 los textos son más largos (hasta 500–700 palabras) y mezclan <b>hechos, opiniones y citas</b>. Con esta rutina ganas tiempo y precisión:<br>1. <b>Título + primera frase</b>: ¿cuál es el tema y qué postura se anuncia?<br>2. Lee las <b>preguntas</b> y subraya las palabras clave. Piensa en <b>sinónimos</b>.<br>3. Marca en el texto <b>quién dice qué</b>: en la prensa, las citas aparecen entre comillas o con <b>Konjunktiv I</b> (<i>sei, habe, müsse</i>).<br>4. Distingue <b>afirmaciones del autor</b> y <b>opiniones de terceros</b>. Una pregunta del tipo «Laut Frau X …» solo se responde con lo que dice X.<br>5. Sospecha de las opciones con <i>immer, nie, alle, nur</i> y de las que repiten palabras del texto pero cambian el sentido." },
        { type: "table", title: "Pistas lingüísticas para leer opiniones", headers: ["Señal", "Qué indica", "Ejemplo"], rows: [
          ["Konjunktiv I / II", "alguien cita a otro; distancia", "…berichtet, ihr Team spare täglich eine Stunde."],
          ["laut, zufolge, nach Ansicht von", "fuente de la información", "Laut einer Umfrage …"],
          ["zwar … aber, allerdings, jedoch", "concesión: lo importante va después", "Zwar sparen sie Zeit, allerdings …"],
          ["Entscheidend ist, dass …", "lo que el autor considera clave", "Entscheidend sei, dass Menschen lernen …"],
          ["übertrieben, fraglich, umstritten", "valoración negativa o duda", "…hält die Angst für übertrieben."]
        ] },
        { type: "reading", title: "Künstliche Intelligenz im Büro: Hilfe oder Bedrohung?", de: "Als vor wenigen Jahren die ersten Sprachprogramme auf den Markt kamen, hielten viele sie für eine technische Spielerei. Heute gehört künstliche Intelligenz (KI) in zahlreichen deutschen Unternehmen zum Alltag: Sie schreibt E-Mails vor, fasst lange Dokumente zusammen und übersetzt Verträge in wenigen Sekunden. Nach einer aktuellen Umfrage unter Personalverantwortlichen setzt bereits jedes dritte Unternehmen entsprechende Anwendungen ein.\n\nDie Beschäftigten reagieren gespalten. Julia Brandt, 44, leitet ein Büro in Hannover und berichtet, ihr Team spare durch die neue Technik täglich fast eine Stunde Routinearbeit. „Wir haben endlich Zeit für Aufgaben, die wirklich Kreativität erfordern“, sagt sie. Skeptischer ist der Gewerkschafter Ralf Demir. Er warnt, vor allem einfache Tätigkeiten fielen weg, und viele Angestellte fühlten sich nicht ausreichend weitergebildet. Die Unternehmen müssten Schulungen bezahlen und die Beschäftigten frühzeitig in Entscheidungen einbeziehen, fordert er.\n\nAuch rechtliche Fragen sind noch ungeklärt: Wer haftet, wenn ein Programm falsche Informationen liefert? Und wie lässt sich verhindern, dass vertrauliche Firmendaten in falsche Hände geraten? Datenschützer raten dazu, klare Regeln aufzustellen und die Programme zunächst nur für unkritische Aufgaben einzusetzen.\n\nDie Arbeitsmarktforscherin Anja Lindner hält die Angst vor Massenentlassungen für übertrieben. Die Geschichte zeige, dass neue Technologien zwar Berufe veränderten, aber auch neue schüfen. Entscheidend sei, dass Menschen lernten, mit der Technik umzugehen – und zu erkennen, wann man ihr nicht trauen dürfe.", es: "Inteligencia artificial en la oficina: ¿ayuda o amenaza?\n\nCuando hace pocos años salieron al mercado los primeros programas de lenguaje, muchos los consideraron un juguete tecnológico. Hoy la inteligencia artificial (IA) forma parte del día a día en numerosas empresas alemanas: redacta borradores de correos, resume documentos largos y traduce contratos en pocos segundos. Según una encuesta reciente entre responsables de personal, ya una de cada tres empresas utiliza aplicaciones de este tipo.\n\nLos empleados reaccionan de forma dividida. Julia Brandt, de 44 años, dirige una oficina en Hannover y cuenta que su equipo ahorra casi una hora diaria de trabajo rutinario gracias a la nueva tecnología. «Por fin tenemos tiempo para tareas que de verdad requieren creatividad», dice. El sindicalista Ralf Demir es más escéptico. Advierte de que desaparecerán sobre todo las tareas sencillas y de que muchos empleados no se sienten suficientemente formados. Las empresas deberían pagar cursos e incluir a los empleados a tiempo en las decisiones, exige.\n\nTambién hay cuestiones jurídicas sin resolver: ¿quién responde si un programa ofrece información falsa? ¿Y cómo se evita que datos confidenciales de la empresa caigan en manos equivocadas? Los expertos en protección de datos aconsejan establecer reglas claras y usar los programas, al principio, solo para tareas poco críticas.\n\nLa investigadora del mercado laboral Anja Lindner considera exagerado el miedo a los despidos masivos. La historia demuestra, dice, que las nuevas tecnologías cambian profesiones, pero también crean otras nuevas. Lo decisivo es que las personas aprendan a manejar la tecnología y a reconocer cuándo no se debe confiar en ella." }
      ],
      vocab: [
        { de: "die Spielerei, -en", es: "el juguete, la cosa de poca importancia" },
        { de: "zusammenfassen", es: "resumir" },
        { de: "der / die Personalverantwortliche, -n", es: "el / la responsable de personal" },
        { de: "gespalten", es: "dividido" },
        { de: "die Gewerkschaft, -en", es: "el sindicato" },
        { de: "wegfallen (fiel weg, weggefallen)", es: "desaparecer, suprimirse" },
        { de: "die Schulung, -en", es: "el curso de formación" },
        { de: "einbeziehen (bezog ein, einbezogen)", es: "incluir, hacer partícipe" },
        { de: "haften (für + A)", es: "responder (legalmente)" },
        { de: "vertraulich", es: "confidencial" },
        { de: "die Entlassung, -en", es: "el despido" },
        { de: "übertrieben", es: "exagerado" }
      ],
      exercises: [
        { type: "mc", q: "Worum geht es in dem Artikel hauptsächlich?", options: ["Um Chancen und Risiken von KI am Arbeitsplatz.", "Um die Geschichte der Sprachprogramme.", "Um neue Büros in Hannover.", "Um die Gewerkschaften in Deutschland."], answer: 0, explain: "El artículo presenta ventajas (ahorro de tiempo), riesgos (empleo, cuestiones legales) y opiniones de expertos: oportunidades y riesgos." },
        { type: "mc", q: "Wofür nutzen Unternehmen KI laut Text?", options: ["Zum Beispiel zum Zusammenfassen und Übersetzen von Texten.", "Vor allem zum Einstellen von Mitarbeitern.", "Ausschließlich für die Buchhaltung.", "Nur für Telefonate mit Kunden."], answer: 0, explain: "«fasst lange Dokumente zusammen und übersetzt Verträge»; las demás opciones no se mencionan o son exageraciones (<i>ausschließlich, nur</i>)." },
        { type: "tf", q: "Julia Brandt sagt, dass ihr Team durch die KI täglich fast eine Stunde Routinearbeit spart.", answer: true, explain: "Verdadero: «ihr Team spare … täglich fast eine Stunde Routinearbeit» (Konjunktiv I: ella lo cuenta)." },
        { type: "mc", q: "Was fordert Ralf Demir?", options: ["Die Unternehmen sollen Schulungen bezahlen und die Beschäftigten einbeziehen.", "Die KI soll im Büro verboten werden.", "Die Beschäftigten sollen weniger arbeiten.", "Die Gewerkschaft soll Programme entwickeln."], answer: 0, explain: "«Die Unternehmen müssten Schulungen bezahlen und die Beschäftigten frühzeitig … einbeziehen, fordert er.»" },
        { type: "tf", q: "Datenschützer raten, KI sofort für alle wichtigen Aufgaben einzusetzen.", answer: false, explain: "Falso: recomiendan usarla «zunächst nur für unkritische Aufgaben»." },
        { type: "mc", q: "Anja Lindner meint, dass …", options: ["die Angst vor Massenentlassungen übertrieben ist.", "bald alle Berufe verschwinden werden.", "KI keine Berufe verändern wird.", "man KI immer vertrauen kann."], answer: 0, explain: "«hält die Angst vor Massenentlassungen für übertrieben»; las otras opciones contradicen el texto (<i>alle, keine, immer</i>)." },
        { type: "mc", q: "„Er warnt, vor allem einfache Tätigkeiten fielen weg.“ ¿Por qué se usa aquí «fielen» (Konjunktiv)?", options: ["Porque se reproduce lo que dice otra persona (discurso indirecto).", "Porque expresa un deseo.", "Porque es una condición irreal.", "Porque es una petición cortés."], answer: 0, explain: "<i>sie fallen weg</i> (Konj. I) = indicativo, por eso se usa Konjunktiv II <i>fielen</i> como sustituto: cita indirecta de Demir." },
        { type: "fill", q: "Er fordert, die Unternehmen ___ Schulungen bezahlen. (müssen, discurso indirecto)", answers: ["müssten", "muessten"], explain: "<i>sie müssen</i> (Konj. I) = indicativo → <b>müssten</b> (Konjunktiv II)." },
        { type: "mc", q: "„Die Beschäftigten reagieren gespalten“ significa que …", options: ["no están todos de acuerdo; hay opiniones distintas.", "todos se niegan a trabajar.", "reaccionan con rapidez.", "están contentos."], answer: 0, explain: "<i>gespalten</i> = dividido (literalmente «partido»): unos ven ventajas y otros riesgos." },
        { type: "match", q: "Une cada palabra con su significado.", pairs: [
          ["die Gewerkschaft", "el sindicato"],
          ["haften", "responder legalmente"],
          ["die Entlassung", "el despido"],
          ["vertraulich", "confidencial"],
          ["die Schulung", "el curso de formación"],
          ["einbeziehen", "incluir, hacer partícipe"]
        ] }
      ]
    },
    // ===================== READING 2 =====================
    {
      id: "b2-2-r02",
      section: "reading",
      title: "Cartas al director: ¿prohibir el móvil en los colegios?",
      summary: "Cuatro cartas de lectores y la tarea de asignar opiniones a personas, como en Goethe B2 Lesen Teil 3.",
      theory: [
        { type: "text", title: "Estrategia: asignar opiniones a personas (Lesen Teil 3)", html: "Se te presentan varias cartas de lectores o comentarios de un foro (A–D) y una serie de afirmaciones. Tienes que decidir <b>quién dice qué</b> (o «ninguno»).<br>1. Lee cada carta <b>una vez</b> y resume su postura en 3–4 palabras: <i>A: a favor, mejores pausas; B: contra, mejor reglas…</i><br>2. Lee las afirmaciones y <b>busca sinónimos</b>: <i>weltfremd = unrealistisch</i>, <i>heimlich = ohne Erlaubnis</i>.<br>3. Cada persona puede tener <b>más de una afirmación</b>, o ninguna.<br>4. Si dos cartas parecen servir, vuelve al texto y comprueba <b>todos los detalles</b>: casi siempre solo una cumple todo.<br>5. No uses tu propia opinión: solo lo que dice el texto." },
        { type: "table", title: "Vocabulario de opinión para leer y escribir", headers: ["Función", "Expresiones"], rows: [
          ["Dar la opinión", "Ich bin der Ansicht, dass … / Meiner Meinung nach … / Ich halte … für …"],
          ["Estar a favor", "Ich befürworte … / Ich bin dafür, dass … / Dafür spricht, dass …"],
          ["Estar en contra", "Ich lehne … ab / Ich halte nichts davon, dass … / Dagegen spricht, dass …"],
          ["Proponer alternativas", "Statt zu verbieten, sollte man … / Sinnvoller wäre es, …"],
          ["Matizar", "Allerdings … / Das gilt aber nur für … / Zwar …, aber …"]
        ] },
        { type: "reading", title: "Leserbriefe zum Artikel „Handyverbot an Schulen?“", de: "A – Sabine Koch, Lehrerin\nSeit wir an unserer Schule ein Handyverbot haben, hat sich die Atmosphäre in den Pausen spürbar verändert. Die Kinder spielen wieder Fußball, unterhalten sich und streiten sich sogar – was ich ehrlich gesagt für gesünder halte als stummes Starren auf Bildschirme. Allerdings genügt ein Verbot allein nicht: Wir müssen den Schülern auch beibringen, verantwortungsvoll mit digitalen Medien umzugehen.\n\nB – Murat Aydin, Vater\nAls Vater von zwei Teenagern halte ich ein generelles Verbot für weltfremd. Ohne Handy können meine Kinder im Notfall nicht erreichbar sein, und viele Lern-Apps sind im Unterricht inzwischen sogar erwünscht. Statt zu verbieten, sollten die Lehrkräfte klare Regeln festlegen: Das Handy bleibt in der Tasche, solange es nicht für eine Aufgabe benötigt wird.\n\nC – Lukas Reiter, 17, Schüler\nEhrlich gesagt nervt mich die ganze Diskussion. Die Erwachsenen sitzen selbst ständig am Handy und erwarten von uns, dass wir es in der Schule weglegen. Ein Verbot würde ohnehin nur dazu führen, dass wir es heimlich benutzen. Mehr bringen würde es, wenn man uns beibrächte, wie man Informationen im Netz überprüft.\n\nD – Dr. Helga Thiel, Kinderärztin\nAus medizinischer Sicht bin ich für ein Verbot in der Grundschule. Studien deuten darauf hin, dass zu viel Bildschirmzeit Konzentration und Schlaf beeinträchtigen kann. Für ältere Schüler halte ich dagegen eine Lösung für sinnvoll, bei der die Schulen selbst entscheiden, ob und wann Handys erlaubt sind.", es: "A – Sabine Koch, profesora\nDesde que tenemos prohibido el móvil en nuestro colegio, el ambiente en los recreos ha cambiado de forma notable. Los niños vuelven a jugar al fútbol, charlan e incluso discuten, lo cual, sinceramente, me parece más sano que mirar callados una pantalla. Sin embargo, una prohibición por sí sola no basta: también debemos enseñar a los alumnos a usar los medios digitales con responsabilidad.\n\nB – Murat Aydin, padre\nComo padre de dos adolescentes, considero que una prohibición general está fuera de la realidad. Sin móvil, mis hijos no pueden ser localizados en caso de emergencia, y muchas aplicaciones de aprendizaje son ya bienvenidas en clase. En lugar de prohibir, los profesores deberían establecer reglas claras: el móvil se queda en la mochila mientras no se necesite para una tarea.\n\nC – Lukas Reiter, 17 años, alumno\nSinceramente, toda esta discusión me fastidia. Los adultos están todo el rato con el móvil y esperan que nosotros lo guardemos en el colegio. Una prohibición solo haría que lo usáramos a escondidas. Serviría más que nos enseñaran a comprobar la información en internet.\n\nD – Dra. Helga Thiel, pediatra\nDesde el punto de vista médico, estoy a favor de una prohibición en primaria. Los estudios indican que demasiado tiempo de pantalla puede perjudicar la concentración y el sueño. Para los alumnos mayores, en cambio, considero razonable una solución en la que cada centro decida si se permiten los móviles y cuándo." }
      ],
      vocab: [
        { de: "das Handyverbot, -e", es: "la prohibición del móvil" },
        { de: "spürbar", es: "notable, perceptible" },
        { de: "stumm", es: "mudo, callado" },
        { de: "verantwortungsvoll", es: "con responsabilidad" },
        { de: "weltfremd", es: "alejado de la realidad" },
        { de: "festlegen", es: "establecer, fijar" },
        { de: "heimlich", es: "a escondidas" },
        { de: "überprüfen", es: "comprobar, verificar" },
        { de: "beeinträchtigen", es: "perjudicar, afectar" },
        { de: "deuten auf + A", es: "indicar, apuntar a" },
        { de: "der Notfall, ¨-e", es: "la emergencia" },
        { de: "die Bildschirmzeit", es: "el tiempo de pantalla" }
      ],
      exercises: [
        { type: "mc", q: "„Diese Person meint, dass klare Regeln besser sind als ein Verbot.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 1, explain: "B: «Statt zu verbieten, sollten die Lehrkräfte klare Regeln festlegen»." },
        { type: "mc", q: "„Diese Person hat positive Erfahrungen mit einem Handyverbot gemacht.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 0, explain: "A: «Seit wir … ein Handyverbot haben, hat sich die Atmosphäre in den Pausen spürbar verändert»." },
        { type: "mc", q: "„Diese Person glaubt, dass Schüler ein Verbot umgehen würden.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 2, explain: "C: «Ein Verbot würde ohnehin nur dazu führen, dass wir es heimlich benutzen»." },
        { type: "mc", q: "„Diese Person nennt gesundheitliche Gründe.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 3, explain: "D: Bildschirmzeit perjudica la concentración y el sueño." },
        { type: "mc", q: "„Diese Person möchte, dass die einzelnen Schulen selbst entscheiden.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 3, explain: "D: «eine Lösung …, bei der die Schulen selbst entscheiden, ob und wann Handys erlaubt sind» (para alumnos mayores)." },
        { type: "mc", q: "„Diese Person findet es wichtig, dass die Kinder im Notfall erreichbar sind.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 1, explain: "B: «Ohne Handy können meine Kinder im Notfall nicht erreichbar sein»." },
        { type: "mc", q: "„Diese Person fordert höhere Strafen für Schüler, die ihr Handy benutzen.“ ¿Quién es?", options: ["A", "B", "C", "D", "Ninguno"], answer: 4, explain: "Ninguno: nadie habla de castigos. A y D defienden prohibiciones, pero no piden sanciones más duras. Recuerda que en este tipo de tarea siempre puede haber una afirmación sin carta." },
        { type: "tf", q: "Lukas wünscht sich, dass man Schülern beibringt, Informationen im Internet zu überprüfen.", answer: true, explain: "Verdadero: «Mehr bringen würde es, wenn man uns beibrächte, wie man Informationen im Netz überprüft»." },
        { type: "mc", q: "„Weltfremd“ (carta B) significa …", options: ["unrealistisch, alejado de la realidad", "internacional", "muy moderno", "peligroso"], answer: 0, explain: "<i>weltfremd</i>: que no entiende cómo funciona el mundo real; B considera poco realista una prohibición general." },
        { type: "match", q: "Une cada palabra con su significado.", pairs: [
          ["heimlich", "a escondidas"],
          ["spürbar", "notable"],
          ["festlegen", "establecer, fijar"],
          ["beeinträchtigen", "perjudicar"],
          ["überprüfen", "comprobar"],
          ["verantwortungsvoll", "con responsabilidad"]
        ] }
      ]
    },
    // ===================== LISTENING 1 =====================
    {
      id: "b2-2-l01",
      section: "listening",
      title: "Entrevista de radio: menos plástico en el supermercado",
      summary: "Escuchar una entrevista a una experta y responder preguntas de selección múltiple y verdadero/falso, como en Goethe B2 Hören Teil 3.",
      theory: [
        { type: "text", title: "Estrategia para entrevistas de radio (Hören Teil 3)", html: "Una entrevista tiene dos voces: el <b>moderador</b> (hace preguntas, resume) y el <b>experto</b> (da información y opiniones). En el examen B2 escuchas el audio <b>una vez</b> y respondes a preguntas sobre ideas, opiniones y detalles.<br>1. Antes de escuchar, lee las preguntas y piensa en <b>sinónimos</b> posibles.<br>2. Presta atención a las <b>preguntas del moderador</b>: te indican de qué trata cada parte.<br>3. Los expertos suelen <b>matizar</b>: <i>zwar … aber, allerdings, leider, dagegen</i>. La idea importante va <b>después</b> del «pero».<br>4. Distingue <b>hechos</b> (<i>Studien zeigen …</i>) de <b>opiniones</b> (<i>Ich halte es für …</i>).<br>5. Si te pierdes una respuesta, sigue adelante: las preguntas siguen el orden del audio." },
        { type: "tip", title: "Palabras señal en entrevistas", html: "<b>Zum einen … zum anderen</b> (por un lado… por otro), <b>entscheidend ist</b> (lo decisivo es), <b>im Gegenteil</b> (al contrario), <b>dementsprechend</b> (en consecuencia), <b>tatsächlich</b> (en realidad), <b>zunächst</b> (en primer lugar). Fíjate también en el Konjunktiv II de las hipótesis: <i>Wenn die Rückgabe so einfach wäre …, würden mehr Menschen mitmachen.</i>" },
        { type: "audio", title: "Radio „Wirtschaft aktuell“: das neue Verpackungsgesetz", lines: [
          { s: "Moderator", de: "Willkommen zu „Wirtschaft aktuell“. Heute spreche ich mit der Umweltökonomin Dr. Katharina Voss über das neue Verpackungsgesetz. Frau Voss, was ändert sich ab Januar für Verbraucher?" },
          { s: "Dr. Voss", de: "Vor allem gibt es neue Pflichten für Händler. Größere Supermärkte müssen künftig bei Getränken und Fertiggerichten eine Mehrwegalternative anbieten. Wer Einwegverpackungen verkauft, soll außerdem deutlich sichtbar darauf hinweisen, was die Alternative kostet." },
          { s: "Moderator", de: "Kritiker sagen, das Gesetz gehe nicht weit genug. Was meinen Sie?" },
          { s: "Dr. Voss", de: "Ich halte es für einen wichtigen ersten Schritt, aber ein Selbstläufer ist es nicht. Entscheidend ist, dass die Verbraucher die Angebote tatsächlich nutzen. Studien zeigen leider, dass viele Menschen zwar umweltbewusst denken, im Alltag dann aber doch zur bequemsten Lösung greifen." },
          { s: "Moderator", de: "Woran liegt das?" },
          { s: "Dr. Voss", de: "Zum einen an der Gewohnheit, zum anderen an der Preisfrage. Mehrwegsysteme sind oft mit einem Pfand verbunden, und das empfinden viele als lästig. Wenn die Rückgabe so einfach wäre wie der Kauf, würden wesentlich mehr Menschen mitmachen." },
          { s: "Moderator", de: "Was raten Sie jemandem, der sofort etwas ändern möchte?" },
          { s: "Dr. Voss", de: "Man sollte nicht versuchen, von heute auf morgen alles zu ändern. Wer zunächst nur den Gemüsebeutel und den Kaffeebecher mitbringt, hat schon viel erreicht. Dementsprechend sollte man sich kleine Ziele setzen und diese dann Schritt für Schritt erweitern." },
          { s: "Moderator", de: "Vielen Dank für das Gespräch, Frau Voss." },
          { s: "Dr. Voss", de: "Sehr gern." }
        ], es: "Moderador: Bienvenidos a «Economía actual». Hoy hablo con la economista medioambiental Dra. Katharina Voss sobre la nueva ley de envases. Sra. Voss, ¿qué cambia en enero para los consumidores?\nDra. Voss: Sobre todo hay nuevas obligaciones para los comerciantes. Los supermercados grandes tendrán que ofrecer en el futuro una alternativa reutilizable en bebidas y platos preparados. Quien venda envases de un solo uso debe además indicar de forma bien visible cuánto cuesta la alternativa.\nModerador: Los críticos dicen que la ley no va lo bastante lejos. ¿Qué opina?\nDra. Voss: Me parece un primer paso importante, pero no funciona sola. Lo decisivo es que los consumidores utilicen realmente las ofertas. Los estudios muestran, por desgracia, que muchas personas piensan de forma ecológica, pero en el día a día acaban recurriendo a la solución más cómoda.\nModerador: ¿A qué se debe?\nDra. Voss: Por un lado, a la costumbre; por otro, al precio. Los sistemas reutilizables suelen llevar un depósito y a muchos les resulta molesto. Si devolver fuera tan sencillo como comprar, participarían muchas más personas.\nModerador: ¿Qué aconseja a quien quiera cambiar algo ya?\nDra. Voss: No se debería intentar cambiarlo todo de la noche a la mañana. Quien empieza llevando solo la bolsa para verdura y el vaso de café ya ha conseguido mucho. En consecuencia, hay que marcarse metas pequeñas y luego ampliarlas poco a poco." }
      ],
      vocab: [
        { de: "das Verpackungsgesetz", es: "la ley de envases" },
        { de: "der Händler, -", es: "el comerciante" },
        { de: "die Mehrwegverpackung, -en", es: "el envase reutilizable" },
        { de: "die Einwegverpackung, -en", es: "el envase de un solo uso" },
        { de: "der Selbstläufer, -", es: "algo que funciona solo, sin esfuerzo" },
        { de: "umweltbewusst", es: "concienciado con el medio ambiente" },
        { de: "bequem", es: "cómodo" },
        { de: "das Pfand", es: "el depósito (de envases)" },
        { de: "lästig", es: "molesto, pesado" },
        { de: "von heute auf morgen", es: "de la noche a la mañana" },
        { de: "erweitern", es: "ampliar" }
      ],
      exercises: [
        { type: "mc", q: "Was müssen größere Supermärkte künftig tun?", audio: "Größere Supermärkte müssen künftig bei Getränken und Fertiggerichten eine Mehrwegalternative anbieten. Wer Einwegverpackungen verkauft, soll außerdem deutlich sichtbar darauf hinweisen, was die Alternative kostet.", options: ["Eine wiederverwendbare Alternative anbieten.", "Alle Plastikflaschen sofort verbieten.", "Einwegverpackungen kostenlos abgeben.", "Nur noch Fertiggerichte verkaufen."], answer: 0, explain: "«Mehrwegalternative anbieten»: <i>Mehrweg</i> = reutilizable. Los demás son exageraciones o no se dicen." },
        { type: "mc", q: "Wie bewertet Dr. Voss das Gesetz?", audio: "Ich halte es für einen wichtigen ersten Schritt, aber ein Selbstläufer ist es nicht. Entscheidend ist, dass die Verbraucher die Angebote tatsächlich nutzen.", options: ["Als wichtigen ersten Schritt, der aber allein nicht genügt.", "Als überflüssig.", "Als perfekte Lösung.", "Als zu streng für den Handel."], answer: 0, explain: "«wichtiger erster Schritt, aber …»: valora positivamente pero matiza (<i>ein Selbstläufer ist es nicht</i> = no funciona solo)." },
        { type: "tf", q: "Laut Dr. Voss handeln die meisten Menschen im Alltag konsequent umweltbewusst.", audio: "Studien zeigen leider, dass viele Menschen zwar umweltbewusst denken, im Alltag dann aber doch zur bequemsten Lösung greifen.", answer: false, explain: "Falso: piensan ecológicamente (<i>zwar</i>), pero en la práctica eligen lo más cómodo (<i>aber doch</i>)." },
        { type: "mc", q: "Warum nutzen viele Menschen Mehrwegsysteme nicht?", audio: "Zum einen an der Gewohnheit, zum anderen an der Preisfrage. Mehrwegsysteme sind oft mit einem Pfand verbunden, und das empfinden viele als lästig.", options: ["Wegen der Gewohnheit und des als lästig empfundenen Pfands.", "Weil es keine Mehrwegflaschen gibt.", "Weil die Produkte schlechter sind.", "Weil Plastik gesünder ist."], answer: 0, explain: "<i>zum einen … zum anderen</i>: dos motivos: la costumbre y el precio / depósito molesto." },
        { type: "mc", q: "Was würde laut Dr. Voss mehr Menschen zum Mitmachen bringen?", audio: "Wenn die Rückgabe so einfach wäre wie der Kauf, würden wesentlich mehr Menschen mitmachen.", options: ["Eine ebenso einfache Rückgabe wie der Kauf.", "Ein höheres Pfand.", "Mehr Werbung im Fernsehen.", "Ein Verbot aller Einwegflaschen."], answer: 0, explain: "Hipótesis con Konjunktiv II: <i>wenn die Rückgabe so einfach wäre …, würden …</i>." },
        { type: "tf", q: "Dr. Voss empfiehlt, von heute auf morgen den ganzen Lebensstil zu ändern.", audio: "Man sollte nicht versuchen, von heute auf morgen alles zu ändern. Wer zunächst nur den Gemüsebeutel und den Kaffeebecher mitbringt, hat schon viel erreicht.", answer: false, explain: "Falso: recomienda <b>no</b> cambiarlo todo de golpe (<i>nicht … von heute auf morgen</i>) sino empezar con pasos pequeños." },
        { type: "mc", q: "Welchen Rat gibt Dr. Voss zum Schluss?", audio: "Dementsprechend sollte man sich kleine Ziele setzen und diese dann Schritt für Schritt erweitern.", options: ["Kleine Ziele setzen und sie nach und nach erweitern.", "Gar nichts ändern.", "Nur noch im Bioladen einkaufen.", "Alle Gewohnheiten sofort aufgeben."], answer: 0, explain: "<i>dementsprechend</i> introduce la conclusión: marcar metas pequeñas y ampliarlas <i>Schritt für Schritt</i>." },
        { type: "fill", q: "Wer Einwegverpackungen verkauft, soll ___ sichtbar auf die Alternative hinweisen.", audio: "Wer Einwegverpackungen verkauft, soll außerdem deutlich sichtbar darauf hinweisen, was die Alternative kostet.", answers: ["deutlich"], explain: "«deutlich sichtbar» = claramente visible." },
        { type: "mc", q: "„Ein Selbstläufer“ ist etwas, das …", options: ["ohne großen Aufwand von allein funktioniert.", "sehr schnell läuft.", "von einer Person allein gemacht wird.", "nur im Sport vorkommt."], answer: 0, explain: "<i>Selbstläufer</i>: algo que funciona o se vende solo, sin esfuerzo adicional." },
        { type: "dictation", audio: "Die Rückgabe sollte so einfach sein wie der Kauf." },
        { type: "dictation", audio: "Entscheidend ist, dass die Verbraucher die Angebote tatsächlich nutzen." }
      ]
    },
    // ===================== LISTENING 2 =====================
    {
      id: "b2-2-l02",
      section: "listening",
      title: "Noticias y conferencia: el sueño infravalorado",
      summary: "Noticias breves de radio y una conferencia universitaria con apuntes, como en Goethe B2 Hören Teil 1 y 4.",
      theory: [
        { type: "text", title: "Dos tipos de audio", html: "<b>Nachrichten (noticias breves)</b>: frases largas, vocabulario de actualidad (<i>der Bundestag, beschließen, Gesetz, Verband</i>), estilo formal y mucho pasivo y Konjunktiv I. Responde a: ¿quién? ¿qué? ¿dónde? ¿cuándo? Cada noticia suele aportar una cifra y una reacción.<br><b>Vortrag (conferencia)</b>: un orador sigue una estructura: introducción → argumentos → soluciones → conclusión. Los marcadores (<i>erstens, zweitens, besonders interessant ist, zum Schluss</i>) te guían. En el examen suele pedirse <b>completar apuntes</b> (Notizen) con una o dos palabras.<br>Consejos: lee los huecos antes de escuchar, anticipa si falta una cifra, un sustantivo o un verbo, y escribe <b>solo lo que se oye</b> (no hace falta frase completa)." },
        { type: "tip", title: "Cifras y porcentajes", html: "Entrena los números: <i>sieben bis neun Stunden</i>, <i>um acht Prozent gestiegen</i>, <i>jeder dritte</i> (uno de cada tres), <i>fünf Tage pro Jahr</i>, <i>höchstens zwanzig Minuten</i>. Y los verbos de cambio: <i>steigen, sinken, sich verdoppeln, zunehmen, abnehmen</i>." },
        { type: "audio", title: "Nachrichten am Mittag", lines: [
          { s: "Sprecherin", de: "Berlin. Der Bundestag hat am Donnerstag ein neues Gesetz zur Förderung der Weiterbildung beschlossen. Danach sollen Beschäftigte ab dem kommenden Jahr bis zu fünf Tage pro Jahr bezahlt für Kurse freigestellt werden. Die Gewerkschaften begrüßten die Entscheidung, die Arbeitgeberverbände äußerten dagegen Bedenken wegen der Kosten." },
          { s: "Sprecherin", de: "Hamburg. Die Zahl der Fahrgäste in Bussen und Bahnen ist im vergangenen Jahr um acht Prozent gestiegen. Als wichtigsten Grund nennen die Verkehrsbetriebe das günstige Monatsticket. Allerdings klagen viele Fahrgäste über volle Züge zu den Stoßzeiten." },
          { s: "Sprecherin", de: "Wien. Ein Forscherteam der Technischen Universität hat ein Verfahren vorgestellt, mit dem sich alte Kleidung zu neuen Fasern recyceln lässt. Es sei aber noch unklar, ob sich das Verfahren in großem Maßstab wirtschaftlich einsetzen lasse, sagte die Projektleiterin." }
        ], es: "Berlín. El Bundestag aprobó el jueves una nueva ley de fomento de la formación continua. Según ella, a partir del año que viene los empleados podrán ausentarse con sueldo hasta cinco días al año para hacer cursos. Los sindicatos celebraron la decisión; las asociaciones empresariales, en cambio, expresaron reservas por los costes.\nHamburgo. El número de pasajeros en autobuses y trenes aumentó el año pasado un ocho por ciento. Como principal motivo, las empresas de transporte señalan el abono mensual económico. Sin embargo, muchos pasajeros se quejan de trenes llenos en las horas punta.\nViena. Un equipo de investigadores de la Universidad Técnica ha presentado un procedimiento para reciclar ropa vieja y convertirla en fibras nuevas. Pero todavía no está claro si el procedimiento puede aplicarse económicamente a gran escala, dijo la responsable del proyecto." },
        { type: "audio", title: "Vortrag: Warum Schlaf unterschätzt wird", text: "Meine Damen und Herren, ich möchte Ihnen heute zeigen, warum Schlaf in unserer Gesellschaft systematisch unterschätzt wird. Erwachsene brauchen im Durchschnitt sieben bis neun Stunden, tatsächlich schlafen aber viele nur sechs. Das klingt nach einem kleinen Unterschied, hat aber erhebliche Folgen: Konzentration, Gedächtnis und Stimmung leiden, und langfristig steigt das Risiko für Herz-Kreislauf-Erkrankungen. Besonders interessant ist eine Beobachtung aus Schulen: Dort, wo der Unterricht eine Stunde später beginnt, verbessern sich die Noten der Jugendlichen messbar. Der Grund liegt in der inneren Uhr: Bei Teenagern verschiebt sich der Rhythmus nach hinten, sie werden abends später müde und kommen morgens kaum aus dem Bett. Was können wir tun? Erstens: regelmäßige Schlafzeiten, auch am Wochenende. Zweitens: abends auf helles Bildschirmlicht verzichten. Drittens: Koffein nach dem Mittagessen meiden. Und viertens, weil es oft vergessen wird: Ein kurzer Mittagsschlaf von höchstens zwanzig Minuten kann die Leistung deutlich steigern. Ein langer Mittagsschlaf macht dagegen eher müde. Zum Schluss: Schlaf ist keine Zeitverschwendung, sondern die Grundlage für alles, was wir tagsüber leisten.", es: "Señoras y señores, hoy quiero mostrarles por qué el sueño se infravalora sistemáticamente en nuestra sociedad. Los adultos necesitan en promedio de siete a nueve horas; en realidad, muchos duermen solo seis. Parece una diferencia pequeña, pero tiene consecuencias importantes: la concentración, la memoria y el estado de ánimo se resienten, y a largo plazo aumenta el riesgo de enfermedades cardiovasculares. Es especialmente interesante una observación en colegios: allí donde las clases empiezan una hora más tarde, las notas de los jóvenes mejoran de forma medible. La razón está en el reloj interno: en los adolescentes el ritmo se desplaza hacia más tarde; por la noche les entra el sueño más tarde y por la mañana apenas consiguen levantarse. ¿Qué podemos hacer? Primero: horarios de sueño regulares, también el fin de semana. Segundo: renunciar por la noche a la luz brillante de las pantallas. Tercero: evitar la cafeína después de comer. Y cuarto, porque a menudo se olvida: una siesta corta de veinte minutos como máximo puede aumentar claramente el rendimiento. Una siesta larga, en cambio, da más bien sueño. Para terminar: dormir no es perder el tiempo, sino la base de todo lo que rendimos durante el día." }
      ],
      vocab: [
        { de: "die Weiterbildung", es: "la formación continua" },
        { de: "freistellen", es: "liberar (de trabajar), dar permiso" },
        { de: "der Arbeitgeberverband, ¨-e", es: "la asociación empresarial" },
        { de: "Bedenken äußern", es: "expresar reservas" },
        { de: "der Fahrgast, ¨-e", es: "el pasajero" },
        { de: "die Stoßzeit, -en", es: "la hora punta" },
        { de: "recyceln", es: "reciclar" },
        { de: "unterschätzen", es: "infravalorar, subestimar" },
        { de: "das Gedächtnis", es: "la memoria" },
        { de: "die innere Uhr", es: "el reloj interno" },
        { de: "verzichten auf + A", es: "renunciar a" },
        { de: "der Mittagsschlaf", es: "la siesta" }
      ],
      exercises: [
        { type: "tf", q: "Nach dem neuen Gesetz sollen Beschäftigte bis zu fünf Tage pro Jahr bezahlt für Weiterbildung freigestellt werden.", audio: "Danach sollen Beschäftigte ab dem kommenden Jahr bis zu fünf Tage pro Jahr bezahlt für Kurse freigestellt werden.", answer: true, explain: "Verdadero: «bis zu fünf Tage pro Jahr bezahlt … freigestellt»." },
        { type: "mc", q: "Wie reagieren die Arbeitgeberverbände auf das Gesetz?", audio: "Die Gewerkschaften begrüßten die Entscheidung, die Arbeitgeberverbände äußerten dagegen Bedenken wegen der Kosten.", options: ["Sie haben wegen der Kosten Bedenken.", "Sie begrüßen es.", "Sie fordern fünf weitere Tage.", "Sie reagieren nicht."], answer: 0, explain: "<i>dagegen</i> marca el contraste: los sindicatos celebran; los empresarios tienen reservas." },
        { type: "mc", q: "Warum sind in Hamburg mehr Menschen mit Bus und Bahn gefahren?", audio: "Als wichtigsten Grund nennen die Verkehrsbetriebe das günstige Monatsticket.", options: ["Wegen des günstigen Monatstickets.", "Wegen neuer Straßen.", "Wegen höherer Benzinpreise.", "Wegen weniger Verkehr."], answer: 0, explain: "«Als wichtigsten Grund nennen die Verkehrsbetriebe das günstige Monatsticket»." },
        { type: "tf", q: "Das Recyclingverfahren aus Wien funktioniert nachweislich schon wirtschaftlich in großem Maßstab.", audio: "Es sei aber noch unklar, ob sich das Verfahren in großem Maßstab wirtschaftlich einsetzen lasse, sagte die Projektleiterin.", answer: false, explain: "Falso: todavía es incierto (<i>noch unklar</i>). Konjunktiv I: <i>lasse</i>." },
        { type: "fill", q: "Apuntes de la conferencia: Erwachsene brauchen sieben bis ___ Stunden Schlaf.", audio: "Erwachsene brauchen im Durchschnitt sieben bis neun Stunden, tatsächlich schlafen aber viele nur sechs.", answers: ["neun", "9"], explain: "«sieben bis neun Stunden»." },
        { type: "mc", q: "Was passiert in Schulen, in denen der Unterricht später beginnt?", audio: "Dort, wo der Unterricht eine Stunde später beginnt, verbessern sich die Noten der Jugendlichen messbar.", options: ["Die Noten der Jugendlichen werden besser.", "Die Schüler schlafen mehr im Unterricht.", "Die Noten werden schlechter.", "Es gibt weniger Hausaufgaben."], answer: 0, explain: "«verbessern sich die Noten … messbar»." },
        { type: "mc", q: "Warum fällt Teenagern das Aufstehen am Morgen so schwer?", audio: "Der Grund liegt in der inneren Uhr: Bei Teenagern verschiebt sich der Rhythmus nach hinten, sie werden abends später müde und kommen morgens kaum aus dem Bett.", options: ["Ihre innere Uhr verschiebt sich nach hinten.", "Sie haben zu viele Hausaufgaben.", "Sie trinken zu viel Kaffee.", "Sie gehen zu früh ins Bett."], answer: 0, explain: "«Bei Teenagern verschiebt sich der Rhythmus nach hinten»." },
        { type: "fill", q: "Apuntes: Ein kurzer Mittagsschlaf dauert ___ zwanzig Minuten.", audio: "Ein kurzer Mittagsschlaf von höchstens zwanzig Minuten kann die Leistung deutlich steigern.", answers: ["höchstens", "hoechstens", "maximal"], explain: "«von höchstens zwanzig Minuten» = como máximo veinte minutos." },
        { type: "mc", q: "Welche Empfehlung gehört NICHT zu den Tipps des Redners?", options: ["Abends viel Kaffee trinken.", "Regelmäßige Schlafzeiten, auch am Wochenende.", "Abends auf helles Bildschirmlicht verzichten.", "Koffein nach dem Mittagessen meiden."], answer: 0, explain: "El orador recomienda justo lo contrario: <b>evitar</b> la cafeína por la tarde-noche." },
        { type: "dictation", audio: "Schlaf ist keine Zeitverschwendung, sondern die Grundlage für alles, was wir leisten." }
      ]
    },
    // ===================== WRITING 1 =====================
    {
      id: "b2-2-w01",
      section: "writing",
      title: "Comentario argumentativo y aportación a un foro",
      summary: "Estructura de una Erörterung, conectores argumentativos y el Forumsbeitrag de Goethe B2 Schreiben Teil 1 (unas 150 palabras).",
      theory: [
        { type: "text", title: "La tarea", html: "En <b>Schreiben Teil 1</b> del B2 participas en un <b>foro de discusión</b> sobre un tema de actualidad y escribes una aportación de <b>unas 150 palabras</b> (unos 40 minutos con la Teil 2). Se evalúa: cumplimiento de la tarea (<b>opinión clara</b> + argumentos + ejemplo), <b>coherencia</b> (conectores, estructura), <b>léxico</b> y <b>corrección gramatical</b> (Konjunktiv, subordinadas, pasiva…).<br>La <b>Erörterung</b> (comentario argumentativo) es el mismo tipo de texto, pero más largo y ordenado: Einleitung – Hauptteil – Schluss." },
        { type: "table", title: "Estructura de una aportación argumentativa", headers: ["Parte", "Contenido", "Expresiones útiles"], rows: [
          ["Einleitung", "Engancha al lector y presenta tu postura", "Das Thema … wird derzeit viel diskutiert. / Ich bin der Ansicht, dass …"],
          ["Argument 1 + ejemplo", "Tu argumento más fuerte con un ejemplo concreto", "Zunächst / Erstens spricht dafür, dass … Ein Beispiel dafür ist …"],
          ["Argument 2 + ejemplo", "Otro argumento", "Hinzu kommt, dass … / Außerdem / Darüber hinaus …"],
          ["Gegenargument + refutación", "Reconoce la postura contraria y respóndela", "Natürlich wird oft argumentiert, dass … Allerdings übersieht man dabei, dass …"],
          ["Schluss", "Resume y cierra con una propuesta", "Zusammenfassend lässt sich sagen, … / Abschließend möchte ich betonen, dass …"]
        ] },
        { type: "table", title: "Conectores y fórmulas argumentativas", headers: ["Función", "Expresiones"], rows: [
          ["Añadir", "außerdem, darüber hinaus, zudem, hinzu kommt, nicht nur … sondern auch"],
          ["Contraste / concesión", "allerdings, hingegen, dennoch, obwohl, zwar … aber, trotzdem"],
          ["Causa / consecuencia", "denn, da, weil, deshalb, folglich, dementsprechend, sodass"],
          ["Ejemplificar", "beispielsweise, zum Beispiel, so zeigt sich etwa …, ein Beleg dafür ist …"],
          ["Evaluar", "meines Erachtens, aus meiner Sicht, ich halte … für …, es ist fraglich, ob …"],
          ["Concluir", "zusammenfassend, abschließend, alles in allem, insgesamt"]
        ] },
        { type: "examples", title: "Frases modelo para un foro", items: [
          { de: "<b>Meiner Meinung nach</b> sollte das Homeoffice zum gesetzlichen Anspruch werden.", es: "En mi opinión, el teletrabajo debería convertirse en un derecho legal." },
          { de: "<b>Dafür spricht</b> vor allem, dass Beschäftigte Zeit und Stress sparen.", es: "A favor está, sobre todo, que los empleados ahorran tiempo y estrés." },
          { de: "<b>Ein Beispiel dafür ist</b> meine Kollegin, die täglich zwei Stunden pendelt.", es: "Un ejemplo es mi compañera, que se desplaza dos horas al día." },
          { de: "<b>Natürlich wird oft argumentiert, dass</b> der Kontakt zu den Kollegen verloren gehe. <b>Allerdings</b> lässt sich das durch feste Bürotage ausgleichen.", es: "Por supuesto, a menudo se argumenta que se pierde el contacto con los compañeros. Sin embargo, eso se compensa con días fijos de oficina.", note: "Konjunktiv I para la opinión ajena." },
          { de: "<b>Zusammenfassend lässt sich sagen</b>, dass die Vorteile die Nachteile überwiegen.", es: "En resumen, las ventajas superan a los inconvenientes." },
          { de: "<b>Abschließend möchte ich betonen</b>, dass klare Regeln unverzichtbar sind.", es: "Para concluir, quiero subrayar que las reglas claras son indispensables." }
        ] },
        { type: "tip", title: "Truco: el esquema PEEL", html: "Cada argumento: <b>P</b>unkt (tu afirmación) – <b>E</b>rklärung (por qué) – <b>E</b>xample (ejemplo) – <b>L</b>ink (enlace con la tesis). Con 150 palabras: introducción (25) + 2 argumentos (2 × 45) + contraargumento breve (20) + cierre (15). Cuenta palabras mientras practicas, pero en el examen no pierdas tiempo contando." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ Escribir un texto sin opinión clara: «hay ventajas y desventajas» no basta; <b>toma partido</b>.<br>❌ Frases muy largas y sin conectores: mejor oraciones medias bien unidas.<br>❌ <i>Ich bin der Meinung, dass das ist gut.</i> → ✅ <i>…, dass das <b>gut ist</b>.</i> (verbo al final tras <i>dass</i>).<br>❌ <i>Erstens, zweitens…</i> sin desarrollar: cada punto necesita un ejemplo.<br>❌ Registro demasiado coloquial (partículas, <i>krass, echt super</i>): en el examen usa lenguaje <b>neutral-formal</b>.<br>❌ Olvidar el cierre con una conclusión." }
      ],
      vocab: [
        { de: "der Anspruch auf + A", es: "el derecho a" },
        { de: "die Einleitung / der Hauptteil / der Schluss", es: "la introducción / el desarrollo / la conclusión" },
        { de: "das Argument, -e", es: "el argumento" },
        { de: "das Gegenargument, -e", es: "el contraargumento" },
        { de: "überwiegen (überwog, überwogen)", es: "predominar, superar" },
        { de: "ausgleichen (glich aus, ausgeglichen)", es: "compensar" },
        { de: "meines Erachtens", es: "a mi juicio" },
        { de: "zusammenfassend", es: "en resumen" },
        { de: "unverzichtbar", es: "indispensable" },
        { de: "übersehen (übersah, übersehen)", es: "pasar por alto" },
        { de: "der Beleg, -e", es: "la prueba, el ejemplo que lo respalda" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué función tiene «Natürlich wird oft argumentiert, dass … Allerdings …» en un comentario?", options: ["Reconocer el contraargumento y refutarlo.", "Cerrar el texto.", "Presentar el tema.", "Pedir información."], answer: 0, explain: "Se admite la postura contraria (<i>natürlich</i>) y se responde con <i>allerdings</i>: es la refutación." },
        { type: "match", q: "Une cada conector con su función.", pairs: [
          ["außerdem", "añadir un argumento"],
          ["allerdings", "restringir o contrastar"],
          ["folglich", "expresar consecuencia"],
          ["beispielsweise", "introducir un ejemplo"],
          ["zusammenfassend", "introducir la conclusión"]
        ] },
        { type: "fill", q: "Ich bin der Ansicht, ___ das Homeoffice mehr Flexibilität bringt.", answers: ["dass"], explain: "Subordinada con <b>dass</b> tras <i>der Ansicht sein</i>; el verbo conjugado irá al final." },
        { type: "order", q: "Ordena: «A favor está, sobre todo, que los empleados ahorran tiempo.»", words: ["Dafür", "spricht", "vor", "allem,", "dass", "Beschäftigte", "Zeit", "sparen."], explain: "<i>Dafür spricht, dass …</i> + subordinada con verbo al final (<i>sparen</i>)." },
        { type: "mc", q: "¿Qué frase es la más adecuada para cerrar una aportación argumentativa?", options: ["Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.", "Na ja, das war's dann.", "Ich weiß auch nicht so genau.", "Tschüss und viel Spaß noch!"], answer: 0, explain: "Cierre formal-neutro con conclusión clara." },
        { type: "translate", q: "En mi opinión, las ventajas superan a los inconvenientes.", answers: ["Meiner Meinung nach überwiegen die Vorteile die Nachteile.", "Meiner Meinung nach überwiegen die Vorteile gegenüber den Nachteilen.", "Meines Erachtens überwiegen die Vorteile die Nachteile.", "Meiner Ansicht nach überwiegen die Vorteile die Nachteile.", "Aus meiner Sicht überwiegen die Vorteile die Nachteile.", "Meiner Meinung nach überwiegen die Vorteile.", "Meiner Meinung nach sind die Vorteile größer als die Nachteile."], explain: "<i>überwiegen</i> se usa con acusativo; <i>Meiner Meinung nach</i> ocupa la 1.ª posición y obliga a la inversión." },
        { type: "tf", q: "En un comentario argumentativo para el examen B2 es adecuado usar muchas partículas coloquiales (krass, echt super).", answer: false, explain: "Falso. El registro debe ser neutral-formal: evita coloquialismos y abusos de partículas modales." },
        { type: "write", prompt: "Foro: „Soll das Homeoffice ein gesetzlicher Anspruch werden?“ Escribe tu aportación (unas 120–150 palabras). Da tu opinión, presenta al menos dos argumentos con un ejemplo, reconoce un contraargumento y termina con una conclusión.", minWords: 120, checklist: [
          { label: "Opinión clara", keywords: ["meiner meinung", "ansicht", "meines erachtens", "aus meiner sicht", "ich bin der"] },
          { label: "Primer argumento", keywords: ["erstens", "zunächst", "zum einen", "dafür spricht"] },
          { label: "Segundo argumento / adición", keywords: ["außerdem", "zudem", "darüber hinaus", "hinzu kommt", "zum anderen"] },
          { label: "Ejemplo concreto", keywords: ["beispiel", "beispielsweise", "etwa", "zum beispiel"] },
          { label: "Contraargumento + refutación", keywords: ["allerdings", "jedoch", "dennoch", "natürlich", "zwar"] },
          { label: "Conclusión", keywords: ["zusammenfassend", "abschließend", "insgesamt", "alles in allem", "fazit"] }
        ], model: "Meiner Meinung nach sollte das Homeoffice für Berufe, in denen es technisch möglich ist, zum gesetzlichen Anspruch werden. Dafür spricht zunächst, dass Beschäftigte täglich Zeit und Geld für den Arbeitsweg sparen. Ein Beispiel dafür ist meine Kollegin, die früher zwei Stunden pro Tag gependelt ist und heute mehr Zeit für ihre Familie hat. Außerdem arbeiten viele Menschen zu Hause konzentrierter, weil sie weniger gestört werden.\nNatürlich wird oft argumentiert, dass der Kontakt zu den Kollegen verloren gehe. Allerdings lässt sich das durch feste Bürotage und regelmäßige Teamtreffen ausgleichen.\nZusammenfassend lässt sich sagen, dass die Vorteile überwiegen. Ein gesetzlicher Anspruch würde dafür sorgen, dass alle Beschäftigten, nicht nur die Mitarbeiter großer Firmen, davon profitieren könnten." },
        { type: "write", prompt: "Foro: „Sollten Innenstädte für private Autos gesperrt werden?“ Escribe una aportación (unas 120–150 palabras) con tu postura, dos argumentos, un ejemplo y una conclusión. Usa al menos un conector concesivo (obwohl, allerdings, zwar … aber).", minWords: 120, checklist: [
          { label: "Postura clara", keywords: ["meiner meinung", "ansicht", "meines erachtens", "ich bin", "ich finde", "aus meiner sicht"] },
          { label: "Argumento (aire, ruido, espacio)", keywords: ["luft", "lärm", "platz", "umwelt", "abgase", "klima"] },
          { label: "Segundo argumento o adición", keywords: ["außerdem", "zudem", "darüber hinaus", "hinzu kommt", "zum anderen"] },
          { label: "Ejemplo", keywords: ["beispiel", "etwa", "beispielsweise"] },
          { label: "Concesión", keywords: ["obwohl", "allerdings", "zwar", "dennoch", "jedoch"] },
          { label: "Conclusión", keywords: ["zusammenfassend", "abschließend", "insgesamt", "alles in allem", "fazit"] }
        ], model: "Aus meiner Sicht sollten die Innenstädte weitgehend für private Autos gesperrt werden. Zunächst würden die Luft sauberer und der Lärm geringer, was die Lebensqualität deutlich verbessern würde. Ein Beispiel dafür ist Kopenhagen: Dort hat man viele Straßen für Fußgänger und Radfahrer geöffnet, und die Geschäfte profitieren davon.\nHinzu kommt, dass der gewonnene Platz für Grünflächen, Cafés und Spielplätze genutzt werden könnte. Zwar sind manche Menschen, zum Beispiel Ältere oder Menschen mit Behinderung, auf das Auto angewiesen, allerdings lässt sich das durch Ausnahmeregelungen und einen guten öffentlichen Nahverkehr lösen.\nAbschließend möchte ich betonen, dass eine autofreie Innenstadt nur funktioniert, wenn Bus und Bahn zuverlässig, günstig und für alle gut erreichbar sind." }
      ]
    },
    // ===================== WRITING 2 =====================
    {
      id: "b2-2-w02",
      section: "writing",
      title: "Carta formal de queja, solicitud e informe",
      summary: "Estructura y fórmulas de la carta formal (Beschwerde, Bewerbung/Anfrage) y del informe (Bericht), como en Goethe B2 Schreiben Teil 2 y telc B2.",
      theory: [
        { type: "text", title: "Schreiben Teil 2: el escrito formal", html: "En <b>Teil 2</b> escribes un <b>correo o carta formal</b> de unas 100–120 palabras (queja, solicitud de información, petición, reclamación) a una institución o empresa. Se evalúan: cumplir <b>todos los puntos</b> del enunciado, el <b>registro formal</b> (<i>Sie</i>, fórmulas fijas) y la corrección.<br>Estructura: <b>Betreff</b> (asunto) → <b>Anrede</b> → <b>Anlass</b> (motivo) → <b>Schilderung</b> (qué ha pasado) → <b>Forderung</b> (qué pides) → <b>Schlussformel</b>." },
        { type: "table", title: "Fórmulas para una carta formal", headers: ["Parte", "Fórmulas (alemán)", "Significado"], rows: [
          ["Anrede", "Sehr geehrte Damen und Herren, / Sehr geehrte Frau Weber,", "Estimadas señoras y señores / Estimada Sra. Weber"],
          ["Motivo", "ich schreibe Ihnen, weil … / hiermit möchte ich mich über … beschweren.", "le escribo porque… / por la presente quiero quejarme de…"],
          ["Problema", "leider musste ich feststellen, dass … / Es kam zu einer Verspätung von …", "por desgracia tuve que constatar que… / se produjo un retraso de…"],
          ["Exigencia", "Ich fordere Sie daher auf, … / Ich bitte Sie, … zu erstatten.", "por ello le exijo que… / le ruego que reembolse…"],
          ["Plazo", "Bitte antworten Sie mir bis zum 15. Mai.", "Por favor, respóndame antes del 15 de mayo."],
          ["Cierre", "Ich danke Ihnen im Voraus für Ihre Bemühungen. / Mit freundlichen Grüßen", "Le agradezco de antemano sus gestiones. / Atentamente"]
        ] },
        { type: "text", title: "El informe (Bericht)", html: "Un <b>Bericht</b> describe hechos de forma <b>objetiva</b> y ordenada: sin opiniones personales ni emociones, en <b>Präteritum o Perfekt</b> (según el contexto), a menudo en pasiva y con estilo nominal. Estructura: <b>Überschrift</b> – <b>Einleitung</b> (qué, quién, cuándo, dónde) – <b>Hauptteil</b> (resultados, cifras, orden cronológico o por temas) – <b>Schluss/Empfehlung</b> (valoración breve o propuesta).<br>Fórmulas: <i>Der vorliegende Bericht fasst … zusammen. / Im Rahmen der Umfrage wurden … Personen befragt. / Es zeigte sich, dass … / Die Ergebnisse legen nahe, dass … / Abschließend wird empfohlen, …</i>" },
        { type: "examples", title: "Ejemplos de frases", items: [
          { de: "<b>Hiermit möchte ich mich über</b> die mangelhafte Qualität Ihres Produkts <b>beschweren</b>.", es: "Por la presente quiero quejarme de la deficiente calidad de su producto." },
          { de: "Der Lieferant <b>hat</b> das Paket nicht <b>zugestellt</b>, obwohl ich den ganzen Tag zu Hause war.", es: "El repartidor no entregó el paquete, aunque estuve en casa todo el día." },
          { de: "<b>Ich fordere Sie daher auf</b>, mir den Kaufpreis <b>zu erstatten</b>.", es: "Por ello le exijo que me reembolse el precio de compra." },
          { de: "<b>Ich wäre Ihnen dankbar, wenn Sie mir</b> die Unterlagen <b>zusenden könnten</b>.", es: "Le estaría agradecido si pudiera enviarme la documentación.", note: "Konjunktiv II de cortesía." },
          { de: "<b>Im Rahmen der Umfrage wurden</b> 200 Studierende <b>befragt</b>.", es: "En el marco de la encuesta se interrogó a 200 estudiantes." },
          { de: "<b>Es zeigte sich, dass</b> die Mehrheit mit dem Angebot zufrieden war.", es: "Se puso de manifiesto que la mayoría estaba satisfecha con la oferta." }
        ] },
        { type: "tip", title: "Registro formal paso a paso", html: "Usa <b>Sie</b> (y <b>Ihnen/Ihr</b> con mayúscula), verbos de cortesía en Konjunktiv II (<i>könnten Sie, ich würde mich freuen, wenn …</i>), sustantivos abstractos (<i>die Erstattung, die Bearbeitung</i>) y evita contracciones (<i>gibt's, hab'</i>). Un tono firme pero cortés funciona mejor que uno agresivo: describe, exige, fija un plazo." },
        { type: "warning", title: "Errores frecuentes", html: "❌ <i>Hallo Herr Müller</i> en una carta formal → ✅ <i>Sehr geehrter Herr Müller,</i>.<br>❌ <i>Mit freundlich Grüße</i> → ✅ <i>Mit freundlichen Grüßen</i> (sin coma antes ni después como en español; plural y dativo).<br>❌ <i>Ich möchte beschweren</i> → ✅ <i>Ich möchte mich beschweren</i> (verbo reflexivo) / <i>mich über + A beschweren</i>.<br>❌ <i>Ich warte Ihre Antwort</i> → ✅ <i>Ich warte auf Ihre Antwort</i> / <i>Ich erwarte Ihre Antwort</i>.<br>❌ Olvidar alguno de los puntos del enunciado: el examen puntúa cada uno." }
      ],
      vocab: [
        { de: "sich beschweren über + A", es: "quejarse de" },
        { de: "die Beschwerde, -n", es: "la queja" },
        { de: "der Mangel, ¨-", es: "el defecto, la deficiencia" },
        { de: "erstatten", es: "reembolsar, devolver" },
        { de: "die Entschädigung, -en", es: "la indemnización" },
        { de: "zustellen (stellte zu, zugestellt)", es: "entregar (un envío)" },
        { de: "die Unterlagen (Pl.)", es: "la documentación" },
        { de: "im Voraus", es: "de antemano" },
        { de: "die Bemühungen (Pl.)", es: "las gestiones, los esfuerzos" },
        { de: "der Bericht, -e", es: "el informe" },
        { de: "befragen", es: "encuestar, interrogar" },
        { de: "sich zeigen", es: "ponerse de manifiesto, resultar" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué fórmula de cierre es correcta en una carta formal?", options: ["Mit freundlichen Grüßen", "Liebe Grüße", "Bis bald!", "Mit freundliche Grüße"], answer: 0, explain: "<i>Mit freundlichen Grüßen</i> (plural, dativo con -n) es el cierre estándar formal." },
        { type: "fill", q: "Hiermit möchte ich mich ___ die schlechte Qualität beschweren.", answers: ["über"], explain: "<i>sich beschweren über + Akkusativ</i>." },
        { type: "fill", q: "Ich ___ Sie daher auf, mir den Betrag zu erstatten.", answers: ["fordere"], explain: "<i>jemanden auffordern, … zu + Infinitiv</i>: aquí se separa (<i>fordere … auf</i>)." },
        { type: "order", q: "Ordena: «Le agradezco de antemano sus gestiones.»", words: ["Ich", "danke", "Ihnen", "im", "Voraus", "für", "Ihre", "Bemühungen."], explain: "<i>danken + Dativ</i>: <i>Ich danke Ihnen</i>; <i>im Voraus</i> = de antemano." },
        { type: "translate", q: "Le ruego que me envíe la documentación hasta el 10 de junio.", answers: ["Ich bitte Sie, mir die Unterlagen bis zum 10. Juni zuzusenden.", "Ich bitte Sie, mir die Unterlagen bis zum 10. Juni zuzuschicken.", "Ich bitte Sie, mir die Unterlagen bis zum 10. Juni zu schicken.", "Bitte senden Sie mir die Unterlagen bis zum 10. Juni zu.", "Bitte schicken Sie mir die Unterlagen bis zum 10. Juni zu.", "Ich bitte Sie darum, mir die Unterlagen bis zum 10. Juni zuzusenden."], explain: "<i>bitten, … zu + Infinitiv</i>; verbo separable: <i>zuzusenden</i> (zu entre prefijo y verbo)." },
        { type: "mc", q: "¿Cuál NO pertenece a un Bericht objetivo?", options: ["Ich finde das Ergebnis echt enttäuschend.", "Es zeigte sich, dass die Mehrheit zufrieden war.", "Im Rahmen der Umfrage wurden 200 Personen befragt.", "Abschließend wird empfohlen, das Angebot auszuweiten."], answer: 0, explain: "Un informe evita la opinión personal y las expresiones coloquiales (<i>echt enttäuschend</i>)." },
        { type: "mc", q: "¿Qué opción expresa una petición educada con Konjunktiv II?", options: ["Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen zusenden könnten.", "Schicken Sie mir sofort die Unterlagen!", "Ich will die Unterlagen haben.", "Die Unterlagen sind nicht da."], answer: 0, explain: "<i>wäre dankbar, wenn … könnten</i>: cortesía máxima con Konjunktiv II." },
        { type: "write", prompt: "Escribe una carta de queja (unas 100–120 palabras) a la empresa de reparto „SchnellPost“: hace dos semanas pediste una cafetera; llegó con el paquete dañado y la cafetera no funciona. Describe el problema, exige un reembolso o una sustitución y fija un plazo.", minWords: 100, checklist: [
          { label: "Asunto y saludo formal", keywords: ["betreff", "sehr geehrte"] },
          { label: "Motivo de la queja", keywords: ["beschweren", "beschwerde", "schreibe ihnen", "hiermit"] },
          { label: "Descripción del problema (daño, defecto)", keywords: ["beschädigt", "defekt", "funktioniert", "kaputt"] },
          { label: "Petición/exigencia", keywords: ["erstatten", "ersatz", "austausch", "fordere", "bitte"] },
          { label: "Plazo", keywords: ["bis zum", "innerhalb", "frist", "spätestens"] },
          { label: "Cierre formal", keywords: ["mit freundlichen grüßen", "im voraus"] }
        ], model: "Betreff: Beschädigte Lieferung – Bestellnummer 48213\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über Ihre Lieferung vom 3. Mai beschweren. Das Paket mit der bestellten Kaffeemaschine kam stark beschädigt bei mir an, und das Gerät funktioniert nicht, obwohl ich alles genau nach der Anleitung angeschlossen habe.\n\nIch fordere Sie daher auf, mir entweder den Kaufpreis zu erstatten oder mir ein neues, funktionierendes Gerät zuzusenden. Bitte teilen Sie mir bis zum 20. Mai mit, wie Sie vorgehen möchten. Die defekte Maschine stelle ich Ihnen selbstverständlich zur Verfügung.\n\nIch danke Ihnen im Voraus für Ihre Bemühungen.\n\nMit freundlichen Grüßen\nAna Martínez" },
        { type: "write", prompt: "Escribe un correo formal (unas 100–120 palabras) a la Volkshochschule de tu ciudad: te interesa un curso de alemán de preparación al B2. Pregunta por las fechas, el precio y los materiales, y pide un folleto informativo.", minWords: 100, checklist: [
          { label: "Saludo formal", keywords: ["sehr geehrte"] },
          { label: "Motivo (curso B2)", keywords: ["kurs", "b2", "interessiere", "interesse"] },
          { label: "Pregunta por fechas", keywords: ["termin", "beginn", "wann", "datum"] },
          { label: "Pregunta por precio", keywords: ["kosten", "preis", "gebühr"] },
          { label: "Materiales/folleto", keywords: ["material", "broschüre", "prospekt", "informationen", "zusenden"] },
          { label: "Cierre formal", keywords: ["mit freundlichen grüßen", "im voraus", "vielen dank"] }
        ], model: "Betreff: Anfrage zum Deutschkurs B2\n\nSehr geehrte Damen und Herren,\n\nich interessiere mich für Ihren Vorbereitungskurs auf die Prüfung Goethe-Zertifikat B2 und hätte dazu einige Fragen. Könnten Sie mir bitte mitteilen, wann der nächste Kurs beginnt und an welchen Wochentagen er stattfindet? Außerdem würde ich gern wissen, wie hoch die Kursgebühr ist und ob die Lehrmaterialien im Preis enthalten sind.\n\nIch wäre Ihnen dankbar, wenn Sie mir eine Broschüre mit weiteren Informationen zusenden könnten.\n\nIch danke Ihnen im Voraus für Ihre Antwort.\n\nMit freundlichen Grüßen\nLuis Navarro" },
        { type: "write", prompt: "Escribe un breve informe (80–100 palabras) sobre una encuesta ficticia: en tu empresa se preguntó a 120 empleados sobre la semana de cuatro días; 70 % a favor, 20 % en contra, 10 % indecisos. Usa un estilo objetivo y termina con una recomendación.", minWords: 80, checklist: [
          { label: "Título/marco", keywords: ["bericht", "umfrage", "im rahmen"] },
          { label: "Cifras", keywords: ["120", "70", "prozent", "20", "10"] },
          { label: "Resultado en pasiva o estilo objetivo", keywords: ["wurden", "befragt", "zeigte", "mehrheit"] },
          { label: "Recomendación", keywords: ["empfohlen", "empfehlung", "vorgeschlagen", "sollte", "abschließend"] }
        ], model: "Bericht: Umfrage zur Vier-Tage-Woche\n\nIm Rahmen einer internen Umfrage wurden im März 120 Beschäftigte zur Einführung der Vier-Tage-Woche befragt. Es zeigte sich, dass sich eine deutliche Mehrheit von 70 Prozent dafür aussprach. 20 Prozent lehnten das Modell ab, und die übrigen 10 Prozent waren unentschlossen. Als wichtigste Vorteile wurden mehr Freizeit und geringere Stressbelastung genannt, als größte Sorge die Verdichtung der Arbeit.\n\nAbschließend wird empfohlen, das Modell zunächst in einer Pilotphase von sechs Monaten zu testen." }
      ]
    },
    // ===================== SPEAKING 1 =====================
    {
      id: "b2-2-s01",
      section: "speaking",
      title: "Presentación con gráfico y argumentación",
      summary: "Describir un gráfico, interpretar tendencias y defender una postura en una presentación de 3–4 minutos (Goethe B2 Sprechen Teil 1).",
      theory: [
        { type: "text", title: "La tarea", html: "En <b>Sprechen Teil 1</b> (Vortrag) preparas unos minutos y presentas <b>3–4 minutos</b> sin leer, siguiendo un esquema: <b>1) Einleitung</b> (tema y estructura), <b>2) eigene Erfahrung</b> (experiencia personal), <b>3) Situation im Heimatland</b> (situación en tu país), <b>4) Vor- und Nachteile</b> (ventajas e inconvenientes), <b>5) Schluss + Dank</b>. Después responderás a preguntas. En una variante con gráfico, además <b>describes datos</b> y los interpretas." },
        { type: "table", title: "Describir un gráfico", headers: ["Elemento", "Expresiones", "Significado"], rows: [
          ["Introducción", "Das Diagramm zeigt … / Die Grafik stellt dar, wie … / Die Daten stammen aus …", "el diagrama muestra… / los datos proceden de…"],
          ["Porcentajes", "knapp die Hälfte / ein Drittel / rund 40 Prozent / mehr als ein Viertel", "casi la mitad / un tercio / alrededor del 40 % / más de un cuarto"],
          ["Aumento", "steigen, zunehmen, sich erhöhen, ein Anstieg um …", "subir, aumentar, un incremento de…"],
          ["Descenso", "sinken, abnehmen, zurückgehen, ein Rückgang auf …", "bajar, disminuir, un descenso a…"],
          ["Estabilidad", "gleich bleiben, stagnieren, sich kaum verändern", "mantenerse, estancarse"],
          ["Comparar", "im Vergleich zu …, während …, dagegen, hingegen", "en comparación con…, mientras que…"]
        ] },
        { type: "examples", title: "Modelos para una presentación", items: [
          { de: "<b>Ich möchte Ihnen heute das Thema</b> „Online-Lernen“ <b>vorstellen</b>.", es: "Hoy quiero presentarles el tema «aprendizaje en línea»." },
          { de: "Meine Präsentation <b>besteht aus</b> drei Teilen: Zuerst … dann … und schließlich …", es: "Mi presentación consta de tres partes: primero… luego… y finalmente…" },
          { de: "<b>Das Diagramm zeigt, dass</b> der Anteil der Online-Kurse <b>von</b> 12 <b>auf</b> 35 Prozent <b>gestiegen ist</b>.", es: "El diagrama muestra que la proporción de cursos en línea ha subido del 12 al 35 %." },
          { de: "<b>Auffällig ist, dass</b> vor allem jüngere Menschen digitale Angebote nutzen.", es: "Llama la atención que sobre todo los jóvenes usan ofertas digitales." },
          { de: "<b>Einerseits</b> spart man Zeit, <b>andererseits</b> fehlt oft der persönliche Kontakt.", es: "Por un lado se ahorra tiempo; por otro, a menudo falta el contacto personal." },
          { de: "<b>Zum Schluss möchte ich sagen</b>, dass ich eine Kombination aus beidem am besten finde. <b>Vielen Dank für Ihre Aufmerksamkeit.</b>", es: "Para terminar quiero decir que la combinación de ambos me parece lo mejor. Gracias por su atención." }
        ] },
        { type: "tip", title: "Hablar sin leer", html: "Prepara solo <b>palabras clave</b>, no frases. Usa conectores para ganar tiempo y estructurar (<i>zunächst, außerdem, im Gegensatz dazu, abschließend</i>). Si te falta una palabra, <b>parafrasea</b> (<i>Das ist so etwas wie …</i>) y sigue. Mira a tu público, habla despacio y respeta el tiempo." },
        { type: "warning", title: "Errores típicos", html: "❌ <i>Das Diagramm zeigt, dass der Anteil <b>ist</b> gestiegen</i> → ✅ <i>…, dass der Anteil gestiegen <b>ist</b>.</i> (verbo conjugado al final).<br>❌ <i>Es gibt eine Steigerung zu 35 %</i> → ✅ <i>ein Anstieg <b>auf</b> 35 Prozent</i> (<i>auf</i> = valor alcanzado, <i>um</i> = diferencia, <i>von</i> = punto de partida).<br>❌ <i>Die Mehrheit sind dafür</i> → ✅ <i>Die Mehrheit <b>ist</b> dafür</i> (sustantivo singular).<br>❌ Leer un texto en voz alta: bajará la nota en fluidez." }
      ],
      vocab: [
        { de: "das Diagramm, -e", es: "el diagrama, gráfico" },
        { de: "der Anteil, -e", es: "la proporción" },
        { de: "der Anstieg / der Rückgang", es: "el aumento / el descenso" },
        { de: "stagnieren", es: "estancarse" },
        { de: "die Befragten (Pl.)", es: "los encuestados" },
        { de: "auffällig", es: "llamativo" },
        { de: "knapp / rund", es: "casi / aproximadamente" },
        { de: "im Vergleich zu + D", es: "en comparación con" },
        { de: "einerseits … andererseits", es: "por un lado… por otro" },
        { de: "Vielen Dank für Ihre Aufmerksamkeit.", es: "Gracias por su atención." }
      ],
      exercises: [
        { type: "mc", q: "Der Anteil stieg von 12 ___ 35 Prozent.", options: ["auf", "um", "zu", "in"], answer: 0, explain: "<i>von … auf …</i>: punto de partida y valor alcanzado. <i>um</i> indicaría la diferencia (<i>um 23 Prozent</i>)." },
        { type: "fill", q: "Der Anteil ist ___ 8 Prozent gestiegen. (diferencia)", answers: ["um"], explain: "<i>steigen um + A</i>: indica la diferencia." },
        { type: "match", q: "Une la expresión con su significado.", pairs: [
          ["knapp die Hälfte", "casi la mitad"],
          ["ein Drittel", "un tercio"],
          ["der Rückgang", "el descenso"],
          ["stagnieren", "estancarse"],
          ["auffällig", "llamativo"]
        ] },
        { type: "order", q: "Ordena: «El diagrama muestra que la proporción ha aumentado.»", words: ["Das", "Diagramm", "zeigt,", "dass", "der", "Anteil", "gestiegen", "ist."], explain: "Tras <i>dass</i>, el verbo conjugado (<i>ist</i>) va al final, precedido por el participio." },
        { type: "translate", q: "Llama la atención que sobre todo los jóvenes usan estas ofertas.", answers: ["Auffällig ist, dass vor allem junge Menschen diese Angebote nutzen.", "Auffällig ist, dass vor allem Jugendliche diese Angebote nutzen.", "Es fällt auf, dass vor allem junge Menschen diese Angebote nutzen.", "Es ist auffällig, dass vor allem junge Menschen diese Angebote nutzen.", "Auffallend ist, dass vor allem junge Menschen diese Angebote nutzen."], explain: "<i>Auffällig ist, dass …</i> o <i>Es fällt auf, dass …</i>; verbo al final de la subordinada." },
        { type: "mc", q: "¿Qué frase es un buen cierre de presentación?", options: ["Vielen Dank für Ihre Aufmerksamkeit.", "Das war's.", "Okay, ich bin fertig, glaub ich.", "Fragen? Keine? Gut."], answer: 0, explain: "Cierre formal y claro; ofrece luego preguntas." },
        { type: "speak", prompt: "Presenta en 2–3 minutos este tema: „Lernen mit digitalen Medien“. Incluye introducción, experiencia personal, situación en tu país, ventajas y desventajas, y un cierre con agradecimiento.", checklist: [
          { label: "Introducción con estructura", keywords: ["ich möchte", "vorstellen", "thema", "präsentation", "besteht aus"] },
          { label: "Experiencia personal", keywords: ["ich habe", "meine erfahrung", "persönlich", "bei mir"] },
          { label: "Situación en tu país", keywords: ["in spanien", "in meinem land", "heimat", "bei uns"] },
          { label: "Ventajas y desventajas", keywords: ["einerseits", "andererseits", "vorteil", "nachteil"] },
          { label: "Cierre y agradecimiento", keywords: ["zum schluss", "abschließend", "vielen dank", "aufmerksamkeit"] }
        ], model: "Guten Tag, ich möchte Ihnen heute das Thema „Lernen mit digitalen Medien“ vorstellen. Zuerst spreche ich über meine eigenen Erfahrungen, dann über die Situation in Spanien und schließlich über Vor- und Nachteile.\n\nIch selbst lerne Deutsch seit zwei Jahren mit einer App und mit Videos. Das ist praktisch, weil ich überall und jederzeit lernen kann. In Spanien nutzen immer mehr Schulen Tablets, und seit der Pandemie sind Online-Kurse ganz normal geworden.\n\nEinerseits sparen digitale Medien Zeit und bieten viele Möglichkeiten zum Üben. Andererseits fehlt oft der persönliche Kontakt zu Lehrern und Mitlernenden, und man wird leicht abgelenkt.\n\nZum Schluss möchte ich sagen, dass ich eine Kombination aus digitalem und klassischem Lernen am besten finde. Vielen Dank für Ihre Aufmerksamkeit." },
        { type: "speak", prompt: "Describe este gráfico imaginario en voz alta (1–2 minutos): «Nutzung des öffentlichen Nahverkehrs in einer Stadt, 2015–2025: 2015 = 22 %, 2020 = 15 % (Pandemie), 2025 = 31 %». Describe la evolución y ofrece una posible explicación.", checklist: [
          { label: "Introducción del gráfico", keywords: ["diagramm", "grafik", "zeigt", "stellt dar"] },
          { label: "Datos con cifras", keywords: ["22", "15", "31", "prozent"] },
          { label: "Verbos de cambio", keywords: ["gestiegen", "gesunken", "rückgang", "anstieg", "zurückgegangen"] },
          { label: "Explicación", keywords: ["grund", "liegt daran", "weil", "pandemie", "homeoffice"] }
        ], model: "Das Diagramm zeigt, wie sich die Nutzung des öffentlichen Nahverkehrs in einer Stadt zwischen 2015 und 2025 entwickelt hat. Im Jahr 2015 nutzten 22 Prozent der Einwohner Bus und Bahn. Bis 2020 ist dieser Anteil auf 15 Prozent gesunken, ein Rückgang um sieben Prozentpunkte. Der Grund dafür liegt vermutlich in der Pandemie, weil viele Menschen im Homeoffice gearbeitet haben. Danach ist der Anteil deutlich gestiegen und liegt 2025 bei 31 Prozent, also mehr als doppelt so hoch wie 2020. Das hängt wahrscheinlich mit günstigeren Tickets und besseren Verbindungen zusammen." },
        { type: "speak", prompt: "Repite en voz alta con buena entonación.", target: "Das Diagramm zeigt, dass der Anteil der Online-Kurse von zwölf auf fünfunddreißig Prozent gestiegen ist." }
      ]
    },
    // ===================== SPEAKING 2 =====================
    {
      id: "b2-2-s02",
      section: "speaking",
      title: "Discusión: pros y contras",
      summary: "Participar en una discusión: dar tu opinión, reaccionar, matizar, ceder y pedir la palabra, y llegar a una conclusión (Goethe B2 Sprechen Teil 2 y telc).",
      theory: [
        { type: "text", title: "La tarea", html: "En <b>Sprechen Teil 2</b> (Diskussion) recibes una afirmación polémica (p. ej. <i>«Sollten Fastfood-Steuern eingeführt werden?»</i>) y discutes con otro candidato durante unos <b>5 minutos</b>. Se valora: <b>interacción</b> (reaccionar a lo que dice el otro, no solo soltar tu texto), <b>argumentación</b>, <b>flexibilidad</b> y <b>corrección</b>. No importa qué postura defiendas, sino cómo la defiendas." },
        { type: "table", title: "Fórmulas de interacción", headers: ["Función", "Fórmulas", "Significado"], rows: [
          ["Opinión", "Ich bin der Meinung, dass … / Ich finde, … / Meiner Ansicht nach …", "Opino que… / Creo que…"],
          ["Acuerdo", "Da stimme ich Ihnen zu. / Genau, das sehe ich auch so. / Das stimmt.", "Estoy de acuerdo / Lo veo igual / Es cierto"],
          ["Acuerdo parcial", "Das stimmt zwar, aber … / Da haben Sie recht, allerdings …", "Es cierto, pero… / Tiene razón, sin embargo…"],
          ["Desacuerdo", "Da bin ich anderer Meinung. / Das sehe ich anders. / Ich bezweifle, dass …", "No opino igual / Lo veo distinto / Dudo que…"],
          ["Pedir/tomar la palabra", "Darf ich kurz etwas dazu sagen? / Wenn ich kurz einhaken darf …", "¿Puedo decir algo? / Si me permite intervenir…"],
          ["Pedir aclaración", "Was genau meinen Sie damit? / Könnten Sie das näher erläutern?", "¿A qué se refiere exactamente? / ¿Podría explicarlo más?"],
          ["Resumir / concluir", "Wir sind uns also einig, dass … / Fassen wir kurz zusammen: …", "Estamos de acuerdo en que… / Resumamos:…"]
        ] },
        { type: "examples", title: "Ejemplos de discusión", items: [
          { de: "<b>Ich bin der Meinung, dass</b> eine Zuckersteuer sinnvoll wäre, weil sie die Gesundheitskosten senken könnte.", es: "Opino que un impuesto al azúcar sería útil porque podría reducir los costes sanitarios." },
          { de: "<b>Da stimme ich Ihnen teilweise zu, aber</b> ich frage mich, ob Menschen mit geringem Einkommen nicht stärker belastet würden.", es: "Estoy en parte de acuerdo, pero me pregunto si no se vería más afectada la gente con bajos ingresos.", note: "Konjunktiv II para la hipótesis." },
          { de: "<b>Das mag sein, trotzdem</b> halte ich Aufklärung für wirksamer als Verbote.", es: "Puede ser, aun así considero la información más eficaz que las prohibiciones." },
          { de: "<b>Darf ich kurz einhaken?</b> Es gibt Studien, die das Gegenteil belegen.", es: "¿Puedo intervenir un momento? Hay estudios que demuestran lo contrario." },
          { de: "<b>Was genau meinen Sie damit?</b> Meinen Sie eine Steuer auf alle Süßgetränke?", es: "¿A qué se refiere exactamente? ¿Se refiere a un impuesto sobre todas las bebidas azucaradas?" },
          { de: "<b>Wir sind uns also einig, dass</b> etwas getan werden muss; wir streiten nur über die Mittel.", es: "O sea, coincidimos en que hay que hacer algo; discrepamos solo en los medios." }
        ] },
        { type: "tip", title: "Cómo mantener viva la conversación", html: "Después de dar tu opinión, <b>devuelve la palabra</b>: <i>Wie sehen Sie das?</i> / <i>Was meinen Sie dazu?</i>. Reacciona siempre a lo último que dijo tu compañero antes de añadir tu argumento. Si no sabes una palabra, parafrasea. Si tu compañero habla poco, haz preguntas abiertas; si habla demasiado, interrumpe con cortesía. Usa <b>modalpartikeln</b> con moderación (<i>doch, eigentlich, schon</i>) para sonar natural." },
        { type: "warning", title: "Errores típicos", html: "❌ <i>Du hast Unrecht</i> (tono agresivo, además <i>du</i>) → ✅ <i>Da bin ich anderer Meinung, weil …</i>.<br>❌ <i>Ich bin nicht einverstanden mit das</i> → ✅ <i>Ich bin damit nicht einverstanden</i> / <i>Damit bin ich nicht einverstanden</i>.<br>❌ <i>Ich denke, dass die Steuer ist gut</i> → ✅ <i>…, dass die Steuer gut <b>ist</b>.</i><br>❌ Pronunciar <i>ich</i> como [ik]: es [ɪç] (sonido suave, como una «j» muy suave).<br>❌ Monologar sin escuchar: la nota de interacción bajará." }
      ],
      vocab: [
        { de: "die Diskussion, -en", es: "la discusión, el debate" },
        { de: "bezweifeln", es: "dudar de" },
        { de: "einhaken", es: "intervenir, interrumpir con cortesía" },
        { de: "erläutern", es: "explicar con detalle" },
        { de: "belegen", es: "demostrar, respaldar con pruebas" },
        { de: "die Aufklärung", es: "la concienciación, la información" },
        { de: "wirksam", es: "eficaz" },
        { de: "belastet werden", es: "verse gravado, afectado" },
        { de: "sich einig sein", es: "estar de acuerdo" },
        { de: "streiten über + A", es: "discutir por, sobre" },
        { de: "teilweise", es: "en parte" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué frase expresa acuerdo parcial?", options: ["Das stimmt zwar, aber ich sehe auch Nachteile.", "Absolut nicht, das ist Unsinn.", "Ich habe keine Meinung.", "Genau, ich sehe es genauso."], answer: 0, explain: "<i>Das stimmt zwar, aber …</i> reconoce parte del argumento y matiza." },
        { type: "mc", q: "Quieres pedir la palabra con cortesía. ¿Qué dices?", options: ["Darf ich kurz einhaken?", "Halt den Mund!", "Jetzt rede ich.", "Das ist falsch."], answer: 0, explain: "<i>einhaken</i> = intervenir; fórmula de cortesía." },
        { type: "fill", q: "Da bin ich ganz anderer ___, denn die Studien zeigen etwas anderes.", answers: ["Meinung"], explain: "<i>anderer Meinung sein</i> = pensar de otro modo." },
        { type: "fill", q: "Was ___ Sie damit? Könnten Sie das näher erläutern?", answers: ["meinen"], explain: "<i>Was meinen Sie damit?</i> = ¿a qué se refiere con eso?" },
        { type: "order", q: "Ordena: «Estamos de acuerdo en que hay que hacer algo.»", words: ["Wir", "sind", "uns", "also", "einig,", "dass", "etwas", "getan", "werden", "muss."], explain: "<i>sich einig sein</i>; en la subordinada, pasiva de modal al final: <i>getan werden muss</i>." },
        { type: "translate", q: "Puede ser, pero aun así lo veo de otra manera.", answers: ["Das mag sein, aber ich sehe das trotzdem anders.", "Das mag sein, trotzdem sehe ich das anders.", "Das mag sein, aber trotzdem sehe ich das anders.", "Das kann sein, aber ich sehe es trotzdem anders.", "Das kann sein, trotzdem sehe ich es anders."], explain: "<i>Das mag sein</i> = puede ser; <i>trotzdem</i> en 1.ª posición provoca inversión (<i>trotzdem sehe ich …</i>)." },
        { type: "mc", q: "¿Qué hace tu compañero con «Wie sehen Sie das?»", options: ["Te devuelve la palabra para que opines.", "Termina la discusión.", "Cambia de tema.", "Se despide."], answer: 0, explain: "Es una pregunta para ceder el turno y mantener la interacción." },
        { type: "speak", prompt: "Discusión: „Sollte das Autofahren in Innenstädten verboten werden?“ Tienes 1–2 minutos. Da tu opinión, da un argumento, reconoce un contraargumento y devuelve la palabra a tu compañero con una pregunta.", checklist: [
          { label: "Opinión clara", keywords: ["meiner meinung", "ich bin der meinung", "ich finde", "meiner ansicht"] },
          { label: "Argumento", keywords: ["weil", "denn", "da ", "dafür spricht"] },
          { label: "Reconocer contraargumento", keywords: ["zwar", "allerdings", "natürlich", "trotzdem", "das stimmt"] },
          { label: "Devolver la palabra", keywords: ["wie sehen sie", "was meinen sie", "wie siehst du", "was denken sie"] }
        ], model: "Ich bin der Meinung, dass das Autofahren in Innenstädten weitgehend verboten werden sollte, weil dadurch die Luft sauberer und die Städte ruhiger würden. Natürlich stimmt es, dass manche Menschen, etwa Ältere oder Lieferanten, auf das Auto angewiesen sind. Allerdings könnte man dafür Ausnahmen schaffen und gleichzeitig den öffentlichen Nahverkehr ausbauen. Wie sehen Sie das?" },
        { type: "speak", prompt: "Tu compañero dice: «Ich finde, dass man Handys im Unterricht komplett verbieten sollte.» Reacciona en 30–60 segundos: acuerdo parcial, un argumento propio y una pregunta de aclaración.", checklist: [
          { label: "Acuerdo parcial", keywords: ["stimmt zwar", "da haben sie recht", "teilweise", "einerseits", "zum teil"] },
          { label: "Argumento propio", keywords: ["lernen", "nützlich", "recherche", "hilfsmittel", "weil", "denn"] },
          { label: "Pregunta de aclaración", keywords: ["was genau", "meinen sie", "wie stellen sie", "könnten sie"] }
        ], model: "Da haben Sie teilweise recht, denn Handys lenken im Unterricht oft ab. Allerdings können sie auch nützlich sein, zum Beispiel für die Recherche oder als Wörterbuch. Was genau meinen Sie mit „komplett verbieten“? Auch in den Pausen?" },
        { type: "speak", prompt: "Repite en voz alta.", target: "Das stimmt zwar, aber ich bin der Meinung, dass Aufklärung wirksamer ist als ein Verbot." },
        { type: "speak", prompt: "Resume la discusión en una frase de cierre (conclusión conjunta).", target: "Wir sind uns also einig, dass etwas getan werden muss, und streiten nur über die Mittel." }
      ]
    },
    // ===================== MEDIATION 1 =====================
    {
      id: "b2-2-m01",
      section: "mediation",
      title: "Resumir artículos ES↔DE",
      summary: "Mediar información: seleccionar lo esencial, parafrasear y resumir un texto español en alemán y un texto alemán en español para un destinatario concreto.",
      theory: [
        { type: "text", title: "¿Qué es mediar?", html: "En la <b>Sprachmittlung</b> no traduces palabra por palabra: <b>transmites el sentido</b> de un texto a otra persona que no puede leerlo, adaptándote a <b>su necesidad</b> (qué quiere saber, qué nivel de detalle, qué registro). Pasos: <b>1)</b> ¿Quién es el destinatario y qué necesita? <b>2)</b> Lee y subraya la información <b>relevante</b>. <b>3)</b> Descarta detalles, ejemplos largos y opiniones secundarias. <b>4)</b> Reformula con tus palabras (paráfrasis) y estructura (<i>erstens, zweitens</i>). <b>5)</b> Si hay términos culturales, <b>explícalos</b>." },
        { type: "table", title: "Fórmulas de mediación", headers: ["Función", "Alemán", "Significado"], rows: [
          ["Introducir la fuente", "In dem Artikel geht es um … / Der Text berichtet über …", "El artículo trata de… / El texto informa sobre…"],
          ["Atribuir (Konj. I)", "Der Autor behauptet, …sei … / Laut dem Bericht …", "El autor afirma que… / Según el informe…"],
          ["Resumir", "Kurz gesagt … / Zusammengefasst … / Die wichtigsten Punkte sind …", "En pocas palabras… / En resumen… / Los puntos principales son…"],
          ["Matizar", "Die Autorin weist darauf hin, dass … / Es wird betont, dass …", "La autora señala que… / Se subraya que…"],
          ["Aclarar un término", "„…“ bedeutet … / Das ist vergleichbar mit …", "«…» significa… / Es comparable a…"]
        ] },
        { type: "examples", title: "Ejemplos", items: [
          { de: "<b>In dem Artikel geht es um</b> die Zunahme der Wohnungspreise in Spanien.", es: "El artículo trata del aumento de los precios de la vivienda en España." },
          { de: "<b>Laut dem Bericht</b> geben junge Menschen mehr als die Hälfte ihres Einkommens für Miete aus.", es: "Según el informe, los jóvenes gastan más de la mitad de sus ingresos en alquiler." },
          { de: "Der Autor <b>weist darauf hin, dass</b> viele deshalb später ausziehen.", es: "El autor señala que por eso muchos se emancipan más tarde." },
          { de: "<b>Kurz gesagt</b>: Wohnen wird für junge Leute immer schwerer bezahlbar.", es: "En pocas palabras: vivir es cada vez menos asequible para los jóvenes." },
          { de: "„La siesta“ ist <b>eine kurze Ruhepause nach dem Mittagessen</b>, die in Spanien traditionell üblich ist.", es: "La siesta es un breve descanso tras la comida, tradicional en España.", note: "Explicar sin traducir literalmente." }
        ] },
        { type: "tip", title: "Qué incluir y qué dejar fuera", html: "Incluye: <b>tema, hechos clave, cifras principales, conclusión</b>. Deja fuera: anécdotas, citas largas, repeticiones y adornos. Usa <b>tus propias palabras</b> y frases cortas. Regla práctica: un resumen = <b>1/4 o 1/5</b> del texto original." },
        { type: "warning", title: "Errores frecuentes", html: "❌ Traducir literalmente cada frase y copiar la estructura española: <i>Es hay mucha gente que …</i> → ✅ <i>Viele Menschen …</i>.<br>❌ Añadir <b>tu opinión</b> en un resumen: debes ser neutral.<br>❌ Usar presente sin atribuir: ✅ <i>Laut dem Autor …</i> / Konjunktiv I.<br>❌ Olvidar al destinatario: si es un amigo, tono informal; si es un jefe, formal.<br>❌ Falsos amigos: <i>actualmente</i> ≠ <i>aktuell</i> (= actual, de actualidad) → ✅ <i>derzeit / zurzeit</i>; <i>eventualmente</i> ≠ <i>eventuell</i> (= posiblemente, quizá)." }
      ],
      vocab: [
        { de: "die Sprachmittlung", es: "la mediación lingüística" },
        { de: "zusammenfassen", es: "resumir" },
        { de: "hinweisen auf + A", es: "señalar, llamar la atención sobre" },
        { de: "betonen", es: "subrayar" },
        { de: "der Empfänger / die Zielperson", es: "el destinatario" },
        { de: "wiedergeben (gab wieder, wiedergegeben)", es: "reproducir, transmitir" },
        { de: "umschreiben", es: "parafrasear" },
        { de: "bezahlbar", es: "asequible" },
        { de: "derzeit / zurzeit", es: "actualmente" },
        { de: "durchführen", es: "llevar a cabo" }
      ],
      exercises: [
        { type: "mc", q: "En una mediación, ¿qué debes incluir primero?", options: ["Lo que el destinatario necesita saber.", "Todos los detalles del texto.", "Tu opinión personal.", "Una traducción palabra por palabra."], answer: 0, explain: "La mediación se guía por la necesidad del destinatario, no por la literalidad." },
        { type: "fill", q: "In dem Artikel geht es ___ die steigenden Mieten.", answers: ["um"], explain: "<i>es geht um + A</i> = se trata de." },
        { type: "fill", q: "Der Autor weist ___ hin, dass viele junge Menschen später ausziehen.", answers: ["darauf"], explain: "<i>hinweisen auf + A</i> → con subordinada: <i>darauf hinweisen, dass …</i>." },
        { type: "translate", q: "Según el informe, los alquileres han subido un diez por ciento.", answers: ["Laut dem Bericht sind die Mieten um zehn Prozent gestiegen.", "Laut dem Bericht sind die Mieten um 10 Prozent gestiegen.", "Laut Bericht sind die Mieten um zehn Prozent gestiegen.", "Dem Bericht zufolge sind die Mieten um zehn Prozent gestiegen.", "Dem Bericht zufolge sind die Mieten um 10 Prozent gestiegen.", "Laut dem Bericht sind die Mieten um zehn Prozent angestiegen.", "Gemäß dem Bericht sind die Mieten um zehn Prozent gestiegen.", "Nach dem Bericht sind die Mieten um zehn Prozent gestiegen."], explain: "<i>laut + Dativ</i> (o Genitivo en texto formal). <i>steigen um</i> = subir una diferencia." },
        { type: "order", q: "Ordena: «En pocas palabras: vivir es cada vez menos asequible.»", words: ["Kurz", "gesagt:", "Wohnen", "wird", "immer", "schwerer", "bezahlbar."], explain: "<i>immer + comparativo</i> = cada vez más. El verbo <i>werden</i> en 2.ª posición." },
        { type: "write", prompt: "Mediación ES→DE. Un amigo alemán que no sabe español te pide que le expliques en 60–80 palabras de qué trata este texto: «Cada vez más españoles trabajan desde casa al menos un día a la semana. Según una encuesta, el 62 % de los empleados prefiere el modelo híbrido, porque ahorra tiempo de desplazamiento y mejora la conciliación familiar. Sin embargo, el 28 % se queja de que se difuminan los límites entre vida laboral y privada. Los expertos recomiendan acordar horarios claros y garantizar el derecho a la desconexión digital.» Resume lo esencial en alemán.", source: "Cada vez más españoles trabajan desde casa al menos un día a la semana. Según una encuesta, el 62 % de los empleados prefiere el modelo híbrido, porque ahorra tiempo de desplazamiento y mejora la conciliación familiar. Sin embargo, el 28 % se queja de que se difuminan los límites entre vida laboral y privada. Los expertos recomiendan acordar horarios claros y garantizar el derecho a la desconexión digital.", minWords: 50, checklist: [
          { label: "Tema (trabajo híbrido/Homeoffice)", keywords: ["homeoffice", "hybrid", "zuhause", "zu hause", "arbeit"] },
          { label: "Cifra principal (62 %)", keywords: ["62", "prozent"] },
          { label: "Ventajas (tiempo, familia)", keywords: ["zeit", "familie", "vorteil", "arbeitsweg", "pendeln"] },
          { label: "Inconveniente (límites)", keywords: ["grenze", "nachteil", "privat", "28", "verschwimmen"] },
          { label: "Recomendación", keywords: ["empfehlen", "arbeitszeit", "regel", "abschalten", "erreichbar", "recht"] }
        ], model: "In dem Text geht es um die Zunahme des Homeoffice in Spanien. Laut einer Umfrage bevorzugen 62 Prozent der Beschäftigten ein hybrides Modell, weil sie dadurch Zeit für den Arbeitsweg sparen und Familie und Beruf besser vereinbaren können. Allerdings beklagen 28 Prozent, dass die Grenze zwischen Arbeit und Privatleben verschwimme. Die Experten empfehlen deshalb klare Arbeitszeiten und das Recht, außerhalb der Arbeitszeit nicht erreichbar zu sein." },
        { type: "write", prompt: "Mediación DE→ES. Resume en español, en 50–70 palabras, para un compañero que no sabe alemán: „Immer mehr Städte in Deutschland führen Fahrradstraßen ein, auf denen Radfahrer Vorrang haben. Autos dürfen dort nur noch langsam fahren. Eine Studie der Universität Münster zeigt, dass die Zahl der Unfälle in diesen Straßen um 20 Prozent gesunken ist. Kritiker bemängeln allerdings, dass Anwohner weniger Parkplätze haben. Die Stadtplaner betonen, dass man künftig mehr Platz für klimafreundliche Verkehrsmittel schaffen müsse.“", text: "Immer mehr Städte in Deutschland führen Fahrradstraßen ein, auf denen Radfahrer Vorrang haben. Autos dürfen dort nur noch langsam fahren. Eine Studie der Universität Münster zeigt, dass die Zahl der Unfälle in diesen Straßen um 20 Prozent gesunken ist. Kritiker bemängeln allerdings, dass Anwohner weniger Parkplätze haben. Die Stadtplaner betonen, dass man künftig mehr Platz für klimafreundliche Verkehrsmittel schaffen müsse.", minWords: 40, checklist: [
          { label: "Idea principal (calles para bicicletas)", keywords: ["bicicleta", "ciclistas", "calles"] },
          { label: "Dato (20 % menos accidentes)", keywords: ["20", "accidentes"] },
          { label: "Crítica (aparcamiento)", keywords: ["aparcamiento", "plazas", "vecinos", "residentes", "críticos"] },
          { label: "Postura de urbanistas", keywords: ["urbanistas", "espacio", "sostenible", "clima", "ecológicos"] }
        ], model: "Cada vez más ciudades alemanas crean calles para bicicletas en las que los ciclistas tienen prioridad y los coches deben circular despacio. Según un estudio de la Universidad de Münster, los accidentes en estas calles han bajado un 20 %. Los críticos señalan, no obstante, que los vecinos tienen menos plazas de aparcamiento. Los urbanistas subrayan que en el futuro hay que dar más espacio a los medios de transporte respetuosos con el clima." }
      ]
    },
    // ===================== MEDIATION 2 =====================
    {
      id: "b2-2-m02",
      section: "mediation",
      title: "Adaptar el registro y explicar conceptos culturales",
      summary: "Transformar un mensaje informal en formal (y al revés) y explicar realidades culturales españolas y alemanas a un interlocutor extranjero.",
      theory: [
        { type: "text", title: "Registro y destinatario", html: "El mismo contenido se dice distinto según el <b>destinatario</b> y la <b>situación</b>. En alemán el registro se marca con: <b>Sie/du</b>, fórmulas de cortesía, <b>Konjunktiv II</b> (<i>könnten Sie</i>), léxico (<i>kaufen → erwerben, anfangen → beginnen, kriegen → erhalten</i>), sintaxis (nominalización, pasiva) y ausencia de <b>Modalpartikeln</b> y contracciones en los textos formales." },
        { type: "table", title: "Informal → formal", headers: ["Informal", "Formal", "Significado"], rows: [
          ["Hast du mal kurz Zeit?", "Hätten Sie einen Moment Zeit?", "¿Tienes un momento? / ¿Dispondría de un momento?"],
          ["Ich krieg das bis Montag hin.", "Ich werde das bis Montag fertigstellen.", "Lo tendré listo el lunes."],
          ["Kannst du mir das schicken?", "Könnten Sie mir das bitte zusenden?", "¿Puedes enviármelo? / ¿Podría enviármelo?"],
          ["Sorry, das hab ich verpennt.", "Bitte entschuldigen Sie, das habe ich versäumt.", "Perdón, se me pasó. / Disculpe, lo he omitido."],
          ["Wegen dem Stau komm ich später.", "Aufgrund eines Staus verspäte ich mich.", "Por un atasco llego tarde."]
        ] },
        { type: "examples", title: "Explicar conceptos culturales", items: [
          { de: "<b>Die „Sobremesa“ ist</b> die Zeit, die man nach dem Essen noch gemeinsam am Tisch sitzt und sich unterhält.", es: "La sobremesa es el tiempo que uno sigue sentado junto a los demás tras comer, conversando." },
          { de: "<b>Das „Abitur“ entspricht</b> in etwa der spanischen „Selectividad“ bzw. „EBAU“, ist aber ein Schulabschluss und keine Aufnahmeprüfung.", es: "El Abitur equivale aproximadamente a la selectividad, pero es un título escolar, no un examen de acceso." },
          { de: "<b>Mit „Feierabend“ bezeichnet man</b> das Ende des Arbeitstages; in Deutschland ist die Grenze zur Freizeit sehr klar.", es: "Con «Feierabend» se designa el fin de la jornada; en Alemania el límite con el tiempo libre es muy claro." },
          { de: "<b>Der „Verein“ ist</b> ein Zusammenschluss von Menschen mit gleichem Hobby, zum Beispiel ein Sportverein oder ein Chor.", es: "El «Verein» es una asociación de personas con la misma afición, por ejemplo un club deportivo o un coro." },
          { de: "<b>Vergleichbar ist das mit</b> den „peñas“ in Spanien, allerdings sind Vereine rechtlich formell organisiert.", es: "Es comparable a las peñas en España, aunque los Vereine están organizados formalmente en lo legal." }
        ] },
        { type: "tip", title: "Fórmula de tres pasos para explicar un concepto", html: "<b>1) Definición breve</b> (<i>X ist …</i>), <b>2) Comparación</b> con algo que el otro conozca (<i>vergleichbar mit …, ähnlich wie …</i>), <b>3) Matiz o diferencia</b> (<i>allerdings, im Unterschied zu …</i>). Evita dejar el término en español sin explicarlo." },
        { type: "warning", title: "Errores frecuentes", html: "❌ <i>Kannst du mir bitte helfen?</i> a un jefe → ✅ <i>Könnten Sie mir bitte helfen?</i><br>❌ Mezclar <i>du</i> y <i>Sie</i> en el mismo mensaje.<br>❌ Traducir <i>tapas</i> como «kleine Gerichte» sin contexto cultural: explica que se comparten y se piden por raciones.<br>❌ Usar <i>wegen dem</i> en un texto formal → ✅ <i>wegen des</i> + Genitiv (o <i>aufgrund</i>)." }
      ],
      vocab: [
        { de: "das Register / die Stilebene", es: "el registro / nivel de estilo" },
        { de: "entsprechen + D", es: "equivaler a, corresponder a" },
        { de: "bezeichnen als", es: "designar como" },
        { de: "vergleichbar mit + D", es: "comparable con" },
        { de: "versäumen", es: "omitir, perder (por descuido)" },
        { de: "fertigstellen", es: "terminar, finalizar" },
        { de: "aufgrund + G", es: "debido a" },
        { de: "der Zusammenschluss", es: "la unión, la asociación" },
        { de: "der Feierabend", es: "el fin de la jornada laboral" },
        { de: "im Unterschied zu + D", es: "a diferencia de" }
      ],
      exercises: [
        { type: "mc", q: "¿Cuál es la versión formal de «Kannst du mir das schicken?»", options: ["Könnten Sie mir das bitte zusenden?", "Schick mir das mal!", "Kannst du mir das zuschicken?", "Du musst mir das senden."], answer: 0, explain: "Formal: <i>Sie</i> + Konjunktiv II + <i>bitte</i> + verbo más formal (<i>zusenden</i>)." },
        { type: "fill", q: "Hätten ___ einen Moment Zeit für mich? (formal)", answers: ["Sie"], explain: "En registro formal se usa <i>Sie</i> con mayúscula." },
        { type: "fill", q: "Das Abitur ___ in etwa der spanischen Selectividad.", answers: ["entspricht"], explain: "<i>entsprechen + Dativ</i> = equivaler a." },
        { type: "fill", q: "Aufgrund ___ Staus komme ich später. (el atasco)", answers: ["eines"], explain: "<i>aufgrund + Genitiv</i>: <i>eines Staus</i>." },
        { type: "order", q: "Ordena: «La sobremesa es el tiempo que uno sigue sentado a la mesa tras comer.»", words: ["Die", "Sobremesa", "ist", "die", "Zeit,", "die", "man", "nach", "dem", "Essen", "am", "Tisch", "sitzt."], explain: "Oración de relativo: <i>die Zeit, die man … sitzt</i> (verbo final)." },
        { type: "translate", q: "Eso es comparable a las peñas en España, aunque los clubes están organizados más formalmente.", answers: ["Das ist vergleichbar mit den „Peñas“ in Spanien, allerdings sind die Vereine formeller organisiert.", "Das ist mit den „Peñas“ in Spanien vergleichbar, allerdings sind die Vereine formeller organisiert.", "Das ist vergleichbar mit den Peñas in Spanien, allerdings sind die Vereine formeller organisiert.", "Das ist mit den Peñas in Spanien vergleichbar, allerdings sind die Vereine formeller organisiert.", "Das ist vergleichbar mit den Peñas in Spanien, aber die Vereine sind formeller organisiert.", "Das ist vergleichbar mit den „Peñas“ in Spanien, aber die Vereine sind formeller organisiert."], explain: "<i>vergleichbar mit + Dativ</i>; <i>allerdings</i> (Verbindungsadverb) provoca inversión: <i>allerdings sind die Vereine …</i>." },
        { type: "write", prompt: "Reescribe en registro formal (60–80 palabras) para tu jefa, Frau Schneider, este mensaje informal: «Hi Sabine, ich kann morgen nicht zum Meeting kommen, weil ich zum Arzt muss. Kannst du mir die Unterlagen schicken? Ich krieg das dann bis Freitag hin. Sorry und danke!»", text: "Hi Sabine, ich kann morgen nicht zum Meeting kommen, weil ich zum Arzt muss. Kannst du mir die Unterlagen schicken? Ich krieg das dann bis Freitag hin. Sorry und danke!", minWords: 40, checklist: [
          { label: "Saludo formal", keywords: ["sehr geehrte", "guten tag", "liebe frau schneider"] },
          { label: "Trato formal con Sie", keywords: ["sie", "ihnen", "ihre"] },
          { label: "Motivo (médico)", keywords: ["arzt", "termin", "teilnehmen", "verhindert"] },
          { label: "Petición cortés con Konj. II", keywords: ["könnten", "würden", "wäre", "hätten"] },
          { label: "Compromiso (viernes)", keywords: ["freitag", "fertig", "erledigen", "bis"] },
          { label: "Cierre formal", keywords: ["mit freundlichen grüßen", "vielen dank", "danke"] }
        ], model: "Sehr geehrte Frau Schneider,\n\nich muss Ihnen leider mitteilen, dass ich morgen aufgrund eines Arzttermins nicht am Meeting teilnehmen kann. Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen zusenden könnten. Ich werde die Aufgaben dann bis Freitag fertigstellen.\n\nBitte entschuldigen Sie die Unannehmlichkeiten und vielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAna López" },
        { type: "write", prompt: "Explica por escrito en alemán (60–80 palabras) a un colega alemán qué es la «tortilla de patatas» y el concepto de «tapeo» (ir de tapas). Usa los tres pasos: definición, comparación, matiz.", source: "La tortilla de patatas y el tapeo", minWords: 50, checklist: [
          { label: "Definición de tortilla", keywords: ["kartoffel", "ei", "omelett", "tortilla"] },
          { label: "Definición de tapeo", keywords: ["tapas", "kleine", "bars", "von bar zu bar", "teilen"] },
          { label: "Comparación", keywords: ["vergleichbar", "ähnlich", "wie", "entspricht"] },
          { label: "Matiz/diferencia", keywords: ["allerdings", "im unterschied", "dagegen", "aber"] }
        ], model: "Die „Tortilla de patatas“ ist ein dickes Omelett aus Eiern, Kartoffeln und oft Zwiebeln, das warm oder kalt gegessen wird. Mit „Tapeo“ bezeichnet man den Brauch, am Abend von Bar zu Bar zu gehen und in jeder Bar ein Getränk und eine kleine Portion zu bestellen. Das ist vergleichbar mit einem Abend, an dem man mehrere Lokale besucht. Im Unterschied zu einem normalen Restaurantbesuch teilt man die Speisen jedoch meistens mit Freunden und bleibt nie lange am selben Ort." },
        { type: "speak", prompt: "Explica oralmente en alemán (30–45 segundos) a un amigo español qué es el «Feierabend» y por qué es importante en Alemania. Usa definición, comparación y matiz.", source: "Feierabend", checklist: [
          { label: "Definición", keywords: ["ende", "arbeitstag", "arbeitsende", "feierabend ist"] },
          { label: "Comparación", keywords: ["vergleichbar", "ähnlich", "wie in spanien", "in spanien"] },
          { label: "Matiz", keywords: ["allerdings", "im unterschied", "aber", "dagegen", "klar"] }
        ], model: "Der „Feierabend“ ist das Ende des Arbeitstages. Er ist in Deutschland sehr wichtig, weil viele Menschen strikt zwischen Arbeit und Freizeit trennen. Das ist vergleichbar mit dem Ende der Arbeitszeit in Spanien, allerdings bleiben viele Spanier länger im Büro oder essen später zu Abend. In Deutschland beantworten viele nach Feierabend keine dienstlichen E-Mails mehr." },
        { type: "speak", prompt: "Repite en voz alta.", target: "Das Abitur entspricht in etwa der spanischen Selectividad, ist aber ein Schulabschluss und keine Aufnahmeprüfung." }
      ]
    }

  ]
});
