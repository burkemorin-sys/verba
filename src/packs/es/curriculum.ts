import { Lesson } from '../../types';

export const spanishCurriculum: Lesson[] = [
  {
    id: 'es-l1',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Essentials & First Conversations',
    subtitle: 'Greetings, polite requests, and Latin America vs. Spain basics',
    durationMin: 6,
    concepts: [
      {
        heading: 'Warm Greetings & Politeness',
        body: {
          'es-419': 'Spanish greetings shift smoothly with the time of day: buenos días (morning), buenas tardes (afternoon), buenas noches (evening). In Latin America, "mucho gusto" and "con permiso" are everyday social glue.',
          'es-ES': 'Spanish greetings shift with the time of day: buenos días (morning), buenas tardes (afternoon), buenas noches (evening). In Spain, "¿qué tal?" and "encantado/a" are the default warm openers.'
        },
        tip: {
          'es-419': 'In Latin America, plural "you" is always ustedes—formal and informal alike.',
          'es-ES': 'In Spain, plural informal "you" is vosotros (¿cómo estáis?), while ustedes is formal.'
        },
        examples: [
          {
            target: { 'es-419': 'Buenos días, ¿cómo están ustedes?', 'es-ES': 'Buenos días, ¿cómo estáis vosotros?' },
            english: 'Good morning, how are you all?',
            note: { 'es-419': 'LatAm uses ustedes', 'es-ES': 'Spain uses vosotros among friends/family' }
          },
          {
            target: { 'es-419': 'Quisiera un jugo de naranja, por favor.', 'es-ES': 'Me pones un zumo de naranja, por favor.' },
            english: 'I would like an orange juice, please.',
            note: { 'es-419': 'jugo = juice (LatAm)', 'es-ES': 'zumo = juice (Spain)' }
          },
          {
            target: 'Mucho gusto, me llamo Ana.',
            english: 'Nice to meet you, my name is Ana.'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which greeting fits 3:00 PM?',
        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta mañana'],
        correctIndex: 1,
        explanation: 'Use "Buenas tardes" from midday until sunset.'
      },
      {
        type: 'cloze',
        sentence: 'Mucho gusto, me ___ Carlos.',
        translation: 'Nice to meet you, my name is Carlos.',
        answer: 'llamo',
        hint: 'Literally "I call myself"',
        explanation: 'Spanish introduces names with the reflexive verb llamarse: "me llamo".'
      },
      {
        type: 'choice',
        prompt: {
          'es-419': 'How do you ask a group of friends "How are you all?" in Latin America?',
          'es-ES': 'How do you ask a group of friends "How are you all?" in Spain?'
        },
        options: ['¿Cómo estás?', '¿Cómo están ustedes?', '¿Cómo estáis vosotros?', '¿Cómo somos?'],
        correctIndex: 1,
        explanation: 'Ustedes is universal across Latin America; in Spain vosotros (¿cómo estáis?) is used with friends.'
      }
    ]
  },
  {
    id: 'es-l2',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Ser vs. Estar — Identity vs. State',
    subtitle: 'The single most important distinction in Spanish',
    durationMin: 8,
    concepts: [
      {
        heading: 'Ser: Who or What Something Is',
        body: 'Use ser for core identity, professions, origin, time, dates, and inherent qualities: soy, eres, es, somos, sois (Spain), son.',
        examples: [
          { target: 'Soy médico y soy de Utah.', english: 'I am a doctor and I am from Utah.', note: 'Profession & origin never use "un" before unmodified jobs.' },
          { target: 'La reunión es a las tres.', english: 'The meeting is at three.', note: 'Time and event locations use ser.' }
        ]
      },
      {
        heading: 'Estar: Where or How Something Is Right Now',
        body: 'Use estar for physical location (people & places), moods, temporary conditions, and ongoing actions (-ando/-iendo): estoy, estás, está, estamos, estáis, están.',
        tip: 'Notice the meaning shift: "es aburrido" (he is boring) vs. "está aburrido" (he is bored right now).',
        examples: [
          { target: 'El hospital está cerca del centro.', english: 'The hospital is near downtown.', note: 'Even permanent buildings use estar for location!' },
          { target: 'Hoy estoy un poco cansado.', english: 'Today I am a bit tired.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Madrid ___ en España.',
        translation: 'Madrid is in Spain.',
        answer: 'está',
        hint: 'Location always takes estar',
        explanation: 'Geographic location ALWAYS uses estar, even for cities and mountains.'
      },
      {
        type: 'choice',
        prompt: 'Choose the right sentence for "The coffee is hot (right now)":',
        options: ['El café es caliente.', 'El café está caliente.', 'El café son caliente.', 'El café estoy caliente.'],
        correctIndex: 1,
        explanation: 'Temperature as a current state uses estar: "está caliente."'
      },
      {
        type: 'cloze',
        sentence: 'Mi hermana ___ arquitecta.',
        translation: 'My sister is an architect.',
        answer: 'es',
        explanation: 'Professions use ser (and drop the article "una").'
      }
    ]
  },
  {
    id: 'es-l3',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Present Tense Regular Verbs',
    subtitle: 'Unlocking -ar, -er, and -ir patterns in everyday speech',
    durationMin: 8,
    concepts: [
      {
        heading: 'Drop the Ending, Add the Person',
        body: 'Almost every regular verb follows one of three crisp patterns: -ar (hablo, hablas, habla, hablamos, habláis, hablan), -er (como, comes, come, comemos, coméis, comen), and -ir (vivo, vives, vive, vivimos, vivís, viven).',
        tip: 'Because the verb ending already reveals who is speaking, Spanish usually drops yo/tú/nosotros unless emphasizing contrast.',
        examples: [
          { target: 'Hablo español en casa todos los días.', english: 'I speak Spanish at home every day.' },
          { target: 'Comemos juntos los domingos.', english: 'We eat together on Sundays.' },
          {
            target: { 'es-419': '¿Dónde viven ustedes?', 'es-ES': '¿Dónde vivís vosotros?' },
            english: 'Where do you all live?'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Nosotros ___ en una casa tranquila. (vivir)',
        translation: 'We live in a quiet house.',
        answer: 'vivimos',
        explanation: '-ir verbs take -imos for nosotros: vivimos.'
      },
      {
        type: 'cloze',
        sentence: '¿Tú ___ café por la mañana? (tomar)',
        translation: 'Do you drink coffee in the morning?',
        answer: 'tomas',
        explanation: '-ar verbs take -as for tú: tomas.'
      },
      {
        type: 'build',
        english: 'They read books every night.',
        tokens: ['Ellos', 'leen', 'libros', 'todas', 'las', 'noches'],
        answer: 'Ellos leen libros todas las noches',
        explanation: 'Leer is a regular -er verb in the present: ellos leen.'
      }
    ]
  },
  {
    id: 'es-l4',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Power Irregulars: Tener, Hacer, Ir, Poder, Querer',
    subtitle: 'Five verbs that power half of daily conversation',
    durationMin: 9,
    concepts: [
      {
        heading: 'Master These Five First',
        body: 'High-frequency verbs wear down into irregular shapes. Learn their yo forms and stem changes right away: tener (tengo, tienes), hacer (hago, haces), ir (voy, vas, va), poder (puedo, puedes), querer (quiero, quieres).',
        tip: '"Ir a + infinitive" (voy a estudiar) is the easiest, most natural way to talk about the near future!',
        examples: [
          { target: 'Tengo frío y quiero un té caliente.', english: 'I am cold and I want a hot tea.', note: 'Tener expresses hunger, thirst, cold, heat, and age.' },
          { target: 'Voy a trabajar mañana por la mañana.', english: 'I am going to work tomorrow morning.' },
          { target: '¿Puedes ayudarme un momento?', english: 'Can you help me a moment?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Yo ___ ejercicio antes del trabajo. (hacer)',
        translation: 'I exercise before work.',
        answer: 'hago',
        explanation: 'Hacer has an irregular yo form: hago.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "I am 35 years old" in Spanish?',
        options: ['Soy treinta y cinco años.', 'Estoy treinta y cinco años.', 'Tengo treinta y cinco años.', 'Hago treinta y cinco años.'],
        correctIndex: 2,
        explanation: 'Spanish uses tener (literally "I have 35 years") for age.'
      },
      {
        type: 'cloze',
        sentence: 'Este fin de semana ___ a visitar a mis padres. (ir, yo)',
        translation: 'This weekend I am going to visit my parents.',
        answer: 'voy',
        explanation: 'Ir + a + infinitive expresses near-future plans: voy a visitar.'
      }
    ]
  },
  {
    id: 'es-l5',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Gustar & Verbs Like Gustar',
    subtitle: 'Flipping the subject to express likes, interest, and pain',
    durationMin: 7,
    concepts: [
      {
        heading: 'Think "It Pleases Me"',
        body: 'Gustar agrees with the thing liked, not the person! Use gusta for singular nouns or actions (infinitives), and gustan for plural nouns: me / te / le / nos / os / les + gusta(n).',
        tip: 'The exact same pattern powers encantar (to love), interesar (to interest), faltar (to be missing), and doler (to hurt — "me duele la cabeza").',
        examples: [
          { target: 'Me gusta leer antes de dormir.', english: 'I like to read before sleeping.' },
          { target: 'Nos gustan mucho las montañas.', english: 'We really like the mountains.' },
          { target: '¿Le duele el brazo izquierdo?', english: 'Does your left arm hurt?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'A mí me ___ los idiomas. (gustar)',
        translation: 'I like languages.',
        answer: 'gustan',
        explanation: '"Los idiomas" is plural, so gustar takes the plural form: gustan.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "My head hurts"?',
        options: ['Me duelo la cabeza.', 'Me duele la cabeza.', 'Yo duelo la cabeza.', 'Me duelen la cabeza.'],
        correctIndex: 1,
        explanation: 'La cabeza (singular) is the subject of doler: "Me duele la cabeza."'
      },
      {
        type: 'cloze',
        sentence: 'A Elena le ___ viajar en tren. (encantar)',
        translation: 'Elena loves traveling by train.',
        answer: 'encanta',
        explanation: 'Infinitives always take the singular form: encanta.'
      }
    ]
  },
  {
    id: 'es-l6',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Reflexive Verbs & Daily Routines',
    subtitle: 'Waking up, getting ready, and staying put',
    durationMin: 7,
    concepts: [
      {
        heading: 'When Subject and Object Match',
        body: 'Reflexive verbs carry -se in the dictionary (levantarse, ducharse, acostarse, quedarse). Place the pronoun (me, te, se, nos, os, se) directly before the conjugated verb—or attach it to an infinitive.',
        examples: [
          { target: 'Me levanto a las seis y media.', english: 'I get up at 6:30.' },
          { target: 'Vamos a quedarnos dos noches más.', english: 'We are going to stay two more nights.' },
          { target: '¿A qué hora te acuestas normalmente?', english: 'What time do you normally go to bed?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Todos los días ___ ducho con agua tibia.',
        translation: 'Every day I shower with warm water.',
        answer: 'me',
        explanation: 'Yo pairs with the reflexive pronoun me: "me ducho."'
      },
      {
        type: 'choice',
        prompt: 'What does "nos vamos" mean?',
        options: ['We see ourselves', 'We are leaving', 'We stay here', 'We go to sleep'],
        correctIndex: 1,
        explanation: 'Irse means "to leave / head out", so "nos vamos" = "we are leaving."'
      }
    ]
  },
  {
    id: 'es-l7',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Preterite Tense — Completed Past Events',
    subtitle: 'Reporting what happened yesterday, last week, or once',
    durationMin: 9,
    concepts: [
      {
        heading: 'The Snapshot Past',
        body: 'Use the preterite for completed actions with a clear start or finish. Regular -ar endings: -é, -aste, -ó, -amos, -asteis, -aron. Regular -er/-ir endings: -í, -iste, -ió, -imos, -isteis, -ieron.',
        tip: 'Watch the accent marks! "hablo" (I speak) vs. "habló" (he/she spoke) differ only by stress.',
        examples: [
          { target: 'Ayer hablé con mi hermano por teléfono.', english: 'Yesterday I spoke with my brother on the phone.' },
          {
            target: { 'es-419': 'Compré una computadora nueva el martes.', 'es-ES': 'Compré un ordenador nuevo el martes.' },
            english: 'I bought a new computer on Tuesday.'
          },
          { target: 'Fuimos al cine y luego cenamos tacos.', english: 'We went to the movies and then had tacos for dinner.', note: 'Ser and ir share identical preterite forms: fui, fuiste, fue, fuimos, fueron.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Anoche yo ___ una película excelente. (ver)',
        translation: 'Last night I watched an excellent movie.',
        answer: 'vi',
        explanation: 'Ver takes short preterite forms without accents: vi, viste, vio.'
      },
      {
        type: 'cloze',
        sentence: 'El lunes pasado ellos ___ temprano. (llegar)',
        translation: 'Last Monday they arrived early.',
        answer: 'llegaron',
        explanation: 'Regular -ar preterite for ellos/ustedes ends in -aron: llegaron.'
      },
      {
        type: 'choice',
        prompt: 'Which is the yo preterite of tener (I had)?',
        options: ['tení', 'tuve', 'tengo', 'tenía'],
        correctIndex: 1,
        explanation: 'Tener has an irregular u-stem in the preterite: tuve, tuviste, tuvo.'
      }
    ]
  },
  {
    id: 'es-l8',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Imperfect Tense — Memories, Habits & Scenery',
    subtitle: 'Painting the background of the past',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Video-Camera Past',
        body: 'Use the imperfect for "used to", "was doing", age, weather, time, and background descriptions in the past. Only THREE verbs are irregular in the entire language: ser (era), ir (iba), and ver (veía)!',
        examples: [
          { target: 'Cuando era niño, vivíamos cerca del lago.', english: 'When I was a child, we used to live near the lake.' },
          { target: 'Hacía frío y llovía suavemente.', english: 'It was cold and raining softly.' },
          { target: 'Siempre tomaba café después de comer.', english: 'I always used to have coffee after lunch.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'De joven, mi abuelo ___ en tren todos los días. (viajar)',
        translation: 'When young, my grandfather traveled by train every day.',
        answer: 'viajaba',
        explanation: '-ar verbs take -aba in the imperfect: viajaba.'
      },
      {
        type: 'choice',
        prompt: 'Which three verbs are irregular in the Spanish imperfect?',
        options: ['ser, estar, tener', 'ser, ir, ver', 'hacer, decir, poder', 'ir, dar, saber'],
        correctIndex: 1,
        explanation: 'Only ser (era), ir (iba), and ver (veía) are irregular in the imperfect!'
      }
    ]
  },
  {
    id: 'es-l9',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Preterite vs. Imperfect Together',
    subtitle: 'How native speakers tell vivid stories',
    durationMin: 9,
    concepts: [
      {
        heading: 'Background Meets Interruption',
        body: 'In real stories, both past tenses work side by side: the imperfect sets the ongoing stage (mientras caminaba — while I was walking), and the preterite drops the sudden event (sonó el teléfono — the phone rang).',
        tip: 'Notice verbs that shift nuance: "sabía" (I knew) vs. "supe" (I found out); "conocía" (I knew someone) vs. "conocí" (I met them for the first time).',
        examples: [
          { target: 'Mientras cenábamos, llegó nuestra amiga Sofía.', english: 'While we were having dinner, our friend Sofía arrived.' },
          { target: 'Conocí a mi esposa en 2014.', english: 'I met my wife in 2014.', note: 'Preterite conocer = met for the first time.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: '"Mientras yo ___ (dormir), ___ (empezar) a nevar."',
        options: ['dormí / empezaba', 'dormía / empezó', 'dormí / empezó', 'dormía / empezaba'],
        correctIndex: 1,
        explanation: 'Ongoing background (dormía) interrupted by a sudden start (empezó).'
      },
      {
        type: 'cloze',
        sentence: 'Ayer ___ la verdad por fin. (saber, yo — I found out)',
        translation: 'Yesterday I finally found out the truth.',
        answer: 'supe',
        explanation: 'Preterite of saber (supe) means "found out / learned".'
      }
    ]
  },
  {
    id: 'es-l10',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Por vs. Para — Both Sides of "For"',
    subtitle: 'Cause & journey vs. goal & destination',
    durationMin: 9,
    concepts: [
      {
        heading: 'Para = Arrow Pointing Forward',
        body: 'Use para for destinations (salimos para Madrid), recipients (es para ti), deadlines (para el viernes), and purpose ("in order to" + infinitive: estudio para aprender).',
        examples: [
          { target: 'Este regalo es para mi madre.', english: 'This gift is for my mother.' },
          { target: 'Necesito el informe para mañana.', english: 'I need the report by tomorrow.' }
        ]
      },
      {
        heading: 'Por = Cause, Exchange, Duration & Route',
        body: 'Use por for reasons/thanks (gracias por todo), duration (por dos horas), exchange/price (pagué diez euros por el libro), and movement through space (caminamos por el parque).',
        examples: [
          { target: 'Gracias por tu paciencia.', english: 'Thank you for your patience.' },
          { target: 'Caminamos por la playa al atardecer.', english: 'We walked along the beach at sunset.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Estudio todos los días ___ hablar con fluidez.',
        options: ['por', 'para'],
        correctIndex: 1,
        explanation: 'Purpose ("in order to speak fluently") always takes para.'
      },
      {
        type: 'choice',
        prompt: 'Pagué veinte dólares ___ esta chaqueta.',
        options: ['por', 'para'],
        correctIndex: 0,
        explanation: 'Exchange of money/price always takes por.'
      },
      {
        type: 'choice',
        prompt: 'Estuvimos en Oaxaca ___ una semana.',
        options: ['por', 'para'],
        correctIndex: 0,
        explanation: 'Duration of time takes por (or durante).'
      }
    ]
  },
  {
    id: 'es-l11',
    unit: 'Unit 3 · Intermediate Mastery',
    level: 'B1',
    title: 'Direct & Indirect Object Pronouns',
    subtitle: 'Sounding natural with lo, la, le, and the "se lo" rule',
    durationMin: 9,
    concepts: [
      {
        heading: 'Stop Repeating Nouns',
        body: 'Direct objects (what/whom) become lo, la, los, las. Indirect objects (to/for whom) become me, te, le, nos, os, les. When both appear together, indirect comes FIRST—and le/les transforms into se before lo/la/los/las.',
        tip: 'Never say "le lo"! Always flip le → se: "Se lo expliqué ayer" (I explained it to him/her yesterday).',
        examples: [
          { target: '¿El informe? Ya lo terminé.', english: 'The report? I already finished it.' },
          { target: 'Se lo envié por correo esta mañana.', english: 'I sent it to her/him by email this morning.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '¿Compraste las entradas? Sí, ___ compré ayer.',
        translation: 'Did you buy the tickets? Yes, I bought them yesterday.',
        answer: 'las',
        explanation: '"Las entradas" is feminine plural, so its direct object pronoun is las.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "I told it to them"?',
        options: ['Les lo dije.', 'Se lo dije.', 'Lo les dije.', 'Le lo dije.'],
        correctIndex: 1,
        explanation: 'Les changes to se before lo: "Se lo dije."'
      }
    ]
  },
  {
    id: 'es-l12',
    unit: 'Unit 3 · Intermediate Mastery',
    level: 'B1',
    title: 'Future & Conditional Tenses',
    subtitle: 'Predictions, promises, polite requests, and "would"',
    durationMin: 8,
    concepts: [
      {
        heading: 'One Ending Set for All Three Verb Groups',
        body: 'Attach the endings directly to the full infinitive! Future: -é, -ás, -á, -emos, -éis, -án (hablaré). Conditional ("would"): -ía, -ías, -ía, -íamos, -íais, -ían (hablaría).',
        tip: 'The exact same 12 irregular stems (tendr-, podr-, har-, dir-, saldr-, vendr-, sabr-, querr-) work for BOTH future and conditional!',
        examples: [
          { target: 'Mañana tendré más tiempo para llamarte.', english: 'Tomorrow I will have more time to call you.' },
          { target: '¿Podría repetir eso, por favor?', english: 'Could you repeat that, please?', note: 'Conditional softens requests beautifully.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'El año próximo ___ a Portugal. (viajar, nosotros)',
        translation: 'Next year we will travel to Portugal.',
        answer: 'viajaremos',
        explanation: 'Add -emos directly to the infinitive viajar: viajaremos.'
      },
      {
        type: 'cloze',
        sentence: 'Me ___ aprender también alemán. (gustar, conditional)',
        translation: 'I would like to learn German too.',
        answer: 'gustaría',
        explanation: 'Conditional of gustar: "Me gustaría..." (I would like...).'
      }
    ]
  },
  {
    id: 'es-l13',
    unit: 'Unit 3 · Intermediate Mastery',
    level: 'B1',
    title: 'Present Subjunctive — Triggers & Forms',
    subtitle: 'Expressing wishes, doubts, emotions, and recommendations',
    durationMin: 10,
    concepts: [
      {
        heading: 'The Opposite-Vowel Flip',
        body: 'Start with the present yo form, drop -o, and swap endings: -ar verbs take -e/-es/-e/-emos/-éis/-en (hable); -er/-ir verbs take -a/-as/-a/-amos/-áis/-an (coma, tenga, venga).',
        tip: 'Remember WEIRDO triggers: Wishes (quiero que), Emotions (me alegra que), Impersonal (es importante que), Recommendations (recomiendo que), Doubt (no creo que), Ojalá.',
        examples: [
          { target: 'Espero que tengas un excelente viaje.', english: 'I hope you have an excellent trip.' },
          { target: 'Es importante que descanse bien esta noche.', english: 'It is important that you rest well tonight.' },
          { target: 'No creo que llueva hoy.', english: 'I do not think it will rain today.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Quiero que tú ___ con nosotros. (venir)',
        translation: 'I want you to come with us.',
        answer: 'vengas',
        explanation: 'Yo form is vengo → drop -o → add -as: vengas.'
      },
      {
        type: 'choice',
        prompt: 'Choose the right mood: "Creo que ella ___ razón, pero no creo que ___ fácil."',
        options: ['tiene / sea', 'tenga / es', 'tiene / es', 'tenga / sea'],
        correctIndex: 0,
        explanation: '"Creo que" (certainty) takes indicative (tiene); "no creo que" (doubt) triggers subjunctive (sea).'
      }
    ]
  },
  {
    id: 'es-l14',
    unit: 'Unit 3 · Intermediate Mastery',
    level: 'B1',
    title: 'Natural Connectors & Conversational Flow',
    subtitle: 'Linking thoughts smoothly like an educated native speaker',
    durationMin: 7,
    concepts: [
      {
        heading: 'Bridge Your Ideas Effortlessly',
        body: 'Moving from choppy A2 sentences to smooth B1 speech comes down to a handful of connectors: sin embargo (however), aunque (although), por eso (that is why), mientras tanto (meanwhile), en cambio (on the other hand), and acabar de (to have just).',
        examples: [
          { target: 'Estaba cansado; sin embargo, terminé el capítulo.', english: 'I was tired; however, I finished the chapter.' },
          { target: 'Acabo de hablar con el equipo.', english: 'I just spoke with the team.' },
          { target: 'Por eso decidimos salir temprano.', english: 'That is why we decided to leave early.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which phrase means "I just arrived"?',
        options: ['Acabo de llegar.', 'Sin embargo llegué.', 'Por eso llegué.', 'Mientras tanto llegué.'],
        correctIndex: 0,
        explanation: '"Acabar de + infinitive" means "to have just done something."'
      },
      {
        type: 'cloze',
        sentence: 'Quería salir; sin ___, empezó una tormenta.',
        translation: 'I wanted to go out; however, a storm started.',
        answer: 'embargo',
        explanation: '"Sin embargo" is the classic, polished connector for "however".'
      }
    ]
  }
];
