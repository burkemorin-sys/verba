import { RoleplayScenario, ShadowingItem } from '../../types';

export const spanishShadowing: ShadowingItem[] = [
  {
    id: 'es-sh-1',
    level: 'A1',
    text: {
      'es-419': 'Buenos días, ¿me puede dar un café con leche y un vaso de agua, por favor?',
      'es-ES': 'Buenos días, ¿me pone un café con leche y un vaso de agua, por favor?'
    },
    english: 'Good morning, could I have a coffee with milk and a glass of water, please?',
    focus: 'Polite café rhythm & crisp vowels'
  },
  {
    id: 'es-sh-2',
    level: 'A1',
    text: 'Perdón, ¿dónde está la estación de tren más cercana?',
    english: 'Excuse me, where is the nearest train station?',
    focus: 'Question intonation & final syllable stress (estación)'
  },
  {
    id: 'es-sh-3',
    level: 'A1',
    text: {
      'es-419': 'Me llamo Lucas, vivo en Utah y estudio español todos los días.',
      'es-ES': 'Me llamo Lucas, vivo en Utah y estudio español todos los días.'
    },
    english: 'My name is Lucas, I live in Utah and I study Spanish every day.',
    focus: 'Linking vowels smoothly across words (estudio español)'
  },
  {
    id: 'es-sh-4',
    level: 'A1',
    text: 'No entiendo bien esa palabra, ¿puede hablar un poco más despacio?',
    english: 'I do not understand that word well, could you speak a little more slowly?',
    focus: 'Diphthongs (bien, puede, despacio)'
  },
  {
    id: 'es-sh-5',
    level: 'A2',
    text: {
      'es-419': 'Ayer manejé hasta las montañas, pero el carro tuvo un problema.',
      'es-ES': 'Ayer conduje hasta las montañas, pero el coche tuvo un problema.'
    },
    english: 'Yesterday I drove to the mountains, but the car had a problem.',
    focus: 'Tap r (pero) vs. trilled rr (carro) & ñ (montañas)'
  },
  {
    id: 'es-sh-6',
    level: 'A2',
    text: 'Cuando era niño, siempre pasábamos los veranos cerca del mar.',
    english: 'When I was a child, we always spent summers near the sea.',
    focus: 'Imperfect rhythm & esdrújula stress (pasábamos)'
  },
  {
    id: 'es-sh-7',
    level: 'A2',
    text: '¿Desde cuándo tiene este dolor y empeora cuando respira profundo?',
    english: 'Since when have you had this pain, and does it worsen when you breathe deeply?',
    focus: 'Clinical Spanish clarity & rolled r (respira)'
  },
  {
    id: 'es-sh-8',
    level: 'A2',
    text: {
      'es-419': '¿Me pasa la cuenta cuando pueda? Todo estuvo riquísimo.',
      'es-ES': '¿Me trae la cuenta cuando pueda? Todo ha estado buenísimo.'
    },
    english: 'Could you bring me the check when you can? Everything was delicious.',
    focus: 'Natural restaurant cadence & superlative -ísimo'
  },
  {
    id: 'es-sh-9',
    level: 'B1',
    text: 'Ojalá que mañana haga buen tiempo para salir a caminar temprano.',
    english: 'Hopefully the weather is nice tomorrow so we can go out for an early walk.',
    focus: 'Subjunctive flow & breathy jota (ojalá)'
  },
  {
    id: 'es-sh-10',
    level: 'B1',
    text: 'Aunque llevaba prisa, me detuve un momento para disfrutar la vista.',
    english: 'Even though I was in a hurry, I stopped a moment to enjoy the view.',
    focus: 'Clause linking & contrast intonation'
  },
  {
    id: 'es-sh-11',
    level: 'B1',
    text: {
      'es-419': 'Si tuviera una semana libre, viajaría en tren por todo el país.',
      'es-ES': 'Si tuviera una semana libre, viajaría en tren por todo el país.'
    },
    english: 'If I had a free week, I would travel across the whole country by train.',
    focus: 'Conditional & imperfect subjunctive pacing'
  },
  {
    id: 'es-sh-12',
    level: 'B1',
    text: 'Al final decidimos quedarnos dos noches más porque la ciudad nos encantó.',
    english: 'In the end we decided to stay two more nights because we loved the city.',
    focus: 'Preterite final-syllable stress (encantó)'
  }
];

