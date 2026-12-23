import { Lesson } from '../../types';
import { spanishA1ExtraLessons, spanishA2ExtraLessons } from './curriculumA1A2Extra';
import { spanishB1ExtraLessons, spanishB2ExtraLessons } from './curriculumB1B2Extra';
import { spanishC1ExtraLessons, spanishC2ExtraLessons } from './curriculumC1C2Extra';

export const spanishCurriculum: Lesson[] = [
  {
    id: 'es-l1',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Essentials & First Conversations',
    subtitle: 'Friendly greetings, introductions, and simple polite phrases',
    durationMin: 5,
    concepts: [
      {
        heading: 'Your First Warm Greetings',
        body: {
          'es-419': 'Start with four effortless words you will hear everywhere: hola (hello), buenos días (good morning), buenas tardes (good afternoon), and buenas noches (good evening). Add "por favor" and "gracias" and you are already speaking polite Spanish.',
          'es-ES': 'Start with four effortless words you will hear across Spain: hola (hello), buenos días (good morning), buenas tardes (good afternoon), and buenas noches (good evening). "¿Qué tal?" is the friendliest everyday "How is it going?".'
        },
        tip: {
          'es-419': 'In Latin America, plural "you" is always ustedes (¿cómo están ustedes?).',
          'es-ES': 'In Spain, informal plural "you" is vosotros (¿cómo estáis?), while ustedes is formal.'
        },
        examples: [
          {
            target: 'Hola, buenos días. Me llamo Ana.',
            english: 'Hello, good morning. My name is Ana.'
          },
          {
            target: 'Mucho gusto. ¿Cómo estás?',
            english: 'Nice to meet you. How are you?',
            note: 'Friendly everyday opener with one person.'
          },
          {
            target: { 'es-419': 'Un jugo de naranja, por favor. ¡Gracias!', 'es-ES': 'Un zumo de naranja, por favor. ¡Gracias!' },
            english: 'An orange juice, please. Thank you!',
            note: { 'es-419': 'jugo = juice (LatAm)', 'es-ES': 'zumo = juice (Spain)' }
          },
          {
            target: { 'es-419': 'Buenas tardes, ¿cómo están ustedes?', 'es-ES': 'Buenas tardes, ¿cómo estáis vosotros?' },
            english: 'Good afternoon, how are you all?',
            note: { 'es-419': 'LatAm uses ustedes', 'es-ES': 'Spain uses vosotros among friends/family' }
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
        options: [
          '¿Cómo estás?',
          { 'es-419': '¿Cómo están ustedes?', 'es-ES': '¿Cómo estáis vosotros?' },
          { 'es-419': '¿Cómo estáis vosotros?', 'es-ES': '¿Cómo están ellos?' },
          '¿Cómo somos?'
        ],
        correctIndex: 1,
        explanation: {
          'es-419': 'Ustedes (¿cómo están ustedes?) is universal across Latin America.',
          'es-ES': 'In Spain, vosotros (¿cómo estáis vosotros?) is used with friends and family.'
        }
      }
    ]
  },
  {
    id: 'es-l2',
    unit: 'Unit 1 · First Steps',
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
    unit: 'Unit 1 · First Steps',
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
    unit: 'Unit 1 · First Steps',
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
          { target: '¿Puedes ayudarme un momento?', english: 'Can you help me a moment?' },
          {
            target: { 'es-419': 'Quisiera un café con leche, por favor.', 'es-ES': 'Quisiera un café con leche, por favor.' },
            english: 'I would like a coffee with milk, please.',
            note: 'Polite form of querer — sounds warm and courteous at cafés and restaurants.'
          }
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
    unit: 'Unit 1 · First Steps',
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
  ...spanishA1ExtraLessons,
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
  ...spanishA2ExtraLessons,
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
  },
  // ==================== UNIT 4 · B2 UPPER-INTERMEDIATE ====================
  ...spanishB1ExtraLessons,
  {
    id: 'es-l15',
    unit: 'Unit 4 · B2 Upper-Intermediate',
    level: 'B2',
    title: 'Imperfect Subjunctive (-ra / -se) & Hypothetical Si Clauses',
    subtitle: 'Dreaming, advising, and expressing "if I had..., I would..."',
    durationMin: 10,
    concepts: [
      {
        heading: 'Built Directly from the 3rd-Person Plural Preterite',
        body: 'Take the ellos preterite (hablaron, tuvieron, fueron, dijeron), drop -ron, and add -ra, -ras, -ra, -ramos, -rais, -ran (or -se in formal/literary prose). Zero extra irregulars to memorize!',
        tip: 'Hypothetical present/future si-clauses NEVER take conditional after "si": always Si + Imperfect Subjunctive → Conditional ("Si tuviera tiempo, viajaría").',
        examples: [
          { target: 'Si tuviera una semana libre, recorrería el sur de Chile.', english: 'If I had a free week, I would tour southern Chile.' },
          { target: 'Me pidió que le enviara el informe antes del viernes.', english: 'She asked me to send her the report before Friday.', note: 'Past trigger (pidió) pulls the subordinate verb into imperfect subjunctive.' },
          { target: 'Quisiera reservar una mesa para cuatro, por favor.', english: 'I would like to reserve a table for four, please.', note: 'Quisiera / pudiera / debiera soften requests elegantly.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Si yo ___ más cerca del mar, nadaría cada mañana. (vivir)',
        translation: 'If I lived closer to the sea, I would swim every morning.',
        answer: 'viviera',
        accepted: ['viviese'],
        explanation: 'Ellos preterite (vivieron) → drop -ron → viviera (or viviese).'
      },
      {
        type: 'choice',
        prompt: 'Which sentence is grammatically sound in standard Spanish?',
        options: [
          'Si tendría dinero, compraría esa casa.',
          'Si tuviera dinero, compraría esa casa.',
          'Si tengo dinero, compraría esa casa.',
          'Si tuve dinero, compraría esa casa.'
        ],
        correctIndex: 1,
        explanation: 'Never put conditional after "si"; pair imperfect subjunctive (tuviera) with conditional (compraría).'
      }
    ]
  },
  {
    id: 'es-l16',
    unit: 'Unit 4 · B2 Upper-Intermediate',
    level: 'B2',
    title: 'Passive Se, Impersonal Se & Accidental Se',
    subtitle: 'How Spanish avoids stiff passives and softens mishaps',
    durationMin: 9,
    concepts: [
      {
        heading: 'Three Idiomatic Superpowers of "Se"',
        body: '1) Passive se (pasiva refleja): verb agrees with the thing ("Se vende casa" / "Se venden casas"). 2) Impersonal se: singular verb for general "one/people" ("Aquí se come muy bien"). 3) Accidental se: se + indirect pronoun + verb agreeing with the object ("Se me cayeron las llaves" = I accidentally dropped my keys).',
        tip: 'Notice how accidental se shifts blame onto the event itself—it sounds far more natural than "Rompí el vaso" for an honest accident!',
        examples: [
          { target: 'Se me olvidaron las gafas en la consulta.', english: 'I accidentally forgot my glasses at the clinic.', note: 'Las gafas (plural) → olvidaron.' },
          { target: 'En este laboratorio se analizan miles de muestras.', english: 'Thousands of samples are analyzed in this lab.' },
          { target: 'Se nos acabó el café esta mañana.', english: 'We ran out of coffee this morning.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '¡Qué pena! Se me ___ el teléfono al suelo. (caer)',
        translation: 'What a shame! I accidentally dropped my phone on the floor.',
        answer: 'cayó',
        explanation: 'El teléfono is singular, so accidental se takes 3rd-person singular preterite: se me cayó.'
      },
      {
        type: 'choice',
        prompt: 'Choose the right agreement: "Se me ___ los documentos importantes."',
        options: ['perdió', 'perdieron', 'perdí', 'pierde'],
        correctIndex: 1,
        explanation: 'The subject is plural (los documentos), so the verb must be plural: se me perdieron.'
      }
    ]
  },
  {
    id: 'es-l17',
    unit: 'Unit 4 · B2 Upper-Intermediate',
    level: 'B2',
    title: 'Relative Pronouns & Nuanced Connectors',
    subtitle: 'Building fluid multi-clause sentences with cuyo, lo que & el cual',
    durationMin: 9,
    concepts: [
      {
        heading: 'Beyond Plain "Que"',
        body: 'Use "lo que" for abstract ideas ("what / that which"), "el/la/los/las que" or "el cual" after prepositions ("la razón por la cual"), and "cuyo/a/os/as" for "whose" (agreeing with the thing possessed, not the owner!).',
        examples: [
          { target: 'Lo que más me impresionó fue la claridad del equipo.', english: 'What impressed me most was the team’s clarity.' },
          { target: 'Es un hospital cuya reputación es impecable.', english: 'It is a hospital whose reputation is impeccable.', note: 'Cuya agrees with reputación (fem. sg.).' },
          { target: 'Aceptaremos el plan siempre y cuando respete el presupuesto.', english: 'We will accept the plan provided that it respects the budget.', note: 'Siempre y cuando ALWAYS triggers subjunctive.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Conocí a una autora ___ libros han ganado varios premios. (whose)',
        translation: 'I met an author whose books have won several awards.',
        answer: 'cuyos',
        explanation: 'Cuyo agrees in gender and number with the noun that follows (libros → cuyos).'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Aprobaron el proyecto siempre y cuando ___ transparente."',
        options: ['es', 'sea', 'será', 'fue'],
        correctIndex: 1,
        explanation: '"Siempre y cuando" (provided that) always triggers the subjunctive (sea).'
      }
    ]
  },
  {
    id: 'es-l18',
    unit: 'Unit 4 · B2 Upper-Intermediate',
    level: 'B2',
    title: 'Reported Speech (Estilo Indirecto)',
    subtitle: 'Shifting tenses, pronouns, and commands accurately',
    durationMin: 8,
    concepts: [
      {
        heading: 'Backshifting When Reporting Past Speech',
        body: 'When the reporting verb is in the past (dijo que, me comentó que), tenses step one notch back: present → imperfect, preterite/present perfect → pluperfect, future → conditional, and commands → imperfect subjunctive.',
        examples: [
          { target: 'Direct: "Llegaré mañana." → Dijo que llegaría al día siguiente.', english: 'She said she would arrive the next day.' },
          { target: 'Direct: "Descansa." → El médico le dijo que descansara.', english: 'The doctor told him to rest.', note: 'Reported commands always use imperfect subjunctive!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Report: Ana said "Tengo prisa." → Ana dijo que ___ prisa.',
        options: ['tiene', 'tenía', 'tendrá', 'tenga'],
        correctIndex: 1,
        explanation: 'Present tense (tengo) backshifts to imperfect (tenía) after a past reporting verb.'
      },
      {
        type: 'cloze',
        sentence: 'Me dijeron que ___ temprano al aeropuerto. (llegar, nosotros)',
        translation: 'They told me we should arrive early at the airport.',
        answer: 'llegáramos',
        accepted: ['llegásemos'],
        explanation: 'Reported commands/advice after a past verb take the imperfect subjunctive.'
      }
    ]
  },

  // ==================== UNIT 5 · C1 ADVANCED ====================
  ...spanishB2ExtraLessons,
  {
    id: 'es-l19',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Pluperfect Subjunctive & Mixed Conditionals',
    subtitle: 'Reflecting on alternate pasts and present consequences',
    durationMin: 10,
    concepts: [
      {
        heading: 'Had I Known..., I Would Have...',
        body: 'Combine hubiera/hubieses + past participle in the si-clause with conditional perfect (habría + participle) for pure past counterfactuals—or plain conditional when a past decision affects the PRESENT.',
        examples: [
          { target: 'Si hubiéramos salido diez minutos antes, no habríamos perdido el vuelo.', english: 'If we had left ten minutes earlier, we would not have missed the flight.' },
          { target: 'Si hubiera estudiado arquitectura, hoy viviría en Barcelona.', english: 'If I had studied architecture, today I would live in Barcelona.', note: 'Mixed conditional: past condition → present result.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Si me lo ___ avisado antes, habría cambiado el horario. (haber, tú)',
        translation: 'If you had let me know earlier, I would have changed the schedule.',
        answer: 'hubieras',
        accepted: ['hubieses'],
        explanation: 'Past counterfactual si-clause requires pluperfect subjunctive: hubieras avisado.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence is a mixed conditional (past cause → present result)?',
        options: [
          'Si hubiera ahorrado más, ahora tendría menos preocupaciones.',
          'Si ahorro más, tendré menos preocupaciones.',
          'Si ahorrara más, tendría menos preocupaciones.',
          'Si ahorré más, tuve menos preocupaciones.'
        ],
        correctIndex: 0,
        explanation: 'Pluperfect subjunctive (hubiera ahorrado) + present conditional (tendría) links a past action to a present state.'
      }
    ]
  },
  {
    id: 'es-l20',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Verbal Periphrases & Subtle Aspect',
    subtitle: 'Expressing progression, sudden starts, and outcomes like a native',
    durationMin: 9,
    concepts: [
      {
        heading: 'Precision Through Auxiliary + Verb Pairs',
        body: 'Native C1 speakers rarely rely on plain adverbs when a verbal periphrasis captures the exact trajectory: llevar + gerundio (have been doing for X time), ir + gerundio (gradually doing), ponerse a (burst into / start), dejar de (stop/quit), volver a (do again), llegar a (manage to / end up reaching), quedar en (agree to).',
        examples: [
          { target: 'Poco a poco fuimos entendiendo la complejidad del caso.', english: 'Little by little we gradually came to understand the complexity of the case.' },
          { target: 'Quedamos en revisar las cifras el lunes por la mañana.', english: 'We agreed to review the figures Monday morning.' },
          { target: 'Acabó por admitir que el primer diagnóstico era acertado.', english: 'He ended up admitting that the first diagnosis was spot-on.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which phrase means "We agreed to meet at eight"?',
        options: ['Quedamos en vernos a las ocho.', 'Nos pusimos a vernos a las ocho.', 'Dejamos de vernos a las ocho.', 'Volvimos a vernos a las ocho.'],
        correctIndex: 0,
        explanation: '"Quedar en + infinitive" means to agree on a plan.'
      },
      {
        type: 'cloze',
        sentence: 'Tras varios intentos, ___ a dominar el ritmo natural del idioma. (llegar, él)',
        translation: 'After several attempts, he managed to master the natural rhythm of the language.',
        answer: 'llegó',
        explanation: '"Llegar a + infinitive" expresses reaching a milestone or culminating result.'
      }
    ]
  },
  {
    id: 'es-l21',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Discourse Markers, Hedging & Persuasion',
    subtitle: 'Structuring sophisticated arguments with ahora bien, no obstante & es más',
    durationMin: 9,
    concepts: [
      {
        heading: 'Signposts of Educated Spanish',
        body: 'Elevate essays, debates, and presentations with crisp connectors: ahora bien (now then / that said), no obstante (nevertheless), dado que (given that), en todo caso (in any event), es más (what is more), por lo demás (for the rest / otherwise), and si bien es cierto que (while it is true that).',
        examples: [
          { target: 'La propuesta resulta atractiva; ahora bien, exige una inversión considerable.', english: 'The proposal is appealing; that said, it requires a sizable investment.' },
          { target: 'Dado que los resultados son concluyentes, podemos avanzar a la fase siguiente.', english: 'Given that the results are conclusive, we can move to the next phase.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which connector introduces an even stronger supporting point ("what is more")?',
        options: ['No obstante', 'Es más', 'Por lo demás', 'En todo caso'],
        correctIndex: 1,
        explanation: '"Es más" adds an even stronger argument in the same direction.'
      },
      {
        type: 'cloze',
        sentence: '___ que el plazo es breve, conviene priorizar lo esencial. (Given that)',
        translation: 'Given that the deadline is short, it is wise to prioritize what is essential.',
        answer: 'Dado',
        explanation: '"Dado que" (given that) is a crisp, formal causal connector.'
      }
    ]
  },
  {
    id: 'es-l22',
    unit: 'Unit 5 · C1 Advanced',
    level: 'C1',
    title: 'Register Shifting, Regional Nuance & Voseo',
    subtitle: 'Navigating formal vs. colloquial LatAm, Spain, and Río de la Plata',
    durationMin: 8,
    concepts: [
      {
        heading: 'Same Meaning, Different Social Wavelength',
        body: {
          'es-419': 'At C1 you adapt effortlessly to context: formal ("le agradecería que..."), everyday LatAm ("¿me echas la mano?", "qué padre / qué chévere"), and recognizing Río de la Plata voseo ("vos tenés", "vos sabés", "vení") used across Argentina and Uruguay.',
          'es-ES': 'At C1 you shift smoothly between formal register ("le agradecería que..."), colloquial Spain ("qué guay", "me da igual", "quedar con amigos"), and recognizing Latin American idioms and Argentine voseo ("vos tenés", "vení").'
        },
        examples: [
          { target: { 'es-419': 'Colloquial: ¡Qué chévere! / Formal: Resulta sumamente acertado.', 'es-ES': 'Colloquial: ¡Qué guay! / Formal: Resulta sumamente acertado.' }, english: 'How cool! / That is remarkably well-judged.' },
          { target: 'Voseo (Argentina): ¿Vos sabés a qué hora empieza? Vení tranquilo.', english: 'Do you know what time it starts? Come on over calmly.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In Argentine/Uruguayan voseo, what is the informal command "Come!" (tú: ven)?',
        options: ['Vení', 'Venga', 'Vienes', 'Venís'],
        correctIndex: 0,
        explanation: 'Voseo affirmative commands drop the -r of the infinitive and stress the final vowel: venir → vení, hablar → hablá, comer → comé.'
      }
    ]
  },

  // ==================== UNIT 6 · C2 MASTERY ====================
  ...spanishC1ExtraLessons,
  {
    id: 'es-l23',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Subtle & Literary Subjunctive',
    subtitle: 'Concessive aunque, como si, quienquiera que & reduplicative subjunctive',
    durationMin: 10,
    concepts: [
      {
        heading: 'Mood as Pure Nuance',
        body: 'At C2, the subjunctive stops being a rule list and becomes a precision instrument: "como si" ALWAYS takes imperfect/pluperfect subjunctive; "aunque" shifts from fact (indicative) to dismissive concession (subjunctive); and reduplicative frames ("diga lo que diga", "cueste lo que cueste", "vaya adonde vaya") express sweeping universality.',
        examples: [
          { target: 'Me miró como si no me hubiera visto en diez años.', english: 'He looked at me as if he had not seen me in ten years.' },
          { target: 'Cueste lo que cueste, mantendremos intacto el estándar de calidad.', english: 'Whatever it may cost, we will keep the quality standard intact.' },
          { target: 'Quienquiera que haya redactado este dictamen domina la materia.', english: 'Whoever drafted this report has mastered the subject.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Habla del proyecto como si él mismo lo ___ diseñado. (haber)',
        translation: 'He talks about the project as if he himself had designed it.',
        answer: 'hubiera',
        accepted: ['hubiese'],
        explanation: '"Como si" is ALWAYS followed by imperfect or pluperfect subjunctive (hubiera/hubiese).'
      },
      {
        type: 'choice',
        prompt: 'What nuance does subjunctive add in "Aunque llueva (vs. llueve), saldremos"?',
        options: [
          'It states that it is already raining right now.',
          'It treats the rain as hypothetical or irrelevant to the decision.',
          'It refers only to the past.',
          'It is merely more polite.'
        ],
        correctIndex: 1,
        explanation: 'Subjunctive after aunque frames the obstacle as hypothetical ("even if") or dismissively irrelevant ("even though it may").'
      }
    ]
  },
  {
    id: 'es-l24',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Idiomatic Precision, Figurative Language & Proverbs',
    subtitle: 'High-value expressions that make your Spanish unmistakably natural',
    durationMin: 9,
    concepts: [
      {
        heading: 'Idioms Native Speakers Actually Use',
        body: 'Skip dusty textbook clichés and master crisp, living idioms: dar en el clavo (hit the nail on the head), no tener pelos en la lengua (speak bluntly), tomar el pelo (pull someone’s leg), meter la pata (put one’s foot in it), quedarse en blanco (draw a blank), and estar al tanto (be up to speed).',
        examples: [
          { target: 'Con esa observación diste justo en el clavo.', english: 'With that observation you hit the nail right on the head.' },
          { target: 'Prefiero mantenerme al tanto de los últimos avances.', english: 'I prefer to stay up to speed on the latest developments.' },
          { target: 'En medio de la entrevista me quedé completamente en blanco.', english: 'In the middle of the interview I went completely blank.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "dar en el clavo" mean?',
        options: ['To make a mistake', 'To hit the nail on the head', 'To give up early', 'To tease someone'],
        correctIndex: 1,
        explanation: '"Dar en el clavo" means to nail the exact point or solution.'
      },
      {
        type: 'cloze',
        sentence: 'Perdón, creo que metí la ___ al mencionar la sorpresa.',
        translation: 'Sorry, I think I put my foot in my mouth by mentioning the surprise.',
        answer: 'pata',
        explanation: '"Meter la pata" is the universal idiom across LatAm and Spain for making an awkward blunder.'
      }
    ]
  },
  {
    id: 'es-l25',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Academic, Executive & Clinical Precision',
    subtitle: 'Nominalization, concise argumentation, and zero English calques',
    durationMin: 9,
    concepts: [
      {
        heading: 'Crisp Formal Writing & Clinical Clarity',
        body: 'High-register Spanish favors clean nominalizations ("la puesta en marcha", "el hallazgo incidental", "la toma de decisiones") and precision verbs (plantear, abordar, descartar, matizar, subyacer) over clunky English calques like "hacer sentido" (use "tener sentido"), "aplicar a un trabajo" (use "postularse / solicitar"), or "soportar una teoría" (use "respaldar").',
        examples: [
          { target: 'Los hallazgos permiten descartar una patología aguda.', english: 'The findings allow us to rule out an acute pathology.' },
          { target: 'Los datos respaldan con solidez la hipótesis inicial.', english: 'The data robustly support the initial hypothesis.', note: 'Respaldar (support) — never "soportar" (which means to tolerate/endure!).' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which verb translates "to support an argument/hypothesis" without a false-friend calque?',
        options: ['soportar', 'respaldar', 'asistir', 'realizar'],
        correctIndex: 1,
        explanation: 'Respaldar / sustentar = to support; soportar = to endure/put up with.'
      },
      {
        type: 'cloze',
        sentence: 'Esa explicación tiene mucho ___ a la luz de las pruebas.',
        translation: 'That explanation makes a lot of sense in light of the evidence.',
        answer: 'sentido',
        explanation: 'Always "tener sentido" (never "hacer sentido").'
      }
    ]
  },
  {
    id: 'es-l26',
    unit: 'Unit 6 · C2 Mastery',
    level: 'C2',
    title: 'Stylistic Word Order, Emphasis & Cleft Sentences',
    subtitle: 'Shaping rhythm, contrast, and information flow like a native writer',
    durationMin: 9,
    concepts: [
      {
        heading: 'Information Structure in Spanish',
        body: 'Spanish word order is far more flexible than English: placing new or emphatic information at the end of a clause gives it natural spotlight ("Llamó tu hermano" = it was your brother who called). Cleft frames ("Lo que pasa es que...", "Fue Marta quien...") sharpen contrast with effortless elegance.',
        examples: [
          { target: 'Fue precisamente la constancia lo que marcó la diferencia.', english: 'It was precisely consistency that made the difference.' },
          { target: 'El informe, ya lo revisé ayer por la tarde.', english: 'As for the report, I already reviewed it yesterday afternoon.', note: 'Left-dislocated topic requires a resumptive pronoun ("lo")!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Why is "lo" required in "Ese libro, ya lo leí"?',
        options: [
          'It is just optional emphasis added for style.',
          'When a direct object moves before the verb as topic, Spanish requires a matching object pronoun.',
          'It turns the sentence into a passive construction.',
          'It is a regional form used only in Spain.'
        ],
        correctIndex: 1,
        explanation: 'Fronted direct objects MUST be echoed by a clitic pronoun (lo/la/los/las): "Ese libro, ya lo leí."'
      }
    ]
  }
,
  ...spanishC2ExtraLessons
];
