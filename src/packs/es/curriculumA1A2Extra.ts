import { Lesson } from '../../types';

export const spanishA1ExtraLessons: Lesson[] = [
  {
    id: 'es-a1-06',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Numbers, Time & Dates',
    subtitle: 'Telling time with ser, days of the week, and scheduling appointments',
    durationMin: 6,
    concepts: [
      {
        heading: 'Telling Time with Ser',
        body: 'Use "Es la una" for 1:00 and "Son las..." for every other hour. Add minutes with "y" (past) or "menos" (to the next hour). Use "a las..." to say "at [time]".',
        tip: 'Spanish uses "de la mañana / de la tarde / de la noche" instead of AM/PM when specifying the time of day.',
        examples: [
          { target: 'Son las ocho y media de la mañana.', english: 'It is eight-thirty in the morning.' },
          { target: 'La cita médica es a la una y cuarto.', english: 'The medical appointment is at one-fifteen.' },
          { target: 'Faltan diez minutos para las seis.', english: 'It is ten minutes to six.' }
        ]
      },
      {
        heading: 'Days, Months & Dates',
        body: 'Days of the week and months are not capitalized in Spanish. Use "el" before a day to mean "on [day]" (el lunes = on Monday) and "los" for recurring days (los martes = on Tuesdays).',
        examples: [
          { target: 'Hoy es viernes dieciocho de diciembre.', english: 'Today is Friday, December eighteenth.' },
          { target: 'Los lunes tengo clase de español.', english: 'On Mondays I have Spanish class.' },
          { target: 'Mi cumpleaños es el primero de mayo.', english: 'My birthday is May first.', note: 'Use "primero" for the 1st of the month, then cardinal numbers (dos, tres...).' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'How do you say "It is 1:30 in the afternoon"?',
        options: ['Son las una y media de la tarde.', 'Es la una y media de la tarde.', 'Está la una y media de la tarde.', 'Es una y media en la tarde.'],
        correctIndex: 1,
        explanation: '1:00 is singular, so it always uses "Es la una", followed by "y media de la tarde".'
      },
      {
        type: 'cloze',
        sentence: 'La reunión empieza ___ las nueve de la mañana.',
        translation: 'The meeting starts at nine in the morning.',
        answer: 'a',
        hint: 'Preposition for "at" a clock time',
        explanation: 'Use "a la / a las" for the time an event happens.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence means "I work on Saturdays"?',
        options: ['Trabajo en sábado.', 'Trabajo los sábados.', 'Trabajo el sábado.', 'Trabajo por sábados.'],
        correctIndex: 1,
        explanation: 'Use "los + plural day" to express recurring days ("on Saturdays").'
      },
      {
        type: 'build',
        english: 'Today is Tuesday, April tenth.',
        tokens: ['Hoy', 'es', 'martes', 'diez', 'de', 'abril.'],
        answer: 'Hoy es martes diez de abril.',
        explanation: 'Dates follow the pattern: day of week + number + de + month.'
      }
    ]
  },
  {
    id: 'es-a1-07',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Family, Friends & Descriptions',
    subtitle: 'Possessive adjectives and gender/number agreement for describing people',
    durationMin: 6,
    concepts: [
      {
        heading: 'Possessive Adjectives (mi, tu, su, nuestro)',
        body: 'Possessives agree in number with the thing owned—not the owner! "Mi hermano" (my brother) becomes "mis hermanos" (my brothers/siblings). Only "nuestro/a" and "vuestro/a" also change for gender.',
        examples: [
          { target: 'Mi hermana mayor vive en Denver.', english: 'My older sister lives in Denver.' },
          { target: 'Nuestros padres vienen este fin de semana.', english: 'Our parents are coming this weekend.' },
          { target: 'Sus hijos son muy simpáticos y trabajadores.', english: 'Their children are very friendly and hardworking.' }
        ]
      },
      {
        heading: 'Adjective Agreement & Placement',
        body: 'Most descriptive adjectives follow the noun and match its gender (-o/-a) and number (-s/-es). Adjectives ending in -e or a consonant (amable, inteligente, joven) stay the same for masculine and feminine.',
        examples: [
          { target: 'Tengo un perro grande y una gata tranquila.', english: 'I have a big dog and a calm cat.' },
          { target: 'Mis vecinos son personas muy amables.', english: 'My neighbors are very kind people.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ abuelos viven cerca de la playa.',
        translation: 'My grandparents live near the beach.',
        answer: 'Mis',
        hint: 'Plural of "mi"',
        explanation: 'Because "abuelos" is plural, "mi" must become "mis".'
      },
      {
        type: 'choice',
        prompt: 'Pick the sentence with correct gender and number agreement:',
        options: [
          'Nuestra tías son muy generosos.',
          'Nuestras tías son muy generosas.',
          'Nuestro tías son muy generosas.',
          'Nuestras tías son muy generoso.'
        ],
        correctIndex: 1,
        explanation: 'Tías is feminine plural, so both "nuestras" and "generosas" take feminine plural endings.'
      },
      {
        type: 'cloze',
        sentence: 'Mi prima es muy ___ y siempre ayuda a todos.',
        translation: 'My cousin (female) is very kind and always helps everyone.',
        answer: 'amable',
        accepted: ['simpática', 'generosa'],
        hint: 'Starts with a- (invariable for gender)',
        explanation: 'Amable ends in -e, so it is identical for masculine and feminine singular.'
      },
      {
        type: 'build',
        english: 'Our family is large and very close.',
        tokens: ['Nuestra', 'familia', 'es', 'grande', 'y', 'muy', 'unida.'],
        answer: 'Nuestra familia es grande y muy unida.',
        explanation: 'Familia is feminine singular → Nuestra ... unida.'
      }
    ]
  },
  {
    id: 'es-a1-08',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Food, Cafés & Restaurants',
    subtitle: 'Ordering politely with querer, pedir, and definite vs. indefinite articles',
    durationMin: 6,
    concepts: [
      {
        heading: 'Ordering Naturally in Spanish',
        body: 'In a café or restaurant, "Quisiera..." (I would like), "Para mí..." (For me...), or "Me trae..., por favor" (Could you bring me...) sound warm and polite. Use "pedir" (pido, pides, pide) for "to order".',
        tip: 'In Spain you will also frequently hear "Me pones un café con leche?" at a bar or café.',
        examples: [
          { target: 'Para mí, una sopa de verduras y agua con gas.', english: 'For me, a vegetable soup and sparkling water.' },
          { target: { 'es-419': '¿Nos puede traer la cuenta, por favor?', 'es-ES': '¿Nos puede traer la cuenta, por favor?' }, english: 'Could you bring us the check, please?' },
          { target: 'Siempre pido pescado a la plancha con ensalada.', english: 'I always order grilled fish with salad.' }
        ]
      },
      {
        heading: 'Meals & Uncountable Foods',
        body: 'Drop the article when talking about an unspecified amount of food or drink ("Tomo café", "Comemos pan"). Keep the article after "gustar" ("Me gusta el café") or when ordering a specific serving ("Un café").',
        examples: [
          { target: 'Desayuno fruta fresca, huevos y pan tostado.', english: 'I eat fresh fruit, eggs, and toast for breakfast.' },
          { target: 'La cena está deliciosa, muchas gracias.', english: 'Dinner is delicious, thank you very much.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Yo siempre ___ pollo con arroz en este restaurante.',
        translation: 'I always order chicken with rice at this restaurant.',
        answer: 'pido',
        hint: 'yo form of pedir (e→i)',
        explanation: 'Pedir is an e→i stem-changing verb: yo pido.'
      },
      {
        type: 'choice',
        prompt: 'Which is the most natural way to ask for the bill?',
        options: ['La cuenta, por favor.', 'Quiero pagar el papel.', 'Dame un número, por favor.', 'Necesito el menú de dinero.'],
        correctIndex: 0,
        explanation: '"La cuenta, por favor" (or "¿Nos trae la cuenta?") is the standard phrase everywhere.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Me gusta mucho ___ comida mexicana."',
        options: ['la', 'una', '(no article)', 'el'],
        correctIndex: 0,
        explanation: 'After gustar, general nouns take a definite article: la comida mexicana.'
      },
      {
        type: 'build',
        english: 'I would like a coffee with milk, please.',
        tokens: ['Quisiera', 'un', 'café', 'con', 'leche,', 'por', 'favor.'],
        answer: 'Quisiera un café con leche, por favor.',
        explanation: 'Quisiera + un café con leche is polite and universally understood.'
      }
    ]
  },
  {
    id: 'es-a1-09',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Around Town & Directions',
    subtitle: 'Hay vs. estar and prepositions of place to navigate any neighborhood',
    durationMin: 6,
    concepts: [
      {
        heading: 'Hay (There is / There are) vs. Estar (Location)',
        body: 'Use "hay" to say something exists (usually with un/una/muchos or no article). Use "está / están" to say WHERE a specific known place is (with el/la/mi).',
        examples: [
          { target: 'Hay una farmacia muy buena en esta calle.', english: 'There is a very good pharmacy on this street.' },
          { target: 'La farmacia está enfrente del hospital.', english: 'The pharmacy is across from the hospital.' },
          { target: '¿Hay un cajero automático cerca de aquí?', english: 'Is there an ATM near here?' }
        ]
      },
      {
        heading: 'Essential Prepositions & Directions',
        body: 'Key landmarks: a la derecha (on the right), a la izquierda (on the left), todo recto / derecho (straight ahead), en la esquina (on the corner), entre (between), detrás de (behind).',
        examples: [
          { target: { 'es-419': 'Sigue derecho dos cuadras y dobla a la derecha.', 'es-ES': 'Sigue todo recto dos calles y gira a la derecha.' }, english: 'Go straight two blocks and turn right.' },
          { target: 'El museo está entre la biblioteca y el parque.', english: 'The museum is between the library and the park.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the right verb: "___ muchos restaurantes buenos en el centro."',
        options: ['Están', 'Son', 'Hay', 'Tiene'],
        correctIndex: 2,
        explanation: '"Hay" expresses existence ("there are many good restaurants").'
      },
      {
        type: 'cloze',
        sentence: 'La estación de tren ___ a la izquierda del parque.',
        translation: 'The train station is to the left of the park.',
        answer: 'está',
        hint: 'Location of a specific place',
        explanation: 'Specific locations always use estar: la estación está.'
      },
      {
        type: 'choice',
        prompt: 'What does "enfrente de la panadería" mean?',
        options: ['Behind the bakery', 'Inside the bakery', 'Across from the bakery', 'Far from the bakery'],
        correctIndex: 2,
        explanation: 'Enfrente de means across from / facing.'
      },
      {
        type: 'build',
        english: 'Is there a bank near the hotel?',
        tokens: ['¿Hay', 'un', 'banco', 'cerca', 'del', 'hotel?'],
        answer: '¿Hay un banco cerca del hotel?',
        explanation: 'Use hay + indefinite article (un banco) + cerca del (de + el).'
      }
    ]
  },
  {
    id: 'es-a1-10',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Weather, Seasons & Clothes',
    subtitle: 'Talking about the forecast with hacer/estar and what you wear with llevar',
    durationMin: 6,
    concepts: [
      {
        heading: 'Weather Expressions: Hacer, Estar & Hay',
        body: 'Most weather phrases use "hace + noun" (hace calor, hace frío, hace sol, hace viento). Use "está" with adjectives (está nublado, está despejado) and standalone verbs "llueve" (it rains) and "nieva" (it snows).',
        examples: [
          { target: 'En invierno hace frío y a veces nieva en las montañas.', english: 'In winter it is cold and sometimes it snows in the mountains.' },
          { target: 'Hoy está nublado y hace mucho viento.', english: 'Today it is cloudy and very windy.' },
          { target: 'En verano hace demasiado calor al mediodía.', english: 'In summer it is too hot at noon.' }
        ]
      },
      {
        heading: 'Clothes & Colors with Llevar',
        body: 'Use "llevar" (to wear) or "ponerse" (to put on). Remember colors agree with the clothing noun: una camisa blanca, unos zapatos negros, una chaqueta azul.',
        examples: [
          { target: 'Llevo una chaqueta ligera porque refresca por la noche.', english: 'I am wearing a light jacket because it cools down at night.' },
          { target: 'Necesito un abrigo nuevo y unas botas cómodas.', english: 'I need a new coat and comfortable boots.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Hoy ___ mucho sol, así que llevo gafas de sol.',
        translation: 'Today it is very sunny, so I am wearing sunglasses.',
        answer: 'hace',
        hint: 'Verb used with sol, calor, frío',
        explanation: 'Hace + mucho sol = it is very sunny.'
      },
      {
        type: 'choice',
        prompt: 'Which weather expression uses "está" instead of "hace"?',
        options: ['___ calor', '___ viento', '___ nublado', '___ frío'],
        correctIndex: 2,
        explanation: 'Nublado (cloudy) is an adjective, so it pairs with estar: está nublado.'
      },
      {
        type: 'cloze',
        sentence: 'Ella lleva una camisa ___ y pantalones oscuros.',
        translation: 'She is wearing a white shirt and dark pants.',
        answer: 'blanca',
        hint: 'Feminine form of blanco',
        explanation: 'Camisa is feminine singular, so blanco becomes blanca.'
      },
      {
        type: 'build',
        english: 'It is cold in January.',
        tokens: ['Hace', 'frío', 'en', 'enero.'],
        answer: 'Hace frío en enero.',
        explanation: 'Hace frío = it is cold; months take en and are lowercase.'
      }
    ]
  },
  {
    id: 'es-a1-11',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Shopping, Prices & Demonstratives',
    subtitle: 'Pointing to items with este/ese/aquel and asking prices with costar',
    durationMin: 6,
    concepts: [
      {
        heading: 'Demonstratives: Este, Ese, Aquel',
        body: 'Spanish has three distances: este/esta (this, near me), ese/esa (that, near you), and aquel/aquella (that over there). Plurals end in -os/-as: estos, estas, esos, esas, aquellos, aquellas.',
        tip: 'Notice the masculine singular ends in -e (este, ese), NOT -o! "Esto" and "eso" are neuter for unnamed things ("¿Qué es esto?").',
        examples: [
          { target: '¿Cuánto cuesta esta mochila azul?', english: 'How much does this blue backpack cost?' },
          { target: 'Prefiero esos zapatos marrones de allí.', english: 'I prefer those brown shoes over there.' },
          { target: 'Me llevo estas dos camisas, por favor.', english: 'I will take these two shirts, please.' }
        ]
      },
      {
        heading: 'Asking Prices & Paying',
        body: 'Use "cuesta" (singular) and "cuestan" (plural) from the o→ue verb costar. Useful shop phrases: ¿Puedo pagar con tarjeta? (Can I pay by card?), ¿Tiene otra talla? (Do you have another size?).',
        examples: [
          { target: '¿Cuánto cuestan estos libros?', english: 'How much do these books cost?' },
          { target: 'Es muy barato, pero la calidad es excelente.', english: 'It is very inexpensive, yet the quality is excellent.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '¿Cuánto ___ estos zapatos negros?',
        translation: 'How much do these black shoes cost?',
        answer: 'cuestan',
        hint: 'Plural form of costar (o→ue)',
        explanation: 'Zapatos is plural, so costar conjugates as cuestan.'
      },
      {
        type: 'choice',
        prompt: 'Choose the correct demonstrative for "this shirt" (la camisa):',
        options: ['este camisa', 'esta camisa', 'esto camisa', 'estos camisa'],
        correctIndex: 1,
        explanation: 'Camisa is feminine singular → esta camisa.'
      },
      {
        type: 'choice',
        prompt: 'What does "¿Aceptan tarjeta de crédito?" mean?',
        options: ['Do you sell credit cards?', 'Do you accept credit cards?', 'Can I return this card?', 'Where is the credit office?'],
        correctIndex: 1,
        explanation: 'Aceptar = to accept; tarjeta de crédito = credit card.'
      },
      {
        type: 'build',
        english: 'I will take this jacket, please.',
        tokens: ['Me', 'llevo', 'esta', 'chaqueta,', 'por', 'favor.'],
        answer: 'Me llevo esta chaqueta, por favor.',
        explanation: 'Llevarse = to take / buy an item in a store.'
      }
    ]
  },
  {
    id: 'es-a1-12',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Near Future & Weekend Plans',
    subtitle: 'Talking effortlessly about upcoming plans with ir a + infinitive',
    durationMin: 6,
    concepts: [
      {
        heading: 'Ir a + Infinitive (Going to...)',
        body: 'The easiest way to talk about the future in Spanish is: voy / vas / va / vamos / vais / van + a + infinitive. Native speakers use this constantly for plans tonight, tomorrow, or next month.',
        examples: [
          { target: 'Este sábado vamos a caminar por las montañas.', english: 'This Saturday we are going to hike in the mountains.' },
          { target: 'Mañana voy a cocinar pasta para mis amigos.', english: 'Tomorrow I am going to cook pasta for my friends.' },
          { target: '¿Qué vas a hacer el próximo fin de semana?', english: 'What are you going to do next weekend?' }
        ]
      },
      {
        heading: 'Time Markers for Plans',
        body: 'Pair "ir a + infinitive" with clear future time expressions: esta noche (tonight), mañana (tomorrow), pasado mañana (the day after tomorrow), la semana que viene (next week), el mes próximo (next month).',
        examples: [
          { target: 'Esta noche voy a descansar y leer una novela.', english: 'Tonight I am going to rest and read a novel.' },
          { target: 'La semana que viene vamos a visitar a mi familia.', english: 'Next week we are going to visit my family.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Mañana nosotros ___ a cenar en un restaurante italiano.',
        translation: 'Tomorrow we are going to have dinner at an Italian restaurant.',
        answer: 'vamos',
        hint: 'nosotros form of ir',
        explanation: 'Nosotros vamos + a + infinitive (cenar).'
      },
      {
        type: 'choice',
        prompt: 'Which sentence correctly uses "ir a + infinitive"?',
        options: ['Voy estudiar español.', 'Voy a estudio español.', 'Voy a estudiar español.', 'Voy en estudiar español.'],
        correctIndex: 2,
        explanation: 'Always include the preposition "a" followed by the unconjugated infinitive.'
      },
      {
        type: 'cloze',
        sentence: '¿Qué ___ a hacer tú esta noche?',
        translation: 'What are you going to do tonight?',
        answer: 'vas',
        hint: 'tú form of ir',
        explanation: 'Tú vas + a + hacer.'
      },
      {
        type: 'build',
        english: 'Tonight I am going to watch a movie.',
        tokens: ['Esta', 'noche', 'voy', 'a', 'ver', 'una', 'película.'],
        answer: 'Esta noche voy a ver una película.',
        explanation: 'Esta noche + voy a ver + una película.'
      }
    ]
  }
];

export const spanishA2ExtraLessons: Lesson[] = [
  {
    id: 'es-a2-06',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Travel, Airports & Hotels',
    subtitle: 'Avoiding repetition with direct object pronouns (lo, la, los, las)',
    durationMin: 7,
    concepts: [
      {
        heading: 'Direct Object Pronouns: lo, la, los, las',
        body: 'Once a noun is known, replace it with lo (masc. sg.), la (fem. sg.), los (masc. pl.), or las (fem. pl.) placed right BEFORE the conjugated verb—or attached to an infinitive.',
        tip: 'Both "Voy a reservarla" and "La voy a reservar" are 100% correct!',
        examples: [
          { target: '¿Tienes tu pasaporte? —Sí, lo tengo en la mochila.', english: 'Do you have your passport? —Yes, I have it in my backpack.' },
          { target: 'Reservamos la habitación ayer y ya la pagamos.', english: 'We booked the room yesterday and already paid for it.' },
          { target: 'Las maletas están listas; vamos a llevarlas al taxi.', english: 'The suitcases are ready; let us take them to the taxi.' }
        ]
      },
      {
        heading: 'Essential Travel Vocabulary',
        body: 'Key phrases for smooth trips: la tarjeta de embarque (boarding pass), el vuelo directo (direct flight), facturar el equipaje (to check luggage), hacer la reserva (to book), la recepción (front desk).',
        examples: [
          { target: 'Nuestro vuelo sale de la puerta doce a las siete.', english: 'Our flight departs from gate twelve at seven.' },
          { target: '¿La habitación incluye desayuno y conexión wifi?', english: 'Does the room include breakfast and Wi-Fi?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '¿Dónde pusiste las llaves del hotel? —___ dejé en la mesa.',
        translation: 'Where did you put the hotel keys? —I left them on the table.',
        answer: 'Las',
        hint: 'Direct object pronoun for "las llaves"',
        explanation: 'Las llaves is feminine plural, so the direct object pronoun is "las".'
      },
      {
        type: 'choice',
        prompt: 'Replace "el boleto" (the ticket) in "Compré el boleto ayer":',
        options: ['La compré ayer.', 'Lo compré ayer.', 'Le compré ayer.', 'Los compré ayer.'],
        correctIndex: 1,
        explanation: 'El boleto is masculine singular → lo compré.'
      },
      {
        type: 'cloze',
        sentence: 'La maleta es pesada, pero puedo ___ hasta el tren.',
        translation: 'The suitcase is heavy, but I can carry it to the train.',
        answer: 'llevarla',
        hint: 'llevar + la attached',
        explanation: 'Attach direct object pronouns directly to the end of an infinitive: llevarla.'
      },
      {
        type: 'build',
        english: 'We booked the room online.',
        tokens: ['Reservamos', 'la', 'habitación', 'por', 'internet.'],
        answer: 'Reservamos la habitación por internet.',
        explanation: 'Preterite reservamos + por internet (by means of the internet).'
      }
    ]
  },
  {
    id: 'es-a2-07',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Health, Body & Doctor Visits',
    subtitle: 'Describing symptoms with doler and giving advice with tener que / deber',
    durationMin: 7,
    concepts: [
      {
        heading: 'Using Doler (To Hurt) Like Gustar',
        body: 'Doler (o→ue) works just like gustar: use me/te/le/nos/les + duele (singular body part) or duelen (plural body parts), with definite articles (la cabeza, los ojos)—never "mi cabeza".',
        examples: [
          { target: 'Me duele la garganta desde ayer por la tarde.', english: 'My throat has hurt since yesterday afternoon.' },
          { target: 'Me duelen las rodillas después de correr.', english: 'My knees hurt after running.' },
          { target: '¿Le duele el pecho al respirar profundo?', english: 'Does your chest hurt when you take a deep breath?' }
        ]
      },
      {
        heading: 'Obligation & Medical Advice',
        body: 'Use "tener que + infinitive" for specific obligation ("Tienes que descansar"), "deber + infinitive" for advice ("Debes tomar más agua"), and "hay que + infinitive" for general rules ("Hay que dormir bien").',
        examples: [
          { target: 'Tiene que tomar este medicamento cada ocho horas.', english: 'You have to take this medicine every eight hours.' },
          { target: 'Hay que beber mucha agua cuando uno tiene fiebre.', english: 'One must drink plenty of water when having a fever.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Me ___ mucho la espalda hoy.',
        translation: 'My back hurts a lot today.',
        answer: 'duele',
        hint: 'Singular form of doler (o→ue)',
        explanation: 'La espalda is singular → Me duele la espalda.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "My feet hurt"?',
        options: ['Me duele los pies.', 'Me duelen los pies.', 'Tengo dolor mis pies.', 'Duelen mis pies me.'],
        correctIndex: 1,
        explanation: 'Los pies is plural, so doler takes plural duelen + definite article los.'
      },
      {
        type: 'cloze',
        sentence: '___ que descansar dos días antes de volver al trabajo.',
        translation: 'You have to rest two days before returning to work.',
        answer: 'Tienes',
        accepted: ['Tiene'],
        hint: 'tú form of tener',
        explanation: 'Tener que + infinitive expresses personal obligation.'
      },
      {
        type: 'build',
        english: 'You should drink more water every day.',
        tokens: ['Debes', 'beber', 'más', 'agua', 'todos', 'los', 'días.'],
        answer: 'Debes beber más agua todos los días.',
        explanation: 'Deber + infinitive gives clear, polite advice.'
      }
    ]
  },
  {
    id: 'es-a2-08',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Work, Schedules & Office Life',
    subtitle: 'Indirect object pronouns (me, te, le, nos, les) with dar, enviar, and explicar',
    durationMin: 7,
    concepts: [
      {
        heading: 'Indirect Object Pronouns (To / For Whom)',
        body: 'Use me (to me), te (to you), le (to him/her/usted), nos (to us), and les (to them/ustedes) before the verb to show who receives an action. Spanish often includes "le/les" even when the person is also named!',
        examples: [
          { target: 'Le envié el informe al jefe esta mañana.', english: 'I sent the report to the boss this morning.', note: 'Notice "le" appears alongside "al jefe"—this doubling is standard in Spanish.' },
          { target: '¿Me puedes explicar este horario, por favor?', english: 'Can you explain this schedule to me, please?' },
          { target: 'Nos dieron un día libre la semana pasada.', english: 'They gave us a day off last week.' }
        ]
      },
      {
        heading: 'Everyday Work Phrases',
        body: 'Useful terms: el turno (shift), el correo electrónico (email), la reunión (meeting), el compañero / la compañera (coworker), entregar a tiempo (to turn in on time).',
        examples: [
          { target: 'Esta semana tengo turno de mañana en el hospital.', english: 'This week I have the morning shift at the hospital.' },
          { target: 'Les escribí a mis compañeros para confirmar la hora.', english: 'I wrote to my coworkers to confirm the time.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ayer ___ mandé un correo a la directora.',
        translation: 'Yesterday I sent an email to the director.',
        answer: 'le',
        hint: 'Indirect object pronoun for singular third person',
        explanation: 'Use "le" for "to her/him/usted", even when "a la directora" is stated.'
      },
      {
        type: 'choice',
        prompt: 'Which pronoun completes "___ entregaron el proyecto a nosotros"?',
        options: ['Les', 'Me', 'Nos', 'Los'],
        correctIndex: 2,
        explanation: '"A nosotros" corresponds to the indirect object pronoun "nos".'
      },
      {
        type: 'cloze',
        sentence: '¿___ puedes prestar tu bolígrafo un momento?',
        translation: 'Can you lend me your pen for a moment?',
        answer: 'Me',
        hint: '"to me"',
        explanation: 'Me = to me; placed right before puedes.'
      },
      {
        type: 'build',
        english: 'She explained the plan to us clearly.',
        tokens: ['Ella', 'nos', 'explicó', 'el', 'plan', 'con', 'claridad.'],
        answer: 'Ella nos explicó el plan con claridad.',
        explanation: 'Nos goes right before the conjugated verb explicó.'
      }
    ]
  },
  {
    id: 'es-a2-09',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Comparisons & Expressing Opinions',
    subtitle: 'Comparing with más/menos que, tan... como, mejor/peor, and framing opinions',
    durationMin: 7,
    concepts: [
      {
        heading: 'Comparisons of Inequality & Equality',
        body: 'Use "más / menos + adjective + que" for more/less than. Use "tan + adjective + como" for "as... as", and "tanto/a/os/as + noun + como" for "as much/many... as".',
        tip: 'Irregulars: mejor (better), peor (worse), mayor (older), menor (younger) — never say "más bueno" for better quality!',
        examples: [
          { target: 'El tren es más cómodo que el autobús.', english: 'The train is more comfortable than the bus.' },
          { target: 'Este café es tan bueno como el de Italia.', english: 'This coffee is as good as the one in Italy.' },
          { target: 'Hoy tengo menos tiempo que ayer, pero mejor energía.', english: 'Today I have less time than yesterday, but better energy.' }
        ]
      },
      {
        heading: 'Sharing Opinions Naturally',
        body: 'Frame opinions with: Creo que... (I think that...), Me parece que... (It seems to me that...), En mi opinión... (In my opinion...), Estoy de acuerdo (I agree).',
        examples: [
          { target: 'Creo que aprender idiomas abre muchas puertas.', english: 'I think learning languages opens many doors.' },
          { target: 'Me parece que esta película es mejor que la primera.', english: 'It seems to me that this movie is better than the first one.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Madrid es más grande ___ Sevilla.',
        translation: 'Madrid is bigger than Seville.',
        answer: 'que',
        hint: 'Word for "than" in comparisons',
        explanation: 'Use más/menos + adjective + que.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "This book is as interesting as that one"?',
        options: [
          'Este libro es tanto interesante como ese.',
          'Este libro es tan interesante como ese.',
          'Este libro es tan interesante que ese.',
          'Este libro es como interesante tan ese.'
        ],
        correctIndex: 1,
        explanation: 'Before an adjective, use "tan ... como" (not tanto).'
      },
      {
        type: 'cloze',
        sentence: 'Este restaurante es ___ que el otro; la comida es fresca.',
        translation: 'This restaurant is better than the other one; the food is fresh.',
        answer: 'mejor',
        hint: 'Irregular comparative of bueno',
        explanation: 'Mejor replaces "más bueno" for quality.'
      },
      {
        type: 'build',
        english: 'I think that this route is faster.',
        tokens: ['Creo', 'que', 'esta', 'ruta', 'es', 'más', 'rápida.'],
        answer: 'Creo que esta ruta es más rápida.',
        explanation: 'Creo que + indicative states a clear opinion; rápida agrees with la ruta.'
      }
    ]
  },
  {
    id: 'es-a2-10',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Present Progressive & Ongoing Actions',
    subtitle: 'Describing what is happening right now with estar / seguir + gerundio',
    durationMin: 6,
    concepts: [
      {
        heading: 'Forming Estar + Gerundio (-ando / -iendo)',
        body: 'To emphasize an action happening at this very moment, combine estar + gerund: -ar → -ando (hablando), -er/-ir → -iendo (comiendo, viviendo). Key irregulars: leyendo, oyendo, durmiendo, pidiendo, diciendo.',
        tip: 'Unlike English, Spanish does NOT use the progressive for future plans! Say "Mañana viajo" or "Mañana voy a viajar", never "Mañana estoy viajando".',
        examples: [
          { target: 'Ahora mismo estoy preparando la cena en la cocina.', english: 'Right now I am making dinner in the kitchen.' },
          { target: 'Los niños están leyendo un cuento en el sofá.', english: 'The children are reading a story on the couch.' },
          { target: '¿Qué estás haciendo? ¿Estás estudiando español?', english: 'What are you doing? Are you studying Spanish?' }
        ]
      },
      {
        heading: 'Seguir + Gerundio (To Keep Doing)',
        body: 'Pair "seguir" (sigo, sigues, sigue, seguimos, siguen) with a gerund to mean "to still be doing / keep doing something".',
        examples: [
          { target: 'Sigo practicando español quince minutos todos los días.', english: 'I keep practicing Spanish fifteen minutes every day.' },
          { target: 'Todavía sigue lloviendo afuera.', english: 'It is still raining outside.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ahora estoy ___ un libro muy interesante sobre historia.',
        translation: 'Right now I am reading a very interesting book about history.',
        answer: 'leyendo',
        hint: 'Irregular gerund of leer',
        explanation: 'When an -er/-ir stem ends in a vowel, -iendo becomes -yendo: leer → leyendo.'
      },
      {
        type: 'choice',
        prompt: 'What is the gerund of "dormir" (to sleep)?',
        options: ['dormiendo', 'durmiendo', 'dormando', 'duermiendo'],
        correctIndex: 1,
        explanation: 'Dormir has an o→u change in the gerund: durmiendo.'
      },
      {
        type: 'cloze',
        sentence: 'Aunque es tarde, nosotros ___ trabajando en el proyecto.',
        translation: 'Even though it is late, we are still working on the project.',
        answer: 'seguimos',
        hint: 'nosotros form of seguir',
        explanation: 'Seguir + gerundio expresses continuing an action: seguimos trabajando.'
      },
      {
        type: 'build',
        english: 'She is speaking with her sister right now.',
        tokens: ['Ella', 'está', 'hablando', 'con', 'su', 'hermana', 'ahora.'],
        answer: 'Ella está hablando con su hermana ahora.',
        explanation: 'Estar + hablando describes an action in progress right now.'
      }
    ]
  },
  {
    id: 'es-a2-11',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Present Perfect — Recent Experiences',
    subtitle: 'Talking about life experiences and "have done" with haber + participio',
    durationMin: 7,
    concepts: [
      {
        heading: 'Haber + Past Participle (-ado / -ido)',
        body: 'Combine he / has / ha / hemos / habéis / han with the past participle (-ar → -ado, -er/-ir → -ido) to talk about life experiences ("¿Has visitado México?") or actions linked to today ("Hoy he trabajado mucho").',
        tip: 'In Spain, the present perfect is used for anything that happened today ("Hoy he desayunado tarde"); in Latin America, the preterite is also very common for today.',
        examples: [
          { target: 'Nunca he viajado a Argentina, pero me encantaría ir.', english: 'I have never traveled to Argentina, but I would love to go.' },
          { target: '¿Ya has probado el café de esa cafetería nueva?', english: 'Have you already tried the coffee from that new café?' },
          { target: 'Esta semana hemos aprendido muchas palabras útiles.', english: 'This week we have learned many useful words.' }
        ]
      },
      {
        heading: 'Essential Irregular Past Participles',
        body: 'Memorize the top irregular participles: hacer → hecho, ver → visto, escribir → escrito, abrir → abierto, decir → dicho, volver → vuelto, poner → puesto, romper → roto.',
        examples: [
          { target: 'Todavía no he visto esa película.', english: 'I still have not seen that movie.' },
          { target: '¿Qué has hecho hoy por la mañana?', english: 'What have you done this morning?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Todavía no ___ terminado de leer el artículo.',
        translation: 'I still have not finished reading the article.',
        answer: 'he',
        hint: 'yo form of haber',
        explanation: 'Yo he + past participle (terminado).'
      },
      {
        type: 'choice',
        prompt: 'Which sentence uses the correct irregular past participle of "escribir"?',
        options: ['He escribido una carta.', 'He escrito una carta.', 'He escribiendo una carta.', 'He escribo una carta.'],
        correctIndex: 1,
        explanation: 'Escribir has an irregular participle: escrito.'
      },
      {
        type: 'cloze',
        sentence: '¿Alguna vez ___ visto una aurora boreal?',
        translation: 'Have you ever seen the northern lights?',
        answer: 'has',
        hint: 'tú form of haber',
        explanation: 'Tú has + visto (irregular participle of ver).'
      },
      {
        type: 'build',
        english: 'We have already eaten dinner.',
        tokens: ['Nosotros', 'ya', 'hemos', 'cenado.'],
        answer: 'Nosotros ya hemos cenado.',
        explanation: 'Ya + hemos cenado = we have already had dinner.'
      }
    ]
  },
  {
    id: 'es-a2-12',
    unit: 'Unit 2 · Everyday Fluency',
    level: 'A2',
    title: 'Everyday Connectors & Telling Stories',
    subtitle: 'Linking ideas smoothly with además, sin embargo, por eso, mientras, and aunque',
    durationMin: 7,
    concepts: [
      {
        heading: 'Adding, Contrasting & Showing Cause',
        body: 'Connectors turn choppy A1 sentences into natural A2 speech: además (besides / moreover), sin embargo (however), por eso (that is why / therefore), así que (so), aunque (although / even though).',
        examples: [
          { target: 'Estaba cansado; sin embargo, salí a caminar media hora.', english: 'I was tired; however, I went out to walk for half an hour.' },
          { target: 'El vuelo se retrasó, por eso llegamos tarde al hotel.', english: 'The flight was delayed; that is why we arrived late at the hotel.' },
          { target: 'El pueblo es pequeño; además, la gente es muy hospitalaria.', english: 'The town is small; besides, the people are very hospitable.' }
        ]
      },
      {
        heading: 'Sequencing a Story',
        body: 'Guide your listener through a sequence with: primero (first), luego / después (then / later), mientras (while), de repente (suddenly), al final (in the end).',
        examples: [
          { target: 'Primero tomamos café, luego paseamos por la plaza y al final cenamos tapas.', english: 'First we had coffee, then we strolled around the square, and in the end we had tapas for dinner.' },
          { target: 'Mientras cocinaba, escuchaba música tranquila.', english: 'While I was cooking, I was listening to calm music.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which connector means "that is why / therefore"?',
        options: ['sin embargo', 'por eso', 'mientras', 'aunque'],
        correctIndex: 1,
        explanation: 'Por eso introduces a consequence ("that is why").'
      },
      {
        type: 'cloze',
        sentence: 'Me gusta correr por la mañana; ___ , hoy llovió demasiado.',
        translation: 'I like running in the morning; however, today it rained too much.',
        answer: 'sin embargo',
        accepted: ['pero'],
        hint: 'Two-word formal/natural connector for "however"',
        explanation: 'Sin embargo smoothly introduces a contrast.'
      },
      {
        type: 'cloze',
        sentence: '___ esperaba el tren, leí dos capítulos del libro.',
        translation: 'While I was waiting for the train, I read two chapters of the book.',
        answer: 'Mientras',
        hint: 'Connector meaning "while"',
        explanation: 'Mientras links a background action (esperaba) with a completed event (leí).'
      },
      {
        type: 'build',
        english: 'Even though it was cold, we walked through the park.',
        tokens: ['Aunque', 'hacía', 'frío,', 'caminamos', 'por', 'el', 'parque.'],
        answer: 'Aunque hacía frío, caminamos por el parque.',
        explanation: 'Aunque + indicative states a known fact ("even though it was cold").'
      }
    ]
  }
];