export const spanishRoleplays: RoleplayScenario[] = [
  {
    id: 'es-rp-cafe',
    level: 'A1',
    title: 'Ordering at a Neighborhood Café',
    setting: 'A sunny corner café at 9:00 AM. You want coffee, something to eat, and to pay by card.',
    partnerRole: 'Barista',
    turns: [
      {
        id: 't1',
        partnerLine: {
          'es-419': '¡Buenos días! Bienvenido. ¿Qué le puedo ofrecer hoy?',
          'es-ES': '¡Buenos días! ¿Qué te pongo hoy?'
        },
        partnerEnglish: 'Good morning! What can I get for you today?',
        userPrompt: 'Greet the barista and order a coffee with milk and a croissant (or toast).',
        hints: [
          { 'es-419': 'Quisiera un café con leche...', 'es-ES': 'Me pones un café con leche...' },
          'y un cruasán / una tostada, por favor.'
        ],
        quickReplies: [
          { 'es-419': 'Buenos días, quisiera un café con leche y un pan dulce, por favor.', 'es-ES': 'Buenos días, me pones un café con leche y una tostada, por favor.' },
          'Hola, quiero un café americano grande, por favor.'
        ],
        modelAnswer: {
          'es-419': 'Buenos días, ¿me puede dar un café con leche y un cruasán, por favor?',
          'es-ES': 'Buenos días, ¿me pones un café con leche y una tostada con tomate, por favor?'
        },
        modelEnglish: 'Good morning, could I have a coffee with milk and a croissant/toast, please?',
        dialectNote: 'In Spain, "¿me pones...?" is the most natural way to order; in Latin America, "quisiera..." or "¿me puede dar...?" is warmly polite.'
      },
      {
        id: 't2',
        partnerLine: {
          'es-419': '¡Con mucho gusto! ¿Para tomar aquí o para llevar?',
          'es-ES': '¡Marchando! ¿Para tomar aquí o para llevar?'
        },
        partnerEnglish: 'Right away! For here or to go?',
        userPrompt: 'Say it is for here, and ask for a glass of water too.',
        hints: ['Para tomar aquí, por favor.', '¿Y me puede traer un vaso de agua?'],
        quickReplies: [
          'Para tomar aquí, por favor. ¿Me puede traer un vaso de agua también?',
          'Para llevar, por favor, tengo prisa.'
        ],
        modelAnswer: 'Para tomar aquí, por favor. ¿También me podría dar un vaso de agua?',
        modelEnglish: 'For here, please. Could you also give me a glass of water?'
      },
      {
        id: 't3',
        partnerLine: {
          'es-419': 'Claro que sí, aquí tiene. Son seis dólares con cincuenta.',
          'es-ES': 'Claro que sí, aquí tienes. Son cuatro euros con veinte.'
        },
        partnerEnglish: 'Of course, here you go. That comes to 6.50 / 4.20.',
        userPrompt: 'Ask if you can pay by card and thank them.',
        hints: ['¿Puedo pagar con tarjeta?', 'Muchas gracias.'],
        quickReplies: [
          '¿Puedo pagar con tarjeta? Muchas gracias.',
          'Aquí tiene en efectivo. ¡Muchas gracias!'
        ],
        modelAnswer: '¿Aceptan tarjeta? Perfecto, muchas gracias.',
        modelEnglish: 'Do you take card? Perfect, thank you very much.'
      }
    ]
  },
  {
    id: 'es-rp-hotel',
    level: 'A2',
    title: 'Checking Into a Hotel & Asking Directions',
    setting: 'You just arrived at a boutique hotel after a long flight.',
    partnerRole: 'Receptionist',
    turns: [
      {
        id: 't1',
        partnerLine: 'Buenas tardes, bienvenido al Hotel Mirador. ¿Tiene reservación con nosotros?',
        partnerEnglish: 'Good afternoon, welcome to Hotel Mirador. Do you have a reservation with us?',
        userPrompt: 'Confirm you have a reservation for three nights under your last name.',
        hints: ['Sí, tengo una reservación / reserva...', 'para tres noches a nombre de...'],
        quickReplies: [
          { 'es-419': 'Buenas tardes. Sí, tengo una reservación para tres noches a nombre de Morin.', 'es-ES': 'Buenas tardes. Sí, tengo una reserva para tres noches a nombre de Morin.' }
        ],
        modelAnswer: {
          'es-419': 'Buenas tardes. Sí, tengo una reservación para tres noches a nombre de Morin.',
          'es-ES': 'Buenas tardes. Sí, tengo una reserva para tres noches a nombre de Morin.'
        },
        modelEnglish: 'Good afternoon. Yes, I have a reservation for three nights under the name Morin.',
        dialectNote: 'Latin America favors "reservación"; Spain uses "reserva". Both are universally understood.'
      },
      {
        id: 't2',
        partnerLine: 'Perfecto, su habitación es la 408 en el cuarto piso. El desayuno se sirve de siete a diez.',
        partnerEnglish: 'Perfect, your room is 408 on the fourth floor. Breakfast is served from seven to ten.',
        userPrompt: 'Ask for the Wi-Fi password and recommend a good restaurant nearby for dinner.',
        hints: ['¿Cuál es la contraseña del wifi?', '¿Me recomienda un buen restaurante cerca?'],
        quickReplies: [
          'Gracias. ¿Cuál es la contraseña del wifi y me recomienda un restaurante cercano?',
          '¿Hay ascensor? También busco un buen lugar para cenar esta noche.'
        ],
        modelAnswer: 'Muchas gracias. ¿Cuál es la clave del wifi? Y, ¿nos podría recomendar un restaurante tranquilo por aquí cerca?',
        modelEnglish: 'Thank you. What is the Wi-Fi password? And could you recommend a quiet restaurant nearby?'
      },
      {
        id: 't3',
        partnerLine: 'La clave está en su tarjeta. Para cenar, siga derecho dos cuadras y doble a la izquierda: La Terraza es excelente.',
        partnerEnglish: 'The password is on your keycard. For dinner, go straight two blocks and turn left: La Terraza is excellent.',
        userPrompt: 'Ask if you need a reservation there and thank the receptionist.',
        hints: ['¿Hace falta reservar?', 'Se lo agradezco mucho.'],
        quickReplies: [
          '¿Hace falta reservar mesa o podemos ir directamente? Muchas gracias.',
          'Suena genial, iremos esta noche. ¡Muy amable!'
        ],
        modelAnswer: '¡Qué bien! ¿Hace falta reservar mesa para esta noche? Muchas gracias por su ayuda.',
        modelEnglish: 'Great! Do we need to reserve a table for tonight? Thank you very much for your help.'
      }
    ]
  },
  {
    id: 'es-rp-clinic',
    level: 'A2',
    title: 'Medical Clinic Consultation',
    setting: 'A practical clinical conversation: taking a brief history and explaining next steps clearly.',
    partnerRole: 'Patient (Elena)',
    turns: [
      {
        id: 't1',
        partnerLine: 'Hola doctor, gracias por verme. Desde hace tres días tengo un dolor fuerte en el hombro derecho.',
        partnerEnglish: 'Hello doctor, thank you for seeing me. For three days I have had a sharp pain in my right shoulder.',
        userPrompt: 'Ask if she had an injury or fall, and whether the pain gets worse when she raises her arm.',
        hints: ['¿Se cayó o tuvo algún golpe?', '¿El dolor empeora cuando levanta el brazo?'],
        quickReplies: [
          '¿Tuvo alguna caída o golpe reciente? ¿Empeora cuando levanta el brazo?',
          'Entiendo. ¿El dolor es constante o solo aparece al mover el hombro?'
        ],
        modelAnswer: 'Siento que tenga dolor. ¿Tuvo algún golpe o caída reciente, y empeora cuando levanta el brazo?',
        modelEnglish: 'I am sorry you are in pain. Did you have any recent bump or fall, and does it get worse when you lift your arm?'
      },
      {
        id: 't2',
        partnerLine: 'No me caí, pero cargué unas cajas muy pesadas el sábado. Me duele sobre todo por la noche.',
        partnerEnglish: 'I did not fall, but I carried some very heavy boxes on Saturday. It hurts especially at night.',
        userPrompt: 'Explain that you will order an ultrasound or X-ray to check the tendon and ask if she has any allergies.',
        hints: ['Vamos a hacer una radiografía / ecografía...', '¿Es alérgica a algún medicamento?'],
        quickReplies: [
          'Vamos a pedir una radiografía para revisar el hombro. ¿Es alérgica a algún medicamento?',
          'Parece una inflamación del tendón. ¿Toma algún medicamento actualmente?'
        ],
        modelAnswer: 'Entiendo. Vamos a hacer una radiografía para revisar el hombro con cuidado. Antes de recetarle algo, ¿es alérgica a algún medicamento?',
        modelEnglish: 'I understand. We will take an X-ray to check the shoulder carefully. Before prescribing anything, are you allergic to any medication?'
      },
      {
        id: 't3',
        partnerLine: 'No tengo ninguna alergia. ¿Cuándo tendré los resultados?',
        partnerEnglish: 'I do not have any allergies. When will I have the results?',
        userPrompt: 'Reassure her that the results will be ready today and advise resting the shoulder.',
        hints: ['Los resultados estarán listos hoy.', 'Por ahora, descanse el hombro y ponga hielo.'],
        quickReplies: [
          'Los resultados estarán listos hoy mismo. Por ahora, descanse el hombro y aplique hielo.',
          'Le llamaremos esta tarde con los resultados. Evite levantar peso estos días.'
        ],
        modelAnswer: 'Los resultados estarán listos hoy mismo y los revisaremos juntos. Mientras tanto, descanse el hombro y evite cargar cosas pesadas.',
        modelEnglish: 'The results will be ready today and we will review them together. Meanwhile, rest your shoulder and avoid lifting heavy things.'
      }
    ]
  },
  {
    id: 'es-rp-weekend',
    level: 'B1',
    title: 'Weekend Plans with a Friend',
    setting: 'Chatting with a close Spanish-speaking friend on Friday afternoon about Saturday plans.',
    partnerRole: 'Friend (Diego)',
    turns: [
      {
        id: 't1',
        partnerLine: {
          'es-419': '¡Qué tal! Por fin es viernes. ¿Qué planes tienes para mañana? ¿Nos juntamos?',
          'es-ES': '¡Qué tal! Por fin es viernes. ¿Qué planes tienes mañana? ¿Quedamos?'
        },
        partnerEnglish: 'Hey! Finally Friday. What plans do you have tomorrow? Want to meet up?',
        userPrompt: 'Say you are free in the morning and suggest going for a hike or grabbing lunch.',
        hints: ['Estoy libre por la mañana.', '¿Qué te parece si vamos a caminar o a almorzar?'],
        quickReplies: [
          '¡Sí, claro! Estoy libre por la mañana. ¿Qué te parece si salimos a caminar y luego almorzamos?',
          'Tengo la mañana ocupada, pero podríamos cenar juntos por la noche.'
        ],
        modelAnswer: '¡Me encantaría! Estoy libre toda la mañana. ¿Qué te parece si vamos a caminar al parque y después almorzamos algo rico?',
        modelEnglish: 'I would love to! I am free all morning. How about we go walk in the park and then grab a nice lunch?',
        dialectNote: 'Spain uses "quedar" (¿Quedamos?) for meeting up with friends; Latin America commonly uses "juntarse" or "vernos".'
      },
      {
        id: 't2',
        partnerLine: 'Suena increíble. Ojalá que no llueva, porque el pronóstico decía que estaría nublado.',
        partnerEnglish: 'Sounds amazing. Hopefully it does not rain, because the forecast said it would be cloudy.',
        userPrompt: 'Respond using a conditional or subjunctive: if it rains, we can visit a museum or stay at a café.',
        hints: ['Si llueve, podemos ir a un museo...', 'Espero que haga buen tiempo.'],
        quickReplies: [
          'Espero que haga sol, pero si llueve podemos ir al museo y tomar un buen café.',
          'No te preocupes, llevaré paraguas por si acaso.'
        ],
        modelAnswer: 'Espero que haga buen tiempo, pero si llueve podemos cambiar de plan e ir a una exposición o a una cafetería tranquila.',
        modelEnglish: 'I hope the weather is nice, but if it rains we can change plans and go to an exhibition or a quiet café.'
      }
    ]
  }
];
