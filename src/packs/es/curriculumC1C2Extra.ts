import { Lesson } from '../../types';

export const spanishC1ExtraLessons: Lesson[] = [
  {
    id: 'es-c1-05',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Subjunctive in Relative Clauses — Known vs. Unknown',
    subtitle: 'Distinguishing specific realities from open criteria with precision',
    durationMin: 7,
    concepts: [
      {
        heading: 'Specific Antecedent = Indicative · Unspecified Criteria = Subjunctive',
        body: 'When a relative clause describes a known, concrete person or thing, Spanish uses the indicative ("Conozco a un traductor que domina el derecho"). When describing an open criterion or someone/something not yet identified, it shifts to the subjunctive ("Buscamos un traductor que domine el derecho").',
        examples: [
          { target: 'Necesitamos una plataforma que integre los historiales sin fricción.', english: 'We need a platform that integrates records without friction.' },
          { target: 'Ya tenemos una plataforma que integra los historiales sin fricción.', english: 'We already have a platform that integrates records without friction.' }
        ]
      },
      {
        heading: 'Negated & Universal Antecedents',
        body: 'Negated antecedents ("no hay nadie que...", "ningún estudio que...") almost always trigger the subjunctive. Indefinite compounds ("quienquiera que", "cualquier medida que") likewise require the subjunctive.',
        examples: [
          { target: 'No conozco ningún especialista que haya descartado esa hipótesis.', english: 'I know no specialist who has ruled out that hypothesis.' },
          { target: 'Quienquiera que asuma la dirección heredará un equipo sólido.', english: 'Whoever takes over leadership will inherit a solid team.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the mood for an open job search: "Buscamos un candidato que ___ experiencia clínica."',
        options: ['tenga', 'tiene', 'tuvo', 'tenía'],
        correctIndex: 0,
        explanation: 'The candidate is not yet identified (open criterion), so Spanish requires the subjunctive "tenga".'
      },
      {
        type: 'cloze',
        sentence: 'No hay ningún argumento que ___ convencer al jurado hoy.',
        translation: 'There is no argument that can convince the jury today.',
        answer: 'pueda',
        hint: 'Subjunctive of poder (3rd person sg.)',
        explanation: 'Negated antecedent ("no hay ningún...") triggers present subjunctive: pueda.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence implies the speaker ALREADY knows the exact restaurant?',
        options: ['Vamos al restaurante que sirve mariscos frescos.', 'Vamos a un restaurante que sirva mariscos frescos.', 'No hay restaurante que sirva mariscos aquí.', 'Buscamos un lugar que sirva mariscos.'],
        correctIndex: 0,
        explanation: 'Definite article "al" + indicative "sirve" points to a specific, known restaurant.'
      },
      {
        type: 'build',
        english: 'Whoever arrives first will choose the table.',
        tokens: ['Quienquiera', 'que', 'llegue', 'primero', 'elegirá', 'la', 'mesa'],
        answer: 'Quienquiera que llegue primero elegirá la mesa',
        explanation: '"Quienquiera que" always triggers the subjunctive ("llegue").'
      }
    ]
  },
  {
    id: 'es-c1-06',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Subtle Ser vs. Estar Semantic Shifts',
    subtitle: 'Adjectives whose meaning transforms completely between ser and estar',
    durationMin: 7,
    concepts: [
      {
        heading: 'Meaning-Changing Adjectives at C1',
        body: 'Beyond "permanent vs. temporary", certain high-frequency adjectives change meaning entirely: "ser listo" (clever) vs. "estar listo" (ready); "ser atento" (courteous) vs. "estar atento" (paying attention); "ser vivo" (sharp/street-smart) vs. "estar vivo" (alive); "ser grave" (serious/critical) vs. "estar grave" (in critical condition).',
        examples: [
          { target: 'El paciente estuvo grave el lunes, pero hoy evoluciona favorablemente.', english: 'The patient was in critical condition Monday, but today is progressing well.' },
          { target: 'Conviene estar muy atento a los matices del contrato.', english: 'It is wise to pay close attention to the nuances of the contract.' }
        ]
      },
      {
        heading: 'Estar for Subjective First-Hand Experience',
        body: 'Use "estar" to report a direct sensory impression that surprises or departs from expectation ("¡Qué bueno está este café!", "La sierra está preciosa hoy"), whereas "ser" classifies objectively ("El café de altura es bueno").',
        examples: [
          { target: 'Este pan recién horneado está espectacular.', english: 'This freshly baked bread tastes spectacular.' },
          { target: 'El artículo es interesante, aunque el cierre está un poco apresurado.', english: 'The article is interesting, although the ending feels a bit rushed.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Ese estudiante es muy listo" mean?',
        options: ['That student is very clever.', 'That student is completely ready.', 'That student is paying attention.', 'That student is awake.'],
        correctIndex: 0,
        explanation: '"Ser listo" = clever/smart; "estar listo" = ready.'
      },
      {
        type: 'cloze',
        sentence: 'La fruta de este mercado ___ todavía verde; esperemos dos días.',
        translation: 'The fruit from this market is still unripe; let us wait two days.',
        answer: 'está',
        hint: 'Unripe = estar verde (state of ripeness)',
        explanation: '"Estar verde" = unripe (or inexperienced); "ser verde" = green in color.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence means "The nurse was very courteous"?',
        options: ['El enfermero fue muy atento.', 'El enfermero estuvo muy listo.', 'El enfermero estuvo verde.', 'El enfermero es vivo.'],
        correctIndex: 0,
        explanation: '"Ser atento" = polite/courteous; "estar atento" = attentive/alert.'
      },
      {
        type: 'build',
        english: 'This homemade coffee tastes extraordinary today.',
        tokens: ['Este', 'café', 'casero', 'está', 'extraordinario', 'hoy'],
        answer: 'Este café casero está extraordinario hoy',
        explanation: 'Use "estar" for immediate sensory taste impressions.'
      }
    ]
  },
  {
    id: 'es-c1-07',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Advanced Prepositional Verbs (Régimen Preposicional)',
    subtitle: 'Mastering fixed verb + preposition pairings that mark C1 fluency',
    durationMin: 7,
    concepts: [
      {
        heading: 'Verbs That Lock onto Specific Prepositions',
        body: 'Many advanced verbs require a fixed preposition that cannot be guessed from English: "constar de" (consist of), "carecer de" (lack), "optar por" (opt for), "velar por" (watch over/safeguard), "atenerse a" (abide by), and "consistir en" (consist in).',
        examples: [
          { target: 'El estudio carece de un grupo de control suficientemente amplio.', english: 'The study lacks a sufficiently large control group.' },
          { target: 'El comité vela por la transparencia en cada convocatoria.', english: 'The committee safeguards transparency in every call for applications.' }
        ]
      },
      {
        heading: 'Preposition Shifts That Change Meaning',
        body: 'Notice how swapping the preposition changes the verb: "contar con" (rely on / have) vs. "contar" (tell/count); "dar con" (find/stumble upon) vs. "dar por" (consider as); "quedar en" (agree on) vs. "quedarse con" (keep).',
        examples: [
          { target: 'Tras horas de búsqueda dimos con la causa exacta del fallo.', english: 'After hours of searching we found the exact cause of the glitch.' },
          { target: 'Quedamos en revisar el protocolo el primer lunes de cada mes.', english: 'We agreed to review the protocol on the first Monday of each month.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the fixed preposition: "El borrador carece ___ cifras verificadas."',
        options: ['de', 'en', 'por', 'con'],
        correctIndex: 0,
        explanation: '"Carecer de" = to lack.'
      },
      {
        type: 'cloze',
        sentence: 'Todos los participantes deben atenerse ___ las normas vigentes.',
        translation: 'All participants must abide by the rules in force.',
        answer: 'a',
        hint: 'atenerse ___',
        explanation: '"Atenerse a" = to abide by / stick to.'
      },
      {
        type: 'choice',
        prompt: 'What does "dar con una solución" mean?',
        options: ['to find / hit upon a solution', 'to give up on a solution', 'to take a solution for granted', 'to postpone a solution'],
        correctIndex: 0,
        explanation: '"Dar con" = to find / come across.'
      },
      {
        type: 'build',
        english: 'We opted for a more sustainable strategy.',
        tokens: ['Optamos', 'por', 'una', 'estrategia', 'más', 'sostenible'],
        answer: 'Optamos por una estrategia más sostenible',
        explanation: '"Optar por" = to opt for / choose.'
      }
    ]
  },
  {
    id: 'es-c1-08',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Journalistic, Policy & Academic Prose',
    subtitle: 'Decoding newspaper leads, policy briefs, and analytical reporting',
    durationMin: 7,
    concepts: [
      {
        heading: 'Journalistic Attribution & Conditional of Rumor',
        body: 'Spanish journalism frequently uses the conditional ("habría ocurrido", "serían") to attribute unverified claims ("reportedly / allegedly"), and verbs like "apuntar a", "subrayar", and "destacar" to report statements concisely.',
        examples: [
          { target: 'Según fuentes del ministerio, el acuerdo se firmaría antes de junio.', english: 'According to ministry sources, the agreement would reportedly be signed before June.' },
          { target: 'El editorial subraya la urgencia de modernizar el transporte ferroviario.', english: 'The editorial underscores the urgency of modernizing rail transport.' }
        ]
      },
      {
        heading: 'Abstract Nouns & Analytical Framing',
        body: 'Policy and academic Spanish favors concise nominal phrases: "la puesta en marcha" (the launch), "el alcance" (the scope), "el repunte" (the rebound/uptick), "la brecha" (the gap), and "la coyuntura" (the current juncture/climate).',
        examples: [
          { target: 'El informe evalúa el alcance real de la reforma sanitaria.', english: 'The report evaluates the true scope of the healthcare reform.' },
          { target: 'En la coyuntura actual, conviene diversificar las fuentes de energía.', english: 'In the current climate, it is wise to diversify energy sources.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does the conditional signal in "El comité habría aprobado la reforma anoche"?',
        options: ['Reported / unconfirmed claim ("reportedly approved")', 'A future plan', 'A polite request', 'A past regret'],
        correctIndex: 0,
        explanation: 'The "condicional de rumor" attributes unverified news claims without vouching for them.'
      },
      {
        type: 'cloze',
        sentence: 'El artículo analiza el ___ económico de la nueva normativa.',
        translation: 'The article analyzes the economic scope of the new regulation.',
        answer: 'alcance',
        hint: 'Noun from alcanzar (scope/reach)',
        explanation: '"Alcance" = scope / reach / impact.'
      },
      {
        type: 'choice',
        prompt: 'What does "repunte" mean in financial or health news?',
        options: ['uptick / rebound / surge', 'sharp decline', 'final deadline', 'official denial'],
        correctIndex: 0,
        explanation: '"Repunte" = uptick / rebound (e.g., un repunte en la demanda).'
      },
      {
        type: 'build',
        english: 'The report underscores the importance of prevention.',
        tokens: ['El', 'informe', 'subraya', 'la', 'importancia', 'de', 'la', 'prevención'],
        answer: 'El informe subraya la importancia de la prevención',
        explanation: '"Subrayar" = to emphasize / underscore.'
      }
    ]
  },
  {
    id: 'es-c1-09',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Diplomatic Hedging & Executive Communication',
    subtitle: 'Disagreeing gracefully, qualifying claims, and steering meetings',
    durationMin: 7,
    concepts: [
      {
        heading: 'Softening Critique Without Losing Clarity',
        body: 'In leadership and negotiation, blunt disagreement shuts down dialogue. Use "matizar" (to qualify/nuance), "con todo respeto", "si bien es cierto que... conviene señalar que...", and "quizá convendría..." to stay both diplomatic and decisive.',
        examples: [
          { target: 'Si bien es cierto que el diseño ahorra tiempo, conviene matizar sus límites.', english: 'While it is true that the design saves time, it is worth qualifying its limits.' },
          { target: 'Quizá convendría realizar una prueba piloto antes de escalar el sistema.', english: 'Perhaps it would be advisable to run a pilot test before scaling the system.' }
        ]
      },
      {
        heading: 'Steering Alignment & Action Items',
        body: 'Use crisp executive verbs: "consensuar" (reach consensus on), "priorizar" (prioritize), "desbloquear" (unblock), "encauzar" (channel/steer), and "dar seguimiento" (follow up).',
        examples: [
          { target: 'Propongo consensuar tres prioridades claras antes de cerrar la sesión.', english: 'I propose we agree on three clear priorities before wrapping up the session.' },
          { target: 'Daremos seguimiento semanal para desbloquear cualquier cuello de botella.', english: 'We will follow up weekly to unblock any bottleneck.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "matizar una afirmación" mean?',
        options: ['to qualify / add nuance to a statement', 'to retract a statement completely', 'to repeat a statement louder', 'to translate a statement'],
        correctIndex: 0,
        explanation: '"Matizar" = to nuance / qualify an assertion.'
      },
      {
        type: 'cloze',
        sentence: 'Si ___ es cierto que el costo es bajo, el plazo resulta muy justo.',
        translation: 'While it is true that the cost is low, the timeline is very tight.',
        answer: 'bien',
        hint: 'Si ___ es cierto que...',
        explanation: '"Si bien" = although / while (classic diplomatic concession).'
      },
      {
        type: 'choice',
        prompt: 'Which verb means "to reach consensus on" in Spanish?',
        options: ['consensuar', 'descartar', 'aplazar', 'subsanar'],
        correctIndex: 0,
        explanation: '"Consensuar" = to agree on by consensus.'
      },
      {
        type: 'build',
        english: 'Perhaps it would be wise to evaluate both options.',
        tokens: ['Quizá', 'convendría', 'evaluar', 'ambas', 'opciones'],
        answer: 'Quizá convendría evaluar ambas opciones',
        explanation: 'Conditional "convendría" + "quizá" is polished executive hedging.'
      }
    ]
  },
  {
    id: 'es-c1-10',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Medical, Scientific & Evidence-Based Discourse',
    subtitle: 'Interpreting studies, risk ratios, and clinical precision in Spanish',
    durationMin: 7,
    concepts: [
      {
        heading: 'Describing Clinical Evidence & Correlation',
        body: 'Distinguish "correlacionarse con" (correlate with) from "desencadenar" (trigger) or "conllevar" (entail/carry). Use "estadísticamente significativo", "sesgo de selección", and "efecto adverso" accurately.',
        examples: [
          { target: 'La observación se correlaciona con la hipótesis, pero no demuestra causalidad.', english: 'The observation correlates with the hypothesis, yet does not prove causality.' },
          { target: 'Todo procedimiento conlleva un riesgo mínimo que debe explicarse al paciente.', english: 'Every procedure entails a minimal risk that must be explained to the patient.' }
        ]
      },
      {
        heading: 'Communicating Clearly with Patients & Peers',
        body: 'Switch effortlessly between technical accuracy ("lesión benigna", "evolución favorable", "hallazgo inespecífico") and reassuring plain Spanish ("no hay signos de alarma", "conviene hacer un control en seis meses").',
        examples: [
          { target: 'El estudio muestra un hallazgo benigno sin signos de alarma.', english: 'The scan shows a benign finding with no warning signs.' },
          { target: 'Recomendamos un seguimiento periódico para confirmar la estabilidad.', english: 'We recommend periodic follow-up to confirm stability.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "conllevar" mean in "Esta intervención conlleva ciertos riesgos"?',
        options: ['to entail / involve', 'to eliminate', 'to cure', 'to postpone'],
        correctIndex: 0,
        explanation: '"Conllevar" = to entail / carry with it.'
      },
      {
        type: 'cloze',
        sentence: 'La correlación observada no demuestra necesariamente ___.',
        translation: 'The observed correlation does not necessarily prove causality.',
        answer: 'causalidad',
        hint: 'Spanish cognate for causality',
        explanation: '"Causalidad" (causality) vs. "casualidad" (coincidence) — watch the spelling!'
      },
      {
        type: 'choice',
        prompt: 'Which verb means "to trigger" (e.g., an immune reaction or crisis)?',
        options: ['desencadenar', 'subrayar', 'consensuar', 'respaldar'],
        correctIndex: 0,
        explanation: '"Desencadenar" literally means "to unchain" → to trigger / set off.'
      },
      {
        type: 'build',
        english: 'The scan shows no warning signs.',
        tokens: ['El', 'estudio', 'no', 'muestra', 'signos', 'de', 'alarma'],
        answer: 'El estudio no muestra signos de alarma',
        explanation: 'Clear, reassuring clinical phrasing.'
      }
    ]
  },
  {
    id: 'es-c1-11',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Irony, Understatement & Rhetorical Framing',
    subtitle: 'Reading between the lines: vaya, menuda, ni hablar & rhetorical questions',
    durationMin: 6,
    concepts: [
      {
        heading: 'Expressive Exclamations: ¡Vaya! · ¡Menudo/a! · ¡Faltaría más!',
        body: '"¡Vaya + noun!" and "¡Menudo/a + noun!" can express admiration OR dry irony depending on tone ("¡Vaya sorpresa!", "¡Menudo lío!"). "¡Faltaría más!" is warm reassurance ("Of course! Don’t mention it!").',
        examples: [
          { target: '¡Menuda tormenta nos sorprendió justo al salir del museo!', english: 'What a storm caught us right as we left the museum!' },
          { target: '—¿Te importa si llego cinco minutos tarde? —¡Faltaría más, tómate tu tiempo!', english: '“Do you mind if I arrive five minutes late?” “Of course not, take your time!”' }
        ]
      },
      {
        heading: 'Understatement & Litotes',
        body: 'Fluent Spanish often softens strong claims through litotes ("no es poco", "nada desdeñable", "no deja de sorprender") to sound poised and persuasive.',
        examples: [
          { target: 'Lograr un acuerdo en una sola tarde no es asunto menor.', english: 'Reaching an agreement in a single afternoon is no small matter.' },
          { target: 'El ahorro obtenido resultó nada desdeñable.', english: 'The savings achieved turned out to be far from negligible.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "¡Faltaría más!" mean in response to a polite thank-you or favor?',
        options: ['Of course! / Don’t even mention it!', 'Something is missing.', 'That is completely impossible.', 'We need much more time.'],
        correctIndex: 0,
        explanation: '"¡Faltaría más!" is a warm, idiomatic "of course / my pleasure".'
      },
      {
        type: 'cloze',
        sentence: 'El impacto de esa reforma no es nada ___.',
        translation: 'The impact of that reform is far from negligible.',
        answer: 'desdeñable',
        hint: 'Means negligible / dismissible',
        explanation: '"Nada desdeñable" = far from negligible / quite substantial.'
      },
      {
        type: 'choice',
        prompt: 'Which exclamation expresses "What a mess!" colloquially?',
        options: ['¡Menudo lío!', '¡Faltaría más!', '¡Enhorabuena!', '¡Sin lugar a dudas!'],
        correctIndex: 0,
        explanation: '"¡Menudo/a + noun!" intensifies both positive and negative nouns.'
      },
      {
        type: 'build',
        english: 'It never ceases to surprise me how fast he learns.',
        tokens: ['No', 'deja', 'de', 'sorprenderme', 'lo', 'rápido', 'que', 'aprende'],
        answer: 'No deja de sorprenderme lo rápido que aprende',
        explanation: '"No dejar de + inf." = never cease to / still be quite...'
      }
    ]
  },
  {
    id: 'es-c1-12',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Participial & Gerundive Clauses for Concise Style',
    subtitle: 'Compressing wordy subordinate clauses into elegant Spanish',
    durationMin: 7,
    concepts: [
      {
        heading: 'Absolute Participle Clauses (Cláusulas Absolutas)',
        body: 'Begin a sentence with a past participle agreeing in gender and number with its noun to compress "once X was done": "Terminada la reunión, salimos a cenar" (Once the meeting was over, we went out to dinner).',
        examples: [
          { target: 'Concluida la auditoría, se publicó el informe definitivo.', english: 'Once the audit was concluded, the final report was published.' },
          { target: 'Resueltas las dudas iniciales, el equipo avanzó con agilidad.', english: 'With the initial doubts resolved, the team moved forward nimbly.' }
        ]
      },
      {
        heading: 'Clean Gerund Usage (and What to Avoid)',
        body: 'Use the gerund for simultaneous manner or cause ("Analizando los datos, detectamos el patrón"), never for a later consequence ("*salió cerrando la puerta diez minutos después").',
        examples: [
          { target: 'Comparando ambas series, se aprecia una tendencia al alza.', english: 'Comparing both series, an upward trend becomes apparent.' },
          { target: 'Habiendo cumplido todos los requisitos, presentó su solicitud.', english: 'Having met all the requirements, she submitted her application.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the correctly agreed absolute participle: "___ las pruebas, el médico confirmó el alta."',
        options: ['Revisadas', 'Revisado', 'Revisados', 'Revisando'],
        correctIndex: 0,
        explanation: 'The participle agrees with feminine plural "las pruebas" → Revisadas.'
      },
      {
        type: 'cloze',
        sentence: '___ el plazo, ya no se admiten modificaciones.',
        translation: 'Once the deadline has expired, no modifications are accepted.',
        answer: 'Vencido',
        hint: 'Masculine singular participle of vencer',
        explanation: '"Vencido el plazo" = once the deadline has passed.'
      },
      {
        type: 'choice',
        prompt: 'What does "Habiendo terminado el proyecto, descansaron" mean?',
        options: ['Having finished the project, they rested.', 'Before finishing the project, they rested.', 'Unless they finish the project, they rest.', 'While avoiding the project, they rested.'],
        correctIndex: 0,
        explanation: 'Compound gerund ("habiendo + participle") cleanly expresses an anterior action.'
      },
      {
        type: 'build',
        english: 'Once the session was over, we went out for coffee.',
        tokens: ['Terminada', 'la', 'sesión,', 'salimos', 'a', 'tomar', 'café'],
        answer: 'Terminada la sesión, salimos a tomar café',
        explanation: 'Concise, idiomatic C1 absolute clause.'
      }
    ]
  }
];

export const spanishC2ExtraLessons: Lesson[] = [
  {
    id: 'es-c2-05',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Essayistic & Literary Syntax — Inversion & Rhythm',
    subtitle: 'Harnessing Spanish flexible word order for prose elegance',
    durationMin: 8,
    concepts: [
      {
        heading: 'Preposing Adjectives & Fronting Focus',
        body: 'Placing an adjective before a noun highlights an inherent, poetic, or subjective quality ("la silenciosa plaza" vs. "la plaza silenciosa"). Fronting a prepositional phrase ("En aquella esquina nació la idea") shifts rhythmic weight onto the new information at the end.',
        examples: [
          { target: 'En aquella modesta librería se gestó toda una generación de lectores.', english: 'In that modest bookstore an entire generation of readers took shape.' },
          { target: 'Queda aún por descifrar el verdadero origen de aquel manuscrito.', english: 'The true origin of that manuscript still remains to be deciphered.' }
        ]
      },
      {
        heading: 'Literary Tenses & Cadence',
        body: 'Recognize the literary -ra pluperfect indicative in journalism and essays ("el acuerdo que firmara hace diez años" = había firmado) and parallel triads that give Spanish prose its signature cadence.',
        examples: [
          { target: 'No se trata solo de informar, sino de conmover, esclarecer y perdurar.', english: 'It is not merely about informing, but about moving, illuminating, and enduring.' },
          { target: 'Recordó la promesa que hiciera en su juventud antes de partir.', english: 'He recalled the promise he had made in his youth before departing.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In "la blanca nieve de enero", why is "blanca" placed before "nieve"?',
        options: ['It highlights an inherent, poetic quality rather than contrasting it with non-white snow.', 'It is grammatically mandatory for colors.', 'It makes the noun plural.', 'It signals irony.'],
        correctIndex: 0,
        explanation: 'Preposed epithet adjectives emphasize an inherent or evocative trait.'
      },
      {
        type: 'cloze',
        sentence: 'Aún queda por ___ el alcance último de esa decisión.',
        translation: 'The ultimate scope of that decision still remains to be seen.',
        answer: 'esclarecer',
        hint: 'Literary verb meaning to clarify / shed light on',
        explanation: '"Quedar por + infinitive" = to remain to be done; "esclarecer" = illuminate/clarify.'
      },
      {
        type: 'choice',
        prompt: 'In journalistic/literary prose, what tense does "la obra que escribiera en 1990" represent?',
        options: ['Pluperfect indicative (= había escrito)', 'Future subjunctive', 'Present progressive', 'Imperative'],
        correctIndex: 0,
        explanation: 'The archaic/literary -ra indicative survives in essays and journalism as a sleek pluperfect.'
      },
      {
        type: 'build',
        english: 'In that quiet square the whole story began.',
        tokens: ['En', 'aquella', 'silenciosa', 'plaza', 'comenzó', 'toda', 'la', 'historia'],
        answer: 'En aquella silenciosa plaza comenzó toda la historia',
        explanation: 'Fronted locative + verb-subject inversion creates natural literary rhythm.'
      }
    ]
  },
  {
    id: 'es-c2-06',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Latin American vs. Peninsular Pragmatics & Idioms',
    subtitle: 'Navigating register, politeness, and regional expressions effortlessly',
    durationMin: 7,
    concepts: [
      {
        heading: 'Pragmatic Politeness Across Regions',
        body: 'Peninsular Spanish favors direct warmth ("¿Me pones un café?", "¡Qué va!", "vale"), whereas Mexican, Colombian, and Andean Spanish often layer diminutives and softeners ("¿Me regala un cafecito, por favor?", "ahorita", "con mucho gusto"). Neither is ruder or more formal — each follows its own pragmatic code.',
        examples: [
          { target: { 'es-419': '¿Me regala un vaso de agua, por favor? —Con mucho gusto.', 'es-ES': '¿Me pones un vaso de agua, por favor? —Claro, ahora mismo.' }, english: 'Could I have a glass of water, please? —Gladly / Right away.' },
          { target: '¡Qué va! No hace falta que te disculpes por un detalle tan pequeño.', english: 'Not at all! There is no need to apologize for such a small detail.' }
        ]
      },
      {
        heading: 'High-Value Regional Idioms to Recognize Instantly',
        body: 'Know pan-Hispanic gems: "ni modo" (oh well, Mex./LatAm), "qué padre / qué chévere / qué guay" (how cool), "tomar el pelo" (pull someone’s leg), "hacerse el sueco" (play dumb, Spain), and "estar en las nubes" (have one’s head in the clouds).',
        examples: [
          { target: 'Perdimos el último ferry; ni modo, cenamos junto al puerto y salimos mañana.', english: 'We missed the last ferry; oh well, we will dine by the harbor and leave tomorrow.' },
          { target: '¿Hablas en serio o me estás tomando el pelo?', english: 'Are you serious or are you pulling my leg?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "me estás tomando el pelo" mean across the Spanish-speaking world?',
        options: ['You are pulling my leg / teasing me.', 'You are helping me out.', 'You are paying me a compliment.', 'You are ignoring me.'],
        correctIndex: 0,
        explanation: '"Tomar el pelo" = to pull someone’s leg.'
      },
      {
        type: 'cloze',
        sentence: '—¿Te molesta si abro la ventana? —¡Qué ___! Ábrela sin problema.',
        translation: '“Do you mind if I open the window?” “Not at all! Open it right ahead.”',
        answer: 'va',
        hint: '¡Qué ___! (Not at all!)',
        explanation: '"¡Qué va!" is a high-frequency expression for "Not at all! / No way!".'
      },
      {
        type: 'choice',
        prompt: 'In Colombia and Mexico, what does "¿Me regala un café?" mean at a café counter?',
        options: ['A polite way to order ("May I please have a coffee?"), not asking for it free.', 'Asking the barista to give it away for free.', 'Complaining about the price.', 'Ordering two coffees.'],
        correctIndex: 0,
        explanation: '"Regalar" in service encounters is a courteous pragmatic softener meaning "Could I have...".'
      },
      {
        type: 'build',
        english: 'Oh well, we will try again tomorrow.',
        tokens: ['Ni', 'modo,', 'volveremos', 'a', 'intentarlo', 'mañana'],
        answer: 'Ni modo, volveremos a intentarlo mañana',
        explanation: '"Ni modo" = oh well / nothing to be done about it.'
      }
    ]
  },
  {
    id: 'es-c2-07',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Legal, Regulatory & Formal Nominalization',
    subtitle: 'Decoding contracts, bylaws, and dense institutional prose',
    durationMin: 8,
    concepts: [
      {
        heading: 'Nominalization & Institutional Connectors',
        body: 'Formal Spanish packs whole clauses into abstract nouns ("el incumplimiento" instead of "cuando alguien no cumple") and connects them with "en virtud de" (by virtue of), "sin perjuicio de" (without prejudice to), and "a tenor de" (pursuant to / in accordance with).',
        examples: [
          { target: 'En virtud de la cláusula cuarta, ambas partes conservan la propiedad intelectual.', english: 'By virtue of clause four, both parties retain intellectual property.' },
          { target: 'Sin perjuicio de lo anterior, el titular podrá revocar su consentimiento.', english: 'Without prejudice to the foregoing, the holder may revoke consent.' }
        ]
      },
      {
        heading: 'Precision Legal Verbs',
        body: 'Know "estipular" (stipulate), "rescindir" (terminate/rescind a contract), "eximir" (exempt), "subsanar" (remedy an omission), and "regir" (govern/apply).',
        examples: [
          { target: 'El contrato estipula un periodo de prueba de noventa días naturales.', english: 'The contract stipulates a ninety-calendar-day trial period.' },
          { target: 'La nueva normativa rige para todas las clínicas acreditadas del estado.', english: 'The new regulation applies to all accredited clinics in the state.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "rescindir un contrato" mean?',
        options: ['to terminate / rescind a contract', 'to renew a contract', 'to translate a contract', 'to witness a contract'],
        correctIndex: 0,
        explanation: '"Rescindir" = to rescind / legally terminate an agreement.'
      },
      {
        type: 'cloze',
        sentence: 'En ___ de lo acordado, se emitirá la credencial definitiva.',
        translation: 'By virtue of what was agreed, the final credential will be issued.',
        answer: 'virtud',
        hint: 'En ___ de (by virtue of)',
        explanation: '"En virtud de" = by virtue of / pursuant to.'
      },
      {
        type: 'choice',
        prompt: 'What does "sin perjuicio de" mean in regulatory prose?',
        options: ['without prejudice to / without affecting', 'because of a mistake in', 'despite the cancellation of', 'in place of'],
        correctIndex: 0,
        explanation: '"Sin perjuicio de" preserves another rule or right alongside the current one.'
      },
      {
        type: 'build',
        english: 'The agreement stipulates a thirty-day notice period.',
        tokens: ['El', 'acuerdo', 'estipula', 'un', 'preaviso', 'de', 'treinta', 'días'],
        answer: 'El acuerdo estipula un preaviso de treinta días',
        explanation: 'Concise, idiomatic legal-business Spanish.'
      }
    ]
  },
  {
    id: 'es-c2-08',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'High-Precision Lexical Collocations & Support Verbs',
    subtitle: 'Choosing the exact verb that native speakers pair with abstract nouns',
    durationMin: 7,
    concepts: [
      {
        heading: 'Exact Support Verbs (Verbos de Apoyo)',
        body: 'At C2, generic verbs ("hacer", "tener") give way to exact collocations: "desempeñar un papel" (play a role), "entablar una conversación" (strike up a conversation), "albergar dudas" (harbor doubts), "suscitar debate" (spark debate), and "dirimir una disputa" (settle a dispute).',
        examples: [
          { target: 'La lectura extensa desempeña un papel insustituible en la adquisición léxica.', english: 'Extensive reading plays an irreplaceable role in lexical acquisition.' },
          { target: 'El estudio suscitó un intenso debate entre los investigadores.', english: 'The study sparked an intense debate among researchers.' }
        ]
      },
      {
        heading: 'Intensifying Adjectives That Lock onto Nouns',
        body: 'Pair nouns with their natural C2 intensifiers: "éxito rotundo" (resounding success), "silencio sepulcral" (dead silence), "error garrafal" (colossal blunder), "calma chicha" (dead calm), and "verdad irrefutable" (irrefutable truth).',
        examples: [
          { target: 'La conferencia fue un éxito rotundo tanto por asistencia como por nivel.', english: 'The conference was a resounding success in both attendance and caliber.' },
          { target: 'Ignorar los controles de calidad habría sido un error garrafal.', english: 'Ignoring quality controls would have been a colossal blunder.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which verb collocates naturally with "un papel" ("play a role")?',
        options: ['desempeñar', 'jugar', 'poner', 'echar'],
        correctIndex: 0,
        explanation: '"Desempeñar un papel" is the gold-standard collocation (avoiding the anglicism "jugar un papel").'
      },
      {
        type: 'cloze',
        sentence: 'La propuesta ___ un debate apasionado en la prensa especializada.',
        translation: 'The proposal sparked a passionate debate in the trade press.',
        answer: 'suscitó',
        hint: 'Preterite of suscitar (to spark/provoke)',
        explanation: '"Suscitar debate / interés / dudas" is a quintessential C2 verb.'
      },
      {
        type: 'choice',
        prompt: 'Which adjective naturally intensifies "éxito" ("resounding success")?',
        options: ['rotundo', 'garrafal', 'sepulcral', 'chicha'],
        correctIndex: 0,
        explanation: '"Éxito rotundo" = resounding success ("error garrafal" = huge blunder).'
      },
      {
        type: 'build',
        english: 'We struck up a fascinating conversation on the train.',
        tokens: ['Entablamos', 'una', 'conversación', 'fascinante', 'en', 'el', 'tren'],
        answer: 'Entablamos una conversación fascinante en el tren',
        explanation: '"Entablar una conversación / amistad / negociación" = to initiate/strike up.'
      }
    ]
  },
  {
    id: 'es-c2-09',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Humor, Wordplay & Cultural Subtext',
    subtitle: 'Decoding double meanings, playful refranes, and affectionate teasing',
    durationMin: 7,
    concepts: [
      {
        heading: 'Classic Refranes Used in Everyday Banter',
        body: 'Native speakers weave proverbs half-quoted into conversation, expecting you to know the rest: "En casa de herrero, cuchillo de palo" (the cobbler’s children go barefoot), "A buen entendedor, pocas palabras bastan" (a word to the wise is enough), and "No por mucho madrugar amanece más temprano" (rushing won’t force things).',
        examples: [
          { target: 'Como dicen, a buen entendedor, pocas palabras bastan.', english: 'As they say, a word to the wise is enough.' },
          { target: 'El informático tiene el wifi roto en su propia casa: en casa de herrero, cuchillo de palo.', english: 'The IT engineer has broken Wi-Fi at home: the shoemaker’s children go barefoot.' }
        ]
      },
      {
        heading: 'Playful Suffixes & Tone Shifts',
        body: 'Augmentatives (-azo, -ón) and diminutives (-ito, -illo) carry rich emotional subtext: "un librazo" (a phenomenal book), "un cafecito" (a cozy coffee), "un problemilla" (a tiny hiccup, often understated humorously).',
        examples: [
          { target: 'Me recomendó un librazo que no pude soltar en todo el fin de semana.', english: 'She recommended a phenomenal book that I could not put down all weekend.' },
          { target: 'Tuvimos un pequeño problemilla con el equipaje, pero ya quedó resuelto.', english: 'We had a tiny little hiccup with the luggage, but it is already sorted.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "un librazo" express?',
        options: ['A phenomenal, impressive book', 'A boring, overly long book', 'A pocket-sized booklet', 'A torn book'],
        correctIndex: 0,
        explanation: 'The suffix -azo frequently expresses enthusiastic praise ("librazo", "peliculazo", "golazo").'
      },
      {
        type: 'cloze',
        sentence: 'A buen ___, pocas palabras bastan.',
        translation: 'A word to the wise is enough.',
        answer: 'entendedor',
        hint: 'Noun from entender (one who understands)',
        explanation: 'Classic pan-Hispanic proverb.'
      },
      {
        type: 'choice',
        prompt: 'When does a speaker quote "En casa de herrero, cuchillo de palo"?',
        options: ['When an expert neglects their own craft in their personal life', 'When someone cooks a delicious meal', 'When a plan succeeds effortlessly', 'When someone wakes up very early'],
        correctIndex: 0,
        explanation: 'Literally "In the blacksmith’s house, a wooden knife" — ironic self-neglect by an expert.'
      },
      {
        type: 'build',
        english: 'Rushing does not make dawn come any earlier.',
        tokens: ['No', 'por', 'mucho', 'madrugar', 'amanece', 'más', 'temprano'],
        answer: 'No por mucho madrugar amanece más temprano',
        explanation: 'Beloved proverb reminding you that patience beats frantic rushing.'
      }
    ]
  },
  {
    id: 'es-c2-10',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'High-Stakes Debate, Refutation & Counter-Argumentation',
    subtitle: 'Anticipating objections and dismantling weak premises cleanly',
    durationMin: 8,
    concepts: [
      {
        heading: 'Preempting Objections (Prolepsis)',
        body: 'Win over skeptical audiences by naming their objection first: "Cabría objetar que..." (One might object that...), "Concedamos que..." (Let us grant that...), and "Lejos de contradecir esta tesis, ese dato la refuerza" (Far from contradicting this thesis, that figure reinforces it).',
        examples: [
          { target: 'Cabría objetar que el cambio exige formación; sin embargo, el retorno es inmediato.', english: 'One might object that the change requires training; however, the return is immediate.' },
          { target: 'Lejos de debilitar el argumento, la excepción confirma su solidez.', english: 'Far from weakening the argument, the exception confirms its soundness.' }
        ]
      },
      {
        heading: 'Sharp, Courteous Refutation',
        body: 'Challenge flawed reasoning without ad hominem attacks using "parte de una premisa errónea" (starts from a flawed premise), "no se sostiene a la luz de los datos" (does not hold up in light of the data), and "conviene distinguir entre X e Y".',
        examples: [
          { target: 'Esa conclusión parte de una premisa que no se sostiene a la luz de la evidencia.', english: 'That conclusion starts from a premise that does not hold up in light of the evidence.' },
          { target: 'Conviene distinguir entre un síntoma pasajero y una causa estructural.', english: 'It is worth distinguishing between a passing symptom and a structural cause.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What rhetorical move does "Cabría objetar que..." perform?',
        options: ['It anticipates a counter-argument before answering it.', 'It ends a debate abruptly.', 'It asks for a coffee break.', 'It concedes total defeat.'],
        correctIndex: 0,
        explanation: '"Cabría objetar que..." = "One might object that..." (proleptic framing).'
      },
      {
        type: 'cloze',
        sentence: 'Ese argumento no se ___ a la luz de los datos recientes.',
        translation: 'That argument does not hold up in light of recent data.',
        answer: 'sostiene',
        hint: 'From sostenerse (to hold up / stand)',
        explanation: '"No sostenerse" = to fail to hold up under scrutiny.'
      },
      {
        type: 'choice',
        prompt: 'Which connector smoothly turns an apparent counterexample into supporting proof?',
        options: ['Lejos de contradecir...', 'A menos que...', 'Por si acaso...', 'Ni modo que...'],
        correctIndex: 0,
        explanation: '"Lejos de + inf." = "Far from ...ing".'
      },
      {
        type: 'build',
        english: 'That thesis starts from an erroneous premise.',
        tokens: ['Esa', 'tesis', 'parte', 'de', 'una', 'premisa', 'errónea'],
        answer: 'Esa tesis parte de una premisa errónea',
        explanation: '"Partir de una premisa" = to start from a premise.'
      }
    ]
  },
  {
    id: 'es-c2-11',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Clitic Doubling, Ethical Dative & Expressive Emphasis',
    subtitle: 'How tiny pronouns (me, te, se, le) encode emotional involvement',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Ethical Dative (Dativo Ético / Aspectual)',
        body: 'Adding a reflexive pronoun to verbs of consumption or completion ("se leyó la novela en dos días", "me tomé un café tranquilo") emphasizes totality, relish, or personal investment.',
        examples: [
          { target: 'Se leyó las cuatrocientas páginas del tirón durante el vuelo.', english: 'She devoured all four hundred pages in one sitting during the flight.' },
          { target: 'No te me preocupes por el envío; yo lo superviso personalmente.', english: 'Do not go worrying on me about the shipment; I will oversee it personally.' }
        ]
      },
      {
        heading: 'Mandatory & Pragmatic Clitic Doubling',
        body: 'When a direct or indirect object is fronted before the verb for topic emphasis, Spanish MUST double it with a clitic pronoun: "Ese artículo ya lo leí ayer" (not "*Ese artículo ya leí ayer").',
        examples: [
          { target: 'A los pacientes mayores siempre les explicamos el plan con calma.', english: 'To older patients we always explain the plan calmly.' },
          { target: 'Las claves del archivo las guardé en la bóveda cifrada.', english: 'The archive keys I stored in the encrypted vault.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Why is "lo" mandatory in "Ese libro ya lo leí el verano pasado"?',
        options: ['A fronted direct object before the verb requires clitic doubling.', 'Because "leer" is always reflexive.', 'Because "verano" is masculine.', 'It is optional filler.'],
        correctIndex: 0,
        explanation: 'Fronting a definite direct object before the verb triggers mandatory clitic doubling.'
      },
      {
        type: 'cloze',
        sentence: 'Se ___ toda la serie en un solo fin de semana.',
        translation: 'He binge-watched the entire series in a single weekend.',
        answer: 'vio',
        hint: 'Preterite of ver (3rd person sg.)',
        explanation: '"Se vio toda la serie" uses aspectual "se" to emphasize complete consumption.'
      },
      {
        type: 'choice',
        prompt: 'What nuance does "No te me canses" carry?',
        options: ['Affectionate personal concern ("Don’t tire yourself out on me").', 'Strict formal distance.', 'Passive voice.', 'Past regret.'],
        correctIndex: 0,
        explanation: 'The ethical dative "me" expresses warm emotional involvement from the speaker.'
      },
      {
        type: 'build',
        english: 'That proposal I have already reviewed carefully.',
        tokens: ['Esa', 'propuesta', 'ya', 'la', 'he', 'revisado', 'con', 'cuidado'],
        answer: 'Esa propuesta ya la he revisado con cuidado',
        explanation: 'Fronted "Esa propuesta" doubles with feminine clitic "la".'
      }
    ]
  },
  {
    id: 'es-c2-12',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Near-Native Discourse Cohesion & Textual Architecture',
    subtitle: 'Weaving long spoken or written explanations into seamless Spanish',
    durationMin: 8,
    concepts: [
      {
        heading: 'Anaphoric Capsules ("Dicho...", "Tal...", "Semejante...")',
        body: 'Rather than repeating nouns awkwardly, C2 writers encapsulate an entire previous idea in one sleek phrase: "dicho enfoque" (said approach), "tal planteamiento" (such a framing), "en este sentido" (in this regard), and "al respecto" (in that regard).',
        examples: [
          { target: 'El equipo propuso simplificar el flujo; dicho enfoque redujo los errores a la mitad.', english: 'The team proposed simplifying the workflow; said approach cut errors in half.' },
          { target: 'Todavía no existe un consenso definitivo al respecto.', english: 'There is still no definitive consensus on the matter.' }
        ]
      },
      {
        heading: 'Signposting Macro-Structure Elegantly',
        body: 'Guide your listener or reader through complex talks with "conviene partir de...", "pasando ahora a...", "retomando el hilo anterior", and "a modo de cierre" (by way of closing).',
        examples: [
          { target: 'Retomando el hilo anterior, la constancia diaria supera cualquier maratón ocasional.', english: 'Picking up the earlier thread, daily consistency beats any occasional marathon.' },
          { target: 'A modo de cierre, invito a cada participante a probar el método una semana.', english: 'By way of closing, I invite each participant to try the method for one week.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "al respecto" mean at the end of a sentence?',
        options: ['on that matter / regarding that', 'with great respect', 'in the opposite direction', 'from now on'],
        correctIndex: 0,
        explanation: '"Al respecto" refers back cleanly to the topic just mentioned.'
      },
      {
        type: 'cloze',
        sentence: 'A modo de ___, repasemos las tres conclusiones clave.',
        translation: 'By way of closing, let us review the three key conclusions.',
        answer: 'cierre',
        hint: 'Noun meaning closing / wrap-up',
        explanation: '"A modo de cierre" = by way of closing / in conclusion.'
      },
      {
        type: 'choice',
        prompt: 'Which phrase cleanly resumes an earlier point in a talk?',
        options: ['Retomando el hilo anterior...', 'Por si fuera poco...', 'A decir verdad...', 'Sin perjuicio de...'],
        correctIndex: 0,
        explanation: '"Retomar el hilo" = to pick up the thread again.'
      },
      {
        type: 'build',
        english: 'Said approach produced immediate results.',
        tokens: ['Dicho', 'enfoque', 'produjo', 'resultados', 'inmediatos'],
        answer: 'Dicho enfoque produjo resultados inmediatos',
        explanation: '"Dicho + noun" is a hallmark of cohesive C2 Spanish.'
      }
    ]
  }
];
