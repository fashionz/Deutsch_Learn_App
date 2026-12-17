window.COURSE = window.COURSE || { levels: [], exams: [] };
COURSE.levels.push({
  id: "b1-2",
  code: "B1.2",
  cefr: "B1",
  order: 6,
  title: "Hacia el examen B1",
  description: "Último tramo antes del examen B1: voz pasiva, conectores dobles y la gran tabla de conectores, Konjunktiv II del pasado, n-Deklination, participios como adjetivo, el verbo lassen y el discurso indirecto. Además, entrenamiento específico de las cuatro destrezas con tareas del tipo Goethe-Zertifikat B1 y mediación.",
  goals: [
    "Usar la voz pasiva en presente, pasado y con verbos modales",
    "Unir ideas con conectores dobles y colocar bien el verbo tras cualquier conector",
    "Expresar reproches, arrepentimientos y condiciones irreales en el pasado",
    "Declinar correctamente la n-Deklination y los adjetivos sustantivados",
    "Entender participios como adjetivo, verbos con preposición y sustantivos derivados",
    "Usar lassen, reproducir lo que dicen otros y ordenar los complementos (TeKaMoLo)",
    "Comprender artículos de prensa, anuncios, normas, visitas guiadas y debates radiofónicos",
    "Escribir correos formales y textos de opinión para foros",
    "Hacer una presentación de cinco partes y reaccionar a preguntas",
    "Mediar entre español y alemán resumiendo y adaptando el registro"
  ],
  lessons: [
    // ===================== GRAMMAR 1: PASSIV =====================
    {
      id: "b1-2-g01",
      section: "grammar",
      title: "La voz pasiva (Vorgangspassiv)",
      summary: "werden + participio II en presente, Präteritum, Perfekt y con modales; von + dativo; pasiva impersonal y pasiva de estado.",
      theory: [
        { type: "text", title: "¿Qué es la voz pasiva?", html: "En la <b>voz activa</b> lo importante es <i>quién</i> hace la acción: <i>Der Mechaniker repariert das Auto.</i> (El mecánico repara el coche).<br>En la <b>voz pasiva</b> (Vorgangspassiv) lo importante es la <i>acción</i> o el <i>objeto</i> que la recibe: <i>Das Auto wird repariert.</i> (El coche es reparado / Se repara el coche).<br><br>La pasiva alemana se forma con <b>werden + participio II</b>. El verbo <i>werden</i> se conjuga y va en la posición 2; el participio va <b>al final</b> de la frase. El complemento en acusativo de la frase activa pasa a ser el <b>sujeto</b> (nominativo) de la pasiva: <i>Er schreibt <u>den Brief</u>.</i> → <i><u>Der Brief</u> wird geschrieben.</i><br><br>En español solemos traducirla con «se» (<i>se repara</i>) o con «ser + participio» (<i>es reparado</i>). La pasiva es muy frecuente en alemán escrito: noticias, instrucciones, textos técnicos y normas." },
        { type: "text", title: "Paso a paso: de activa a pasiva", html: "1. Busca el complemento en acusativo: <i>Die Firma baut <u>eine neue Halle</u>.</i><br>2. Conviértelo en sujeto (nominativo): <i>Eine neue Halle …</i><br>3. Conjuga <i>werden</i> en el mismo tiempo que el verbo activo y en concordancia con el nuevo sujeto: <i>… wird …</i><br>4. Pon el participio II al final: <i>Eine neue Halle <b>wird</b> gebaut.</i><br>5. Si quieres decir quién lo hace, usa <b>von + dativo</b>: <i>Eine neue Halle wird <b>von der Firma</b> gebaut.</i><br><br>En la mayoría de los casos el agente <b>no</b> se menciona: precisamente por eso se elige la pasiva (no se sabe, no importa o es obvio quién lo hace)." },
        { type: "table", title: "Conjugación de werden", headers: ["Persona", "Präsens", "Präteritum"], rows: [
          ["ich", "werde", "wurde"],
          ["du", "wirst", "wurdest"],
          ["er / sie / es", "wird", "wurde"],
          ["wir", "werden", "wurden"],
          ["ihr", "werdet", "wurdet"],
          ["sie / Sie", "werden", "wurden"]
        ] },
        { type: "table", title: "Los tiempos de la pasiva", headers: ["Tiempo", "Fórmula", "Ejemplo", "Traducción"], rows: [
          ["Präsens", "werden + participio", "Das Auto wird repariert.", "El coche es reparado / se repara."],
          ["Präteritum", "wurde + participio", "Das Auto wurde repariert.", "El coche fue reparado / se reparó."],
          ["Perfekt", "sein + participio + worden", "Das Auto ist repariert worden.", "El coche ha sido reparado."],
          ["Plusquamperfekt", "war + participio + worden", "Das Auto war repariert worden.", "El coche había sido reparado."],
          ["Futur I", "wird + participio + werden", "Das Auto wird repariert werden.", "El coche será reparado."],
          ["Modal (presente)", "modal + participio + werden", "Das Auto muss repariert werden.", "El coche tiene que ser reparado."],
          ["Modal (Präteritum)", "modal en Prät. + participio + werden", "Das Auto musste repariert werden.", "El coche tuvo que ser reparado."]
        ], note: "En Perfekt y Plusquamperfekt el auxiliar es siempre <b>sein</b> y se usa <b>worden</b> (¡sin ge-!). Con modales, al final va el <b>infinitivo pasivo</b>: participio + werden." },
        { type: "text", title: "El agente: von + dativo y durch + acusativo", html: "Si queremos mencionar al agente (la persona o institución que hace la acción) usamos <b>von + dativo</b>: <i>Das Buch wurde <b>von einer</b> jungen Autorin geschrieben.</i> Recuerda: <i>von + dem = <b>vom</b></i>.<br>Para el <b>medio</b> o la <b>causa</b> (algo que no actúa de forma consciente) se usa a menudo <b>durch + acusativo</b>: <i>Die Stadt wurde <b>durch einen</b> Sturm beschädigt.</i> (La ciudad fue dañada por una tormenta.)<br>En español ambos casos se traducen con «por»." },
        { type: "text", title: "La pasiva impersonal: «aquí no se fuma»", html: "Con verbos sin complemento en acusativo (<i>arbeiten, rauchen, tanzen, lachen, helfen…</i>) también se puede hacer pasiva. No hay sujeto real y el verbo va siempre en 3.ª persona del singular. Equivale al «se» impersonal español:<br><i>Hier <b>wird</b> nicht <b>geraucht</b>.</i> = Aquí no se fuma.<br><i>Sonntags <b>wird</b> nicht <b>gearbeitet</b>.</i> = Los domingos no se trabaja.<br>Si no hay nada en la posición 1, se pone <b>es</b>: <i><b>Es</b> wird viel gelacht.</i> En cuanto otra palabra ocupa la posición 1, <i>es</i> desaparece: <i>Auf der Party wurde viel gelacht.</i><br>Con verbos de dativo, el dativo se mantiene: <i><b>Mir</b> wurde sofort geholfen.</i> (Me ayudaron enseguida.)" },
        { type: "text", title: "Pasiva de proceso y pasiva de estado (Zustandspassiv)", html: "<b>werden + participio</b> (Vorgangspassiv) describe un <i>proceso</i>, algo que se está haciendo: <i>Die Tür <b>wird</b> geschlossen.</i> (Están cerrando la puerta.)<br><b>sein + participio</b> (Zustandspassiv) describe el <i>estado</i> resultante: <i>Die Tür <b>ist</b> geschlossen.</i> (La puerta está cerrada.)<br>Es como en español: «ser cerrado» (proceso) frente a «estar cerrado» (resultado). En pasado: <i>Die Tür <b>war</b> geschlossen.</i> (La puerta estaba cerrada.)" },
        { type: "examples", title: "La pasiva en distintos tiempos", items: [
          { de: "Die Briefe <b>werden</b> jeden Morgen <b>verteilt</b>.", es: "Las cartas se reparten cada mañana." },
          { de: "Dieses Haus <b>wurde</b> 1912 <b>gebaut</b>.", es: "Esta casa fue construida en 1912.", note: "Präteritum: wurde + participio." },
          { de: "Der Dieb <b>ist</b> gestern <b>festgenommen worden</b>.", es: "El ladrón fue detenido ayer.", note: "Perfekt: ist + participio + worden." },
          { de: "Das Problem <b>war</b> schon <b>gelöst worden</b>, als ich ankam.", es: "El problema ya había sido resuelto cuando llegué." },
          { de: "In Österreich <b>wird</b> Deutsch <b>gesprochen</b>.", es: "En Austria se habla alemán." },
          { de: "Die Rechnung <b>muss</b> bis Freitag <b>bezahlt werden</b>.", es: "La factura tiene que pagarse antes del viernes.", note: "Modal + participio + werden." },
          { de: "Der Termin <b>konnte</b> leider nicht <b>verschoben werden</b>.", es: "Lamentablemente, la cita no se pudo aplazar." },
          { de: "Ich weiß nicht, wann das Paket <b>geliefert wird</b>.", es: "No sé cuándo se entregará el paquete.", note: "En la subordinada, werden va al final." }
        ] },
        { type: "examples", title: "Agente, pasiva impersonal y pasiva de estado", items: [
          { de: "Der Roman <b>wurde von</b> einer jungen Autorin <b>geschrieben</b>.", es: "La novela fue escrita por una joven autora." },
          { de: "Die Kinder <b>werden vom</b> Busfahrer zur Schule <b>gebracht</b>.", es: "Los niños son llevados al colegio por el conductor del autobús.", note: "vom = von dem (dativo)." },
          { de: "Viele Bäume <b>wurden durch</b> den Sturm <b>zerstört</b>.", es: "Muchos árboles fueron destruidos por la tormenta.", note: "durch + acusativo: causa, no una persona." },
          { de: "Hier <b>wird</b> nicht <b>geraucht</b>.", es: "Aquí no se fuma." },
          { de: "Am Wochenende <b>wird</b> in unserer Firma nicht <b>gearbeitet</b>.", es: "En nuestra empresa no se trabaja los fines de semana." },
          { de: "<b>Es wird</b> viel <b>getanzt</b> und <b>gelacht</b>.", es: "Se baila y se ríe mucho.", note: "es solo ocupa la posición 1 vacía." },
          { de: "Mir <b>ist</b> sofort <b>geholfen worden</b>.", es: "Me ayudaron enseguida.", note: "helfen + dativo: el dativo se mantiene." },
          { de: "Das Geschäft <b>ist</b> sonntags <b>geschlossen</b>.", es: "La tienda está cerrada los domingos.", note: "Zustandspassiv: sein + participio = estado." }
        ] },
        { type: "tip", title: "Truco para el Perfekt pasivo", html: "Piensa en tres piezas: <b>ist</b> (posición 2) … <b>participio</b> + <b>worden</b> (al final). <i>Die Brücke <b>ist</b> renoviert <b>worden</b>.</i><br>En la subordinada el final queda así: participio + worden + ist: <i>…, weil die Brücke renoviert worden ist.</i><br>En la conversación se prefiere el Perfekt; en textos escritos y noticias, el Präteritum (<i>wurde renoviert</i>)." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Das Auto ist repariert geworden.</i> → ✅ <i>Das Auto ist repariert <b>worden</b>.</i> (en la pasiva, <i>worden</i> sin ge-).<br>❌ <i>Hier sich spricht Deutsch.</i> (calco del «se» español) → ✅ <i>Hier <b>wird</b> Deutsch <b>gesprochen</b>.</i> o <i>Hier spricht <b>man</b> Deutsch.</i><br>❌ <i>Das Haus wurde von einen Architekten gebaut.</i> → ✅ <i>von <b>einem</b> Architekten</i>: <i>von</i> rige siempre dativo.<br>❌ <i>Die Fenster wird geputzt.</i> → ✅ <i>Die Fenster <b>werden</b> geputzt.</i> (el sujeto es plural)." }
      ],
      vocab: [
        { de: "reparieren", es: "reparar" },
        { de: "liefern", es: "entregar, suministrar" },
        { de: "verschieben (verschob, verschoben)", es: "aplazar" },
        { de: "absagen", es: "cancelar, anular" },
        { de: "zerstören", es: "destruir" },
        { de: "erfinden (erfand, erfunden)", es: "inventar" },
        { de: "entdecken", es: "descubrir" },
        { de: "festnehmen (nahm fest, festgenommen)", es: "detener (la policía)" },
        { de: "renovieren", es: "renovar, reformar" },
        { de: "der Sturm, ¨-e", es: "la tormenta" },
        { de: "die Rechnung, -en", es: "la factura, la cuenta" },
        { de: "die Brücke, -n", es: "el puente" },
        { de: "geschlossen", es: "cerrado" }
      ],
      exercises: [
        { type: "mc", q: "Elige la forma correcta: „Das Rathaus ___ im Jahr 1850 gebaut.“", options: ["wurde", "wird", "hat", "worden"], answer: 0, explain: "Es un hecho del pasado (1850): pasiva en Präteritum = <b>wurde</b> + participio. <i>worden</i> solo aparece en el Perfekt, al final: <i>ist … gebaut worden</i>." },
        { type: "fill", q: "Das Paket ist gestern geschickt ___.", answers: ["worden"], explain: "Perfekt pasivo: <i>ist</i> + participio + <b>worden</b> (nunca <i>geworden</i>)." },
        { type: "fill", q: "Die Fenster ___ jeden Freitag geputzt. (presente)", answers: ["werden"], explain: "El sujeto es <i>die Fenster</i> (plural), por eso <b>werden</b>." },
        { type: "fill", q: "In der Schweiz ___ vier Sprachen gesprochen. (presente)", answers: ["werden"], explain: "Sujeto plural (<i>vier Sprachen</i>) → <b>werden</b> + participio: «En Suiza se hablan cuatro idiomas»." },
        { type: "mc", q: "„Der Kuchen wurde ___ meiner Großmutter gebacken.“", options: ["von", "durch", "mit", "bei"], answer: 0, explain: "El agente es una persona → <b>von + dativo</b> (<i>von meiner Großmutter</i>)." },
        { type: "fill", q: "Die Kinder werden von ___ Lehrerin abgeholt. (die)", answers: ["der"], explain: "<i>von</i> rige dativo: <i>die Lehrerin</i> → <b>der</b> Lehrerin." },
        { type: "order", q: "Ordena: «El coche tiene que ser reparado urgentemente.»", words: ["Das", "Auto", "muss", "dringend", "repariert", "werden."], answers: ["Dringend muss das Auto repariert werden."], explain: "Pasiva con modal: el modal en posición 2 y al final <b>participio + werden</b>." },
        { type: "translate", q: "Aquí no se fuma.", answers: ["Hier wird nicht geraucht.", "Hier raucht man nicht.", "Hier darf nicht geraucht werden.", "Hier darf man nicht rauchen."], explain: "Pasiva impersonal: <i>Hier <b>wird</b> nicht <b>geraucht</b>.</i> También es posible con <i>man</i>." },
        { type: "tf", q: "En la pasiva en Perfekt se dice: „Das Auto ist repariert geworden.“", answer: false, explain: "Falso. En la pasiva se usa <b>worden</b>: <i>Das Auto ist repariert worden.</i> <i>geworden</i> es el participio de <i>werden</i> como verbo principal (llegar a ser): <i>Er ist Arzt geworden.</i>" },
        { type: "match", q: "Une cada frase activa con su versión pasiva.", pairs: [
          ["Man repariert die Straße.", "Die Straße wird repariert."],
          ["Man reparierte die Straße.", "Die Straße wurde repariert."],
          ["Man hat die Straße repariert.", "Die Straße ist repariert worden."],
          ["Man muss die Straße reparieren.", "Die Straße muss repariert werden."],
          ["Man hatte die Straße repariert.", "Die Straße war repariert worden."]
        ] },
        { type: "mc", q: "A las 8 el conserje cierra la biblioteca. Tú llegas a las 9 y dices: „Oh nein, die Bibliothek ___ schon geschlossen.“", options: ["ist", "wird", "wurde", "hat"], answer: 0, explain: "Describes el <b>estado</b> resultante (está cerrada): Zustandspassiv = <b>sein</b> + participio." },
        { type: "fill", q: "Ich hoffe, dass mein Fahrrad bald repariert ___.", answers: ["wird"], explain: "En la subordinada con <i>dass</i>, el verbo conjugado (<b>wird</b>) va al final, después del participio." },
        { type: "order", q: "Ordena: «Sé que la casa se vendió el año pasado.»", words: ["Ich", "weiß,", "dass", "das", "Haus", "letztes", "Jahr", "verkauft", "wurde."], answers: ["Ich weiß, dass letztes Jahr das Haus verkauft wurde."], explain: "Subordinada con <i>dass</i>: participio + <b>wurde</b> al final." },
        { type: "mc", q: "¿Cómo se dice «La factura tuvo que pagarse enseguida»?", options: ["Die Rechnung musste sofort bezahlt werden.", "Die Rechnung wurde sofort bezahlen müssen.", "Die Rechnung musste sofort bezahlt worden.", "Die Rechnung hat sofort bezahlt werden."], answer: 0, explain: "Modal en Präteritum (<b>musste</b>) + participio + <b>werden</b> al final." },
        { type: "translate", q: "Los niños fueron invitados por la profesora.", answers: ["Die Kinder wurden von der Lehrerin eingeladen.", "Die Kinder sind von der Lehrerin eingeladen worden."], explain: "Pasiva en Präteritum (<i>wurden eingeladen</i>) o Perfekt (<i>sind eingeladen worden</i>); el agente con <b>von + dativo</b>: <i>von der Lehrerin</i>." }
      ]
    },
    // ===================== GRAMMAR 2: DOPPELKONNEKTOREN =====================
    {
      id: "b1-2-g02",
      section: "grammar",
      title: "Conectores dobles",
      summary: "sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber y je … desto/umso.",
      theory: [
        { type: "text", title: "Conectores de dos partes", html: "Los <b>conectores dobles</b> (zweiteilige Konnektoren) unen dos palabras, dos partes de una frase o dos frases completas. Funcionan como en español «tanto… como», «ni… ni», «o… o», «no solo… sino también». Hacen que tus textos suenen mucho más naturales y en el examen B1 (escribir y hablar) dan puntos.<br>Lo difícil no es el significado sino la <b>posición del verbo</b>: algunos no cambian el orden, otros provocan inversión y <i>je … desto</i> tiene su propia regla." },
        { type: "table", title: "Resumen de significados", headers: ["Conector", "Significado", "Ejemplo"], rows: [
          ["sowohl … als auch", "tanto… como", "Ich spreche sowohl Englisch als auch Französisch."],
          ["weder … noch", "ni… ni", "Er hat weder Zeit noch Geld."],
          ["entweder … oder", "o… o", "Entweder wir gehen ins Kino, oder wir bleiben zu Hause."],
          ["nicht nur … sondern auch", "no solo… sino también", "Sie ist nicht nur intelligent, sondern auch fleißig."],
          ["zwar … aber", "es cierto que… pero", "Die Wohnung ist zwar klein, aber sehr gemütlich."],
          ["je … desto / umso", "cuanto más… más", "Je mehr ich übe, desto besser spreche ich."]
        ] },
        { type: "text", title: "sowohl … als auch y weder … noch", html: "<b>sowohl … als auch</b> suma dos elementos. Si une dos sujetos, el verbo va en <b>plural</b>: <i>Sowohl mein Bruder als auch meine Schwester <b>wohnen</b> in Köln.</i><br><br><b>weder … noch</b> niega los dos elementos. ¡Ya es negativo! No añadas <i>nicht</i> ni <i>kein</i>: <i>Ich habe <b>weder</b> Hunger <b>noch</b> Durst.</i> (No tengo ni hambre ni sed.)<br>Con dos verbos: <i>Er hat <b>weder</b> angerufen <b>noch</b> eine Nachricht geschrieben.</i><br>Si <i>weder</i> abre la frase (posición 1), el verbo va justo detrás; lo mismo tras <i>noch</i>: <i>Weder <b>hat</b> er angerufen, noch <b>hat</b> er geschrieben.</i>" },
        { type: "text", title: "entweder … oder, nicht nur … sondern auch, zwar … aber", html: "<b>entweder … oder</b> presenta dos alternativas excluyentes. <i>Entweder</i> puede ir en posición 0 (sin inversión) o en posición 1 (con inversión); <i>oder</i> es siempre posición 0:<br><i>Entweder <b>wir fahren</b> mit dem Zug, oder <b>wir nehmen</b> das Auto.</i><br><i>Entweder <b>fahren wir</b> mit dem Zug, oder <b>wir nehmen</b> das Auto.</i><br><br><b>nicht nur … sondern auch</b> añade algo con énfasis: <i>Er spielt nicht nur Gitarre, sondern auch Klavier.</i> Tras <i>sondern</i> el orden es normal: <i>…, sondern <b>er singt</b> auch.</i><br><br><b>zwar … aber</b> admite algo y después lo contrasta: <i>Das Auto ist <b>zwar</b> alt, <b>aber</b> es fährt noch gut.</i> <i>Zwar</i> suele ir en el centro de la frase (después del verbo); si abre la frase, hay inversión: <i>Zwar <b>ist</b> das Auto alt, aber …</i>" },
        { type: "table", title: "Posición del verbo", headers: ["Conector", "Primera parte", "Segunda parte"], rows: [
          ["sowohl … als auch", "une palabras o partes de frase", "—"],
          ["weder … noch", "en posición 1 → inversión (Weder hat er …)", "noch + verbo (…, noch hat er …)"],
          ["entweder … oder", "posición 0 o posición 1", "oder = posición 0 (oder wir nehmen …)"],
          ["nicht nur … sondern auch", "dentro de la frase", "sondern = posición 0 (…, sondern er singt auch)"],
          ["zwar … aber", "en el centro; en posición 1 → inversión", "aber = posición 0"],
          ["je … desto / umso", "je + comparativo … verbo al FINAL", "desto + comparativo + VERBO + sujeto"]
        ] },
        { type: "text", title: "je … desto / umso: «cuanto más…, más…»", html: "Expresa que dos cosas aumentan (o disminuyen) a la vez. La estructura es fija:<br><b>Je</b> + comparativo + sujeto + … + <b>verbo al final</b>, <b>desto/umso</b> + comparativo + <b>verbo</b> + sujeto …<br><i>Je <b>länger</b> ich in Deutschland <b>lebe</b>, desto <b>besser verstehe</b> ich die Kultur.</i><br><i>Je <b>früher</b> wir <b>losfahren</b>, umso <b>weniger</b> Stau <b>gibt</b> es.</i><br>La primera parte es una subordinada (verbo al final); la segunda empieza por <i>desto</i> + comparativo (+ sustantivo si lo hay) y luego viene el verbo. <i>Desto</i> y <i>umso</i> significan lo mismo." },
        { type: "examples", title: "sowohl, weder, entweder", items: [
          { de: "Ich trinke <b>sowohl</b> Kaffee <b>als auch</b> Tee.", es: "Bebo tanto café como té." },
          { de: "<b>Sowohl</b> die Eltern <b>als auch</b> die Kinder waren begeistert.", es: "Tanto los padres como los niños estaban entusiasmados.", note: "Dos sujetos → verbo en plural." },
          { de: "Für die Stelle braucht man <b>sowohl</b> Erfahrung <b>als auch</b> gute Englischkenntnisse.", es: "Para el puesto se necesita tanto experiencia como buenos conocimientos de inglés." },
          { de: "Ich habe <b>weder</b> Zeit <b>noch</b> Lust.", es: "No tengo ni tiempo ni ganas.", note: "Sin nicht ni kein." },
          { de: "Er hat <b>weder</b> angerufen <b>noch</b> geschrieben.", es: "Ni llamó ni escribió." },
          { de: "<b>Weder</b> Anna <b>noch</b> Paul haben heute Zeit.", es: "Ni Anna ni Paul tienen tiempo hoy.", note: "Con dos sujetos se usa normalmente el plural." },
          { de: "<b>Entweder</b> du hilfst mir, <b>oder</b> ich mache es allein.", es: "O me ayudas o lo hago solo." },
          { de: "<b>Entweder</b> nehmen wir den Bus, <b>oder</b> wir gehen zu Fuß.", es: "O cogemos el autobús o vamos a pie.", note: "Entweder en posición 1 → inversión (nehmen wir)." }
        ] },
        { type: "examples", title: "nicht nur, zwar, je … desto", items: [
          { de: "Berlin ist <b>nicht nur</b> die Hauptstadt, <b>sondern auch</b> die größte Stadt Deutschlands.", es: "Berlín no solo es la capital, sino también la ciudad más grande de Alemania." },
          { de: "Sie spricht <b>nicht nur</b> Deutsch, <b>sondern</b> sie schreibt es <b>auch</b> perfekt.", es: "No solo habla alemán, sino que también lo escribe perfectamente." },
          { de: "Der Job ist <b>zwar</b> anstrengend, <b>aber</b> er macht mir Spaß.", es: "Es cierto que el trabajo es agotador, pero me divierte." },
          { de: "<b>Zwar</b> habe ich wenig Geld, <b>aber</b> ich bin zufrieden.", es: "Es verdad que tengo poco dinero, pero estoy contento.", note: "Zwar en posición 1 → inversión." },
          { de: "<b>Je</b> mehr ich lerne, <b>desto</b> mehr verstehe ich.", es: "Cuanto más aprendo, más entiendo." },
          { de: "<b>Je</b> älter man wird, <b>umso</b> wichtiger wird die Gesundheit.", es: "Cuanto más mayor se hace uno, más importante es la salud." },
          { de: "<b>Je</b> früher du kommst, <b>desto</b> besser.", es: "Cuanto antes vengas, mejor.", note: "En expresiones cortas la segunda parte puede ir sin verbo." },
          { de: "<b>Je</b> billiger die Flüge sind, <b>desto</b> mehr Leute reisen.", es: "Cuanto más baratos son los vuelos, más gente viaja." }
        ] },
        { type: "tip", title: "Comparativos frecuentes con je … desto", html: "<i>viel → <b>mehr</b>, wenig → <b>weniger</b>, gut → <b>besser</b>, gern → <b>lieber</b>, früh → <b>früher</b>, lang → <b>länger</b>, hoch → <b>höher</b>, alt → <b>älter</b>, groß → <b>größer</b></i>.<br>¡No olvides el <b>-er</b> del comparativo en las dos partes!" },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich habe weder keine Zeit noch kein Geld.</i> → ✅ <i>Ich habe weder Zeit noch Geld.</i> (en alemán no hay doble negación).<br>❌ <i>nicht nur … aber auch</i> → ✅ <i>nicht nur … <b>sondern</b> auch</i>.<br>❌ <i>Je mehr ich lerne, desto ich verstehe mehr.</i> → ✅ <i>…, desto mehr <b>verstehe ich</b>.</i> (comparativo + verbo + sujeto).<br>❌ <i>sowohl … und auch</i> (calco de «tanto… y también») → ✅ <i>sowohl … <b>als auch</b></i>." }
      ],
      vocab: [
        { de: "sowohl … als auch", es: "tanto… como" },
        { de: "weder … noch", es: "ni… ni" },
        { de: "entweder … oder", es: "o… o" },
        { de: "nicht nur … sondern auch", es: "no solo… sino también" },
        { de: "zwar … aber", es: "es cierto que… pero" },
        { de: "je … desto / umso", es: "cuanto más… más" },
        { de: "die Erfahrung, -en", es: "la experiencia" },
        { de: "die Kenntnisse (Pl.)", es: "los conocimientos" },
        { de: "anstrengend", es: "agotador, cansado" },
        { de: "zufrieden", es: "contento, satisfecho" },
        { de: "begeistert", es: "entusiasmado" },
        { de: "gemütlich", es: "acogedor, cómodo" },
        { de: "fleißig", es: "trabajador, aplicado" }
      ],
      exercises: [
        { type: "fill", q: "Ich spreche sowohl Spanisch ___ Englisch.", answers: ["als auch"], explain: "<i>sowohl</i> siempre va con <b>als auch</b> (tanto… como)." },
        { type: "fill", q: "Er hat weder Zeit ___ Geld.", answers: ["noch"], explain: "<i>weder</i> va con <b>noch</b>: ni tiempo ni dinero." },
        { type: "mc", q: "„___ kommst du jetzt mit, oder du bleibst hier.“", options: ["Entweder", "Weder", "Sowohl", "Zwar"], answer: 0, explain: "Dos alternativas excluyentes: <b>entweder … oder</b>. Aquí <i>entweder</i> ocupa la posición 1, por eso <i>kommst du</i>." },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Je mehr ich übe, desto besser spreche ich.", "Je mehr übe ich, desto besser ich spreche.", "Je mehr ich übe, desto ich spreche besser.", "Je ich mehr übe, desto besser spreche ich."], answer: 0, explain: "<i>Je</i> + comparativo + sujeto + verbo al final; <i>desto</i> + comparativo + verbo + sujeto." },
        { type: "fill", q: "Sie ist nicht nur nett, ___ auch sehr hilfsbereit.", answers: ["sondern"], explain: "<i>nicht nur</i> se completa con <b>sondern auch</b>, nunca con <i>aber auch</i>." },
        { type: "fill", q: "Das Hotel ist ___ teuer, aber das Frühstück ist fantastisch.", answers: ["zwar"], explain: "<b>zwar … aber</b>: se admite algo negativo (es caro) y luego se contrasta." },
        { type: "order", q: "Ordena: «Cuanto más tarde vienes, menos tiempo tenemos.»", words: ["Je", "später", "du", "kommst,", "desto", "weniger", "Zeit", "haben", "wir."], explain: "Primera parte: <i>je später du kommst</i> (verbo al final). Segunda: <i>desto weniger Zeit</i> + <b>haben wir</b>." },
        { type: "translate", q: "No bebo ni café ni té.", answers: ["Ich trinke weder Kaffee noch Tee."], explain: "<b>weder … noch</b> ya es negativo: no añadas <i>nicht</i> ni <i>kein</i>." },
        { type: "tf", q: "„Ich habe weder keine Zeit noch keine Lust.“ es una frase correcta.", answer: false, explain: "Falso. Con <i>weder … noch</i> no se usa otra negación: <i>Ich habe weder Zeit noch Lust.</i>" },
        { type: "match", q: "Une cada conector con su significado.", pairs: [
          ["sowohl … als auch", "tanto… como"],
          ["weder … noch", "ni… ni"],
          ["entweder … oder", "o… o"],
          ["nicht nur … sondern auch", "no solo… sino también"],
          ["zwar … aber", "es cierto que…, pero"],
          ["je … desto", "cuanto más…, más"]
        ] },
        { type: "fill", q: "Je ___ (schön) das Wetter ist, ___ mehr Leute gehen ins Schwimmbad.", blanks: [["schöner"], ["desto", "umso"]], explain: "Comparativo de <i>schön</i> = <b>schöner</b>; la segunda parte empieza por <b>desto</b> (o <i>umso</i>)." },
        { type: "order", q: "Ordena: «O vamos al cine o cocinamos en casa.»", words: ["Entweder", "gehen", "wir", "ins", "Kino,", "oder", "wir", "kochen", "zu", "Hause."], answers: ["Entweder wir gehen ins Kino, oder wir kochen zu Hause."], explain: "<i>Entweder</i> puede ir en posición 1 (<i>gehen wir</i>) o en posición 0 (<i>wir gehen</i>). <i>oder</i> es siempre posición 0." },
        { type: "translate", q: "La casa no solo es grande, sino también barata.", answers: ["Das Haus ist nicht nur groß, sondern auch billig.", "Das Haus ist nicht nur groß, sondern auch günstig."], explain: "<b>nicht nur … sondern auch</b>: <i>Das Haus ist nicht nur groß, sondern auch billig.</i>" },
        { type: "mc", q: "„Sowohl meine Mutter als auch mein Vater ___ Lehrer.“", options: ["sind", "ist", "bin", "seid"], answer: 0, explain: "Con <i>sowohl … als auch</i> hay dos sujetos → verbo en plural: <b>sind</b>." },
        { type: "translate", q: "Es cierto que el trabajo es duro, pero me gusta.", answers: ["Die Arbeit ist zwar hart, aber sie gefällt mir.", "Die Arbeit ist zwar anstrengend, aber sie gefällt mir.", "Zwar ist die Arbeit hart, aber sie gefällt mir.", "Zwar ist die Arbeit anstrengend, aber sie gefällt mir.", "Die Arbeit ist zwar hart, aber sie macht mir Spaß.", "Die Arbeit ist zwar anstrengend, aber sie macht mir Spaß.", "Die Arbeit ist zwar hart, aber ich mag sie."], explain: "<b>zwar … aber</b>: <i>Die Arbeit ist zwar hart, aber sie gefällt mir.</i> Si empiezas con <i>Zwar</i>, hay inversión: <i>Zwar ist die Arbeit …</i>" }
      ]
    },
    // ===================== GRAMMAR 3: KONNEKTOREN =====================
    {
      id: "b1-2-g03",
      section: "grammar",
      title: "Conectores concesivos, causales y consecutivos",
      summary: "obwohl vs. trotzdem, weil/da vs. deshalb/deswegen/daher, sodass, so … dass, falls y la gran tabla de posiciones de todos los conectores.",
      theory: [
        { type: "text", title: "Tres tipos de conectores", html: "En alemán, cada conector «decide» dónde va el verbo conjugado. Hay tres grupos:<br><b>1. Posición 0</b> (conjunciones coordinantes): no ocupan ninguna posición; después viene una frase normal (sujeto + verbo). Son <i>und, aber, oder, denn, sondern</i>. Truco: <b>ADUSO</b> = <b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der.<br><b>2. Posición 1</b> (adverbios conectores): ocupan la posición 1, así que el verbo va justo después y el sujeto detrás (<b>inversión</b>): <i>deshalb, deswegen, daher, darum, trotzdem, dann, außerdem, sonst…</i><br><b>3. Verbo al final</b> (subjunciones): introducen una oración subordinada y mandan el verbo conjugado al final: <i>weil, da, obwohl, dass, wenn, falls, sodass, damit…</i>" },
        { type: "table", title: "Los tres modelos con el mismo contenido", headers: ["Tipo", "Esquema", "Ejemplo"], rows: [
          ["Posición 0", "conector + sujeto + verbo …", "Ich bleibe zu Hause, denn ich bin krank."],
          ["Posición 1", "conector + verbo + sujeto …", "Ich bin krank, deshalb bleibe ich zu Hause."],
          ["Verbo al final", "conector + sujeto + … + verbo", "Ich bleibe zu Hause, weil ich krank bin."]
        ] },
        { type: "text", title: "Causa y consecuencia: weil / da / denn frente a deshalb / deswegen / daher", html: "Para la <b>causa</b> (¿por qué?) tienes <b>weil</b> y <b>da</b> (verbo al final) o <b>denn</b> (posición 0). <i>Da</i> se usa sobre todo al principio de la frase y cuando la causa ya es conocida (como el «como» causal español): <i><b>Da</b> es regnet, nehmen wir den Bus.</i> (Como llueve, cogemos el autobús.) <i>Denn</i> nunca puede ir al principio de la oración completa.<br><br>Para la <b>consecuencia</b> (¿qué pasa por eso?) tienes <b>deshalb, deswegen, daher, darum</b> (posición 1). Los cuatro significan «por eso, por lo tanto»: <i>Es regnet, <b>deshalb nehmen wir</b> den Bus.</i>" },
        { type: "text", title: "Concesión: obwohl frente a trotzdem", html: "Ambos expresan que algo pasa <i>a pesar de</i> otra cosa, pero se construyen al revés:<br><b>obwohl</b> (= aunque) introduce el <b>obstáculo</b> y lleva el verbo al final: <i><b>Obwohl</b> ich müde <b>bin</b>, gehe ich zum Sport.</i><br><b>trotzdem</b> (= aun así, sin embargo) está en la frase del <b>resultado</b>, en posición 1: <i>Ich bin müde. <b>Trotzdem gehe</b> ich zum Sport.</i><br>También puede ir en el centro de la frase: <i>Ich bin müde, aber ich gehe <b>trotzdem</b> zum Sport.</i> Un sinónimo más formal es <i>dennoch</i>." },
        { type: "text", title: "sodass, so … dass y falls", html: "<b>sodass</b> (también se escribe <i>so dass</i>) introduce una <b>consecuencia</b> con verbo al final: <i>Es hat stark geschneit, <b>sodass</b> die Schule geschlossen <b>war</b>.</i> (…, de modo que el colegio estaba cerrado.)<br><b>so + adjetivo … dass</b> intensifica (tan… que…): <i>Der Film war <b>so</b> spannend, <b>dass</b> ich nicht schlafen <b>konnte</b>.</i><br><b>falls</b> = «en caso de que, si». Es como <i>wenn</i>, pero subraya que es solo una posibilidad: <i><b>Falls</b> du Hilfe <b>brauchst</b>, ruf mich an.</i> Atención: en español «en caso de que» va con subjuntivo; en alemán, con indicativo." },
        { type: "table", title: "Tabla resumen: todos los conectores según la posición del verbo", headers: ["Significado", "Posición 0", "Posición 1 (inversión)", "Verbo al final"], rows: [
          ["Adición", "und", "außerdem, auch, zudem", "—"],
          ["Oposición / contraste", "aber, sondern", "jedoch, dagegen", "während (= mientras que)"],
          ["Alternativa", "oder", "sonst (= si no)", "—"],
          ["Causa", "denn", "nämlich (solo en el centro)", "weil, da"],
          ["Consecuencia", "—", "deshalb, deswegen, daher, darum, also", "sodass, so … dass"],
          ["Concesión", "aber", "trotzdem, dennoch", "obwohl"],
          ["Condición", "—", "dann (Wenn …, dann …)", "wenn, falls"],
          ["Finalidad", "—", "dafür", "damit (y um … zu + infinitivo)"],
          ["Tiempo", "—", "dann, danach, vorher, inzwischen", "als, wenn, während, bevor, nachdem, seit, bis, sobald"],
          ["Modo / medio", "—", "so", "indem, ohne dass"],
          ["Información / pregunta indirecta", "—", "—", "dass, ob, wer, wann, wie, warum…"],
          ["Conectores dobles", "oder, sondern (auch), entweder (o pos. 1)", "weder, noch, zwar, desto / umso", "je (primera parte)"]
        ], note: "<i>nämlich</i> nunca va en posición 1: <i>Ich bleibe zu Hause, ich bin <b>nämlich</b> krank.</i> <i>aber</i> puede ir en posición 0 o en el centro de la frase: <i>Ich aber bleibe hier.</i>" },
        { type: "text", title: "Subordinada delante: «verbo, coma, verbo»", html: "Si la subordinada va primero, ocupa la posición 1 de toda la oración. Por eso la oración principal empieza directamente por el verbo conjugado:<br><i>Weil ich krank <b>bin</b>, <b>bleibe</b> ich zu Hause.</i><br><i>Obwohl es <b>regnet</b>, <b>gehen</b> wir spazieren.</i><br><i>Falls du Zeit <b>hast</b>, <b>komm</b> doch vorbei!</i><br>Fíjate en el patrón: <b>verbo , verbo</b>. Es una de las reglas más importantes para aprobar la parte escrita del examen." },
        { type: "examples", title: "Causa y consecuencia", items: [
          { de: "Ich gehe heute nicht zur Arbeit, <b>weil</b> ich Fieber <b>habe</b>.", es: "Hoy no voy a trabajar porque tengo fiebre." },
          { de: "<b>Da</b> der Zug Verspätung <b>hatte</b>, <b>kamen</b> wir zu spät.", es: "Como el tren llevaba retraso, llegamos tarde." },
          { de: "Ich lerne Deutsch, <b>denn ich möchte</b> in Wien studieren.", es: "Aprendo alemán, pues quiero estudiar en Viena.", note: "denn: posición 0, orden normal." },
          { de: "Ich habe Fieber, <b>deshalb gehe</b> ich heute nicht zur Arbeit.", es: "Tengo fiebre, por eso hoy no voy a trabajar." },
          { de: "Die Mieten sind sehr hoch. <b>Deswegen wohnen</b> viele Studenten in WGs.", es: "Los alquileres son muy altos. Por eso muchos estudiantes viven en pisos compartidos." },
          { de: "Das Produkt war kaputt, <b>daher habe</b> ich es zurückgeschickt.", es: "El producto estaba roto, por lo tanto lo devolví." },
          { de: "Es hat die ganze Nacht geregnet, <b>sodass</b> die Straßen nass <b>waren</b>.", es: "Llovió toda la noche, de modo que las calles estaban mojadas." },
          { de: "Er war <b>so</b> müde, <b>dass</b> er im Kino <b>eingeschlafen ist</b>.", es: "Estaba tan cansado que se durmió en el cine." }
        ] },
        { type: "examples", title: "Concesión, condición y contraste", items: [
          { de: "<b>Obwohl</b> es kalt <b>war</b>, sind wir schwimmen gegangen.", es: "Aunque hacía frío, fuimos a nadar." },
          { de: "Es war kalt. <b>Trotzdem sind</b> wir schwimmen gegangen.", es: "Hacía frío. Aun así, fuimos a nadar." },
          { de: "Sie hat viel gelernt, aber sie hat die Prüfung <b>trotzdem</b> nicht bestanden.", es: "Estudió mucho, pero aun así no aprobó el examen.", note: "trotzdem también puede ir en el centro de la frase." },
          { de: "Ich kaufe das Handy, <b>obwohl</b> es sehr teuer <b>ist</b>.", es: "Me compro el móvil aunque es muy caro." },
          { de: "<b>Falls</b> es morgen <b>regnet</b>, bleiben wir zu Hause.", es: "En caso de que llueva mañana, nos quedamos en casa.", note: "En alemán, indicativo (regnet)." },
          { de: "Nimm einen Schirm mit, <b>falls</b> es <b>regnet</b>.", es: "Llévate un paraguas por si llueve." },
          { de: "Beeil dich, <b>sonst verpassen</b> wir den Bus!", es: "¡Date prisa, si no, perdemos el autobús!" },
          { de: "Er spricht gut Deutsch, <b>während</b> seine Frau nur Englisch <b>spricht</b>.", es: "Él habla bien alemán, mientras que su mujer solo habla inglés.", note: "während = mientras que (contraste)." }
        ] },
        { type: "tip", title: "Transforma las frases", html: "Practica cambiar de conector manteniendo el significado:<br><i>weil</i> ⇄ <i>deshalb</i>: <i>Ich bleibe zu Hause, weil ich krank bin.</i> = <i>Ich bin krank, deshalb bleibe ich zu Hause.</i><br><i>obwohl</i> ⇄ <i>trotzdem</i>: <i>Obwohl ich krank bin, arbeite ich.</i> = <i>Ich bin krank. Trotzdem arbeite ich.</i><br>¡Cuidado! <i>weil/obwohl</i> van delante de la <b>causa / el obstáculo</b>; <i>deshalb/trotzdem</i> van delante del <b>resultado</b>." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich bin müde, deshalb ich gehe ins Bett.</i> → ✅ <i>deshalb <b>gehe ich</b> ins Bett</i> (posición 1: inversión).<br>❌ <i>Trotzdem es regnet, gehen wir spazieren.</i> (calco de «aunque») → ✅ <i><b>Obwohl</b> es regnet, gehen wir spazieren.</i><br>❌ <i>…, denn ich keine Zeit habe.</i> → ✅ <i>…, denn <b>ich habe</b> keine Zeit.</i> (<i>denn</i> no manda el verbo al final).<br>❌ <i>Weil ich krank bin, ich bleibe zu Hause.</i> → ✅ <i>Weil ich krank bin, <b>bleibe ich</b> zu Hause.</i>" }
      ],
      vocab: [
        { de: "obwohl", es: "aunque" },
        { de: "trotzdem / dennoch", es: "aun así, sin embargo" },
        { de: "deshalb / deswegen / daher / darum", es: "por eso, por lo tanto" },
        { de: "da", es: "como, ya que" },
        { de: "falls", es: "en caso de que, por si" },
        { de: "sodass", es: "de modo que" },
        { de: "sonst", es: "si no, de lo contrario" },
        { de: "die Verspätung, -en", es: "el retraso" },
        { de: "das Fieber", es: "la fiebre" },
        { de: "die Miete, -n", es: "el alquiler" },
        { de: "die WG (Wohngemeinschaft), -s", es: "el piso compartido" },
        { de: "bestehen (eine Prüfung)", es: "aprobar (un examen)" },
        { de: "verpassen", es: "perder (un tren, una oportunidad)" },
        { de: "sich beeilen", es: "darse prisa" }
      ],
      exercises: [
        { type: "mc", q: "„Ich bin krank, ___ bleibe ich zu Hause.“", options: ["deshalb", "weil", "denn", "obwohl"], answer: 0, explain: "Después del hueco viene el verbo (<i>bleibe ich</i>): necesitas un conector de posición 1 con sentido de consecuencia → <b>deshalb</b>." },
        { type: "mc", q: "„___ es regnet, gehen wir spazieren.“", options: ["Obwohl", "Trotzdem", "Deshalb", "Denn"], answer: 0, explain: "El verbo de la primera parte va al final (<i>regnet</i>) y el sentido es «aunque» → <b>Obwohl</b>." },
        { type: "fill", q: "Ich lerne viel, ___ ich die Prüfung bestehen möchte.", answers: ["weil", "da"], explain: "El verbo va al final (<i>möchte</i>) y expresa causa → <b>weil</b> (o <i>da</i>)." },
        { type: "fill", q: "Ich hatte keine Zeit. ___ habe ich dich nicht angerufen.", answers: ["Deshalb", "Deswegen", "Daher", "Darum"], explain: "Consecuencia con inversión (<i>habe ich</i>) → <b>Deshalb / Deswegen / Daher / Darum</b>." },
        { type: "fill", q: "Er war sehr müde. ___ hat er bis Mitternacht gearbeitet.", answers: ["Trotzdem", "Dennoch"], explain: "Resultado inesperado a pesar del cansancio, con inversión → <b>Trotzdem</b>." },
        { type: "order", q: "Ordena: «Aunque está cansado, va al gimnasio.»", words: ["Obwohl", "er", "müde", "ist,", "geht", "er", "ins", "Fitnessstudio."], answers: ["Er geht ins Fitnessstudio, obwohl er müde ist."], explain: "Subordinada con <i>obwohl</i> (verbo al final) + principal que empieza por el verbo: <b>ist, geht</b>." },
        { type: "order", q: "Ordena: «Llueve, por eso cogemos el autobús.»", words: ["Es", "regnet,", "deshalb", "nehmen", "wir", "den", "Bus."], explain: "<i>deshalb</i> ocupa la posición 1 → <b>nehmen wir</b>." },
        { type: "translate", q: "Llévate un paraguas por si llueve.", answers: ["Nimm einen Schirm mit, falls es regnet.", "Nimm einen Regenschirm mit, falls es regnet.", "Nehmen Sie einen Schirm mit, falls es regnet.", "Nehmen Sie einen Regenschirm mit, falls es regnet.", "Nimm einen Schirm mit, wenn es regnet.", "Nimm einen Regenschirm mit, wenn es regnet."], explain: "«Por si / en caso de que» = <b>falls</b> + indicativo con el verbo al final: <i>falls es regnet</i>." },
        { type: "tf", q: "Después de „denn“ el verbo conjugado va al final de la frase.", answer: false, explain: "Falso. <i>denn</i> es de posición 0: <i>…, denn ich habe keine Zeit.</i> Los que mandan el verbo al final son <i>weil</i> y <i>da</i>." },
        { type: "match", q: "Une cada conector con su significado.", pairs: [
          ["obwohl", "aunque"],
          ["trotzdem", "aun así"],
          ["deshalb", "por eso"],
          ["falls", "en caso de que"],
          ["sodass", "de modo que"],
          ["sonst", "si no, de lo contrario"]
        ] },
        { type: "mc", q: "¿Qué frase es correcta?", options: ["Weil ich keine Zeit habe, komme ich nicht.", "Weil ich habe keine Zeit, komme ich nicht.", "Weil ich keine Zeit habe, ich komme nicht.", "Ich komme nicht, weil habe ich keine Zeit."], answer: 0, explain: "<i>weil</i> → verbo al final (<i>habe</i>); como la subordinada va primero, la principal empieza por el verbo: <b>habe, komme</b>." },
        { type: "fill", q: "Der Kaffee war so heiß, ___ ich ihn nicht trinken konnte.", answers: ["dass"], explain: "<b>so</b> + adjetivo … <b>dass</b> = tan… que." },
        { type: "fill", q: "Es hat stark geschneit, ___ die Schule geschlossen ___.", blanks: [["sodass", "so dass"], ["war", "wurde", "blieb"]], explain: "<b>sodass</b> introduce la consecuencia y manda el verbo conjugado al final: <i>…, sodass die Schule geschlossen war.</i>" },
        { type: "translate", q: "Aunque hace frío, vamos a la playa.", answers: ["Obwohl es kalt ist, gehen wir an den Strand.", "Obwohl es kalt ist, fahren wir an den Strand.", "Obwohl es kalt ist, gehen wir zum Strand.", "Obwohl es kalt ist, fahren wir zum Strand.", "Wir gehen an den Strand, obwohl es kalt ist.", "Wir fahren an den Strand, obwohl es kalt ist.", "Wir gehen zum Strand, obwohl es kalt ist.", "Wir fahren zum Strand, obwohl es kalt ist."], explain: "<b>Obwohl</b> + verbo al final; luego la principal empieza por el verbo: <i>Obwohl es kalt ist, gehen wir …</i>" },
        { type: "mc", q: "¿Qué frase significa lo mismo que „Ich gehe nicht zur Party, denn ich muss arbeiten.“?", options: ["Ich muss arbeiten, deshalb gehe ich nicht zur Party.", "Ich muss arbeiten, trotzdem gehe ich nicht zur Party.", "Obwohl ich arbeiten muss, gehe ich nicht zur Party.", "Ich muss arbeiten, sodass ich zur Party gehe."], answer: 0, explain: "<i>denn</i> da la causa; <b>deshalb</b> presenta la consecuencia de esa misma causa. <i>trotzdem/obwohl</i> expresan lo contrario (concesión)." }
      ]
    },
    // ===================== GRAMMAR 4: KONJUNKTIV II VERGANGENHEIT =====================
    {
      id: "b1-2-g04",
      section: "grammar",
      title: "Konjunktiv II del pasado",
      summary: "hätte/wäre + participio: condiciones irreales en el pasado, reproches, arrepentimientos y deseos con modales (hätte machen sollen).",
      theory: [
        { type: "text", title: "Hablar de lo que no pasó", html: "Con el Konjunktiv II de presente (<i>ich hätte, ich wäre, ich würde gehen</i>) hablas de situaciones irreales <i>ahora</i>. Para situaciones irreales en el <b>pasado</b> –cosas que <i>no</i> ocurrieron– usas el <b>Konjunktiv II del pasado</b>.<br>En español corresponde a «habría / hubiera + participio»:<br><i>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich nicht <b>gekommen</b>.</i> = Si lo hubiera sabido, no habría venido.<br>Sirve para condiciones imposibles, reproches (<i>¡Me lo tendrías que haber dicho!</i>), arrepentimientos y deseos que ya no se pueden cumplir." },
        { type: "text", title: "Formación: el Perfekt con otro auxiliar", html: "Es muy fácil: toma el <b>Perfekt</b> y cambia el auxiliar por su forma de Konjunktiv II:<br><i>Ich <b>habe</b> gelernt</i> → <i>Ich <b>hätte</b> gelernt</i> (habría aprendido / hubiera aprendido)<br><i>Ich <b>bin</b> gefahren</i> → <i>Ich <b>wäre</b> gefahren</i> (habría ido / hubiera ido)<br>Los verbos que forman el Perfekt con <i>sein</i> (movimiento, cambio de estado, <i>bleiben, passieren, sein</i>) usan <b>wäre</b>; todos los demás, <b>hätte</b>. El participio va al final, como siempre." },
        { type: "table", title: "Conjugación", headers: ["Persona", "con haben → hätte", "con sein → wäre"], rows: [
          ["ich", "hätte gemacht", "wäre gekommen"],
          ["du", "hättest gemacht", "wär(e)st gekommen"],
          ["er / sie / es", "hätte gemacht", "wäre gekommen"],
          ["wir", "hätten gemacht", "wären gekommen"],
          ["ihr", "hättet gemacht", "wär(e)t gekommen"],
          ["sie / Sie", "hätten gemacht", "wären gekommen"]
        ] },
        { type: "table", title: "Realidad → irreal presente → irreal pasado", headers: ["Verbo", "Realidad", "Irreal presente", "Irreal pasado"], rows: [
          ["haben", "Ich habe keine Zeit.", "Wenn ich Zeit hätte, …", "Wenn ich Zeit gehabt hätte, …"],
          ["sein", "Es ist kalt.", "Wenn es nicht so kalt wäre, …", "Wenn es nicht so kalt gewesen wäre, …"],
          ["mitfahren", "Ich fahre nicht mit.", "Ich würde mitfahren.", "Ich wäre mitgefahren."],
          ["helfen", "Er hilft mir nicht.", "Er würde mir helfen.", "Er hätte mir geholfen."],
          ["können", "Ich kann nicht kommen.", "Ich könnte kommen.", "Ich hätte kommen können."]
        ] },
        { type: "text", title: "Frases condicionales irreales en el pasado", html: "Estructura: <b>Wenn</b> + … + participio + <b>hätte/wäre</b> (al final), <b>hätte/wäre</b> + sujeto + … + participio.<br><i>Wenn du früher <b>aufgestanden wärst</b>, <b>hättest</b> du den Zug nicht <b>verpasst</b>.</i><br>Se puede combinar con el presente si la consecuencia es actual: <i>Wenn ich damals Medizin <b>studiert hätte</b>, <b>wäre</b> ich jetzt Ärztin.</i><br>En textos escritos verás a veces la condición sin <i>wenn</i>, con el verbo al principio: <i><b>Hätte</b> ich das gewusst, wäre ich zu Hause geblieben.</i>" },
        { type: "text", title: "Con verbos modales: el doble infinitivo", html: "Con modales, el Konjunktiv II pasado se forma con <b>hätte + infinitivo + infinitivo del modal</b> (¡nunca el participio del modal!):<br><i>Ich <b>hätte</b> mehr <b>lernen sollen</b>.</i> = Debería haber estudiado más.<br><i>Du <b>hättest</b> mich <b>anrufen können</b>.</i> = Podrías haberme llamado.<br><i>Wir <b>hätten</b> nicht so spät <b>kommen dürfen</b>.</i> = No deberíamos haber llegado tan tarde.<br>Siempre con <b>hätte</b>, aunque el verbo principal forme el Perfekt con <i>sein</i>: <i>Ich <b>hätte</b> früher <b>gehen</b> sollen.</i>" },
        { type: "text", title: "Usos: reproches, arrepentimientos, deseos y «casi»", html: "<b>Reproches</b> (Vorwürfe): <i>Du hättest mir das früher sagen sollen!</i> (¡Me lo tendrías que haber dicho antes!)<br><b>Arrepentimientos</b>: <i>Ich hätte nicht so viel Geld ausgeben sollen.</i> (No debería haber gastado tanto dinero.)<br><b>Deseos irreales</b> con <i>doch, nur, bloß</i>: <i>Wenn ich doch nur mehr Zeit gehabt hätte!</i> / <i>Hätte ich bloß nichts gesagt!</i> (¡Ojalá no hubiera dicho nada!)<br><b>«Casi»</b> con <i>fast / beinahe</i>: <i>Ich wäre fast hingefallen.</i> (Casi me caigo.)<br><b>Consejo sobre el pasado</b>: <i>An deiner Stelle hätte ich das nicht gemacht.</i> (Yo en tu lugar no lo habría hecho.)" },
        { type: "examples", title: "Condiciones irreales en el pasado", items: [
          { de: "Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich nicht <b>gekommen</b>.", es: "Si lo hubiera sabido, no habría venido." },
          { de: "Wenn du mich <b>gefragt hättest</b>, <b>hätte</b> ich dir <b>geholfen</b>.", es: "Si me hubieras preguntado, te habría ayudado." },
          { de: "Wenn wir früher <b>losgefahren wären</b>, <b>hätten</b> wir den Zug nicht <b>verpasst</b>.", es: "Si hubiéramos salido antes, no habríamos perdido el tren." },
          { de: "Wenn es nicht <b>geregnet hätte</b>, <b>wären</b> wir an den See <b>gefahren</b>.", es: "Si no hubiera llovido, habríamos ido al lago." },
          { de: "Ohne deine Hilfe <b>hätte</b> ich es nicht <b>geschafft</b>.", es: "Sin tu ayuda no lo habría conseguido." },
          { de: "An deiner Stelle <b>wäre</b> ich zum Arzt <b>gegangen</b>.", es: "En tu lugar, yo habría ido al médico." },
          { de: "Wenn ich damals Deutsch <b>gelernt hätte</b>, <b>hätte</b> ich jetzt bessere Chancen.", es: "Si entonces hubiera aprendido alemán, ahora tendría mejores oportunidades.", note: "Condición en el pasado → consecuencia en el presente." },
          { de: "<b>Hätte</b> ich das <b>gewusst</b>, <b>hätte</b> ich anders <b>reagiert</b>.", es: "De haberlo sabido, habría reaccionado de otra manera.", note: "Condición sin wenn: el verbo va al principio." }
        ] },
        { type: "examples", title: "Modales, reproches y arrepentimientos", items: [
          { de: "Ich <b>hätte</b> mehr <b>lernen sollen</b>.", es: "Debería haber estudiado más." },
          { de: "Du <b>hättest</b> mich <b>anrufen können</b>!", es: "¡Podrías haberme llamado!" },
          { de: "Ihr <b>hättet</b> nicht so laut <b>sein dürfen</b>.", es: "No deberíais haber hecho tanto ruido." },
          { de: "Wir <b>hätten</b> früher <b>losfahren müssen</b>.", es: "Tendríamos que haber salido antes." },
          { de: "Sie <b>hätte</b> die Stelle <b>bekommen können</b>, aber sie wollte nicht.", es: "Podría haber conseguido el puesto, pero no quiso." },
          { de: "Wenn ich doch nur nicht so viel <b>gegessen hätte</b>!", es: "¡Ojalá no hubiera comido tanto!" },
          { de: "<b>Hätte</b> ich bloß den Schlüssel nicht <b>vergessen</b>!", es: "¡Ojalá no me hubiera olvidado la llave!" },
          { de: "Ich <b>wäre</b> fast <b>hingefallen</b>.", es: "Casi me caigo.", note: "fast / beinahe + Konjunktiv II pasado = «casi»." }
        ] },
        { type: "tip", title: "«Habría» y «hubiera»: una sola forma", html: "En español distinguimos «si lo <u>hubiera</u> sabido, lo <u>habría</u> hecho». En alemán ambas partes usan la misma forma: <i>Wenn ich es gewusst <b>hätte</b>, <b>hätte</b> ich es gemacht.</i> Solo tienes que elegir entre <b>hätte</b> y <b>wäre</b> según el verbo, igual que en el Perfekt (<i>ich habe gemacht → hätte gemacht; ich bin gegangen → wäre gegangen</i>)." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich hätte mehr lernen gesollt.</i> → ✅ <i>Ich hätte mehr lernen <b>sollen</b>.</i> (doble infinitivo).<br>❌ <i>Wenn ich Zeit gehabt hätte, ich wäre gekommen.</i> → ✅ <i>…, <b>wäre ich</b> gekommen.</i><br>❌ <i>Wenn ich das gewusst hätte, würde ich nicht kommen.</i> (mezcla de tiempos) → ✅ <i>…, <b>wäre</b> ich nicht <b>gekommen</b>.</i><br>❌ <i>Ich hätte gegangen.</i> → ✅ <i>Ich <b>wäre</b> gegangen.</i> (<i>gehen</i> forma el Perfekt con <i>sein</i>).<br>❌ <i>Wenn ich das wüsste…</i> para hablar del pasado → ✅ <i>Wenn ich das <b>gewusst hätte</b>…</i>" }
      ],
      vocab: [
        { de: "verpassen", es: "perder (un tren, una ocasión)" },
        { de: "schaffen", es: "conseguir, lograr" },
        { de: "losfahren (ist losgefahren)", es: "salir, ponerse en marcha" },
        { de: "ausgeben (Geld)", es: "gastar (dinero)" },
        { de: "hinfallen (ist hingefallen)", es: "caerse" },
        { de: "bereuen", es: "arrepentirse de" },
        { de: "der Vorwurf, ¨-e", es: "el reproche" },
        { de: "die Chance, -n", es: "la oportunidad" },
        { de: "damals", es: "entonces, en aquella época" },
        { de: "an deiner Stelle", es: "en tu lugar" },
        { de: "die Stelle, -n", es: "el puesto de trabajo" },
        { de: "fast / beinahe", es: "casi" },
        { de: "Bescheid sagen", es: "avisar" }
      ],
      exercises: [
        { type: "mc", q: "„Wenn ich das gewusst ___, wäre ich gekommen.“", options: ["hätte", "wäre", "würde", "habe"], answer: 0, explain: "<i>wissen</i> forma el Perfekt con <i>haben</i> → <b>hätte</b> gewusst." },
        { type: "mc", q: "„Wenn du früher aufgestanden ___, hättest du den Bus erreicht.“", options: ["wärst", "hättest", "würdest", "bist"], answer: 0, explain: "<i>aufstehen</i> forma el Perfekt con <i>sein</i> (ich bin aufgestanden) → <b>wärst</b> aufgestanden." },
        { type: "fill", q: "Ich ___ dir geholfen, aber du hast mich nicht gefragt.", answers: ["hätte"], explain: "<i>helfen</i> → Perfekt con <i>haben</i> → <b>hätte</b> geholfen (te habría ayudado)." },
        { type: "fill", q: "Wir ___ gern mitgefahren, aber wir hatten keine Zeit.", answers: ["wären"], explain: "<i>mitfahren</i> → Perfekt con <i>sein</i> → <b>wären</b> mitgefahren." },
        { type: "fill", q: "Du hättest mich anrufen ___! (poder)", answers: ["können"], explain: "Modal en Konjunktiv II pasado: <i>hätte</i> + infinitivo + infinitivo del modal → <b>können</b> (no <i>gekonnt</i>)." },
        { type: "order", q: "Ordena: «Debería haber estudiado más.»", words: ["Ich", "hätte", "mehr", "lernen", "sollen."], explain: "<b>hätte</b> en posición 2 y al final el doble infinitivo <b>lernen sollen</b>." },
        { type: "order", q: "Ordena: «Si hubiera tenido tiempo, habría venido.»", words: ["Wenn", "ich", "Zeit", "gehabt", "hätte,", "wäre", "ich", "gekommen."], answers: ["Ich wäre gekommen, wenn ich Zeit gehabt hätte."], explain: "En la subordinada: participio + <i>hätte</i> al final. La principal empieza por el verbo: <b>hätte, wäre</b>." },
        { type: "translate", q: "Si lo hubiera sabido, no habría venido.", answers: ["Wenn ich das gewusst hätte, wäre ich nicht gekommen.", "Wenn ich es gewusst hätte, wäre ich nicht gekommen.", "Hätte ich das gewusst, wäre ich nicht gekommen.", "Hätte ich es gewusst, wäre ich nicht gekommen.", "Ich wäre nicht gekommen, wenn ich das gewusst hätte.", "Ich wäre nicht gekommen, wenn ich es gewusst hätte."], explain: "<i>gewusst hätte</i> (wissen → haben) y <i>wäre gekommen</i> (kommen → sein)." },
        { type: "tf", q: "„Ich hätte früher gehen sollen“ es correcto aunque «gehen» forme el Perfekt con «sein».", answer: true, explain: "Verdadero. Con modales el auxiliar es siempre <b>hätte</b>, porque el que manda es el modal: <i>Ich hätte früher gehen sollen.</i>" },
        { type: "match", q: "Une cada frase alemana con su traducción.", pairs: [
          ["Ich hätte es gemacht.", "Lo habría hecho."],
          ["Ich wäre gegangen.", "Me habría ido."],
          ["Ich hätte gehen sollen.", "Debería haberme ido."],
          ["Ich hätte gehen können.", "Podría haberme ido."],
          ["Ich wäre fast gegangen.", "Casi me voy."],
          ["Wäre ich bloß gegangen!", "¡Ojalá me hubiera ido!"]
        ] },
        { type: "mc", q: "Tu amigo no te avisó de que la fiesta se había cancelado. ¿Qué le reprochas?", options: ["Du hättest mir Bescheid sagen sollen!", "Du würdest mir Bescheid sagen!", "Du hast mir Bescheid sagen sollen!", "Du hättest mir Bescheid gesagt sollen!"], answer: 0, explain: "Reproche sobre el pasado: <b>hättest</b> + infinitivo + <b>sollen</b>." },
        { type: "fill", q: "Wenn es nicht ___ (regnen) hätte, ___ wir gewandert.", blanks: [["geregnet"], ["wären"]], explain: "<i>regnen</i> → participio <b>geregnet</b> + hätte. <i>wandern</i> forma el Perfekt con <i>sein</i> → <b>wären</b> gewandert." },
        { type: "translate", q: "Tendríamos que haber salido antes.", answers: ["Wir hätten früher losfahren müssen.", "Wir hätten früher losgehen müssen.", "Wir hätten früher gehen müssen.", "Wir hätten früher fahren müssen.", "Wir hätten eher losfahren müssen.", "Wir hätten früher aufbrechen müssen."], explain: "<b>hätten</b> + infinitivo + <b>müssen</b>: <i>Wir hätten früher losfahren müssen.</i>" },
        { type: "mc", q: "¿Qué frase expresa un arrepentimiento?", options: ["Ich hätte nicht so viel Geld ausgeben sollen.", "Ich gebe nicht so viel Geld aus.", "Ich würde gern mehr Geld haben.", "Ich habe nicht so viel Geld ausgegeben."], answer: 0, explain: "«No debería haber gastado tanto dinero»: Konjunktiv II pasado con <i>sollen</i> = arrepentimiento." },
        { type: "tf", q: "„Wenn ich das gewusst hätte …“ significa «Si lo supiera…».", answer: false, explain: "Falso. Significa «Si lo hubiera sabido…» (pasado). «Si lo supiera» = <i>Wenn ich das wüsste</i> (presente)." }
      ]
    },
    // ===================== GRAMMAR 5: N-DEKLINATION =====================
    {
      id: "b1-2-g05",
      section: "grammar",
      title: "La n-Deklination y los adjetivos sustantivados",
      summary: "der Junge → den Jungen, der Student → dem Studenten, des Namens; der Deutsche / ein Deutscher, die Angestellte, etwas Neues.",
      theory: [
        { type: "text", title: "¿Qué es la n-Deklination?", html: "Hay un grupo de sustantivos <b>masculinos</b> que añaden <b>-n</b> o <b>-en</b> en <b>todos los casos menos en el nominativo singular</b>: <i>der Junge</i> → <i>den Junge<b>n</b>, dem Junge<b>n</b>, des Junge<b>n</b></i>. En plural también terminan en -(e)n.<br>Se llama «declinación débil» o <b>n-Deklination</b>. En español no existe nada parecido, por eso es fácil olvidarlo… pero un examinador lo nota enseguida: <i>Ich frage den Student</i> ❌ suena tan mal como «yo pregunto a el estudiante»." },
        { type: "table", title: "Declinación", headers: ["Caso", "der Junge", "der Student", "der Mensch", "der Name"], rows: [
          ["Nominativo", "der Junge", "der Student", "der Mensch", "der Name"],
          ["Acusativo", "den Jungen", "den Studenten", "den Menschen", "den Namen"],
          ["Dativo", "dem Jungen", "dem Studenten", "dem Menschen", "dem Namen"],
          ["Genitivo", "des Jungen", "des Studenten", "des Menschen", "des Namens"],
          ["Plural (nom.)", "die Jungen", "die Studenten", "die Menschen", "die Namen"]
        ], note: "Ojo: <i>der Herr</i> → <i>den Herr<b>n</b>, dem Herrn, des Herrn</i>, pero en plural <i>die Herr<b>en</b></i>." },
        { type: "text", title: "¿Qué sustantivos son?", html: "<b>1. Masculinos en -e</b> que son personas o animales: <i>der Junge, der Kollege, der Kunde, der Neffe, der Experte, der Zeuge, der Löwe, der Affe, der Hase</i> y muchas nacionalidades: <i>der Franzose, der Russe, der Türke, der Grieche, der Pole, der Schwede</i>.<br><b>2. Masculinos de origen extranjero</b> en <b>-ent, -ant, -ist, -at, -oge, -graf</b>: <i>der Student, der Präsident, der Patient, der Praktikant, der Elefant, der Polizist, der Journalist, der Tourist, der Kandidat, der Soldat, der Biologe, der Psychologe, der Fotograf</i>.<br><b>3. Algunos más</b> que hay que memorizar: <i>der Mensch, der Herr, der Nachbar, der Bauer, der Held, der Bär, der Prinz</i>.<br><b>4. Con genitivo en -ns</b>: <i>der Name (des Namens), der Gedanke, der Buchstabe, der Glaube, der Wille</i>. Y un neutro especial: <i>das Herz, des Herzens, dem Herzen</i>." },
        { type: "text", title: "Adjetivos y participios sustantivados", html: "Muchos adjetivos y participios se usan como sustantivos para personas: <i>deutsch → <b>der Deutsche</b></i> (el alemán), <i>bekannt → <b>die Bekannte</b></i> (la conocida), <i>angestellt → <b>der Angestellte</b></i> (el empleado). Se escriben con mayúscula, pero <b>se declinan como adjetivos</b>: la terminación depende del artículo (o de que no haya artículo).<br><i><b>der</b> Deutsch<b>e</b></i> pero <i><b>ein</b> Deutsch<b>er</b></i>; <i><b>die</b> Deutsch<b>en</b></i> pero, sin artículo, <i>Deutsch<b>e</b></i>.<br>Otros muy frecuentes: <i>der/die Erwachsene, Verwandte, Jugendliche, Kranke, Arbeitslose, Reisende, Vorsitzende, Selbstständige, Verletzte</i>. Caso especial: <i>der Beamte, ein Beamter</i>, pero en femenino <i>die Beamtin</i>." },
        { type: "table", title: "Declinación de der / die Deutsche", headers: ["Caso", "masc. definido", "masc. indefinido", "fem. definido", "fem. indefinido", "plural def. / sin artículo"], rows: [
          ["Nom.", "der Deutsche", "ein Deutscher", "die Deutsche", "eine Deutsche", "die Deutschen / Deutsche"],
          ["Acus.", "den Deutschen", "einen Deutschen", "die Deutsche", "eine Deutsche", "die Deutschen / Deutsche"],
          ["Dat.", "dem Deutschen", "einem Deutschen", "der Deutschen", "einer Deutschen", "den Deutschen / Deutschen"],
          ["Gen.", "des Deutschen", "eines Deutschen", "der Deutschen", "einer Deutschen", "der Deutschen / Deutscher"]
        ], note: "Exactamente igual que un adjetivo: <i>der nette Mann / ein netter Mann</i> → <i>der Deutsche / ein Deutscher</i>." },
        { type: "text", title: "Neutros: etwas Neues, nichts Besonderes, das Wichtigste", html: "Tras <i>etwas, nichts, viel, wenig</i> el adjetivo se escribe con mayúscula y termina en <b>-es</b>: <i>etwas <b>Neues</b></i> (algo nuevo), <i>nichts <b>Besonderes</b></i> (nada especial), <i>viel <b>Interessantes</b></i> (muchas cosas interesantes).<br>Tras <i>alles</i> termina en <b>-e</b>: <i>alles <b>Gute</b></i> (todo lo mejor).<br>Con artículo: <i>das Gute, das Schöne, das Wichtigste</i>. Equivale al «lo + adjetivo» español: <i>Das Beste ist, …</i> = Lo mejor es…" },
        { type: "examples", title: "n-Deklination en contexto", items: [
          { de: "Kennst du <b>den Jungen</b> dort?", es: "¿Conoces al chico de allí?" },
          { de: "Ich habe <b>dem Kunden</b> eine E-Mail geschrieben.", es: "Le he escrito un correo al cliente." },
          { de: "Das ist das Büro <b>meines Kollegen</b>.", es: "Este es el despacho de mi compañero." },
          { de: "Der Professor spricht mit <b>dem Studenten</b>.", es: "El profesor habla con el estudiante." },
          { de: "Die Polizei sucht <b>einen Zeugen</b>.", es: "La policía busca a un testigo." },
          { de: "Wir haben im Zoo <b>einen Elefanten</b> gesehen.", es: "En el zoo vimos un elefante." },
          { de: "Ich habe <b>Herrn</b> Becker gestern getroffen.", es: "Ayer me encontré con el señor Becker.", note: "En la dirección de una carta: an Herrn Becker; en el saludo: Sehr geehrter Herr Becker (nominativo)." },
          { de: "Ich kann mich nicht an den Namen <b>des Journalisten</b> erinnern.", es: "No me acuerdo del nombre del periodista." },
          { de: "Die Schreibweise <b>des Namens</b> ist kompliziert.", es: "La forma de escribir el nombre es complicada.", note: "Genitivo especial en -ns." }
        ] },
        { type: "examples", title: "Adjetivos sustantivados", items: [
          { de: "Mein Nachbar ist <b>ein Deutscher</b>, seine Frau ist Spanierin.", es: "Mi vecino es alemán; su mujer es española." },
          { de: "Viele <b>Deutsche</b> machen im Sommer Urlaub in Spanien.", es: "Muchos alemanes pasan las vacaciones de verano en España.", note: "Plural sin artículo: Deutsche." },
          { de: "Gestern habe ich <b>eine Bekannte</b> getroffen.", es: "Ayer me encontré con una conocida." },
          { de: "<b>Der Angestellte</b> hat mir sehr freundlich geholfen.", es: "El empleado me ayudó muy amablemente." },
          { de: "Die Firma hat 50 <b>Angestellte</b>.", es: "La empresa tiene 50 empleados." },
          { de: "Für <b>Erwachsene</b> kostet der Eintritt 10 Euro, für <b>Jugendliche</b> 5 Euro.", es: "Para adultos la entrada cuesta 10 euros; para jóvenes, 5." },
          { de: "Ich habe heute <b>etwas Neues</b> gelernt.", es: "Hoy he aprendido algo nuevo." },
          { de: "Ich wünsche dir <b>alles Gute</b> zum Geburtstag!", es: "¡Te deseo lo mejor en tu cumpleaños!" },
          { de: "<b>Das Wichtigste</b> ist, dass du gesund bist.", es: "Lo más importante es que estés sano." }
        ] },
        { type: "tip", title: "Truco para reconocer la n-Deklination", html: "Si un sustantivo masculino de persona termina en <b>-e</b> (<i>der Kollege, der Kunde</i>) o es una palabra «internacional» en <b>-ent, -ist, -ant, -at</b> (<i>der Student, der Tourist</i>), casi seguro es n-Deklination.<br>Aprende siempre el genitivo con la palabra: <i>der Kollege, <b>des Kollegen</b></i> frente a <i>der Tisch, des Tisches</i>. Así sabrás inmediatamente a qué grupo pertenece." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich frage den Student.</i> → ✅ <i>den <b>Studenten</b></i>.<br>❌ <i>Mein Kollege ist ein Deutsche.</i> → ✅ <i>ein <b>Deutscher</b></i>.<br>❌ <i>den Spaniern</i> (singular): ¡no todas las nacionalidades son n-Deklination! <i>der Spanier, der Italiener, der Engländer, der Österreicher</i> (en -er) se declinan de forma normal: <i>den Spanier</i>.<br>❌ <i>Ich habe nichts neues gehört.</i> → ✅ <i>nichts <b>Neues</b></i> (mayúscula y -es)." }
      ],
      vocab: [
        { de: "der Kollege, -n, -n", es: "el compañero de trabajo" },
        { de: "der Kunde, -n, -n", es: "el cliente" },
        { de: "der Zeuge, -n, -n", es: "el testigo" },
        { de: "der Nachbar, -n, -n", es: "el vecino" },
        { de: "der Patient, -en, -en", es: "el paciente" },
        { de: "der Praktikant, -en, -en", es: "el becario" },
        { de: "der Experte, -n, -n", es: "el experto" },
        { de: "der Name, -ns, -n", es: "el nombre" },
        { de: "der Gedanke, -ns, -n", es: "el pensamiento, la idea" },
        { de: "der / die Angestellte", es: "el / la empleado/a" },
        { de: "der / die Bekannte", es: "el / la conocido/a" },
        { de: "der / die Erwachsene", es: "el / la adulto/a" },
        { de: "der / die Jugendliche", es: "el / la joven, adolescente" },
        { de: "der / die Verwandte", es: "el / la pariente" }
      ],
      exercises: [
        { type: "fill", q: "Wir helfen dem neuen ___. (der Student)", answers: ["Studenten"], explain: "<i>der Student</i> es n-Deklination: dativo singular = <b>dem Studenten</b>." },
        { type: "fill", q: "Der Arzt untersucht den ___. (der Patient)", answers: ["Patienten"], explain: "Acusativo singular de un sustantivo en -ent → <b>den Patienten</b>." },
        { type: "mc", q: "„Ich schreibe ___ eine E-Mail.“ (der Kunde, singular)", options: ["dem Kunden", "dem Kunde", "den Kunde", "der Kunden"], answer: 0, explain: "<i>schreiben</i> + dativo (persona) → <b>dem Kunden</b>: masculino en -e = n-Deklination." },
        { type: "mc", q: "„Wie ist die Schreibweise des ___?“", options: ["Namens", "Namen", "Name", "Names"], answer: 0, explain: "<i>der Name</i> tiene genitivo especial: <b>des Namens</b>." },
        { type: "fill", q: "Mein Mann ist ein ___. (deutsch)", answers: ["Deutscher"], explain: "Adjetivo sustantivado tras <i>ein</i> (masculino, nominativo) → <b>ein Deutscher</b>, como <i>ein netter Mann</i>." },
        { type: "fill", q: "Ich habe gestern eine ___ getroffen. (bekannt, mujer)", answers: ["Bekannte"], explain: "Femenino tras <i>eine</i> → <b>eine Bekannte</b>." },
        { type: "mc", q: "„In unserer Firma arbeiten 200 ___.“", options: ["Angestellte", "Angestellten", "Angestellter", "Angestellt"], answer: 0, explain: "Plural sin artículo → terminación <b>-e</b>: <i>200 Angestellte</i>. Con artículo sería <i>die Angestellten</i>." },
        { type: "tf", q: "„Der Spanier“ es n-Deklination: el acusativo singular es „den Spaniern“.", answer: false, explain: "Falso. <i>der Spanier</i> (en -er) se declina normal: <i>den Spanier, dem Spanier</i>. Son n-Deklination, por ejemplo, <i>der Franzose, der Russe, der Grieche</i>." },
        { type: "match", q: "Une cada nominativo con su acusativo singular.", pairs: [
          ["der Mensch", "den Menschen"],
          ["der Herr", "den Herrn"],
          ["der Tourist", "den Touristen"],
          ["der Name", "den Namen"],
          ["der Tisch", "den Tisch"],
          ["der Löwe", "den Löwen"]
        ] },
        { type: "order", q: "Ordena: «Ayer hablé con el nuevo compañero.»", words: ["Gestern", "habe", "ich", "mit", "dem", "neuen", "Kollegen", "gesprochen."], answers: ["Ich habe gestern mit dem neuen Kollegen gesprochen."], explain: "<i>mit</i> + dativo: <b>dem neuen Kollegen</b> (n-Deklination)." },
        { type: "translate", q: "¿Has visto al policía?", answers: ["Hast du den Polizisten gesehen?"], explain: "<i>der Polizist</i> → acusativo <b>den Polizisten</b>." },
        { type: "fill", q: "Ich habe heute nichts ___ gehört. (neu)", answers: ["Neues"], explain: "Tras <i>nichts</i>: mayúscula + <b>-es</b> → <i>nichts Neues</i>." },
        { type: "translate", q: "Los adultos pagan diez euros.", answers: ["Erwachsene zahlen zehn Euro.", "Die Erwachsenen zahlen zehn Euro.", "Erwachsene bezahlen zehn Euro.", "Die Erwachsenen bezahlen zehn Euro.", "Erwachsene zahlen 10 Euro.", "Die Erwachsenen zahlen 10 Euro."], explain: "Sin artículo: <i>Erwachsene</i>; con artículo: <i>die Erwachsenen</i>. Ambas son correctas." },
        { type: "mc", q: "„Das ist das Fahrrad ___.“ (mi vecino)", options: ["meines Nachbarn", "meinem Nachbar", "meines Nachbars", "mein Nachbar"], answer: 0, explain: "Genitivo de <i>der Nachbar</i> (n-Deklination) → <b>meines Nachbarn</b>." },
        { type: "fill", q: "Viele ___ wohnen noch bei ihren Eltern. (jugendlich)", answers: ["Jugendliche"], explain: "Tras <i>viele</i> (sin artículo) el plural termina en <b>-e</b>: <i>viele Jugendliche</i>." }
      ]
    },
    // ===================== GRAMMAR 6: PARTIZIPIEN, VERBEN MIT PRÄPOSITION, NOMINALISIERUNG =====================
    {
      id: "b1-2-g06",
      section: "grammar",
      title: "Participios como adjetivo, verbos con preposición y nominalización",
      summary: "das lachende Kind / das gekochte Ei; darauf, woran; das Lernen, -ung, -heit, -keit.",
      theory: [
        { type: "text", title: "Participio I: «el niño que ríe»", html: "El <b>participio I</b> se forma con el <b>infinitivo + d</b>: <i>lachen → lachen<b>d</b>, schlafen → schlafen<b>d</b>, kommen → kommen<b>d</b>, steigen → steigen<b>d</b></i>. Expresa una acción <b>activa</b> que ocurre <b>al mismo tiempo</b>.<br>Delante de un sustantivo lleva las terminaciones normales del adjetivo:<br><i>das lache<b>nde</b> Kind</i> = el niño que ríe / el niño sonriente<br><i>die steige<b>nden</b> Preise</i> = los precios que suben, en aumento<br><i>im komme<b>nden</b> Jahr</i> = el año que viene<br>En español a veces existe un equivalente en «-ante / -iente» (<i>sonriente, creciente</i>), pero muchas veces hay que traducir con una oración de relativo." },
        { type: "text", title: "Participio II: «el huevo cocido»", html: "El <b>participio II</b> (el del Perfekt) como adjetivo expresa algo <b>pasivo</b> o <b>terminado</b>, como el participio español: <i>das gekocht<b>e</b> Ei</i> (el huevo cocido), <i>die geschlossen<b>e</b> Tür</i> (la puerta cerrada), <i>ein gebraucht<b>es</b> Auto</i> (un coche usado), <i>die gestohlen<b>e</b> Tasche</i> (el bolso robado).<br>Con verbos de movimiento o cambio (Perfekt con <i>sein</i>) el sentido es activo y terminado: <i>der angekommene Zug</i> (el tren que ha llegado), <i>die gefallenen Blätter</i> (las hojas caídas)." },
        { type: "table", title: "Participio I frente a participio II", headers: ["", "Participio I (infinitivo + d)", "Participio II"], rows: [
          ["Sentido", "activo, simultáneo", "pasivo o terminado"],
          ["kochen", "das kochende Wasser (el agua que hierve)", "das gekochte Ei (el huevo cocido)"],
          ["schreiben", "der schreibende Student (el estudiante que escribe)", "der geschriebene Text (el texto escrito)"],
          ["steigen", "die steigenden Preise (los precios que suben)", "die gestiegenen Preise (los precios que han subido)"],
          ["schlafen", "das schlafende Baby (el bebé que duerme)", "—"],
          ["Relativa equivalente", "das Kind, das lacht", "das Ei, das gekocht wurde"]
        ] },
        { type: "text", title: "El atributo ampliado (solo para reconocer)", html: "En periódicos y textos formales el participio puede llevar delante varios complementos. Se lee así: artículo … <u>complementos</u> … participio + sustantivo:<br><i>der <u>seit Jahren in Berlin</u> lebende Künstler</i> = el artista que vive en Berlín desde hace años<br><i>das <u>von meiner Mutter</u> gekochte Essen</i> = la comida cocinada por mi madre<br>No hace falta que lo produzcas, pero sí que lo entiendas en la parte de lectura del examen. Truco: busca el artículo y salta hasta el sustantivo; todo lo de en medio describe a ese sustantivo." },
        { type: "text", title: "Verbos con preposición: nivel avanzado", html: "Ya conoces muchos verbos con preposición fija (<i>warten auf, denken an</i>). En B1 hay que dominar tres cosas:<br><b>1. El caso</b> que rige cada preposición: aprende siempre verbo + preposición + caso.<br><b>2. Preguntar</b>: por una cosa → <b>wo(r) + preposición</b> (<i>Woran denkst du?</i>); por una persona → <b>preposición + wen / wem</b> (<i>An wen denkst du?</i>).<br><b>3. Anunciar una frase</b> con <b>da(r) + preposición</b>: <i>Ich freue mich <b>darauf</b>, dich zu sehen.</i> / <i>Ich denke oft <b>daran</b>, dass ich bald umziehe.</i> El <i>da(r)-</i> «anuncia» la subordinada con <i>dass/ob</i> o el infinitivo con <i>zu</i>.<br>Se añade <b>-r-</b> cuando la preposición empieza por vocal: <i>dar<b>a</b>uf, dar<b>a</b>n, wor<b>ü</b>ber</i>; si no: <i>damit, davon, wofür</i>." },
        { type: "table", title: "Verbos con preposición importantes en B1", headers: ["Verbo", "Preposición + caso", "Ejemplo"], rows: [
          ["sich beschäftigen", "mit + D", "Ich beschäftige mich mit Politik."],
          ["sich beschweren", "über + A", "Er beschwert sich über den Lärm."],
          ["sich bewerben", "um + A / bei + D", "Sie bewirbt sich um eine Stelle bei Siemens."],
          ["sich gewöhnen", "an + A", "Ich habe mich an das Wetter gewöhnt."],
          ["abhängen", "von + D", "Das hängt vom Wetter ab."],
          ["sich kümmern", "um + A", "Wer kümmert sich um die Kinder?"],
          ["sich verlassen", "auf + A", "Du kannst dich auf mich verlassen."],
          ["teilnehmen", "an + D", "Ich nehme an einem Kurs teil."],
          ["sich entscheiden", "für + A", "Wir haben uns für die kleinere Wohnung entschieden."],
          ["sich konzentrieren", "auf + A", "Ich kann mich nicht auf die Arbeit konzentrieren."],
          ["warnen", "vor + D", "Die Polizei warnt vor Glätte."],
          ["überzeugt sein", "von + D", "Ich bin von der Idee überzeugt."]
        ] },
        { type: "text", title: "Formación de palabras: la nominalización", html: "En textos de nivel B1 (noticias, cartas formales) se usan mucho sustantivos derivados de verbos y adjetivos.<br><b>Infinitivo → sustantivo neutro</b>: <i>lernen → <b>das</b> Lernen</i>, <i>rauchen → das Rauchen</i>. Muy frecuente con <b>beim</b> (= al + infinitivo) y <b>zum</b> (= para): <i><b>Beim</b> Kochen höre ich Musik.</i> (Al cocinar…) / <i>Das Wasser ist nicht <b>zum</b> Trinken.</i><br><b>Verbo + -ung → femenino</b>: <i>wohnen → die Wohnung, entscheiden → die Entscheidung, erfahren → die Erfahrung, bewerben → die Bewerbung</i>.<br><b>Adjetivo + -heit / -keit → femenino</b>: <i>frei → die Freiheit, gesund → die Gesundheit, krank → die Krankheit</i>; tras <b>-ig, -lich, -bar, -sam</b> se usa <b>-keit</b>: <i>möglich → die Möglichkeit, schwierig → die Schwierigkeit, pünktlich → die Pünktlichkeit</i>.<br><b>Raíz del verbo → masculino</b> (sin terminación): <i>beginnen → der Beginn, besuchen → der Besuch, anrufen → der Anruf</i>." },
        { type: "table", title: "Sufijos y género", headers: ["Base", "Sufijo", "Género", "Ejemplos"], rows: [
          ["verbo", "(infinitivo)", "das", "das Lesen, das Schwimmen, das Essen"],
          ["verbo", "-ung", "die", "die Lösung, die Meinung, die Einladung"],
          ["adjetivo", "-heit", "die", "die Schönheit, die Sicherheit, die Wahrheit"],
          ["adjetivo en -ig / -lich / -bar / -sam", "-keit", "die", "die Fähigkeit, die Ehrlichkeit, die Einsamkeit"],
          ["sustantivo / adjetivo", "-schaft", "die", "die Freundschaft, die Mannschaft, die Wissenschaft"],
          ["palabra extranjera", "-tät / -ion", "die", "die Universität, die Qualität, die Information"],
          ["raíz verbal", "—", "der (casi siempre)", "der Anfang, der Schlaf, der Kauf"]
        ] },
        { type: "examples", title: "Participios como adjetivo", items: [
          { de: "<b>Das lachende</b> Kind läuft zu seiner Mutter.", es: "El niño, riendo, corre hacia su madre." },
          { de: "Vorsicht, <b>kochendes</b> Wasser!", es: "¡Cuidado, agua hirviendo!" },
          { de: "Wegen der <b>steigenden</b> Mieten ziehen viele Familien aufs Land.", es: "Por los alquileres cada vez más altos, muchas familias se mudan al campo." },
          { de: "Im <b>kommenden</b> Monat beginnt ein neuer Kurs.", es: "El mes que viene empieza un curso nuevo." },
          { de: "Zum Frühstück esse ich gern ein <b>gekochtes</b> Ei.", es: "Para desayunar me gusta comer un huevo cocido." },
          { de: "Wir haben ein <b>gebrauchtes</b> Auto gekauft.", es: "Hemos comprado un coche de segunda mano." },
          { de: "Die Polizei hat die <b>gestohlene</b> Tasche gefunden.", es: "La policía ha encontrado el bolso robado." },
          { de: "Der <b>seit Jahren in Berlin lebende</b> Künstler stellt im Museum aus.", es: "El artista, que vive en Berlín desde hace años, expone en el museo.", note: "Atributo ampliado: solo reconocer." }
        ] },
        { type: "examples", title: "Verbos con preposición y nominalización", items: [
          { de: "<b>Worüber</b> hast du dich beschwert? – <b>Über</b> den Lärm.", es: "¿De qué te has quejado? – Del ruido." },
          { de: "<b>Auf wen</b> wartest du? – <b>Auf</b> meine Schwester.", es: "¿A quién esperas? – A mi hermana.", note: "Persona: preposición + wen/wem." },
          { de: "Ich freue mich <b>darauf</b>, im Sommer nach Spanien zu fahren.", es: "Tengo muchas ganas de ir a España en verano." },
          { de: "Es hängt <b>davon</b> ab, ob ich frei bekomme.", es: "Depende de si me dan el día libre." },
          { de: "Ich habe mich <b>daran</b> gewöhnt, früh aufzustehen.", es: "Me he acostumbrado a levantarme temprano." },
          { de: "<b>Beim Autofahren</b> darf man nicht telefonieren.", es: "Al conducir no se puede hablar por teléfono." },
          { de: "<b>Das Lernen</b> macht mir mit dieser App mehr Spaß.", es: "Aprender me resulta más divertido con esta app." },
          { de: "Die <b>Entscheidung</b> war nicht leicht.", es: "La decisión no fue fácil." },
          { de: "<b>Gesundheit</b> ist wichtiger als Geld.", es: "La salud es más importante que el dinero." },
          { de: "Gibt es eine <b>Möglichkeit</b>, den Termin zu verschieben?", es: "¿Hay alguna posibilidad de aplazar la cita?" }
        ] },
        { type: "tip", title: "da- y wo- solo para cosas", html: "<i>darauf, daran, woran, worüber…</i> se usan para <b>cosas e ideas</b>. Para <b>personas</b> usa preposición + pronombre: <i>Ich warte auf <b>ihn</b>.</i> / <i>Auf <b>wen</b> wartest du?</i><br>Y un regalo para el género: todas las palabras en <b>-ung, -heit, -keit, -schaft, -tät, -ion</b> son <b>femeninas</b>, y todos los infinitivos sustantivados son <b>neutros</b>." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich warte für den Bus.</i> (calco de «esperar por») → ✅ <i>Ich warte <b>auf</b> den Bus.</i><br>❌ <i>Ich interessiere mich in Musik.</i> → ✅ <i>Ich interessiere mich <b>für</b> Musik.</i><br>❌ <i>Ich denke an, dass …</i> → ✅ <i>Ich denke <b>daran</b>, dass …</i> (delante de una frase la preposición necesita <i>da(r)-</i>).<br>❌ <i>das gekochende Wasser</i> → participio I = <i>das <b>kochende</b> Wasser</i>; participio II = <i>das <b>gekochte</b> Ei</i>. ¡No los mezcles!<br>❌ <i>der Entscheidung</i> (nominativo) → ✅ <i><b>die</b> Entscheidung</i> (-ung siempre femenino)." }
      ],
      vocab: [
        { de: "steigend", es: "creciente, en aumento" },
        { de: "gebraucht", es: "usado, de segunda mano" },
        { de: "gestohlen", es: "robado" },
        { de: "sich beschweren über + A", es: "quejarse de" },
        { de: "sich bewerben um + A", es: "solicitar (un puesto)" },
        { de: "sich gewöhnen an + A", es: "acostumbrarse a" },
        { de: "abhängen von + D", es: "depender de" },
        { de: "sich verlassen auf + A", es: "confiar en, contar con" },
        { de: "sich kümmern um + A", es: "ocuparse de, cuidar de" },
        { de: "die Entscheidung, -en", es: "la decisión" },
        { de: "die Möglichkeit, -en", es: "la posibilidad" },
        { de: "die Gesundheit", es: "la salud" },
        { de: "die Freiheit, -en", es: "la libertad" },
        { de: "die Glätte", es: "el hielo en la carretera, lo resbaladizo" }
      ],
      exercises: [
        { type: "mc", q: "„Pst! Weck das ___ Baby nicht!“", options: ["schlafende", "geschlafene", "schlafte", "schlafen"], answer: 0, explain: "El bebé está durmiendo ahora (acción activa y simultánea) → participio I: <b>das schlafende Baby</b>." },
        { type: "fill", q: "Zum Frühstück esse ich ein ___ Ei. (kochen, participio II)", answers: ["gekochtes"], explain: "Participio II (pasivo: el huevo ha sido cocido) + terminación tras <i>ein</i> neutro → <b>ein gekochtes Ei</b>." },
        { type: "fill", q: "Wegen der ___ Preise kaufen die Leute weniger. (steigen, participio I)", answers: ["steigenden"], explain: "Participio I = <i>steigend</i>; tras <i>der</i> (genitivo plural) la terminación es <b>-en</b>: <i>der steigenden Preise</i>." },
        { type: "mc", q: "„der seit Jahren in Berlin lebende Künstler“ significa…", options: ["el artista que vive en Berlín desde hace años", "el artista que vivió años en Berlín", "el artista que va a vivir en Berlín", "los años del artista en Berlín"], answer: 0, explain: "Atributo ampliado con participio I (<i>lebend</i> = que vive, ahora). Todo lo que hay entre <i>der</i> y <i>Künstler</i> describe al artista." },
        { type: "fill", q: "___ denkst du? – An meinen Urlaub.", answers: ["Woran"], explain: "Pregunta por una cosa con <i>denken an</i> → <b>wo + r + an = Woran</b>." },
        { type: "fill", q: "Ich freue mich ___, dich bald zu sehen.", answers: ["darauf"], explain: "<i>sich freuen auf</i> (algo futuro) + infinitivo con <i>zu</i> → la preposición se convierte en <b>darauf</b>." },
        { type: "mc", q: "„Sie bewirbt sich ___ eine Stelle als Ärztin.“", options: ["um", "für", "auf", "an"], answer: 0, explain: "<i>sich bewerben <b>um</b> + acusativo</i> (el puesto); <i>bei</i> + dativo (la empresa)." },
        { type: "match", q: "Une cada verbo con su preposición y caso.", pairs: [
          ["sich gewöhnen", "an + acusativo"],
          ["abhängen", "von + dativo"],
          ["sich kümmern", "um + acusativo"],
          ["teilnehmen", "an + dativo"],
          ["sich beschweren", "über + acusativo"],
          ["warnen", "vor + dativo"]
        ] },
        { type: "fill", q: "frei → die ___", answers: ["Freiheit"], explain: "Adjetivo + <b>-heit</b> → <i>die Freiheit</i> (femenino)." },
        { type: "mc", q: "möglich → ___", options: ["die Möglichkeit", "die Möglichheit", "das Möglichung", "der Möglich"], answer: 0, explain: "Tras <b>-lich</b> se usa <b>-keit</b>: <i>die Möglichkeit</i>." },
        { type: "tf", q: "Las palabras terminadas en «-ung» son siempre femeninas.", answer: true, explain: "Verdadero: <i>die Wohnung, die Zeitung, die Entscheidung, die Meinung…</i>" },
        { type: "translate", q: "Al cocinar escucho música.", answers: ["Beim Kochen höre ich Musik.", "Ich höre beim Kochen Musik."], explain: "«Al + infinitivo» = <b>beim</b> + infinitivo sustantivado: <i>beim Kochen</i>." },
        { type: "order", q: "Ordena: «Me he acostumbrado a levantarme temprano.»", words: ["Ich", "habe", "mich", "daran", "gewöhnt,", "früh", "aufzustehen."], explain: "<i>sich gewöhnen an</i> → <b>daran</b> anuncia el infinitivo con <i>zu</i>: <i>früh aufzustehen</i>." },
        { type: "translate", q: "Depende del tiempo (meteorológico).", answers: ["Das hängt vom Wetter ab.", "Es hängt vom Wetter ab.", "Das hängt von dem Wetter ab.", "Es hängt von dem Wetter ab."], explain: "<i>abhängen von</i> + dativo; <i>ab</i> va al final: <i>Das hängt vom Wetter ab.</i>" },
        { type: "mc", q: "„Auf ___ wartest du? – Auf meinen Bruder.“", options: ["wen", "was", "wo", "worauf"], answer: 0, explain: "La respuesta es una persona → preposición + <b>wen</b> (acusativo). <i>Worauf</i> sería para cosas." }
      ]
    },
    // ===================== GRAMMAR 7: LASSEN, INDIREKTE REDE, TEKAMOLO =====================
    {
      id: "b1-2-g07",
      section: "grammar",
      title: "lassen, discurso indirecto y orden de la frase",
      summary: "lassen (dejar / hacer que otro haga), Er sagt, dass …, reconocer el Konjunktiv I (er sei, er habe) y el orden TeKaMoLo.",
      theory: [
        { type: "text", title: "El verbo lassen: muchos significados", html: "<i>lassen</i> es un verbo muy frecuente con varios significados:<br><b>1. Dejar, permitir</b>: <i>Meine Eltern <b>lassen</b> mich allein in den Urlaub <b>fahren</b>.</i><br><b>2. Hacer que otro haga algo, encargar</b>: <i>Ich <b>lasse</b> mein Auto <b>reparieren</b>.</i> (Llevo el coche a reparar; no lo reparo yo.) <i>Ich <b>lasse</b> mir die Haare <b>schneiden</b>.</i> (Me corto el pelo en la peluquería.)<br><b>3. Dejar algo en un sitio / no tocarlo</b>: <i>Ich habe meine Jacke im Restaurant <b>gelassen</b>.</i> / <i><b>Lass</b> das!</i> (¡Déjalo!)<br><b>4. Propuesta</b> (= vamos a…): <i><b>Lass uns</b> ins Kino gehen!</i> / <i><b>Lasst uns</b> anfangen!</i><br><b>5. sich lassen + infinitivo</b> = se puede: <i>Das Fenster <b>lässt sich</b> nicht <b>öffnen</b>.</i> (La ventana no se puede abrir.)<br>En los significados 1, 2, 4 y 5, <i>lassen</i> funciona como un verbo modal: el otro verbo va en <b>infinitivo al final, sin zu</b>." },
        { type: "table", title: "Formas de lassen", headers: ["Tiempo", "Forma", "Ejemplo"], rows: [
          ["Präsens", "ich lasse, du lässt, er lässt, wir lassen, ihr lasst, sie lassen", "Er lässt sein Fahrrad reparieren."],
          ["Präteritum", "ich ließ, du ließt, er ließ, wir ließen, ihr ließt, sie ließen", "Sie ließ die Kinder im Garten spielen."],
          ["Perfekt sin otro verbo", "hat … gelassen", "Ich habe den Schlüssel zu Hause gelassen."],
          ["Perfekt con otro verbo", "hat … + infinitivo + lassen", "Ich habe mein Auto reparieren lassen."],
          ["Imperativo", "lass! / lasst! / lassen Sie!", "Lass mich in Ruhe!"]
        ], note: "Como con los modales: si hay otro infinitivo, el Perfekt usa el «doble infinitivo» (<i>reparieren lassen</i>), no <i>gelassen</i>." },
        { type: "text", title: "Discurso indirecto en la lengua hablada", html: "Para contar lo que otra persona ha dicho, en la conversación normal se usa <b>dass</b> + indicativo, o la frase sin <i>dass</i> (orden normal). Cambian los <b>pronombres</b> y los posesivos, como en español:<br>Anna: „<i>Ich bin müde.</i>“ → <i>Anna sagt, <b>dass sie</b> müde <b>ist</b>.</i> / <i>Anna sagt, sie ist müde.</i><br><b>Preguntas</b>: con <b>ob</b> (preguntas de sí/no) o con la palabra interrogativa; el verbo va al final: <i>Er fragt, <b>ob</b> ich <b>mitkomme</b>.</i> / <i>Sie fragt, <b>wann</b> der Kurs <b>beginnt</b>.</i><br><b>Órdenes y peticiones</b>: con <b>sollen</b>: „<i>Ruf mich an!</i>“ → <i>Er sagt, ich <b>soll</b> ihn anrufen.</i>" },
        { type: "text", title: "El Konjunktiv I: reconocerlo en las noticias", html: "En periódicos, radio y televisión se usa el <b>Konjunktiv I</b> para indicar que el periodista solo <i>reproduce</i> lo que alguien dijo, sin garantizar que sea verdad. Se usa sobre todo en 3.ª persona del singular: <b>raíz del infinitivo + e</b>: <i>kommen → er komm<b>e</b>, haben → er hab<b>e</b>, können → er könn<b>e</b>, werden → er werd<b>e</b></i>. El verbo <i>sein</i> es irregular: <b>er sei</b>, sie seien.<br><i>Der Minister sagte, die Lage <b>sei</b> unter Kontrolle.</i> = El ministro dijo que la situación estaba bajo control.<br>Para el pasado: <b>habe / sei + participio</b>: <i>Der Zeuge sagte, er <b>habe</b> nichts <b>gesehen</b>.</i> / <i>Sie erklärte, sie <b>sei</b> krank <b>gewesen</b>.</i><br>En B1 basta con <b>reconocerlo</b> al leer o escuchar; tú puedes usar <i>dass</i> + indicativo." },
        { type: "table", title: "Konjunktiv I (3.ª persona del singular)", headers: ["Infinitivo", "Indicativo", "Konjunktiv I", "Pasado (Konj. I)"], rows: [
          ["sein", "er ist", "er sei (sie seien)", "er sei gewesen"],
          ["haben", "er hat", "er habe", "er habe gehabt"],
          ["werden", "er wird", "er werde", "er sei geworden"],
          ["können", "er kann", "er könne", "er habe … können"],
          ["müssen", "er muss", "er müsse", "er habe … müssen"],
          ["kommen", "er kommt", "er komme", "er sei gekommen"],
          ["wissen", "er weiß", "er wisse", "er habe gewusst"]
        ], note: "Si el Konjunktiv I coincide con el indicativo (p. ej. <i>sie haben</i>), se usa el Konjunktiv II: <i>Sie sagten, sie <b>hätten</b> keine Zeit.</i>" },
        { type: "text", title: "El orden de los complementos: TeKaMoLo", html: "En el centro de la frase, los complementos circunstanciales suelen seguir el orden <b>Te</b>mporal (¿cuándo?) – <b>Ka</b>usal (¿por qué?) – <b>Mo</b>dal (¿cómo? ¿con quién? ¿con qué?) – <b>Lo</b>kal (¿dónde? ¿adónde?):<br><i>Ich fahre <u>morgen</u> <u>wegen eines Termins</u> <u>mit dem Zug</u> <u>nach Berlin</u>.</i><br>No es una regla rígida: puedes poner un elemento en la posición 1 para destacarlo (<i><u>Morgen</u> fahre ich …</i>), pero es el orden neutro. En español el orden es más libre; en alemán el lugar suele ir al final, justo antes del verbo final.<br><b>Objetos</b>: sustantivo en dativo antes que sustantivo en acusativo (<i>Ich gebe <u>dem Kind</u> <u>das Buch</u>.</i>), pero pronombre en acusativo antes que pronombre en dativo (<i>Ich gebe <u>es</u> <u>ihm</u>.</i>). Los pronombres van pronto, justo después del verbo conjugado (y del sujeto).<br><b>nicht</b> que niega toda la frase va casi al final, pero <b>delante</b> del complemento de modo o lugar y del verbo final: <i>Ich fahre heute <b>nicht</b> mit dem Auto.</i>" },
        { type: "table", title: "Frases ordenadas con TeKaMoLo", headers: ["Pos. 1", "Verbo", "Sujeto", "Temporal", "Kausal", "Modal", "Lokal", "Final"], rows: [
          ["Ich", "fahre", "—", "morgen", "wegen der Arbeit", "mit dem Zug", "nach Hamburg", "—"],
          ["Morgen", "fahre", "ich", "—", "wegen der Arbeit", "mit dem Zug", "nach Hamburg", "—"],
          ["Ich", "bin", "—", "gestern", "wegen des Regens", "mit dem Bus", "zur Uni", "gefahren."]
        ] },
        { type: "examples", title: "El verbo lassen", items: [
          { de: "Ich <b>lasse</b> mein Auto in der Werkstatt <b>reparieren</b>.", es: "Llevo el coche a reparar al taller." },
          { de: "Sie <b>lässt</b> sich die Haare <b>schneiden</b>.", es: "Se corta el pelo (en la peluquería)." },
          { de: "Meine Eltern <b>ließen</b> mich nie allein <b>ausgehen</b>.", es: "Mis padres nunca me dejaban salir solo." },
          { de: "Wir <b>haben</b> unsere Wohnung <b>renovieren lassen</b>.", es: "Hemos mandado reformar nuestro piso.", note: "Perfekt con doble infinitivo." },
          { de: "Ich <b>habe</b> meinen Regenschirm im Zug <b>gelassen</b>.", es: "Me he dejado el paraguas en el tren.", note: "Sin otro verbo → gelassen." },
          { de: "<b>Lass uns</b> am Wochenende wandern gehen!", es: "¡Vamos de excursión el fin de semana!" },
          { de: "<b>Lassen Sie</b> mich bitte <b>ausreden</b>!", es: "¡Déjeme terminar, por favor!" },
          { de: "Dieses Problem <b>lässt sich</b> leicht <b>lösen</b>.", es: "Este problema se puede resolver fácilmente." }
        ] },
        { type: "examples", title: "Discurso indirecto y orden de la frase", items: [
          { de: "Tom: „Ich habe keine Zeit.“ → Tom sagt, <b>dass er</b> keine Zeit <b>hat</b>.", es: "Tom dice que no tiene tiempo." },
          { de: "Sie fragt, <b>ob</b> wir morgen <b>kommen</b>.", es: "Pregunta si venimos mañana." },
          { de: "Der Lehrer will wissen, <b>wann</b> wir die Prüfung <b>machen</b>.", es: "El profesor quiere saber cuándo hacemos el examen." },
          { de: "Meine Mutter sagt, ich <b>soll</b> mehr Gemüse essen.", es: "Mi madre dice que coma más verdura.", note: "Orden indirecta con sollen." },
          { de: "Der Sprecher sagte, der Zug <b>sei</b> pünktlich.", es: "El portavoz dijo que el tren era puntual.", note: "Konjunktiv I: estilo de las noticias." },
          { de: "Die Firma teilte mit, sie <b>habe</b> 200 neue Mitarbeiter <b>eingestellt</b>.", es: "La empresa comunicó que había contratado a 200 nuevos empleados." },
          { de: "Ich fahre <b>morgen</b> <b>wegen eines Termins</b> <b>mit dem Zug</b> <b>nach Köln</b>.", es: "Mañana voy a Colonia en tren por una cita.", note: "Te – Ka – Mo – Lo." },
          { de: "Wir sind <b>gestern</b> <b>mit Freunden</b> <b>ins Kino</b> gegangen.", es: "Ayer fuimos al cine con amigos." },
          { de: "Ich habe <b>es ihm</b> gestern gegeben.", es: "Se lo di ayer.", note: "Pronombres: acusativo antes que dativo." }
        ] },
        { type: "tip", title: "Truco: «lassen = encargar»", html: "Cuando en español dices «me arreglo el coche», «me hago una foto» o «me corto el pelo» pero <b>lo hace otra persona</b>, en alemán usa <b>lassen</b>: <i>Ich lasse mein Auto reparieren / ein Foto machen / mir die Haare schneiden.</i><br>Si lo haces tú mismo, sin <i>lassen</i>: <i>Ich schneide mir die Haare selbst.</i>" },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>Ich habe mein Auto reparieren gelassen.</i> → ✅ <i>Ich habe mein Auto reparieren <b>lassen</b>.</i><br>❌ <i>Ich lasse mein Auto zu reparieren.</i> → ✅ sin <i>zu</i>: <i>Ich lasse mein Auto reparieren.</i><br>❌ <i>Er sagt, dass ich bin müde.</i> (para „Ich bin müde“) → ✅ <i>Er sagt, dass <b>er</b> müde <b>ist</b>.</i> (cambia el pronombre y el verbo va al final).<br>❌ <i>Ich fahre nach Berlin morgen.</i> → ✅ <i>Ich fahre <b>morgen</b> nach Berlin.</i> (el tiempo antes que el lugar)." }
      ],
      vocab: [
        { de: "lassen (lässt, ließ, hat gelassen)", es: "dejar; hacer que, mandar hacer" },
        { de: "die Werkstatt, ¨-en", es: "el taller" },
        { de: "ausreden", es: "terminar de hablar" },
        { de: "behaupten", es: "afirmar" },
        { de: "mitteilen", es: "comunicar, informar" },
        { de: "erklären", es: "explicar, declarar" },
        { de: "berichten", es: "informar, contar" },
        { de: "die Lage, -n", es: "la situación" },
        { de: "einstellen", es: "contratar (personal)" },
        { de: "der Sprecher, - / die Sprecherin, -nen", es: "el / la portavoz" },
        { de: "in Ruhe lassen", es: "dejar en paz" },
        { de: "die Nachrichten (Pl.)", es: "las noticias" }
      ],
      exercises: [
        { type: "mc", q: "¿Cómo se dice «Llevo el coche a reparar» (no lo reparo yo)?", options: ["Ich lasse mein Auto reparieren.", "Ich repariere mein Auto.", "Ich lasse mein Auto zu reparieren.", "Ich habe mein Auto reparieren gelassen."], answer: 0, explain: "Encargar algo a otra persona = <b>lassen</b> + infinitivo (sin <i>zu</i>)." },
        { type: "fill", q: "Ich ___ mir morgen die Haare schneiden. (lassen)", answers: ["lasse"], explain: "Presente de <i>lassen</i>, 1.ª persona: <b>ich lasse</b>." },
        { type: "fill", q: "Er ___ sein Fahrrad reparieren. (lassen, presente)", answers: ["lässt"], explain: "<i>lassen</i> cambia la vocal en 2.ª y 3.ª persona: <i>du lässt, er <b>lässt</b></i>." },
        { type: "fill", q: "Wir haben die Wohnung streichen ___.", answers: ["lassen"], explain: "Perfekt de <i>lassen</i> con otro infinitivo → doble infinitivo: <i>streichen <b>lassen</b></i>." },
        { type: "mc", q: "„Ich habe meinen Schirm im Bus ___.“", options: ["gelassen", "lassen", "gelasst", "lässt"], answer: 0, explain: "Sin otro infinitivo, el participio es <b>gelassen</b> (me he dejado el paraguas)." },
        { type: "translate", q: "¡Vamos al cine! (propuesta a un amigo)", answers: ["Lass uns ins Kino gehen!", "Lasst uns ins Kino gehen!", "Lassen Sie uns ins Kino gehen!", "Gehen wir ins Kino!"], explain: "Propuesta = <b>Lass uns</b> + infinitivo al final: <i>Lass uns ins Kino gehen!</i>" },
        { type: "fill", q: "Anna: „Ich bin krank.“ → Anna sagt, dass ___ krank ist.", answers: ["sie"], explain: "En el discurso indirecto cambia el pronombre: <i>ich</i> (Anna) → <b>sie</b>." },
        { type: "order", q: "Ordena: «Ella pregunta si venimos mañana.»", words: ["Sie", "fragt,", "ob", "wir", "morgen", "kommen."], explain: "Pregunta indirecta de sí/no con <b>ob</b> y el verbo al final." },
        { type: "mc", q: "„Der Minister sagte, die Situation sei schwierig.“ ¿Qué indica la forma „sei“?", options: ["Que el periodista reproduce lo que dijo el ministro (discurso indirecto)", "Una orden", "Un deseo irreal", "El futuro"], answer: 0, explain: "<b>sei</b> es Konjunktiv I de <i>sein</i>: se usa en las noticias para reproducir las palabras de otra persona." },
        { type: "match", q: "Une cada forma de Konjunktiv I con su infinitivo.", pairs: [
          ["er sei", "sein"],
          ["er habe", "haben"],
          ["er könne", "können"],
          ["er werde", "werden"],
          ["er wisse", "wissen"],
          ["er komme", "kommen"]
        ] },
        { type: "fill", q: "Mein Arzt: „Arbeiten Sie weniger!“ → Mein Arzt sagt, ich ___ weniger arbeiten.", answers: ["soll"], explain: "Una orden en discurso indirecto se expresa con <b>sollen</b>: <i>ich soll weniger arbeiten</i>." },
        { type: "order", q: "Ordena (TeKaMoLo): «Mañana voy a Múnich en tren por un examen.»", words: ["Ich", "fahre", "morgen", "wegen", "einer", "Prüfung", "mit", "dem", "Zug", "nach", "München."], answers: ["Morgen fahre ich wegen einer Prüfung mit dem Zug nach München."], explain: "Temporal (<i>morgen</i>) – Kausal (<i>wegen einer Prüfung</i>) – Modal (<i>mit dem Zug</i>) – Lokal (<i>nach München</i>)." },
        { type: "mc", q: "¿Cuál es el orden neutro más natural?", options: ["Ich gehe heute mit meiner Freundin ins Kino.", "Ich gehe ins Kino heute mit meiner Freundin.", "Ich gehe mit meiner Freundin ins Kino heute.", "Ich gehe ins Kino mit meiner Freundin heute."], answer: 0, explain: "TeKaMoLo: tiempo (<i>heute</i>) – modo (<i>mit meiner Freundin</i>) – lugar (<i>ins Kino</i>)." },
        { type: "tf", q: "„Ich gebe ihm es.“ es el orden correcto de los pronombres.", answer: false, explain: "Falso. Con dos pronombres, el acusativo va primero: <i>Ich gebe <b>es ihm</b>.</i>" },
        { type: "translate", q: "Este problema se puede resolver fácilmente.", answers: ["Dieses Problem lässt sich leicht lösen.", "Das Problem lässt sich leicht lösen.", "Dieses Problem kann man leicht lösen.", "Das Problem kann man leicht lösen.", "Dieses Problem kann leicht gelöst werden.", "Das Problem kann leicht gelöst werden."], explain: "«Se puede + infinitivo» = <b>sich lassen</b> + infinitivo: <i>Das Problem lässt sich leicht lösen.</i> También con <i>man kann</i> o pasiva con modal." }
      ]
    },
    // ===================== READING 1 =====================
    {
      id: "b1-2-r01",
      section: "reading",
      title: "Artículo de prensa: ¿trabajar desde casa?",
      summary: "Un artículo largo sobre el teletrabajo con preguntas de opción múltiple, como en Goethe B1 Lesen Teil 2.",
      theory: [
        { type: "text", title: "Estrategia para artículos de prensa (Lesen Teil 2)", html: "En esta parte del examen lees un artículo de periódico o revista y respondes preguntas de opción múltiple (a, b, c). Sigue estos pasos:<br>1. Lee el <b>título</b> y la primera frase: ¿de qué trata el texto?<br>2. Lee <b>las preguntas antes que el texto</b> y subraya las palabras clave.<br>3. Las preguntas siguen el <b>orden del texto</b>: busca el párrafo que corresponde a cada una.<br>4. Las opciones correctas casi nunca repiten las palabras del texto: usan <b>sinónimos</b> o paráfrasis (<i>weniger Pendler</i> → <i>weniger Verkehr</i>).<br>5. Desconfía de las opciones que contienen palabras exactas del texto pero dicen otra cosa, o que exageran (<i>alle, nie, immer, nur</i>).<br>6. No te pares en las palabras que no conoces: a menudo no son necesarias para la respuesta." },
        { type: "tip", title: "Fíjate en la gramática", html: "En los artículos verás mucha <b>pasiva</b> (<i>dass klare Regeln vereinbart werden</i>), <b>conectores</b> (<i>doch, außerdem, einerseits … andererseits</i>) y <b>Konjunktiv I</b> (<i>Entscheidend sei …</i> = según los expertos, lo decisivo es…). ¡Todo lo que has repasado en las lecciones de gramática!" },
        { type: "reading", title: "Homeoffice: Fluch oder Segen?", de: "Seit der Corona-Pandemie arbeiten in Deutschland deutlich mehr Menschen von zu Hause aus. Laut einer aktuellen Umfrage verbringt heute fast jeder vierte Beschäftigte mindestens einen Tag pro Woche im Homeoffice. Vor allem in Großstädten wie München, Hamburg oder Berlin ist das Modell beliebt.\n\nDie Vorteile liegen für viele auf der Hand: Man spart Zeit und Geld, weil der Weg ins Büro wegfällt. „Früher war ich jeden Tag fast zwei Stunden mit dem Auto unterwegs“, erzählt Sandra Keller, 38, die bei einer Versicherung arbeitet. „Jetzt kann ich morgens in Ruhe mit meinen Kindern frühstücken.“ Auch die Umwelt profitiert: Weniger Pendler bedeuten weniger Staus und weniger Abgase.\n\nDoch das Arbeiten in den eigenen vier Wänden hat auch Schattenseiten. Viele Beschäftigte berichten, dass sie ihre Kolleginnen und Kollegen vermissen. Der spontane Austausch in der Kaffeeküche fehlt, und manche fühlen sich einsam. Außerdem fällt es nicht allen leicht, Beruf und Privatleben zu trennen. „Wenn der Laptop auf dem Küchentisch steht, hört man abends oft nicht auf zu arbeiten“, sagt der Psychologe Dr. Martin Hofer. Er empfiehlt deshalb feste Arbeitszeiten und einen eigenen Arbeitsplatz, der nach Feierabend nicht benutzt wird.\n\nAuch für die Unternehmen ist die Situation nicht einfach. Einerseits können sie Büroflächen und damit Miete sparen, andererseits müssen sie in Technik und Datenschutz investieren. Viele Firmen setzen inzwischen auf ein Mischmodell: Die Angestellten arbeiten zwei oder drei Tage im Büro und den Rest der Woche zu Hause.\n\nExperten sind sich einig, dass das Homeoffice nicht wieder verschwinden wird. Entscheidend sei jedoch, dass klare Regeln vereinbart werden – sowohl für die Erreichbarkeit als auch für die Ausstattung des Arbeitsplatzes.", es: "Teletrabajo: ¿maldición o bendición?\n\nDesde la pandemia de coronavirus, en Alemania trabajan desde casa muchas más personas. Según una encuesta reciente, hoy casi uno de cada cuatro trabajadores pasa al menos un día por semana teletrabajando. El modelo es popular sobre todo en grandes ciudades como Múnich, Hamburgo o Berlín.\n\nPara muchos, las ventajas son evidentes: se ahorra tiempo y dinero porque desaparece el trayecto a la oficina. «Antes pasaba casi dos horas al día en el coche», cuenta Sandra Keller, de 38 años, que trabaja en una aseguradora. «Ahora puedo desayunar tranquilamente con mis hijos por la mañana». También se beneficia el medio ambiente: menos personas que se desplazan significa menos atascos y menos gases de escape.\n\nSin embargo, trabajar entre las propias cuatro paredes también tiene su lado negativo. Muchos trabajadores cuentan que echan de menos a sus compañeros. Falta el intercambio espontáneo en la cocina de la oficina y algunos se sienten solos. Además, no a todos les resulta fácil separar la vida laboral de la privada. «Cuando el portátil está en la mesa de la cocina, por la noche a menudo uno no deja de trabajar», dice el psicólogo Dr. Martin Hofer. Por eso recomienda horarios fijos y un puesto de trabajo propio que no se use después de la jornada.\n\nTampoco para las empresas es sencilla la situación. Por un lado pueden ahorrar superficie de oficinas y, con ello, alquiler; por otro, tienen que invertir en tecnología y protección de datos. Muchas empresas apuestan ya por un modelo mixto: los empleados trabajan dos o tres días en la oficina y el resto de la semana en casa.\n\nLos expertos coinciden en que el teletrabajo no volverá a desaparecer. Lo decisivo, sin embargo, es que se acuerden reglas claras, tanto para la disponibilidad como para el equipamiento del puesto de trabajo." }
      ],
      vocab: [
        { de: "die Umfrage, -n", es: "la encuesta" },
        { de: "der / die Beschäftigte, -n", es: "el / la trabajador/a" },
        { de: "der Pendler, - / die Pendlerin, -nen", es: "persona que se desplaza a diario al trabajo" },
        { de: "die Abgase (Pl.)", es: "los gases de escape" },
        { de: "auf der Hand liegen", es: "ser evidente" },
        { de: "die Schattenseite, -n", es: "el lado negativo" },
        { de: "vermissen", es: "echar de menos" },
        { de: "einsam", es: "solo, solitario" },
        { de: "trennen", es: "separar" },
        { de: "der Feierabend", es: "el final de la jornada laboral" },
        { de: "der Datenschutz", es: "la protección de datos" },
        { de: "die Erreichbarkeit", es: "la disponibilidad (estar localizable)" },
        { de: "die Ausstattung", es: "el equipamiento" }
      ],
      exercises: [
        { type: "mc", q: "In dem Text geht es vor allem um …", options: ["Vor- und Nachteile der Arbeit von zu Hause.", "die Corona-Pandemie in Großstädten.", "neue Bürogebäude in München.", "Probleme mit dem Auto auf dem Weg zur Arbeit."], answer: 0, explain: "El artículo presenta las ventajas (párrafo 2) y los inconvenientes (párrafos 3 y 4) del teletrabajo. Las demás opciones son detalles o no aparecen." },
        { type: "mc", q: "Laut der Umfrage arbeitet …", options: ["fast jeder vierte Beschäftigte mindestens einen Tag pro Woche zu Hause.", "die Hälfte der Beschäftigten jeden Tag zu Hause.", "in Großstädten niemand mehr im Büro.", "jeder vierte Beschäftigte nur noch im Homeoffice."], answer: 0, explain: "El texto dice «fast jeder vierte Beschäftigte mindestens einen Tag pro Woche». La última opción es una trampa: «nur noch» (solo) exagera." },
        { type: "mc", q: "Sandra Keller findet das Homeoffice gut, weil …", options: ["sie mehr Zeit für ihre Familie hat.", "sie ein neues Auto gekauft hat.", "sie bei der Versicherung mehr verdient.", "sie ihre Kollegen nicht mag."], answer: 0, explain: "Dice que ahora puede desayunar tranquilamente con sus hijos: tiene más tiempo para su familia (paráfrasis)." },
        { type: "mc", q: "Dr. Hofer rät, …", options: ["feste Arbeitszeiten und einen eigenen Arbeitsplatz zu haben.", "abends mit dem Laptop in der Küche zu arbeiten.", "nur noch im Büro zu arbeiten.", "öfter in die Kaffeeküche zu gehen."], answer: 0, explain: "«Er empfiehlt deshalb feste Arbeitszeiten und einen eigenen Arbeitsplatz»: <i>empfehlen</i> = <i>raten</i>." },
        { type: "mc", q: "Viele Firmen …", options: ["kombinieren Arbeit im Büro und zu Hause.", "haben ihre Büros komplett geschlossen.", "investieren kein Geld in Technik.", "verbieten das Homeoffice wieder."], answer: 0, explain: "«ein Mischmodell»: unos días en la oficina y otros en casa = combinar." },
        { type: "tf", q: "Laut Text profitiert auch die Umwelt vom Homeoffice.", answer: true, explain: "Verdadero: «Auch die Umwelt profitiert: Weniger Pendler bedeuten weniger Staus und weniger Abgase.»" },
        { type: "tf", q: "Allen Beschäftigten fällt es im Homeoffice leicht, Beruf und Privatleben zu trennen.", answer: false, explain: "Falso: «Außerdem fällt es <b>nicht allen</b> leicht, Beruf und Privatleben zu trennen.»" },
        { type: "mc", q: "„Die Vorteile liegen auf der Hand“ bedeutet:", options: ["Die Vorteile sind offensichtlich.", "Die Vorteile sind sehr klein.", "Man muss die Vorteile mit der Hand aufschreiben.", "Die Vorteile sind noch unklar."], answer: 0, explain: "<i>auf der Hand liegen</i> es una expresión: «ser evidente, saltar a la vista»." },
        { type: "match", q: "Une cada palabra del texto con su significado.", pairs: [
          ["der Pendler", "persona que se desplaza a diario al trabajo"],
          ["die Schattenseite", "el lado negativo"],
          ["vermissen", "echar de menos"],
          ["der Feierabend", "el final de la jornada laboral"],
          ["die Erreichbarkeit", "la disponibilidad"],
          ["die Ausstattung", "el equipamiento"]
        ] }
      ]
    },
    // ===================== READING 2 =====================
    {
      id: "b1-2-r02",
      section: "reading",
      title: "Anuncios y normas de la residencia",
      summary: "Relacionar personas con anuncios (Lesen Teil 3) y entender un reglamento interno (Lesen Teil 5).",
      theory: [
        { type: "text", title: "Estrategia: relacionar personas y anuncios", html: "En esta tarea lees la descripción de varias personas y tienes que encontrar el anuncio adecuado para cada una. ¡Ojo! Para una persona <b>no hay anuncio</b> (respuesta «0» / «keine Anzeige»).<br>1. Lee primero la situación de cada persona y subraya lo que <b>necesita</b> (¿qué busca?, ¿cuándo tiene tiempo?, ¿cuánto puede pagar?).<br>2. Busca después el anuncio: tiene que cumplir <b>todas</b> las condiciones. Un anuncio sobre el tema correcto pero en el horario equivocado <b>no sirve</b>.<br>3. Cada anuncio se usa solo una vez." },
        { type: "text", title: "Estrategia: normas e instrucciones", html: "En la última parte de Lesen lees un texto de normas (Hausordnung, condiciones de uso, instrucciones). Fíjate en las palabras que expresan <b>obligación</b> (<i>müssen, sollen, Pflicht, ist … zu machen</i>), <b>permiso</b> (<i>dürfen, erlaubt, gestattet</i>), <b>prohibición</b> (<i>nicht dürfen, verboten, nicht gestattet</i>) y las <b>excepciones</b> (<i>nur, außer, höchstens, jedoch</i>). Y recuerda que en las normas hay mucha pasiva: <i>Der Müll muss getrennt werden.</i>" },
        { type: "reading", title: "Volkshochschule Bremen – Kursangebote", de: "A  Fit im Büro\nSie sitzen den ganzen Tag am Schreibtisch und haben oft Rückenschmerzen? In diesem Kurs lernen Sie einfache Übungen, die Sie auch am Arbeitsplatz machen können. Dienstags, 18.00–19.00 Uhr, 8 Termine, 64 €.\n\nB  Kochen ohne Fleisch\nVegetarisch und vegan kochen – gesund, schnell und günstig. Bringen Sie gute Laune und eine Schürze mit! Samstag, 10.00–15.00 Uhr, 35 € inklusive Lebensmittel.\n\nC  Bewerbungstraining\nWie schreibe ich einen überzeugenden Lebenslauf? Wie bereite ich mich auf ein Vorstellungsgespräch vor? Mit vielen Übungen und persönlicher Beratung. Für Arbeitssuchende kostenlos. Montags, 9.00–12.00 Uhr.\n\nD  Smartphone für Senioren\nFotos verschicken, mit den Enkeln per Video telefonieren, Bus- und Bahnverbindungen finden: In kleinen Gruppen und mit viel Geduld erklären wir Ihnen Schritt für Schritt Ihr Gerät. Donnerstags, 10.00–11.30 Uhr, 40 €.\n\nE  Deutsch im Beruf (B1/B2)\nTelefonieren, E-Mails schreiben, an Besprechungen teilnehmen: Verbessern Sie Ihr Deutsch für den Arbeitsalltag. Abendkurs, montags und mittwochs, 19.00–20.30 Uhr, 120 €.\n\nF  Fotografieren in der Natur\nWir wandern gemeinsam durch den Stadtwald und lernen, wie man mit der eigenen Kamera Tiere und Pflanzen fotografiert. Sonntag, 9.00–13.00 Uhr, 25 €. Bitte feste Schuhe mitbringen.", es: "Universidad popular de Bremen – Oferta de cursos\n\nA  En forma en la oficina: ¿pasas todo el día sentado en el escritorio y a menudo te duele la espalda? En este curso aprendes ejercicios sencillos que puedes hacer también en el trabajo. Martes, 18–19 h, 8 sesiones, 64 €.\n\nB  Cocinar sin carne: cocina vegetariana y vegana, sana, rápida y barata. ¡Trae buen humor y un delantal! Sábado, 10–15 h, 35 € con los alimentos incluidos.\n\nC  Entrenamiento para solicitudes de empleo: ¿cómo escribo un currículum convincente? ¿Cómo me preparo para una entrevista de trabajo? Con muchos ejercicios y asesoramiento personal. Gratis para personas que buscan empleo. Lunes, 9–12 h.\n\nD  Smartphone para mayores: enviar fotos, hacer videollamadas con los nietos, encontrar conexiones de autobús y tren. En grupos pequeños y con mucha paciencia te explicamos paso a paso tu aparato. Jueves, 10–11:30 h, 40 €.\n\nE  Alemán para el trabajo (B1/B2): telefonear, escribir correos, participar en reuniones: mejora tu alemán para el día a día laboral. Curso de tarde, lunes y miércoles, 19–20:30 h, 120 €.\n\nF  Fotografía en la naturaleza: caminamos juntos por el bosque de la ciudad y aprendemos a fotografiar animales y plantas con la propia cámara. Domingo, 9–13 h, 25 €. Trae calzado resistente." },
        { type: "reading", title: "Hausordnung des Studentenwohnheims „Am Stadtpark“", de: "Liebe Bewohnerinnen und Bewohner,\ndamit sich alle im Haus wohlfühlen, bitten wir Sie, die folgenden Regeln zu beachten:\n\n1. Ruhe: Zwischen 22.00 und 7.00 Uhr muss im ganzen Haus Ruhe herrschen. Partys in den Zimmern sind nur freitags und samstags bis Mitternacht erlaubt und müssen vorher beim Hausmeister angemeldet werden.\n\n2. Küche: Die Gemeinschaftsküchen werden von allen benutzt. Bitte spülen Sie Ihr Geschirr direkt nach dem Essen und lassen Sie keine Töpfe auf dem Herd stehen. Der Kühlschrank wird jeden ersten Montag im Monat geleert.\n\n3. Müll: Der Müll muss getrennt werden. Papier, Glas, Plastik und Restmüll gehören in die entsprechenden Container im Hof.\n\n4. Fahrräder: Fahrräder dürfen nicht im Treppenhaus oder in den Fluren abgestellt werden. Benutzen Sie bitte den Fahrradkeller.\n\n5. Gäste: Besuch ist jederzeit willkommen. Gäste dürfen jedoch höchstens drei Nächte hintereinander im Wohnheim übernachten.\n\n6. Rauchen: Im ganzen Gebäude wird nicht geraucht. Rauchen ist nur im Hof erlaubt.\n\n7. Schäden: Wenn etwas kaputt ist, melden Sie es bitte so schnell wie möglich im Büro der Verwaltung (Montag bis Freitag, 9.00–12.00 Uhr).\n\nVielen Dank für Ihr Verständnis!\nIhre Wohnheimverwaltung", es: "Reglamento interno de la residencia de estudiantes «Am Stadtpark»\n\nQueridos residentes: para que todos se sientan a gusto en la casa, les pedimos que respeten las siguientes normas:\n1. Silencio: entre las 22 y las 7 h debe haber silencio en toda la casa. Las fiestas en las habitaciones solo están permitidas los viernes y sábados hasta medianoche y deben comunicarse antes al conserje.\n2. Cocina: las cocinas comunes las usan todos. Por favor, friegue sus platos justo después de comer y no deje ollas en el fuego. La nevera se vacía el primer lunes de cada mes.\n3. Basura: hay que separar la basura. Papel, vidrio, plástico y resto van en los contenedores correspondientes del patio.\n4. Bicicletas: no se pueden dejar bicicletas en la escalera ni en los pasillos. Por favor, use el sótano de bicicletas.\n5. Invitados: las visitas son bienvenidas en todo momento. Sin embargo, los invitados pueden dormir en la residencia como máximo tres noches seguidas.\n6. Fumar: en todo el edificio no se fuma. Solo está permitido fumar en el patio.\n7. Daños: si algo se rompe, comuníquelo lo antes posible en la oficina de administración (lunes a viernes, 9–12 h).\n¡Muchas gracias por su comprensión! La administración de la residencia" }
      ],
      vocab: [
        { de: "die Volkshochschule (VHS)", es: "la universidad popular (centro de cursos para adultos)" },
        { de: "der Lebenslauf, ¨-e", es: "el currículum" },
        { de: "das Vorstellungsgespräch, -e", es: "la entrevista de trabajo" },
        { de: "die Beratung", es: "el asesoramiento" },
        { de: "kostenlos", es: "gratuito" },
        { de: "die Geduld", es: "la paciencia" },
        { de: "die Hausordnung, -en", es: "el reglamento interno" },
        { de: "der Bewohner, - / die Bewohnerin, -nen", es: "el / la residente" },
        { de: "anmelden", es: "comunicar, inscribir, registrar" },
        { de: "spülen", es: "fregar (los platos)" },
        { de: "abstellen", es: "dejar, aparcar (algo)" },
        { de: "das Treppenhaus, ¨-er", es: "la escalera (del edificio)" },
        { de: "höchstens", es: "como máximo" },
        { de: "der Schaden, ¨-", es: "el daño, la avería" }
      ],
      exercises: [
        { type: "mc", q: "Marek, 45, ist arbeitslos und sucht eine neue Stelle. Er weiß nicht, wie man gute Bewerbungsunterlagen schreibt. Welche Anzeige passt?", options: ["Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", "Keine Anzeige"], answer: 2, explain: "Anuncio C: <i>Bewerbungstraining</i> (currículum, entrevista) y además gratis para personas que buscan trabajo (<i>Arbeitssuchende</i>)." },
        { type: "mc", q: "Lucía arbeitet seit einem Jahr in einer deutschen Firma. Am Telefon hat sie oft Probleme und sie möchte nach der Arbeit etwas dafür tun. Welche Anzeige passt?", options: ["Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", "Keine Anzeige"], answer: 4, explain: "Anuncio E: <i>Deutsch im Beruf</i>, incluye <i>Telefonieren</i> y es un curso de tarde (<i>Abendkurs</i>), después del trabajo." },
        { type: "mc", q: "Herr Wagner, 72, möchte seiner Enkelin in Australien Fotos schicken, aber er versteht sein neues Handy nicht. Welche Anzeige passt?", options: ["Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", "Keine Anzeige"], answer: 3, explain: "Anuncio D: curso de smartphone para mayores, con <i>Fotos verschicken</i> y videollamadas con los nietos." },
        { type: "mc", q: "Jana sucht einen Sportkurs am Wochenende, weil sie unter der Woche keine Zeit hat. Welche Anzeige passt?", options: ["Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", "Keine Anzeige"], answer: 6, explain: "Ninguna. El único curso de ejercicio (A) es los martes, no el fin de semana. F es el domingo, pero es de fotografía, no de deporte. ¡Comprueba todas las condiciones!" },
        { type: "mc", q: "Tobias ist seit Kurzem Vegetarier und weiß nicht, was er kochen soll. Er hat nur am Wochenende Zeit. Welche Anzeige passt?", options: ["Anzeige A", "Anzeige B", "Anzeige C", "Anzeige D", "Anzeige E", "Anzeige F", "Keine Anzeige"], answer: 1, explain: "Anuncio B: cocina sin carne, el sábado." },
        { type: "tf", q: "Am Samstag darf man bis 2 Uhr nachts im Zimmer feiern.", answer: false, explain: "Falso: las fiestas solo están permitidas los viernes y sábados <b>hasta medianoche</b> (<i>bis Mitternacht</i>)." },
        { type: "mc", q: "Was müssen die Bewohner mit ihrem Fahrrad machen?", options: ["Sie müssen es in den Fahrradkeller stellen.", "Sie dürfen es im Flur abstellen.", "Sie müssen es beim Hausmeister anmelden.", "Sie dürfen kein Fahrrad haben."], answer: 0, explain: "«Fahrräder dürfen <b>nicht</b> im Treppenhaus oder in den Fluren abgestellt werden. Benutzen Sie bitte den Fahrradkeller.»" },
        { type: "tf", q: "Ein Freund darf eine Woche lang im Wohnheim übernachten.", answer: false, explain: "Falso: los invitados pueden quedarse <b>höchstens drei Nächte</b> (como máximo tres noches)." },
        { type: "mc", q: "Wenn in Ihrem Zimmer die Lampe kaputt ist, …", options: ["melden Sie es im Büro der Verwaltung.", "reparieren Sie sie selbst.", "rufen Sie am Sonntag den Hausmeister an.", "schreiben Sie es auf einen Zettel am Kühlschrank."], answer: 0, explain: "Punto 7: los daños se comunican en la oficina de administración, de lunes a viernes de 9 a 12 h." }
      ]
    },
    // ===================== LISTENING 1 =====================
    {
      id: "b1-2-l01",
      section: "listening",
      title: "Una visita guiada: la fábrica de chocolate",
      summary: "Escuchar las informaciones de una guía al principio de una visita, como en Goethe B1 Hören Teil 2.",
      theory: [
        { type: "text", title: "Estrategia para Hören Teil 2", html: "En esta parte escuchas a <b>una sola persona</b> que da información a un grupo: una guía de museo, el jefe el primer día de trabajo, la responsable de un curso… Lo escuchas <b>solo una vez</b> y respondes preguntas de opción múltiple.<br>1. Antes de escuchar, lee todas las preguntas y piensa qué tipo de información buscas: ¿una hora? ¿un lugar? ¿una prohibición?<br>2. Las preguntas siguen el orden del audio.<br>3. Presta atención a palabras como <i>leider, aber, ausnahmsweise, nicht mehr, erst</i>: a menudo cambian la información (p. ej., <i>normalmente… pero hoy…</i>).<br>4. Si te pierdes una pregunta, ¡pasa a la siguiente sin dudar!" },
        { type: "audio", title: "Führung durch die Schokoladenfabrik „Süße Welt“", lines: [
          { s: "Führerin", de: "Herzlich willkommen in der Schokoladenfabrik „Süße Welt“! Mein Name ist Katrin Wolff und ich begleite Sie heute durch unser Haus." },
          { s: "Führerin", de: "Die Führung dauert ungefähr anderthalb Stunden. Am Ende haben Sie noch eine halbe Stunde Zeit für unseren Fabrikladen." },
          { s: "Führerin", de: "Bevor wir anfangen, ein paar wichtige Hinweise: In der Produktion dürfen Sie aus hygienischen Gründen nichts anfassen. Fotografieren ist dort leider auch nicht erlaubt, aber in der Ausstellung im ersten Stock können Sie so viele Fotos machen, wie Sie möchten." },
          { s: "Führerin", de: "Ihre Jacken und Taschen können Sie in die Schließfächer links neben dem Eingang legen. Dafür brauchen Sie eine Ein-Euro-Münze, die Sie später zurückbekommen." },
          { s: "Führerin", de: "Unsere Firma wurde 1898 von dem Konditor Heinrich Brandt gegründet. Damals wurde die Schokolade noch per Hand hergestellt, heute produzieren wir jeden Tag etwa zwanzig Tonnen." },
          { s: "Führerin", de: "Zuerst gehen wir in den Keller. Dort werden die Kakaobohnen gelagert, die vor allem aus Ghana und Ecuador kommen. Danach sehen wir, wie die Bohnen geröstet und gemahlen werden." },
          { s: "Führerin", de: "Im zweiten Teil der Führung besuchen wir die Abteilung, in der die Tafeln verpackt werden. Das passiert inzwischen fast vollständig automatisch." },
          { s: "Führerin", de: "Und jetzt das Beste: In unserer Probierstube dürfen Sie fünf verschiedene Sorten probieren. Wer eine Allergie hat, sagt mir bitte vorher Bescheid." },
          { s: "Führerin", de: "Noch eine letzte Information: Der Fabrikladen schließt heute ausnahmsweise schon um 17 Uhr, weil wir eine Betriebsfeier haben. So, und jetzt folgen Sie mir bitte!" }
        ], es: "¡Bienvenidos a la fábrica de chocolate «Süße Welt»! Me llamo Katrin Wolff y hoy les acompaño por nuestra casa. La visita dura aproximadamente hora y media. Al final tienen aún media hora para nuestra tienda de fábrica. Antes de empezar, algunas indicaciones importantes: en la producción, por motivos de higiene, no pueden tocar nada. Lamentablemente, allí tampoco se permite hacer fotos, pero en la exposición de la primera planta pueden hacer tantas fotos como quieran. Pueden dejar sus chaquetas y bolsos en las taquillas a la izquierda de la entrada. Para ello necesitan una moneda de un euro, que luego recuperan. Nuestra empresa fue fundada en 1898 por el pastelero Heinrich Brandt. Entonces el chocolate todavía se fabricaba a mano; hoy producimos unas veinte toneladas al día. Primero bajamos al sótano. Allí se almacenan los granos de cacao, que vienen sobre todo de Ghana y Ecuador. Después veremos cómo se tuestan y se muelen los granos. En la segunda parte de la visita vamos al departamento donde se empaquetan las tabletas. Eso ya se hace de forma casi totalmente automática. Y ahora lo mejor: en nuestra sala de degustación pueden probar cinco variedades distintas. Quien tenga alguna alergia, que me avise antes, por favor. Una última información: hoy, excepcionalmente, la tienda cierra ya a las 17 h porque tenemos una fiesta de empresa. ¡Y ahora síganme, por favor!" }
      ],
      vocab: [
        { de: "die Führung, -en", es: "la visita guiada" },
        { de: "begleiten", es: "acompañar" },
        { de: "anderthalb", es: "uno y medio" },
        { de: "der Hinweis, -e", es: "la indicación, el aviso" },
        { de: "anfassen", es: "tocar" },
        { de: "das Schließfach, ¨-er", es: "la taquilla" },
        { de: "die Münze, -n", es: "la moneda" },
        { de: "gründen", es: "fundar" },
        { de: "herstellen", es: "fabricar, producir" },
        { de: "lagern", es: "almacenar" },
        { de: "verpacken", es: "empaquetar, embalar" },
        { de: "ausnahmsweise", es: "excepcionalmente" },
        { de: "die Betriebsfeier, -n", es: "la fiesta de empresa" }
      ],
      exercises: [
        { type: "mc", q: "Wie lange dauert die Führung?", audio: "Die Führung dauert ungefähr anderthalb Stunden. Am Ende haben Sie noch eine halbe Stunde Zeit für unseren Fabrikladen.", options: ["etwa 90 Minuten", "eine halbe Stunde", "zwei Stunden", "eine Stunde"], answer: 0, explain: "<i>anderthalb Stunden</i> = hora y media = 90 minutos. La media hora es el tiempo para la tienda." },
        { type: "mc", q: "Wo darf man fotografieren?", audio: "In der Produktion dürfen Sie aus hygienischen Gründen nichts anfassen. Fotografieren ist dort leider auch nicht erlaubt, aber in der Ausstellung im ersten Stock können Sie so viele Fotos machen, wie Sie möchten.", options: ["In der Ausstellung im ersten Stock.", "In der Produktion.", "Im Keller.", "Nirgendwo."], answer: 0, explain: "En la producción está prohibido, <b>pero</b> (<i>aber</i>) en la exposición de la primera planta se puede." },
        { type: "mc", q: "Was braucht man für die Schließfächer?", audio: "Ihre Jacken und Taschen können Sie in die Schließfächer links neben dem Eingang legen. Dafür brauchen Sie eine Ein-Euro-Münze, die Sie später zurückbekommen.", options: ["eine Ein-Euro-Münze", "einen Schlüssel von der Kasse", "eine Eintrittskarte", "nichts"], answer: 0, explain: "«Dafür brauchen Sie eine Ein-Euro-Münze» (y luego se recupera)." },
        { type: "tf", q: "Heute wird die Schokolade noch per Hand hergestellt.", audio: "Unsere Firma wurde 1898 von dem Konditor Heinrich Brandt gegründet. Damals wurde die Schokolade noch per Hand hergestellt, heute produzieren wir jeden Tag etwa zwanzig Tonnen.", answer: false, explain: "Falso: <b>damals</b> (entonces, en 1898) se hacía a mano; hoy se producen 20 toneladas al día." },
        { type: "mc", q: "Was passiert im Keller?", audio: "Zuerst gehen wir in den Keller. Dort werden die Kakaobohnen gelagert, die vor allem aus Ghana und Ecuador kommen.", options: ["Dort werden die Kakaobohnen gelagert.", "Dort werden die Tafeln verpackt.", "Dort ist die Probierstube.", "Dort ist der Fabrikladen."], answer: 0, explain: "«Dort werden die Kakaobohnen gelagert»: pasiva en presente (se almacenan)." },
        { type: "tf", q: "Personen mit einer Allergie sollen vor dem Probieren mit der Führerin sprechen.", audio: "In unserer Probierstube dürfen Sie fünf verschiedene Sorten probieren. Wer eine Allergie hat, sagt mir bitte vorher Bescheid.", answer: true, explain: "Verdadero: «Wer eine Allergie hat, sagt mir bitte vorher Bescheid» (que me avise antes)." },
        { type: "mc", q: "Warum schließt der Fabrikladen heute früher?", audio: "Der Fabrikladen schließt heute ausnahmsweise schon um 17 Uhr, weil wir eine Betriebsfeier haben.", options: ["Weil es eine Betriebsfeier gibt.", "Weil Sonntag ist.", "Weil die Verkäuferin krank ist.", "Weil keine Schokolade mehr da ist."], answer: 0, explain: "<i>ausnahmsweise</i> (excepcionalmente) + causa con <i>weil</i>: hay una fiesta de empresa." },
        { type: "dictation", audio: "Damals wurde die Schokolade noch per Hand hergestellt." },
        { type: "dictation", audio: "Ihre Jacken und Taschen können Sie in die Schließfächer legen." }
      ]
    },
    // ===================== LISTENING 2 =====================
    {
      id: "b1-2-l02",
      section: "listening",
      title: "Debate en la radio: ¿semana de cuatro días?",
      summary: "Una discusión radiofónica con moderadora y dos invitados: ¿quién dice qué? (Goethe B1 Hören Teil 4).",
      theory: [
        { type: "text", title: "Estrategia para «Wer sagt was?» (Hören Teil 4)", html: "Escuchas una discusión de radio con una <b>moderadora</b> y <b>dos invitados</b> que tienen opiniones distintas. Tienes que decidir quién dice cada afirmación. Lo oyes <b>dos veces</b>.<br>1. Al principio la moderadora presenta a los invitados: apunta sus nombres y su profesión; eso te ayuda a adivinar su postura.<br>2. Las afirmaciones del ejercicio son <b>paráfrasis</b>: no esperes oír las mismas palabras.<br>3. Cuidado con las preguntas de la moderadora: a veces ella también dice algo que corresponde a una afirmación (por ejemplo, cuando resume opiniones de los oyentes).<br>4. Fíjate en las palabras que muestran acuerdo o desacuerdo: <i>Da haben Sie recht, Das sehe ich anders, Trotzdem…, Ich bin skeptisch</i>." },
        { type: "audio", title: "Radiosendung „Thema des Tages“: Die Vier-Tage-Woche", lines: [
          { s: "Moderatorin", de: "Guten Abend und willkommen zu „Thema des Tages“. Heute sprechen wir über die Vier-Tage-Woche. Bei mir im Studio sind Sabine Demir, Arbeitspsychologin, und Jonas Albers, der eine Bäckerei mit dreißig Angestellten leitet. Frau Demir, immer mehr Firmen testen die Vier-Tage-Woche. Warum?" },
          { s: "Frau Demir", de: "Weil die Ergebnisse sehr positiv sind. Studien zeigen, dass Beschäftigte mit einem zusätzlichen freien Tag zufriedener und seltener krank sind. Und das Erstaunliche ist: Sie schaffen in vier Tagen oft genauso viel wie vorher in fünf." },
          { s: "Moderatorin", de: "Herr Albers, Sie sind skeptisch. Warum?" },
          { s: "Herr Albers", de: "Für ein Büro mag das funktionieren. Aber eine Bäckerei ist an sechs Tagen in der Woche geöffnet. Wenn meine Leute nur noch vier Tage arbeiten, müsste ich mehr Personal einstellen, und das finde ich zurzeit einfach nicht." },
          { s: "Frau Demir", de: "Das verstehe ich. Ich glaube auch nicht, dass es ein Modell für alle gibt. Aber gerade wegen des Fachkräftemangels kann die Vier-Tage-Woche helfen: Junge Leute suchen heute Arbeitgeber, die ihnen mehr Freizeit bieten." },
          { s: "Herr Albers", de: "Da haben Sie recht, das merke ich bei Bewerbungsgesprächen. Trotzdem: Wer soll das bezahlen? Wenn ich die Preise erhöhe, kaufen die Kunden ihre Brötchen im Supermarkt." },
          { s: "Moderatorin", de: "Wir haben auch unsere Hörerinnen und Hörer gefragt. Viele haben geschrieben, dass sie lieber zehn Stunden an vier Tagen arbeiten würden als acht Stunden an fünf Tagen. Frau Demir, ist das gesund?" },
          { s: "Frau Demir", de: "Nicht unbedingt. Zehn Stunden konzentrierte Arbeit sind sehr anstrengend. Besser wäre es, die Arbeitszeit insgesamt etwas zu reduzieren und die Abläufe effizienter zu machen, zum Beispiel mit weniger und kürzeren Besprechungen." },
          { s: "Herr Albers", de: "Bei uns gibt es kaum Besprechungen, wir backen! Aber ich könnte mir vorstellen, flexible Modelle anzubieten: Wer möchte, arbeitet vier Tage, und wer lieber fünf kürzere Tage hat, kann das auch." },
          { s: "Moderatorin", de: "Das klingt nach einem Kompromiss. Vielen Dank Ihnen beiden für das Gespräch!" }
        ], es: "Moderadora: Buenas tardes y bienvenidos a «Tema del día». Hoy hablamos de la semana de cuatro días. Conmigo en el estudio están Sabine Demir, psicóloga del trabajo, y Jonas Albers, que dirige una panadería con treinta empleados. Señora Demir, cada vez más empresas prueban la semana de cuatro días. ¿Por qué?\nDemir: Porque los resultados son muy positivos. Los estudios muestran que los trabajadores con un día libre adicional están más satisfechos y se ponen enfermos con menos frecuencia. Y lo sorprendente es que a menudo consiguen hacer en cuatro días lo mismo que antes en cinco.\nModeradora: Señor Albers, usted es escéptico. ¿Por qué?\nAlbers: Para una oficina puede que funcione. Pero una panadería abre seis días a la semana. Si mi gente solo trabaja cuatro días, tendría que contratar más personal, y ahora mismo simplemente no lo encuentro.\nDemir: Lo entiendo. Yo tampoco creo que haya un modelo para todos. Pero precisamente por la falta de personal cualificado, la semana de cuatro días puede ayudar: hoy los jóvenes buscan empleadores que les ofrezcan más tiempo libre.\nAlbers: En eso tiene razón, lo noto en las entrevistas de trabajo. Aun así: ¿quién lo paga? Si subo los precios, los clientes comprarán los panecillos en el supermercado.\nModeradora: También hemos preguntado a nuestros oyentes. Muchos han escrito que preferirían trabajar diez horas cuatro días que ocho horas cinco días. Señora Demir, ¿es eso sano?\nDemir: No necesariamente. Diez horas de trabajo concentrado son muy agotadoras. Sería mejor reducir un poco el tiempo de trabajo en total y hacer los procesos más eficientes, por ejemplo con menos reuniones y más cortas.\nAlbers: ¡Nosotros casi no tenemos reuniones, horneamos! Pero me podría imaginar ofrecer modelos flexibles: quien quiera, trabaja cuatro días, y quien prefiera cinco días más cortos, también puede.\nModeradora: Eso suena a compromiso. ¡Muchas gracias a los dos por la conversación!" }
      ],
      vocab: [
        { de: "die Vier-Tage-Woche", es: "la semana laboral de cuatro días" },
        { de: "skeptisch", es: "escéptico" },
        { de: "zusätzlich", es: "adicional" },
        { de: "das Ergebnis, -se", es: "el resultado" },
        { de: "einstellen", es: "contratar" },
        { de: "der Fachkräftemangel", es: "la falta de personal cualificado" },
        { de: "der Arbeitgeber, -", es: "el empleador, la empresa" },
        { de: "erhöhen", es: "subir, aumentar" },
        { de: "die Abläufe (Pl.)", es: "los procesos" },
        { de: "die Besprechung, -en", es: "la reunión" },
        { de: "sich etwas vorstellen können", es: "poder imaginarse algo" },
        { de: "der Kompromiss, -e", es: "el compromiso, el acuerdo intermedio" }
      ],
      exercises: [
        { type: "mc", q: "Wer sagt das? „Mit einem zusätzlichen freien Tag sind Arbeitnehmer weniger oft krank.“", lines: [{ s: "Frau Demir", de: "Studien zeigen, dass Beschäftigte mit einem zusätzlichen freien Tag zufriedener und seltener krank sind." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 1, explain: "Frau Demir: «seltener krank» = «weniger oft krank»." },
        { type: "mc", q: "Wer sagt das? „Es ist im Moment schwierig, neue Mitarbeiter zu finden.“", lines: [{ s: "Herr Albers", de: "Wenn meine Leute nur noch vier Tage arbeiten, müsste ich mehr Personal einstellen, und das finde ich zurzeit einfach nicht." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 2, explain: "Herr Albers: «mehr Personal … das finde ich zurzeit einfach nicht»." },
        { type: "mc", q: "Wer sagt das? „Höhere Preise könnten Kunden zur Konkurrenz treiben.“", lines: [{ s: "Herr Albers", de: "Wenn ich die Preise erhöhe, kaufen die Kunden ihre Brötchen im Supermarkt." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 2, explain: "Herr Albers teme que, si sube los precios, los clientes compren en el supermercado (la competencia)." },
        { type: "mc", q: "Wer sagt das? „Viele Menschen würden lieber an vier langen Tagen arbeiten.“", lines: [{ s: "Moderatorin", de: "Viele haben geschrieben, dass sie lieber zehn Stunden an vier Tagen arbeiten würden als acht Stunden an fünf Tagen." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 0, explain: "La moderadora resume lo que escribieron los oyentes. ¡Ella también puede ser la respuesta!" },
        { type: "mc", q: "Wer sagt das? „Sehr lange Arbeitstage sind nicht unbedingt gesund.“", lines: [{ s: "Frau Demir", de: "Nicht unbedingt. Zehn Stunden konzentrierte Arbeit sind sehr anstrengend." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 1, explain: "Frau Demir responde que diez horas de trabajo concentrado son muy agotadoras." },
        { type: "mc", q: "Wer sagt das? „Die Mitarbeiter sollten selbst wählen können, wie sie arbeiten.“", lines: [{ s: "Herr Albers", de: "Aber ich könnte mir vorstellen, flexible Modelle anzubieten: Wer möchte, arbeitet vier Tage, und wer lieber fünf kürzere Tage hat, kann das auch." }], options: ["die Moderatorin", "Frau Demir", "Herr Albers"], answer: 2, explain: "Herr Albers propone modelos flexibles: cada uno elige cuatro días o cinco más cortos." },
        { type: "tf", q: "Frau Demir meint, dass die Vier-Tage-Woche für jede Firma passt.", lines: [{ s: "Frau Demir", de: "Das verstehe ich. Ich glaube auch nicht, dass es ein Modell für alle gibt." }], answer: false, explain: "Falso: «Ich glaube auch nicht, dass es ein Modell für alle gibt.»" },
        { type: "tf", q: "Herr Albers merkt bei Bewerbungsgesprächen, dass junge Leute mehr Freizeit wollen.", lines: [{ s: "Frau Demir", de: "Junge Leute suchen heute Arbeitgeber, die ihnen mehr Freizeit bieten." }, { s: "Herr Albers", de: "Da haben Sie recht, das merke ich bei Bewerbungsgesprächen." }], answer: true, explain: "Verdadero: «Da haben Sie recht, das merke ich bei Bewerbungsgesprächen.»" },
        { type: "dictation", audio: "Junge Leute suchen heute Arbeitgeber, die ihnen mehr Freizeit bieten." }
      ]
    },
    // ===================== WRITING 1 =====================
    {
      id: "b1-2-w01",
      section: "writing",
      title: "Correo formal: disculparse, pedir y quejarse",
      summary: "Escribir un correo breve y formal a una profesora, un jefe o una administración (Goethe B1 Schreiben Teil 3, unas 40 palabras).",
      theory: [
        { type: "text", title: "La tarea", html: "En el <b>Teil 3</b> de Schreiben escribes un mensaje <b>formal</b> breve (unas <b>40 palabras</b>, unos 15 minutos) a alguien a quien tratas de <i>Sie</i>: tu profesora, tu jefe, tu casero, una empresa… Normalmente tienes que <b>disculparte</b> (no puedes ir a una cita), <b>pedir</b> algo o <b>quejarte</b> amablemente.<br>Se valora: que cumplas la tarea (todos los puntos), que uses el <b>registro formal</b> de forma coherente (<i>Sie, Ihnen, Ihr</i> con mayúscula) y que el correo tenga saludo, texto y despedida." },
        { type: "table", title: "Estructura del correo formal", headers: ["Parte", "Ejemplos", "Observación"], rows: [
          ["Saludo (Anrede)", "Sehr geehrte Frau Neumann, / Sehr geehrter Herr Krüger, / Sehr geehrte Damen und Herren,", "Coma al final; la frase siguiente empieza en minúscula."],
          ["Saludo semiformal", "Liebe Frau Neumann, / Lieber Herr Krüger,", "Para una profesora o un jefe con quien tienes buena relación."],
          ["Motivo", "ich schreibe Ihnen, weil … / leider muss ich Ihnen mitteilen, dass …", "Di enseguida por qué escribes."],
          ["Disculpa / problema", "Es tut mir sehr leid, dass … / Bitte entschuldigen Sie, dass …", "Da una razón con weil, da o denn."],
          ["Petición / propuesta", "Könnten Sie mir bitte … ? / Wäre es möglich, … zu …? / Ich wäre Ihnen dankbar, wenn …", "Konjunktiv II = cortesía."],
          ["Cierre", "Vielen Dank im Voraus. / Ich freue mich auf Ihre Antwort.", ""],
          ["Despedida", "Mit freundlichen Grüßen / Viele Grüße + tu nombre", "Sin coma después de «Grüßen»."]
        ] },
        { type: "examples", title: "Disculparse y explicar", items: [
          { de: "<b>Leider</b> kann ich nächsten Montag nicht zum Kurs kommen, <b>weil</b> ich einen Arzttermin habe.", es: "Lamentablemente, el lunes que viene no puedo ir al curso porque tengo cita con el médico." },
          { de: "<b>Es tut mir sehr leid</b>, dass ich gestern nicht Bescheid gesagt habe.", es: "Siento mucho no haber avisado ayer." },
          { de: "<b>Bitte entschuldigen Sie</b>, dass ich mich erst jetzt melde.", es: "Disculpe que no me ponga en contacto hasta ahora." },
          { de: "Ich <b>hätte</b> Sie früher informieren <b>sollen</b>.", es: "Debería haberle informado antes." }
        ] },
        { type: "examples", title: "Pedir, proponer y quejarse con cortesía", items: [
          { de: "<b>Könnten Sie</b> mir bitte die Unterlagen per E-Mail schicken?", es: "¿Podría enviarme los documentos por correo electrónico, por favor?" },
          { de: "<b>Wäre es möglich</b>, den Termin auf Donnerstag zu verschieben?", es: "¿Sería posible aplazar la cita al jueves?" },
          { de: "<b>Ich wäre Ihnen sehr dankbar, wenn</b> Sie mir einen neuen Termin geben könnten.", es: "Le estaría muy agradecido si pudiera darme una nueva cita." },
          { de: "<b>Ich möchte mich über</b> den Lärm in der Nachbarwohnung <b>beschweren</b>.", es: "Quiero quejarme del ruido del piso de al lado." },
          { de: "<b>Leider muss ich Ihnen mitteilen, dass</b> die Heizung seit drei Tagen nicht funktioniert.", es: "Lamentablemente, debo comunicarle que la calefacción no funciona desde hace tres días." },
          { de: "<b>Ich freue mich auf</b> Ihre Antwort.", es: "Quedo a la espera de su respuesta." }
        ] },
        { type: "tip", title: "40 palabras pasan muy rápido", html: "No escribas una introducción larga. Un buen esquema: <b>saludo</b> → <b>motivo/disculpa + razón</b> (1–2 frases) → <b>petición o propuesta</b> (1 frase) → <b>cierre</b> → <b>despedida y nombre</b>. Usa al menos un conector (<i>weil, deshalb, aber</i>) y una forma de Konjunktiv II (<i>könnten, wäre</i>)." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ Traducir «Estimada señora Neumann» por <i>Liebe Frau Neumann</i> en un correo muy formal (una queja, una empresa): <i>Liebe</i> equivale a «Querida»; usa <b>Sehr geehrte</b>.<br>❌ <i>Hallo Herr Krüger!</i> → demasiado informal para una queja o una carta oficial.<br>❌ <i>Ich möchte Ihnen fragen …</i> → ✅ <i>Ich möchte <b>Sie</b> fragen …</i> (<i>fragen</i> + acusativo).<br>❌ Mezclar <i>du</i> y <i>Sie</i>: <i>Könnten Sie mir dein Buch geben?</i> → ✅ <i><b>Ihr</b> Buch</i>.<br>❌ <i>Mit freundlichen Grüßen,</i> → sin coma." }
      ],
      vocab: [
        { de: "Sehr geehrte / Sehr geehrter …", es: "Estimada / Estimado …" },
        { de: "mitteilen", es: "comunicar" },
        { de: "sich entschuldigen", es: "disculparse" },
        { de: "sich melden", es: "ponerse en contacto, dar señales de vida" },
        { de: "die Unterlagen (Pl.)", es: "los documentos, el material" },
        { de: "verschieben", es: "aplazar" },
        { de: "dankbar", es: "agradecido" },
        { de: "sich beschweren über + A", es: "quejarse de" },
        { de: "der Arzttermin, -e", es: "la cita médica" },
        { de: "im Voraus", es: "de antemano" },
        { de: "Mit freundlichen Grüßen", es: "Atentamente, un cordial saludo" }
      ],
      exercises: [
        { type: "mc", q: "¿Qué saludo es correcto para un correo formal a la señora Schmidt?", options: ["Sehr geehrte Frau Schmidt,", "Sehr geehrter Frau Schmidt,", "Hallo Frau Schmidt!", "Liebe Schmidt,"], answer: 0, explain: "Para una mujer: <b>Sehr geehrte</b> (sin -r) + <i>Frau</i> + apellido, con coma al final." },
        { type: "fill", q: "Mit freundlichen ___", answers: ["Grüßen"], explain: "La despedida formal estándar es <i>Mit freundlichen <b>Grüßen</b></i> (dativo plural), sin coma." },
        { type: "mc", q: "¿Qué frase es la más adecuada para pedir algo a tu jefe?", options: ["Könnten Sie mir bitte die Unterlagen schicken?", "Schick mir die Unterlagen!", "Sie müssen mir die Unterlagen schicken.", "Ich will die Unterlagen."], answer: 0, explain: "El Konjunktiv II (<i>Könnten Sie …?</i>) + <i>bitte</i> es la forma cortés. Las demás suenan a orden o exigencia." },
        { type: "order", q: "Ordena: «Siento mucho no poder venir mañana al curso.»", words: ["Es", "tut", "mir", "sehr", "leid,", "dass", "ich", "morgen", "nicht", "zum", "Kurs", "kommen", "kann."], explain: "<i>Es tut mir leid, dass …</i> + verbo conjugado al final (<i>kommen kann</i>)." },
        { type: "match", q: "Une cada intención con la frase adecuada.", pairs: [
          ["disculparse", "Bitte entschuldigen Sie, dass ich mich so spät melde."],
          ["pedir ayuda", "Ich wäre Ihnen dankbar, wenn Sie mir helfen könnten."],
          ["quejarse", "Ich möchte mich über den Lärm beschweren."],
          ["cerrar el correo", "Ich freue mich auf Ihre Antwort."],
          ["proponer un cambio", "Wäre es möglich, den Termin auf Freitag zu verschieben?"]
        ] },
        { type: "write", prompt: "Tu profesora del curso de alemán, la señora Neumann, ha organizado una visita a un museo el próximo sábado. No puedes ir. Escríbele un correo (unas 40 palabras): discúlpate de forma educada, explica por qué no puedes ir y pregúntale si puede enviarte información sobre la visita. No olvides el saludo y la despedida.", minWords: 40, checklist: [
          { label: "Saludo formal (Sehr geehrte / Liebe Frau Neumann)", keywords: ["geehrte", "liebe frau"] },
          { label: "Disculpa", keywords: ["entschuldig", "leid", "leider"] },
          { label: "Razón con conector", keywords: ["weil", "denn", "da ich", "da mein"] },
          { label: "Petición cortés", keywords: ["könnten", "koennten", "wäre", "waere", "würden", "wuerden"] },
          { label: "Información / material de la visita", keywords: ["information", "unterlagen", "material", "museum"] },
          { label: "Despedida formal", keywords: ["grüß", "grues", "gruss"] }
        ], model: "Sehr geehrte Frau Neumann,\nleider kann ich am Samstag nicht an der Exkursion ins Museum teilnehmen, weil meine Schwester heiratet. Das tut mir sehr leid. Könnten Sie mir vielleicht die Informationen über die Ausstellung per E-Mail schicken? Ich möchte das Museum gern später besuchen.\nVielen Dank im Voraus!\nMit freundlichen Grüßen\nCarmen López" },
        { type: "write", prompt: "Trabajas en una empresa alemana. Tienes vacaciones del 10 al 21 de julio, pero un amigo se casa en España el 28 de julio. Escribe a tu jefe, el señor Krüger (unas 40 palabras): explica la situación, pregunta si puedes cambiar tus vacaciones y propón nuevas fechas.", minWords: 40, checklist: [
          { label: "Saludo formal (Sehr geehrter / Lieber Herr Krüger)", keywords: ["geehrter", "lieber herr"] },
          { label: "Vacaciones", keywords: ["urlaub"] },
          { label: "Razón (boda)", keywords: ["hochzeit", "heirat"] },
          { label: "Pregunta cortés", keywords: ["könnte", "koennte", "wäre", "waere", "möglich", "moeglich"] },
          { label: "Nuevas fechas", keywords: ["juli", "august", "statt", "vom"] },
          { label: "Despedida formal", keywords: ["grüß", "grues", "gruss"] }
        ], model: "Sehr geehrter Herr Krüger,\nmein Urlaub ist vom 10. bis 21. Juli geplant. Leider habe ich erst jetzt erfahren, dass ein guter Freund am 28. Juli in Spanien heiratet. Wäre es möglich, meinen Urlaub zu verschieben? Ich würde gern vom 24. Juli bis 4. August freinehmen.\nVielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\nJavier Martín" }
      ]
    },
    // ===================== WRITING 2 =====================
    {
      id: "b1-2-w02",
      section: "writing",
      title: "Texto de opinión en un foro",
      summary: "Dar tu opinión con ventajas e inconvenientes en unas 80 palabras (Goethe B1 Schreiben Teil 2).",
      theory: [
        { type: "text", title: "La tarea", html: "En el <b>Teil 2</b> de Schreiben lees un comentario en un foro o el tema de un programa de televisión (p. ej. <i>Handys in der Schule – ja oder nein?</i>) y escribes tu <b>opinión</b> en unas <b>80 palabras</b> (unos 25 minutos).<br>Un texto de opinión convincente tiene: una <b>introducción</b> que nombra el tema, tu <b>opinión</b> clara, <b>argumentos</b> a favor y en contra, un <b>ejemplo</b> o experiencia personal y una <b>conclusión</b>. En un foro el registro es neutro; puedes empezar con <i>Hallo zusammen,</i> o sin saludo." },
        { type: "table", title: "Expresiones útiles", headers: ["Función", "Redemittel"], rows: [
          ["Introducir el tema", "In dem Beitrag geht es um … / Das Thema … wird oft diskutiert."],
          ["Dar tu opinión", "Meiner Meinung nach … / Ich bin der Meinung, dass … / Ich finde (nicht), dass …"],
          ["Argumento a favor", "Ein großer Vorteil ist, dass … / Dafür spricht, dass … / Positiv ist, dass …"],
          ["Argumento en contra", "Ein Nachteil ist, dass … / Dagegen spricht, dass … / Problematisch finde ich, dass …"],
          ["Contrastar", "Einerseits …, andererseits … / Zwar …, aber … / Obwohl …, …"],
          ["Ejemplo / experiencia", "Zum Beispiel … / Ich habe selbst erlebt, dass … / Bei mir ist es so: …"],
          ["Conclusión", "Alles in allem … / Zusammenfassend kann man sagen, dass … / Deshalb finde ich …"]
        ] },
        { type: "examples", title: "Frases modelo", items: [
          { de: "<b>Meiner Meinung nach</b> sollten Kinder erst mit zwölf Jahren ein Handy bekommen.", es: "En mi opinión, los niños deberían tener móvil a partir de los doce años.", note: "Meiner Meinung nach ocupa la posición 1 → inversión." },
          { de: "<b>Ich bin der Meinung, dass</b> Homeoffice die Lebensqualität verbessert.", es: "Opino que el teletrabajo mejora la calidad de vida." },
          { de: "<b>Ein großer Vorteil ist, dass</b> man weniger Zeit im Verkehr verliert.", es: "Una gran ventaja es que se pierde menos tiempo en el tráfico." },
          { de: "<b>Dagegen spricht, dass</b> viele Menschen sich zu Hause einsam fühlen.", es: "En contra está que muchas personas se sienten solas en casa." },
          { de: "<b>Einerseits</b> ist Fliegen billig, <b>andererseits</b> schadet es der Umwelt.", es: "Por un lado, volar es barato; por otro, perjudica al medio ambiente." },
          { de: "<b>Ich habe selbst erlebt, dass</b> man ohne Handy besser lernen kann.", es: "He comprobado yo mismo que sin móvil se aprende mejor." },
          { de: "<b>Alles in allem</b> finde ich die Idee gut, <b>aber</b> man braucht klare Regeln.", es: "En resumen, la idea me parece buena, pero hacen falta reglas claras." }
        ] },
        { type: "tip", title: "Usa la gramática de este nivel", html: "Con poco esfuerzo tu texto sube de nivel: un conector doble (<i>nicht nur … sondern auch, zwar … aber, je … desto</i>), un conector concesivo (<i>obwohl, trotzdem</i>), una pasiva (<i>Handys sollten verboten werden</i>) y un Konjunktiv II (<i>Es wäre besser, wenn …</i>). Pero no sacrifiques la claridad: frases cortas y correctas valen más que frases largas con errores." },
        { type: "warning", title: "Errores típicos de hispanohablantes", html: "❌ <i>In meiner Meinung …</i> (calco de «en mi opinión») → ✅ <i><b>Meiner Meinung nach</b> …</i><br>❌ <i>Meiner Meinung nach das ist gut.</i> → ✅ <i>Meiner Meinung nach <b>ist das</b> gut.</i><br>❌ <i>Ich bin einverstanden mit dem Autor.</i> es posible, pero más natural: <i>Ich stimme dem Autor zu.</i> / <i>Ich sehe das genauso.</i><br>❌ <i>Ich denke, dass es ist wichtig.</i> → ✅ <i>…, dass es wichtig <b>ist</b>.</i><br>❌ Escribir solo ventajas: el examen pide normalmente argumentos de <b>los dos</b> lados." }
      ],
      vocab: [
        { de: "der Beitrag, ¨-e", es: "la publicación, el comentario (en un foro)" },
        { de: "meiner Meinung nach", es: "en mi opinión" },
        { de: "der Vorteil, -e", es: "la ventaja" },
        { de: "der Nachteil, -e", es: "el inconveniente" },
        { de: "dafür / dagegen sprechen", es: "hablar a favor / en contra" },
        { de: "einerseits … andererseits", es: "por un lado… por otro" },
        { de: "zustimmen + D", es: "estar de acuerdo con" },
        { de: "erleben", es: "vivir, experimentar" },
        { de: "alles in allem", es: "en resumen, en general" },
        { de: "verbieten (verbot, verboten)", es: "prohibir" },
        { de: "schaden + D", es: "perjudicar" }
      ],
      exercises: [
        { type: "mc", q: "„Meiner Meinung nach ___ das Homeoffice sehr praktisch.“", options: ["ist", "es ist", "sei", "sind"], answer: 0, explain: "<i>Meiner Meinung nach</i> ocupa la posición 1 → el verbo va inmediatamente después: <b>ist</b> das Homeoffice." },
        { type: "fill", q: "Einerseits spart man Zeit, ___ fehlt der Kontakt zu den Kollegen.", answers: ["andererseits"], explain: "<b>einerseits … andererseits</b> = por un lado… por otro. <i>andererseits</i> ocupa la posición 1 → <i>fehlt der Kontakt</i>." },
        { type: "order", q: "Ordena: «En mi opinión, los móviles deberían prohibirse en clase.»", words: ["Meiner", "Meinung", "nach", "sollten", "Handys", "im", "Unterricht", "verboten", "werden."], explain: "Inversión tras <i>Meiner Meinung nach</i> + pasiva con modal: <i>sollten … verboten werden</i>." },
        { type: "match", q: "Une cada función con la expresión adecuada.", pairs: [
          ["dar tu opinión", "Ich bin der Meinung, dass …"],
          ["argumento a favor", "Ein großer Vorteil ist, dass …"],
          ["argumento en contra", "Dagegen spricht, dass …"],
          ["dar un ejemplo personal", "Ich habe selbst erlebt, dass …"],
          ["concluir", "Alles in allem finde ich, dass …"]
        ] },
        { type: "tf", q: "En el Teil 2 de Schreiben hay que escribir unas 80 palabras y dar tu opinión sobre un tema.", answer: true, explain: "Verdadero: unas 80 palabras, con tu opinión y argumentos." },
        { type: "write", prompt: "En un foro de padres se discute: «Handys in der Schule – sollten sie verboten werden?». Escribe tu opinión (unas 80 palabras): di qué piensas, da al menos un argumento a favor y otro en contra, cuenta un ejemplo o experiencia y termina con una conclusión.", minWords: 80, checklist: [
          { label: "Opinión clara", keywords: ["meinung", "finde", "denke", "glaube"] },
          { label: "Argumento a favor", keywords: ["vorteil", "dafür", "positiv"] },
          { label: "Argumento en contra", keywords: ["nachteil", "dagegen", "problem", "negativ"] },
          { label: "Ejemplo o experiencia", keywords: ["beispiel", "erlebt", "erfahrung", "selbst"] },
          { label: "Conector concesivo o doble", keywords: ["obwohl", "trotzdem", "einerseits", "zwar", "nicht nur"] },
          { label: "Conclusión", keywords: ["allem", "zusammenfassend", "insgesamt", "deshalb", "deswegen"] }
        ], model: "Hallo zusammen,\nin diesem Beitrag geht es um die Frage, ob Handys in der Schule verboten werden sollten. Meiner Meinung nach ist ein Verbot im Unterricht sinnvoll. Ein großer Vorteil ist, dass die Schüler sich besser konzentrieren. Ich habe selbst erlebt, dass ich ohne Handy viel schneller lerne. Andererseits kann das Handy auch nützlich sein, zum Beispiel für Recherchen oder Lern-Apps. Außerdem wollen Eltern ihre Kinder in Notfällen erreichen. Alles in allem finde ich: In den Pausen ja, im Unterricht nur, wenn der Lehrer es erlaubt." },
        { type: "write", prompt: "En un programa de televisión se pregunta: «Sollten wir für den Urlaub nicht mehr fliegen?». Escribe tu opinión en el foro del programa (unas 80 palabras) con ventajas e inconvenientes de volar, una experiencia personal y una conclusión.", minWords: 80, checklist: [
          { label: "Opinión clara", keywords: ["meinung", "finde", "denke", "glaube"] },
          { label: "Ventaja", keywords: ["vorteil", "dafür", "schnell", "billig", "günstig", "guenstig"] },
          { label: "Inconveniente", keywords: ["nachteil", "dagegen", "umwelt", "klima"] },
          { label: "Experiencia o ejemplo", keywords: ["beispiel", "erlebt", "letzten", "selbst", "einmal"] },
          { label: "Conector", keywords: ["obwohl", "trotzdem", "einerseits", "zwar", "deshalb", "weil"] },
          { label: "Conclusión", keywords: ["allem", "zusammenfassend", "insgesamt", "deshalb", "deswegen"] }
        ], model: "Ich finde das Thema sehr wichtig. Einerseits ist Fliegen schnell und oft billiger als der Zug. Wenn ich meine Familie in Spanien besuche, fliege ich, denn mit dem Zug würde ich fast zwei Tage brauchen. Andererseits schadet Fliegen dem Klima sehr. Letzten Sommer bin ich deshalb mit dem Zug nach Österreich gefahren, und die Reise war sogar ein schöner Teil des Urlaubs. Meiner Meinung nach sollte man kurze Strecken nicht mehr fliegen. Alles in allem: so wenig wie möglich, aber ein komplettes Verbot finde ich nicht realistisch." }
      ]
    },
    // ===================== SPEAKING 1 =====================
    {
      id: "b1-2-s01",
      section: "speaking",
      title: "Presentar un tema en cinco diapositivas",
      summary: "Estructura y expresiones para la presentación de Goethe B1 Sprechen Teil 2.",
      theory: [
        { type: "text", title: "La tarea", html: "En el <b>Teil 2</b> de Sprechen presentas un tema durante unos <b>3 minutos</b>. Recibes cinco «diapositivas» (Folien) con una estructura fija:<br><b>1.</b> Presentar el tema y la estructura de la presentación.<br><b>2.</b> Contar una <b>experiencia personal</b> relacionada con el tema.<br><b>3.</b> Describir la <b>situación en tu país</b> (Heimatland).<br><b>4.</b> Hablar de <b>ventajas e inconvenientes</b> y dar tu opinión.<br><b>5.</b> <b>Cerrar</b> la presentación y dar las gracias.<br>Tienes 15 minutos de preparación (junto con el Teil 3). Prepara palabras clave, no frases completas: el tribunal quiere que hables, no que leas." },
        { type: "examples", title: "Diapositiva 1: presentar el tema", items: [
          { de: "Ich möchte heute über das Thema „Leben in der Stadt oder auf dem Land“ sprechen.", es: "Hoy me gustaría hablar sobre el tema «Vivir en la ciudad o en el campo»." },
          { de: "Meine Präsentation besteht aus fünf Teilen.", es: "Mi presentación consta de cinco partes." },
          { de: "Zuerst erzähle ich von meinen Erfahrungen, dann berichte ich über die Situation in Spanien.", es: "Primero cuento mis experiencias y luego hablo de la situación en España." },
          { de: "Danach spreche ich über Vor- und Nachteile, und zum Schluss sage ich meine Meinung.", es: "Después hablo de las ventajas e inconvenientes y, para terminar, doy mi opinión." }
        ] },
        { type: "examples", title: "Diapositiva 2: experiencia personal", items: [
          { de: "Ich habe selbst erlebt, dass …", es: "Yo mismo he vivido que…" },
          { de: "Als ich in Madrid gewohnt habe, habe ich jeden Tag eine Stunde im Bus gesessen.", es: "Cuando vivía en Madrid, pasaba todos los días una hora en el autobús." },
          { de: "Ich erinnere mich noch gut daran, wie …", es: "Todavía recuerdo bien cómo…" },
          { de: "Für mich persönlich war das eine wichtige Erfahrung.", es: "Para mí personalmente fue una experiencia importante." }
        ] },
        { type: "examples", title: "Diapositiva 3: situación en tu país", items: [
          { de: "In Spanien ist die Situation ein bisschen anders.", es: "En España la situación es un poco distinta." },
          { de: "Bei uns ist es üblich, dass die jungen Leute lange bei ihren Eltern wohnen.", es: "En mi país es habitual que los jóvenes vivan mucho tiempo con sus padres." },
          { de: "Im Vergleich zu Deutschland sind die Mieten in Spanien niedriger, aber die Gehälter auch.", es: "En comparación con Alemania, los alquileres en España son más bajos, pero los sueldos también." },
          { de: "Viele Spanier ziehen in die großen Städte, weil es dort mehr Arbeit gibt.", es: "Muchos españoles se mudan a las grandes ciudades porque allí hay más trabajo." }
        ] },
        { type: "examples", title: "Diapositiva 4: ventajas, inconvenientes y opinión", items: [
          { de: "Ein Vorteil ist, dass man auf dem Land mehr Ruhe hat.", es: "Una ventaja es que en el campo se tiene más tranquilidad." },
          { de: "Ein großer Nachteil ist aber, dass die Verbindungen mit Bus und Bahn schlecht sind.", es: "Pero un gran inconveniente es que las conexiones de autobús y tren son malas." },
          { de: "Je größer die Stadt ist, desto teurer sind die Wohnungen.", es: "Cuanto más grande es la ciudad, más caros son los pisos." },
          { de: "Ich persönlich finde, dass beide Lebensformen Vor- und Nachteile haben.", es: "Personalmente creo que ambas formas de vida tienen ventajas e inconvenientes." }
        ] },
        { type: "examples", title: "Diapositiva 5: cierre", items: [
          { de: "Zum Schluss möchte ich noch sagen, dass …", es: "Para terminar, me gustaría decir que…" },
          { de: "Ich hoffe, meine Präsentation hat Ihnen gefallen.", es: "Espero que les haya gustado mi presentación." },
          { de: "Vielen Dank für Ihre Aufmerksamkeit!", es: "¡Muchas gracias por su atención!" },
          { de: "Haben Sie noch Fragen?", es: "¿Tienen alguna pregunta?" }
        ] },
        { type: "tip", title: "Conecta las diapositivas", html: "Usa palabras de transición para que el tribunal sepa en qué parte estás: <i>Zuerst …, Jetzt komme ich zu …, Als Nächstes möchte ich …, Kommen wir nun zu den Vor- und Nachteilen, Zum Schluss …</i>. Y repasa la gramática de este nivel: Präteritum o Perfekt para la experiencia, conectores para los argumentos." },
        { type: "warning", title: "Errores típicos", html: "❌ Leer un texto preparado: pierdes puntos de fluidez. Habla con palabras clave.<br>❌ <i>Ich möchte über das Thema reden von …</i> → ✅ <i>Ich möchte <b>über das Thema</b> „…“ <b>sprechen</b>.</i> (verbo al final).<br>❌ <i>In mi país …</i> mezclando idiomas → prepárate <i>bei uns in Spanien, in meinem Heimatland</i>.<br>❌ Olvidar la diapositiva 3 o la 5: ¡las cinco cuentan!" }
      ],
      vocab: [
        { de: "die Präsentation, -en", es: "la presentación" },
        { de: "die Folie, -n", es: "la diapositiva" },
        { de: "bestehen aus + D", es: "constar de" },
        { de: "das Heimatland, ¨-er", es: "el país de origen" },
        { de: "üblich", es: "habitual" },
        { de: "im Vergleich zu + D", es: "en comparación con" },
        { de: "das Gehalt, ¨-er", es: "el sueldo" },
        { de: "die Aufmerksamkeit", es: "la atención" },
        { de: "zum Schluss", es: "para terminar" },
        { de: "die Lebensform, -en", es: "la forma de vida" }
      ],
      exercises: [
        { type: "speak", prompt: "Repite en voz alta la frase de introducción.", target: "Ich möchte heute über das Thema Homeoffice sprechen." },
        { type: "speak", prompt: "Repite la frase que anuncia la estructura.", target: "Meine Präsentation besteht aus fünf Teilen." },
        { type: "speak", prompt: "Repite la frase sobre la situación en tu país.", target: "Bei uns in Spanien ist es üblich, dass man spät zu Abend isst." },
        { type: "speak", prompt: "Repite la frase de cierre.", target: "Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?" },
        { type: "mc", q: "¿Cuál es el orden correcto de las cinco diapositivas?", options: ["Tema – experiencia personal – situación en tu país – ventajas/inconvenientes y opinión – cierre", "Tema – ventajas/inconvenientes – cierre – experiencia – situación en tu país", "Experiencia – tema – opinión – situación en tu país – cierre", "Tema – situación en Alemania – experiencia – cierre – preguntas"], answer: 0, explain: "La estructura del Teil 2 es siempre: presentar el tema, experiencia personal, situación en el país de origen, ventajas e inconvenientes (con opinión) y cierre." },
        { type: "mc", q: "¿Qué frase encaja en la diapositiva 3 (situación en tu país)?", options: ["Im Vergleich zu Deutschland ist das in Spanien ganz anders.", "Vielen Dank für Ihre Aufmerksamkeit.", "Meine Präsentation besteht aus fünf Teilen.", "Ein Nachteil ist, dass es teuer ist."], answer: 0, explain: "En la diapositiva 3 comparas con tu país: <i>Im Vergleich zu Deutschland …</i>" },
        { type: "speak", prompt: "Haz una presentación de unos 3 minutos sobre el tema «Kinder und Smartphones» siguiendo las cinco diapositivas: tema y estructura, experiencia personal, situación en tu país, ventajas e inconvenientes con tu opinión, cierre.", checklist: [
          { label: "Presento el tema y la estructura", keywords: ["thema", "präsentation", "teilen"] },
          { label: "Cuento una experiencia personal", keywords: ["erlebt", "erfahrung", "als ich", "selbst"] },
          { label: "Describo la situación en mi país", keywords: ["spanien", "bei uns", "heimatland"] },
          { label: "Doy ventajas e inconvenientes", keywords: ["vorteil", "nachteil"] },
          { label: "Doy mi opinión", keywords: ["meinung", "finde", "persönlich"] },
          { label: "Cierro y doy las gracias", keywords: ["schluss", "aufmerksamkeit", "dank"] }
        ], model: "Ich möchte heute über das Thema „Kinder und Smartphones“ sprechen. Meine Präsentation besteht aus fünf Teilen. Zuerst erzähle ich von meinen Erfahrungen, dann spreche ich über die Situation in Spanien, danach über Vor- und Nachteile, und zum Schluss sage ich meine Meinung.\nIch habe selbst erlebt, wie wichtig das Thema ist: Mein Neffe hat mit acht Jahren ein Handy bekommen und wollte danach kaum noch draußen spielen.\nIn Spanien bekommen viele Kinder ihr erstes Smartphone mit ungefähr elf Jahren, wenn sie in die weiterführende Schule kommen. Einige Regionen haben Handys in den Schulen schon verboten.\nEin Vorteil ist, dass Eltern ihre Kinder immer erreichen können. Außerdem gibt es gute Lern-Apps. Ein großer Nachteil ist aber, dass Kinder zu viel Zeit vor dem Bildschirm verbringen und weniger Sport machen. Ich persönlich finde, dass Kinder erst mit zwölf oder dreizehn Jahren ein eigenes Smartphone haben sollten.\nZum Schluss möchte ich sagen: Wichtig sind klare Regeln in der Familie. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?" },
        { type: "speak", prompt: "Haz una presentación breve (2–3 minutos) sobre el tema «Ehrenamtliche Arbeit» (voluntariado) con las cinco partes.", checklist: [
          { label: "Presento el tema y la estructura", keywords: ["thema", "präsentation", "zuerst"] },
          { label: "Cuento una experiencia personal", keywords: ["erlebt", "erfahrung", "als ich", "selbst"] },
          { label: "Describo la situación en mi país", keywords: ["spanien", "bei uns", "heimatland"] },
          { label: "Doy ventajas e inconvenientes", keywords: ["vorteil", "nachteil"] },
          { label: "Cierro y doy las gracias", keywords: ["schluss", "aufmerksamkeit", "dank"] }
        ], model: "Mein Thema heute ist „Ehrenamtliche Arbeit“. Zuerst erzähle ich von meiner Erfahrung, dann von der Situation in Spanien, danach spreche ich über Vor- und Nachteile, und am Ende sage ich meine Meinung.\nAls ich Studentin war, habe ich zwei Jahre lang bei einer Tafel geholfen. Wir haben Lebensmittel an Familien verteilt, die wenig Geld haben. Das war eine sehr schöne Erfahrung.\nIn Spanien arbeiten viele Menschen ehrenamtlich, zum Beispiel beim Roten Kreuz oder in Sportvereinen. Nach Katastrophen helfen oft Tausende von Freiwilligen.\nEin Vorteil ist, dass man anderen Menschen hilft und gleichzeitig viel lernt. Außerdem lernt man neue Leute kennen. Ein Nachteil ist, dass man kein Geld bekommt und manchmal sehr wenig Freizeit hat. Ich finde trotzdem, dass jeder ein paar Stunden im Monat helfen sollte.\nZum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken. Haben Sie noch Fragen?" }
      ]
    },
    // ===================== SPEAKING 2 =====================
    {
      id: "b1-2-s02",
      section: "speaking",
      title: "Reaccionar a preguntas y dar feedback",
      summary: "Comentar la presentación de tu compañero, hacerle una pregunta y responder a las suyas (Goethe B1 Sprechen Teil 3).",
      theory: [
        { type: "text", title: "La tarea", html: "En el <b>Teil 3</b> de Sprechen, después de cada presentación, el compañero (y a veces el examinador) reacciona: <b>da un feedback</b> breve, <b>hace una pregunta</b>, y el que ha presentado <b>responde</b>. Así que tienes dos papeles:<br><b>1. Cuando escuchas</b>: presta atención para poder decir algo concreto sobre la presentación y formular una pregunta.<br><b>2. Cuando respondes</b>: contesta de forma clara; si no sabes, gana tiempo o reformula. No pasa nada si no tienes una respuesta perfecta: lo importante es reaccionar." },
        { type: "examples", title: "Dar feedback", items: [
          { de: "Vielen Dank für deine interessante Präsentation.", es: "Muchas gracias por tu interesante presentación." },
          { de: "Besonders gut hat mir gefallen, dass du von deinen eigenen Erfahrungen erzählt hast.", es: "Lo que más me ha gustado es que hayas contado tus propias experiencias." },
          { de: "Ich fand den Teil über die Situation in deinem Heimatland sehr spannend.", es: "La parte sobre la situación en tu país me ha parecido muy interesante." },
          { de: "Ich habe viel Neues gelernt, zum Beispiel, dass …", es: "He aprendido muchas cosas nuevas, por ejemplo, que…" },
          { de: "Deine Präsentation war sehr klar aufgebaut.", es: "Tu presentación tenía una estructura muy clara." }
        ] },
        { type: "examples", title: "Hacer preguntas", items: [
          { de: "Ich habe eine Frage zu deinem Beispiel.", es: "Tengo una pregunta sobre tu ejemplo." },
          { de: "Du hast gesagt, dass … Kannst du das noch genauer erklären?", es: "Has dicho que… ¿Puedes explicarlo con más detalle?" },
          { de: "Wie ist das eigentlich in deiner Familie?", es: "¿Y cómo es eso en tu familia?" },
          { de: "Was würdest du jemandem empfehlen, der …?", es: "¿Qué le recomendarías a alguien que…?" },
          { de: "Glaubst du, dass sich das in Zukunft ändern wird?", es: "¿Crees que eso cambiará en el futuro?" }
        ] },
        { type: "examples", title: "Responder y ganar tiempo", items: [
          { de: "Das ist eine gute Frage.", es: "Es una buena pregunta." },
          { de: "Da bin ich mir nicht ganz sicher, aber ich glaube, dass …", es: "No estoy del todo seguro, pero creo que…" },
          { de: "Wie ich schon gesagt habe, …", es: "Como ya he dicho…" },
          { de: "Darüber habe ich noch nicht nachgedacht, aber …", es: "No lo había pensado, pero…" },
          { de: "Moment, lass mich kurz überlegen.", es: "Un momento, déjame pensar." },
          { de: "Entschuldigung, könntest du die Frage bitte wiederholen?", es: "Perdona, ¿podrías repetir la pregunta, por favor?" },
          { de: "Ich meine damit, dass …", es: "Con eso quiero decir que…" }
        ] },
        { type: "tip", title: "Toma notas mientras escuchas", html: "Mientras tu compañero presenta, apunta dos cosas: <b>algo que te ha gustado</b> (para el feedback) y <b>algo que quieres saber</b> (para la pregunta). Una buena pregunta se refiere a algo que él ha dicho: <i>Du hast gesagt, dass … Warum …?</i> En el examen se tutea normalmente al compañero (<i>du</i>) y se trata de <i>Sie</i> al examinador." },
        { type: "warning", title: "Errores típicos", html: "❌ Feedback demasiado general: <i>Gut.</i> → di <b>qué</b> te ha gustado: <i>Mir hat gefallen, dass …</i><br>❌ <i>Mir hat gefallen deine Präsentation.</i> → ✅ <i>Deine Präsentation hat mir gut gefallen.</i> (participio al final).<br>❌ Quedarse en silencio ante una pregunta difícil → usa una fórmula para ganar tiempo: <i>Moment, lass mich kurz überlegen …</i><br>❌ <i>Kannst du mir erklären das?</i> → ✅ <i>Kannst du <b>mir das</b> erklären?</i>" }
      ],
      vocab: [
        { de: "das Feedback", es: "la valoración, el comentario" },
        { de: "aufgebaut sein", es: "estar estructurado" },
        { de: "spannend", es: "interesante, emocionante" },
        { de: "genauer erklären", es: "explicar con más detalle" },
        { de: "empfehlen (empfahl, empfohlen)", es: "recomendar" },
        { de: "nachdenken über + A", es: "reflexionar sobre" },
        { de: "überlegen", es: "pensar, reflexionar" },
        { de: "wiederholen", es: "repetir" },
        { de: "sicher sein", es: "estar seguro" }
      ],
      exercises: [
        { type: "mc", q: "Tu compañero ha terminado su presentación. ¿Qué feedback es el más adecuado?", options: ["Besonders gut hat mir gefallen, dass du viele Beispiele gegeben hast.", "Gut.", "Mir hat gefallen deine Präsentation.", "Das war falsch."], answer: 0, explain: "Un buen feedback es concreto y amable. La tercera opción tiene un error de orden: <i>Deine Präsentation hat mir gefallen.</i>" },
        { type: "mc", q: "No has entendido la pregunta del examinador. ¿Qué dices?", options: ["Entschuldigung, könnten Sie die Frage bitte wiederholen?", "Was?", "Ich weiß nicht.", "Das ist nicht wichtig."], answer: 0, explain: "Al examinador se le trata de <i>Sie</i>, y pedir que repita con Konjunktiv II es cortés y natural." },
        { type: "speak", prompt: "Repite la frase para dar feedback.", target: "Vielen Dank für deine interessante Präsentation." },
        { type: "speak", prompt: "Repite la pregunta.", target: "Du hast gesagt, dass du auf dem Land wohnst. Kannst du das genauer erklären?" },
        { type: "speak", prompt: "Repite la frase para ganar tiempo.", target: "Das ist eine gute Frage. Moment, lass mich kurz überlegen." },
        { type: "speak", prompt: "Tu compañera ha presentado el tema «Leben ohne Auto» (resumen arriba). Dale un feedback concreto (2 frases) y hazle una pregunta.", text: "Zusammenfassung der Präsentation: Julia lebt seit drei Jahren ohne Auto in Leipzig. Sie fährt mit dem Fahrrad und mit der Straßenbahn. In ihrem Heimatland Polen haben fast alle Familien ein Auto. Vorteile: Sie spart Geld und macht mehr Sport. Nachteile: Ausflüge aufs Land sind schwierig.", checklist: [
          { label: "Doy las gracias", keywords: ["danke", "dank"] },
          { label: "Digo algo concreto que me ha gustado", keywords: ["gefallen", "interessant", "spannend", "gut"] },
          { label: "Hago una pregunta", keywords: ["frage", "wie", "was", "warum", "kannst du", "würdest"] }
        ], model: "Vielen Dank für deine Präsentation, Julia. Besonders interessant fand ich den Vergleich mit Polen, das wusste ich nicht. Ich habe eine Frage: Du hast gesagt, dass Ausflüge aufs Land schwierig sind. Was machst du, wenn du am Wochenende in die Berge fahren möchtest?" },
        { type: "speak", prompt: "Después de tu presentación sobre el teletrabajo, el examinador te pregunta: „Würden Sie selbst gern jeden Tag von zu Hause arbeiten?“. Responde con tu opinión y una razón (3–4 frases).", checklist: [
          { label: "Uso una fórmula para empezar o ganar tiempo", keywords: ["gute frage", "überlegen", "ueberlegen", "also"] },
          { label: "Doy mi opinión", keywords: ["finde", "glaube", "meinung", "würde", "wuerde", "möchte", "moechte"] },
          { label: "Doy una razón con conector", keywords: ["weil", "denn", "deshalb", "obwohl"] }
        ], model: "Das ist eine gute Frage. Ehrlich gesagt würde ich nicht jeden Tag zu Hause arbeiten wollen, weil mir der Kontakt zu meinen Kollegen fehlen würde. Zwei Tage pro Woche fände ich aber ideal, denn dann spare ich Zeit und kann mich besser konzentrieren." }
      ]
    },
    // ===================== MEDIATION 1 =====================
    {
      id: "b1-2-m01",
      section: "mediation",
      title: "Resumir y explicar diferencias culturales",
      summary: "Transmitir lo esencial de un texto en el otro idioma y explicar costumbres que la otra persona no conoce.",
      theory: [
        { type: "text", title: "¿Qué es mediar?", html: "Mediar no es traducir palabra por palabra: es <b>transmitir lo importante</b> a una persona que no entiende el texto original, adaptándolo a lo que necesita saber. En B1 se espera que puedas:<br>• <b>resumir</b> la información principal de un texto, un aviso o una conversación;<br>• <b>explicar</b> conceptos o costumbres culturales que no existen en el otro país;<br>• <b>adaptar</b> el mensaje al destinatario (un amigo, tu madre, un compañero de trabajo…)." },
        { type: "table", title: "Estrategias", headers: ["Estrategia", "Qué haces", "Expresiones en alemán"], rows: [
          ["Seleccionar", "Te quedas con quién, qué, cuándo, dónde y por qué; eliminas detalles.", "Das Wichtigste ist … / Es geht darum, dass …"],
          ["Resumir", "Juntas varias ideas en una frase.", "Kurz gesagt … / Im Großen und Ganzen …"],
          ["Explicar un concepto", "Describes con palabras sencillas algo que no tiene traducción.", "Das ist so etwas wie … / Das bedeutet, dass … / Man sagt dazu …"],
          ["Comparar culturas", "Relacionas con algo que la otra persona conoce.", "In Spanien ist es üblich, dass … / Anders als in Deutschland …"],
          ["Parafrasear", "Si no sabes una palabra, la describes.", "Das ist ein Ding, mit dem man … / eine Person, die …"]
        ] },
        { type: "examples", title: "Explicar costumbres españolas en alemán", items: [
          { de: "<b>Die Sobremesa ist so etwas wie</b> eine lange Pause nach dem Essen, in der man am Tisch sitzen bleibt und sich unterhält.", es: "La sobremesa es algo así como una pausa larga después de comer en la que uno se queda en la mesa charlando." },
          { de: "<b>In Spanien ist es üblich, dass</b> man erst um zehn Uhr abends zu Abend isst.", es: "En España es habitual cenar a las diez de la noche." },
          { de: "<b>Ein „Puente“ bedeutet, dass</b> man einen Arbeitstag zwischen einem Feiertag und dem Wochenende freinimmt.", es: "Un «puente» significa que uno se toma libre un día laborable entre un festivo y el fin de semana." },
          { de: "<b>Anders als in Deutschland</b> bringt man in Spanien die Geschenke oft am 6. Januar.", es: "A diferencia de Alemania, en España los regalos se traen a menudo el 6 de enero." },
          { de: "<b>Man sagt dazu</b> „Menú del día“: Das ist ein günstiges Mittagsmenü mit drei Gängen.", es: "Se llama «menú del día»: es un menú de mediodía barato con tres platos." }
        ] },
        { type: "examples", title: "Explicar costumbres alemanas en español", items: [
          { de: "Das Pfand: Man bezahlt beim Kauf von Flaschen 8 bis 25 Cent extra und bekommt das Geld zurück.", es: "El «Pfand» es un depósito: al comprar botellas pagas entre 8 y 25 céntimos más y te los devuelven al llevarlas." },
          { de: "Die Ruhezeit: Sonntags und nachts soll man keinen Lärm machen.", es: "El «tiempo de descanso»: los domingos y por la noche no se debe hacer ruido." },
          { de: "Der Feierabend: Das ist das Ende des Arbeitstages, die freie Zeit danach.", es: "El «Feierabend» es el final de la jornada laboral, el tiempo libre de después." },
          { de: "Kaffee und Kuchen: Am Sonntagnachmittag trifft man sich mit Familie oder Freunden.", es: "«Café y pastel»: el domingo por la tarde se queda con la familia o los amigos." }
        ] },
        { type: "tip", title: "Piensa en el destinatario", html: "Pregúntate: <b>¿qué necesita saber esta persona?</b> A tu madre que va a visitarte en Berlín le interesa qué tiene que hacer con las botellas; no la historia de la ley del Pfand. Empieza con lo esencial y añade un ejemplo concreto." },
        { type: "warning", title: "Errores típicos", html: "❌ Traducir frase por frase: el texto queda largo y poco natural.<br>❌ Dejar palabras sin explicar (<i>Die Sobremesa ist toll.</i>) → el alemán no sabe qué es: <i>Das ist so etwas wie …</i><br>❌ Añadir tus opiniones como si estuvieran en el texto original.<br>❌ <i>Es ist normal in Spanien, dass…</i> es posible, pero más idiomático: <i>In Spanien ist es <b>üblich</b>, dass …</i>" }
      ],
      vocab: [
        { de: "zusammenfassen", es: "resumir" },
        { de: "das Wichtigste", es: "lo más importante" },
        { de: "so etwas wie", es: "algo así como" },
        { de: "üblich", es: "habitual" },
        { de: "anders als", es: "a diferencia de" },
        { de: "der Brauch, ¨-e", es: "la costumbre, la tradición" },
        { de: "der Feiertag, -e", es: "el día festivo" },
        { de: "freinehmen", es: "tomarse (un día) libre" },
        { de: "das Pfand", es: "el depósito (de envases)" },
        { de: "zurückgeben", es: "devolver" }
      ],
      exercises: [
        { type: "mc", q: "Tienes que resumir un artículo alemán largo para un amigo español. ¿Qué haces?", options: ["Selecciono las ideas principales y las cuento con mis palabras.", "Traduzco el artículo completo palabra por palabra.", "Solo traduzco el título.", "Añado mi opinión como si fuera del autor."], answer: 0, explain: "Mediar = seleccionar lo importante y transmitirlo de forma adaptada, sin traducir todo ni inventar." },
        { type: "mc", q: "¿Cómo explicas mejor «la sobremesa» a una amiga alemana?", options: ["Das ist so etwas wie eine lange Pause nach dem Essen, in der man am Tisch bleibt und redet.", "Das ist die Sobremesa.", "Das ist ein Tisch.", "Das ist ein spanisches Dessert."], answer: 0, explain: "Explicas el concepto con <i>so etwas wie</i> y una descripción sencilla. La traducción literal («sobre la mesa») no ayuda." },
        { type: "mc", q: "¿Qué NO deberías hacer al mediar?", options: ["Incluir todos los detalles aunque no sean importantes para el destinatario.", "Explicar palabras culturales que el otro no conoce.", "Adaptar el registro a la persona.", "Dar un ejemplo concreto."], answer: 0, explain: "Incluir todo hace el mensaje largo y confuso. Lo esencial es seleccionar lo que el destinatario necesita." },
        { type: "write", prompt: "Tu compañero alemán Jan te pregunta por qué en tu empresa de Madrid casi nadie trabaja del 6 al 8 de diciembre. Lee la nota en español y explícaselo en alemán en un mensaje (unas 50 palabras).", source: "El 6 de diciembre es el Día de la Constitución y el 8 es la Inmaculada; los dos son festivos nacionales. Si el día 7 es laborable, mucha gente se lo coge libre para hacer «puente» y tener varios días seguidos de vacaciones. Mucha gente aprovecha para viajar o ir de compras de Navidad.", minWords: 50, checklist: [
          { label: "Menciono los festivos", keywords: ["feiertag"] },
          { label: "Explico el concepto «puente»", keywords: ["puente", "brücke", "bruecke"] },
          { label: "Explico que se cogen un día libre", keywords: ["frei", "urlaub"] },
          { label: "Uso una expresión para explicar", keywords: ["bedeutet", "so etwas wie", "üblich", "ueblich", "man sagt"] },
          { label: "Digo qué hace la gente", keywords: ["reisen", "fahren", "einkaufen", "weihnacht"] }
        ], model: "Hallo Jan,\nam 6. Dezember ist in Spanien der Tag der Verfassung und am 8. Dezember ein katholischer Feiertag. Wenn der 7. Dezember ein Arbeitstag ist, nehmen viele Leute frei. Das nennt man „Puente“, also „Brücke“: Man hat dann mehrere freie Tage hintereinander. Viele verreisen oder machen schon Weihnachtseinkäufe.\nViele Grüße!" },
        { type: "write", prompt: "Tu madre va a visitarte en Alemania y te pregunta qué es eso del «Pfand» que aparece en las botellas. Lee el texto y explícaselo en español en unas 40 palabras.", text: "Pfand in Deutschland: Beim Kauf von vielen Getränken in Flaschen oder Dosen bezahlt man Pfand – zum Beispiel 25 Cent für eine Plastikflasche oder Dose und 8 oder 15 Cent für eine Glasflasche. Leere Flaschen bringt man in den Supermarkt zurück. Dort gibt es einen Automaten. Man bekommt einen Bon und das Geld an der Kasse zurück. So werden die Flaschen recycelt oder wiederverwendet.", minWords: 40, checklist: [
          { label: "Explico que se paga un depósito", keywords: ["depósito", "deposito", "pagas", "pagar", "pagan"] },
          { label: "Menciono botellas o latas", keywords: ["botella", "lata"] },
          { label: "Digo dónde se devuelven", keywords: ["supermercado", "máquina", "maquina"] },
          { label: "Explico que te devuelven el dinero", keywords: ["devuelv", "recuper", "ticket"] },
          { label: "Menciono las cantidades o el reciclaje", keywords: ["céntimo", "centimo", "recicl", "reutiliz"] }
        ], model: "Mamá, el «Pfand» es un depósito: cuando compras bebidas en botella o lata pagas un poco más, por ejemplo 25 céntimos por una botella de plástico. Luego llevas las botellas vacías al supermercado, las metes en una máquina y te da un ticket. En la caja te devuelven el dinero. Así se reciclan o se reutilizan." },
        { type: "speak", prompt: "Una amiga alemana va a cenar con tu familia en Sevilla. Explícale oralmente en alemán lo que dice tu nota (3–5 frases).", source: "En casa cenamos sobre las diez. Antes, sobre las ocho y media, a lo mejor tomamos unas tapas en un bar. Después de la cena nos quedamos un buen rato en la mesa charlando (la sobremesa), así que no hay prisa. No hace falta llevar regalo, pero si quieres, un postre está bien.", checklist: [
          { label: "Digo la hora de la cena", keywords: ["zehn", "uhr", "abendessen", "essen"] },
          { label: "Explico las tapas", keywords: ["tapas", "bar"] },
          { label: "Explico la sobremesa", keywords: ["sobremesa", "sitzen", "unterhalten", "reden"] },
          { label: "Digo lo del regalo / postre", keywords: ["geschenk", "nachtisch", "dessert"] }
        ], model: "Bei uns isst man erst gegen zehn Uhr zu Abend. Vorher, so um halb neun, gehen wir vielleicht in eine Bar und essen ein paar Tapas, das sind kleine Portionen. Nach dem Essen bleiben wir lange am Tisch sitzen und unterhalten uns – das nennt man „Sobremesa“. Du musst also keine Eile haben. Ein Geschenk ist nicht nötig, aber wenn du möchtest, kannst du einen Nachtisch mitbringen." }
      ]
    },
    // ===================== MEDIATION 2 =====================
    {
      id: "b1-2-m02",
      section: "mediation",
      title: "Adaptar el registro: formal e informal",
      summary: "Pasar un mensaje de formal a informal y viceversa, entre español y alemán.",
      theory: [
        { type: "text", title: "Cambiar de registro", html: "Muchas veces tienes que transmitir un mensaje a alguien con quien hablas de otra manera: una carta oficial que explicas a tu compañero de piso, unas notas rápidas que conviertes en un correo para tu casero… Cambiar de registro supone cambiar:<br>• el <b>tratamiento</b>: <i>du/ihr</i> ↔ <i>Sie</i>;<br>• el <b>saludo y la despedida</b>;<br>• el <b>vocabulario</b>: palabras coloquiales ↔ palabras más formales;<br>• la <b>sintaxis</b>: frases cortas e incompletas ↔ frases completas, con Konjunktiv II de cortesía y a veces pasiva." },
        { type: "table", title: "Informal ↔ formal", headers: ["Informal", "Formal", "Español"], rows: [
          ["Hallo Tom! / Hi!", "Sehr geehrter Herr …, / Sehr geehrte Damen und Herren,", "Hola / Estimado…"],
          ["Tschüss! / Bis bald! / LG", "Mit freundlichen Grüßen", "Adiós / Atentamente"],
          ["kriegen / bekommen", "erhalten", "recibir"],
          ["Bescheid sagen", "mitteilen / informieren", "avisar / comunicar"],
          ["kaputt sein", "nicht funktionieren / defekt sein", "estar roto"],
          ["Kannst du …?", "Könnten Sie bitte …? / Wäre es möglich, …?", "¿Puedes…? / ¿Podría…?"],
          ["Sorry!", "Entschuldigen Sie bitte. / Es tut mir leid.", "Perdón"],
          ["schnell", "so bald wie möglich / umgehend", "rápido / cuanto antes"],
          ["Die machen das Wasser aus.", "Die Wasserversorgung wird unterbrochen.", "Cortan el agua."]
        ] },
        { type: "examples", title: "El mismo mensaje en dos registros", items: [
          { de: "Informell: <b>Kannst du</b> mir <b>Bescheid sagen</b>, wann du kommst?<br>Formell: <b>Könnten Sie mir bitte mitteilen</b>, wann Sie kommen?", es: "¿Me avisas de cuándo vienes? / ¿Podría comunicarme cuándo viene?" },
          { de: "Informell: Die Heizung ist <b>kaputt</b>.<br>Formell: Die Heizung <b>funktioniert</b> leider <b>nicht</b>.", es: "La calefacción está rota. / Lamentablemente, la calefacción no funciona." },
          { de: "Informell: Ich hab deine Mail <b>gekriegt</b>.<br>Formell: Ich habe Ihre E-Mail <b>erhalten</b>.", es: "He recibido tu correo. / He recibido su correo." },
          { de: "Informell: Morgen <b>machen sie</b> das Wasser <b>aus</b>.<br>Formell: Morgen <b>wird</b> die Wasserversorgung <b>unterbrochen</b>.", es: "Mañana cortan el agua. / Mañana se interrumpirá el suministro de agua.", note: "Los textos oficiales usan mucho la pasiva." },
          { de: "Informell: <b>Sorry</b>, ich bin zu spät.<br>Formell: <b>Entschuldigen Sie bitte</b> meine Verspätung.", es: "Perdón por llegar tarde. / Disculpe mi retraso." }
        ] },
        { type: "tip", title: "Formal ≠ complicado", html: "Para el registro formal no necesitas palabras rarísimas: basta con <b>Sie</b>, saludo y despedida correctos, frases completas y algún <b>Konjunktiv II</b> (<i>könnten, würden, wäre</i>). Y al revés: para pasar algo oficial a un amigo, <b>simplifica</b> (activa en lugar de pasiva, frases cortas, solo lo importante)." },
        { type: "warning", title: "Errores típicos", html: "❌ Mezclar registros: <i>Sehr geehrter Herr Hoffmann, … Tschüss!</i><br>❌ <i>sie</i> en minúscula para «usted»: en alemán es <b>Sie, Ihnen, Ihr</b> con mayúscula.<br>❌ Traducir el «tú» español a <i>du</i> automáticamente: en España se tutea más que en Alemania; al casero, a la administración o a un jefe se les trata normalmente de <i>Sie</i>." }
      ],
      vocab: [
        { de: "das Register", es: "el registro (lingüístico)" },
        { de: "erhalten", es: "recibir (formal)" },
        { de: "Bescheid sagen", es: "avisar (informal)" },
        { de: "mitteilen", es: "comunicar (formal)" },
        { de: "der Vermieter, - / die Vermieterin, -nen", es: "el casero / la casera" },
        { de: "die Hausverwaltung, -en", es: "la administración de la finca" },
        { de: "die Wasserversorgung", es: "el suministro de agua" },
        { de: "unterbrechen (unterbrach, unterbrochen)", es: "interrumpir" },
        { de: "die Bauarbeiten (Pl.)", es: "las obras" },
        { de: "umgehend", es: "inmediatamente (formal)" }
      ],
      exercises: [
        { type: "match", q: "Une cada expresión informal con su equivalente formal.", pairs: [
          ["kriegen", "erhalten"],
          ["Bescheid sagen", "mitteilen"],
          ["kaputt sein", "nicht funktionieren"],
          ["Tschüss!", "Mit freundlichen Grüßen"],
          ["Sorry!", "Entschuldigen Sie bitte."]
        ] },
        { type: "mc", q: "¿Qué frase es INFORMAL?", options: ["Sag mir einfach Bescheid, wenn du Zeit hast!", "Könnten Sie mir bitte mitteilen, wann Sie Zeit haben?", "Ich wäre Ihnen dankbar, wenn Sie mich informieren würden.", "Bitte teilen Sie uns Ihre Entscheidung mit."], answer: 0, explain: "<i>du</i>, el imperativo directo y <i>Bescheid sagen</i> indican un registro informal." },
        { type: "write", prompt: "Tienes estas notas en español. Escribe con ellas un correo formal en alemán a tu casero, el señor Hoffmann (unas 50 palabras).", source: "Notas: la lavadora del sótano lleva rota una semana – ya avisé al conserje, nadie ha venido – ¿puede mandar a alguien? – mejor por la tarde, trabajo por las mañanas – gracias.", minWords: 50, checklist: [
          { label: "Saludo formal", keywords: ["geehrter"] },
          { label: "Describo el problema (lavadora)", keywords: ["waschmaschine"] },
          { label: "Uso registro formal (no «kaputt»)", keywords: ["funktioniert", "defekt"] },
          { label: "Petición cortés", keywords: ["könnten", "koennten", "wäre", "waere", "würden", "wuerden"] },
          { label: "Indico cuándo (por la tarde)", keywords: ["nachmittag", "abend"] },
          { label: "Despedida formal", keywords: ["grüß", "grues", "gruss"] }
        ], model: "Sehr geehrter Herr Hoffmann,\nleider funktioniert die Waschmaschine im Keller seit einer Woche nicht. Ich habe den Hausmeister bereits informiert, aber bis jetzt ist niemand gekommen. Könnten Sie bitte jemanden schicken, der sie repariert? Am besten nachmittags, weil ich vormittags arbeite.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nLucía Fernández" },
        { type: "write", prompt: "Ha llegado esta carta de la administración del edificio. Tu compañero de piso, Pablo, no habla alemán. Escríbele un mensaje informal en español (unas 40 palabras) con lo más importante.", text: "Sehr geehrte Mieterinnen und Mieter,\nwegen dringender Bauarbeiten wird die Wasserversorgung am Dienstag, dem 14. März, von 8 bis 16 Uhr unterbrochen. Wir bitten Sie, sich rechtzeitig mit Wasser zu versorgen. Außerdem wird der Aufzug vom 13. bis 17. März gewartet und ist in dieser Zeit nicht benutzbar. Wir bitten um Ihr Verständnis.\nMit freundlichen Grüßen\nIhre Hausverwaltung", minWords: 40, checklist: [
          { label: "Digo que cortan el agua", keywords: ["agua"] },
          { label: "Digo el día", keywords: ["martes", "14"] },
          { label: "Digo el horario", keywords: ["8", "16", "ocho", "cuatro"] },
          { label: "Aconsejo guardar agua", keywords: ["guard", "llen", "reserv", "compr"] },
          { label: "Menciono el ascensor", keywords: ["ascensor"] }
        ], model: "Pablo, ha llegado una carta de la administración: el martes 14 de marzo cortan el agua de 8 a 16 h por unas obras urgentes, así que mejor guarda algo de agua el lunes. Además, el ascensor no funcionará del 13 al 17 porque lo están revisando. ¡Toca subir andando!" },
        { type: "speak", prompt: "Has leído este aviso formal en el tablón. Cuéntaselo de forma informal y en alemán a tu vecina Lena, a quien tuteas (2–4 frases).", text: "Aushang: Sehr geehrte Bewohnerinnen und Bewohner, am Samstag, dem 20. Mai, findet ab 15 Uhr im Innenhof ein Hoffest statt. Alle Bewohner sind herzlich eingeladen. Wir würden uns freuen, wenn Sie einen Kuchen oder Salat mitbringen könnten. Um Anmeldung bei Frau Weber (Wohnung 3) wird gebeten.", checklist: [
          { label: "Tuteo a Lena (du)", keywords: ["hast du", "kommst du", "du musst", "dich", "dir"] },
          { label: "Digo qué hay y cuándo", keywords: ["fest", "party", "samstag", "15"] },
          { label: "Digo que hay que llevar comida", keywords: ["kuchen", "salat", "mitbringen"] },
          { label: "Menciono la inscripción con Frau Weber", keywords: ["weber", "anmelden", "bescheid"] }
        ], model: "Hallo Lena! Hast du den Zettel gesehen? Am Samstag, dem 20. Mai, gibt es ab drei Uhr ein Fest im Hof. Alle sind eingeladen, und jeder soll einen Kuchen oder Salat mitbringen. Du musst nur Frau Weber in Wohnung 3 Bescheid sagen. Kommst du auch?" },
        { type: "mc", q: "Quieres pasar a registro informal la frase „Die Wasserversorgung wird am Dienstag unterbrochen.“ ¿Cuál es la mejor opción para un amigo?", options: ["Am Dienstag haben wir kein Wasser.", "Am Dienstag wird die Wasserversorgung unterbrochen werden.", "Sehr geehrter Freund, die Wasserversorgung wird unterbrochen.", "Die Unterbrechung der Wasserversorgung erfolgt am Dienstag."], answer: 0, explain: "En registro informal se simplifica: activa, palabras cotidianas y frase corta. Las otras opciones siguen siendo formales." }
      ]
    }
  ]
});
