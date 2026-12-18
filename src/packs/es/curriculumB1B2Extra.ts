import { Lesson } from '../../types';

export const spanishB1ExtraLessons: Lesson[] = [
  {
    "id": "es-b1-05",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Subjunctive of Wishes, Advice & Recommendations",
    "subtitle": "Querer que, recomendar que, aconsejar que & polite suggestions",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Two Different Subjects Trigger Subjunctive",
        "body": "When one person wants, advises, or recommends that someone ELSE do something, Spanish switches to the present subjunctive after \"que\". Same subject uses the infinitive (\"Quiero viajar\" vs. \"Quiero que viajes\").",
        "examples": [
          {
            "target": "Te recomiendo que reserves la mesa con anticipación.",
            "english": "I recommend that you book the table in advance."
          },
          {
            "target": "La doctora me aconseja que duerma ocho horas.",
            "english": "The doctor advises me to sleep eight hours."
          }
        ]
      },
      {
        "heading": "Indirect Commands with Decir Que & Pedir Que",
        "body": "Use \"pedir que\" (ask someone to) and \"decir que\" (tell someone to) + subjunctive for polite requests and instructions, while \"decir que\" + indicative simply reports a fact.",
        "examples": [
          {
            "target": "Le pedí al técnico que revisara — o que revise — el equipo hoy.",
            "english": "I asked the technician to check the equipment today."
          },
          {
            "target": "Espero que tengas un excelente fin de semana.",
            "english": "I hope you have an excellent weekend."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Choose the correct form: \"Te recomiendo que ___ el informe antes de la reunión.\"",
        "options": [
          "leas",
          "lees",
          "leer",
          "leíste"
        ],
        "correctIndex": 0,
        "explanation": "\"Recomendar que\" with a second subject triggers present subjunctive: leer → leas."
      },
      {
        "type": "cloze",
        "sentence": "Quiero que tú ___ a la cena el sábado.",
        "translation": "Complete with the present subjunctive of \"venir\":",
        "answer": "vengas",
        "hint": "Irregular yo-stem veng- + -as",
        "explanation": "\"Querer que\" + different subject requires present subjunctive: vengas."
      },
      {
        "type": "choice",
        "prompt": "Which sentence does NOT need the subjunctive?",
        "options": [
          "Quiero estudiar más español este año.",
          "Quiero que estudies más español.",
          "Te sugiero que practiques cada día.",
          "Espero que lleguen a tiempo."
        ],
        "correctIndex": 0,
        "explanation": "When the subject does not change (yo quiero + yo estudiar), Spanish uses the infinitive."
      },
      {
        "type": "build",
        "english": "I hope you feel better soon.",
        "tokens": [
          "Espero",
          "que",
          "te",
          "sientas",
          "mejor",
          "pronto"
        ],
        "answer": "Espero que te sientas mejor pronto",
        "explanation": "\"Espero que\" triggers the subjunctive \"te sientas\" (from sentirse)."
      }
    ]
  },
  {
    "id": "es-b1-06",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Subjunctive of Doubt, Emotion & Impersonal Judgments",
    "subtitle": "Dudar que, no creer que, alegrarse de que & es importante que",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Certainty = Indicative · Doubt or Denial = Subjunctive",
        "body": "\"Creo que\" and \"es verdad que\" express certainty, so they take the indicative. Negate them (\"no creo que\", \"dudo que\", \"no es seguro que\") and Spanish shifts to the subjunctive.",
        "examples": [
          {
            "target": "Creo que el tren llega puntual, pero dudo que haya asientos libres.",
            "english": "I think the train arrives on time, but I doubt there are free seats."
          },
          {
            "target": "No creo que llueva esta tarde.",
            "english": "I do not think it will rain this afternoon."
          }
        ]
      },
      {
        "heading": "Emotions & Value Judgments",
        "body": "Reacting emotionally (\"me alegra que\", \"siento que\", \"qué pena que\") or evaluating (\"es necesario que\", \"es lógico que\") always triggers the subjunctive, even when the fact is true.",
        "examples": [
          {
            "target": "Me alegra mucho que hayas aceptado el puesto.",
            "english": "I am very glad you accepted the position."
          },
          {
            "target": "Es imprescindible que confirmemos la cita mañana.",
            "english": "It is essential that we confirm the appointment tomorrow."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Complete: \"No creo que ellos ___ el problema todavía.\"",
        "options": [
          "sepan",
          "saben",
          "saber",
          "supieron"
        ],
        "correctIndex": 0,
        "explanation": "\"No creo que\" expresses doubt/negation, triggering subjunctive of saber → sepan."
      },
      {
        "type": "cloze",
        "sentence": "Dudo que esta ruta ___ más rápida hoy.",
        "translation": "Complete with the subjunctive of \"ser\":",
        "answer": "sea",
        "hint": "Subjunctive of ser (3rd person sg.)",
        "explanation": "\"Dudar que\" always triggers the subjunctive: ser → sea."
      },
      {
        "type": "choice",
        "prompt": "Choose the right mood: \"Es obvio que Ana ___ mucha experiencia.\"",
        "options": [
          "tiene",
          "tenga",
          "tener",
          "tuvo"
        ],
        "correctIndex": 0,
        "explanation": "\"Es obvio que\" states certainty (affirmative), so it takes the indicative \"tiene\"."
      },
      {
        "type": "build",
        "english": "It is important that we speak clearly.",
        "tokens": [
          "Es",
          "importante",
          "que",
          "hablemos",
          "con",
          "claridad"
        ],
        "answer": "Es importante que hablemos con claridad",
        "explanation": "Impersonal value judgments (\"Es importante que\") trigger the subjunctive \"hablemos\"."
      }
    ]
  },
  {
    "id": "es-b1-07",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Relative Clauses — Que, Quien, Donde & Lo Que",
    "subtitle": "Connecting ideas smoothly without choppy short sentences",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Que, Quien & Donde",
        "body": "\"Que\" is the universal connector for people and things. Use \"quien / quienes\" for people after prepositions (\"la colega con quien trabajo\"), and \"donde\" for places.",
        "examples": [
          {
            "target": "El libro que me prestaste tiene un final sorprendente.",
            "english": "The book that you lent me has a surprising ending."
          },
          {
            "target": "La médica con quien hablé explicó todo con mucha calma.",
            "english": "The doctor with whom I spoke explained everything very calmly."
          }
        ]
      },
      {
        "heading": "Lo Que (\"What\" / \"That Which\")",
        "body": "Unlike English \"what\", when referring to an abstract idea or whole clause rather than a question, Spanish uses \"lo que\" (never \"qué\").",
        "examples": [
          {
            "target": "Lo que más me gusta de este barrio es la tranquilidad.",
            "english": "What I like most about this neighborhood is the quiet."
          },
          {
            "target": "No entendí bien lo que propuso el director.",
            "english": "I did not quite understand what the director proposed."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Choose the right connector: \"___ necesito ahora es un buen descanso.\"",
        "options": [
          "Lo que",
          "Qué",
          "Quien",
          "Donde"
        ],
        "correctIndex": 0,
        "explanation": "\"Lo que\" means \"what / that which\" when referring to an unspecified thing or idea."
      },
      {
        "type": "cloze",
        "sentence": "Ese es el amigo con ___ viajé a Perú.",
        "translation": "Fill in the relative pronoun for a person after \"con\":",
        "answer": "quien",
        "hint": "Used for a singular person after a preposition",
        "explanation": "After prepositions like \"con\", \"para\", or \"a\", use \"quien\" for a singular person."
      },
      {
        "type": "choice",
        "prompt": "Complete: \"La cafetería ___ nos reunimos cierra a las ocho.\"",
        "options": [
          "donde",
          "quien",
          "lo que",
          "cuyo"
        ],
        "correctIndex": 0,
        "explanation": "\"Donde\" connects a place (\"la cafetería\") to what happens there."
      },
      {
        "type": "build",
        "english": "What matters is that we learn every day.",
        "tokens": [
          "Lo",
          "que",
          "importa",
          "es",
          "aprender",
          "cada",
          "día"
        ],
        "answer": "Lo que importa es aprender cada día",
        "explanation": "\"Lo que importa\" = \"What matters\"."
      }
    ]
  },
  {
    "id": "es-b1-08",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Polite Requests, Negotiation & Conditional Advice",
    "subtitle": "Podría, debería, me gustaría & softening requests naturally",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Softening Requests with the Conditional",
        "body": "In hotels, clinics, and meetings, switching from present (\"¿Puede...?\") to conditional (\"¿Podría...?\", \"¿Le importaría...?\") instantly sounds polished and courteous.",
        "examples": [
          {
            "target": "¿Podría enviarme los resultados por correo electrónico?",
            "english": "Could you send me the results by email?"
          },
          {
            "target": "¿Te importaría cambiar la reunión para el jueves?",
            "english": "Would you mind moving the meeting to Thursday?"
          }
        ]
      },
      {
        "heading": "Giving Advice with Debería & En Tu Lugar",
        "body": "Use \"deberías\" (you should) or \"yo en tu lugar + conditional\" (if I were you, I would...) to give friendly, non-bossy advice.",
        "examples": [
          {
            "target": "Yo en tu lugar pediría una segunda opinión antes de firmar.",
            "english": "If I were you, I would ask for a second opinion before signing."
          },
          {
            "target": "Deberíamos comparar al menos tres presupuestos.",
            "english": "We should compare at least three quotes."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Which is the most polite way to ask a receptionist for a quiet room?",
        "options": [
          "¿Podría darme una habitación tranquila, por favor?",
          "Dame una habitación tranquila.",
          "Quiero que das una habitación.",
          "Daría una habitación tranquila."
        ],
        "correctIndex": 0,
        "explanation": "\"¿Podría + infinitive?\" is the gold-standard polite request in Spanish."
      },
      {
        "type": "cloze",
        "sentence": "___ salir diez minutos antes para evitar el tráfico.",
        "translation": "Complete with the conditional of \"deber\" (we):",
        "answer": "Deberíamos",
        "hint": "deber + -íamos",
        "explanation": "\"Deberíamos\" = \"We should\"."
      },
      {
        "type": "choice",
        "prompt": "Complete: \"Yo en tu lugar ___ la oferta hoy mismo.\"",
        "options": [
          "aceptaría",
          "acepto",
          "acepté",
          "aceptaba"
        ],
        "correctIndex": 0,
        "explanation": "\"En tu lugar\" pairs naturally with the conditional (\"aceptaría\")."
      },
      {
        "type": "build",
        "english": "Would you mind repeating the question?",
        "tokens": [
          "¿Te",
          "importaría",
          "repetir",
          "la",
          "pregunta?"
        ],
        "answer": "¿Te importaría repetir la pregunta?",
        "explanation": "\"¿Te importaría + infinitive?\" = \"Would you mind ...ing?\""
      }
    ]
  },
  {
    "id": "es-b1-09",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Telling Stories — Past Sequence & Pluperfect Intro",
    "subtitle": "Había + participle for \"had already done\" in narratives",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "The Pluperfect (Pluscuamperfecto): Había + Participle",
        "body": "When telling a story in the past, use \"había / habíamos + -ado / -ido\" to step one layer further back in time (\"When we arrived, the concert had already started\").",
        "examples": [
          {
            "target": "Cuando llegamos a la estación, el tren ya había salido.",
            "english": "When we arrived at the station, the train had already left."
          },
          {
            "target": "Nunca había visto un atardecer tan rojo en el desierto.",
            "english": "I had never seen such a red sunset in the desert."
          }
        ]
      },
      {
        "heading": "Weaving Imperfect, Preterite & Pluperfect Together",
        "body": "Background scene = imperfect (\"llovía\"), main event = preterite (\"entramos\"), earlier action = pluperfect (\"habíamos olvidado el paraguas\").",
        "examples": [
          {
            "target": "Hacía frío porque nos habíamos dejado los abrigos en casa.",
            "english": "It was cold because we had left our coats at home."
          },
          {
            "target": "Ella sonrió al ver que ya habíamos preparado la cena.",
            "english": "She smiled upon seeing that we had already made dinner."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Complete: \"Cuando abrí el correo, ya ___ la confirmación.\"",
        "options": [
          "habían enviado",
          "envían",
          "enviarán",
          "han enviado"
        ],
        "correctIndex": 0,
        "explanation": "An action completed before another past event (\"abrí\") takes the pluperfect: habían enviado."
      },
      {
        "type": "cloze",
        "sentence": "Antes de ese viaje, nunca había ___ el océano Pacífico.",
        "translation": "Complete with the irregular participle of \"ver\":",
        "answer": "visto",
        "hint": "ver → visto",
        "explanation": "Irregular past participles (visto, hecho, dicho, escrito, puesto) stay invariable with haber."
      },
      {
        "type": "choice",
        "prompt": "Which tense sets the earlier background action before \"me di cuenta\"?",
        "options": [
          "había perdido",
          "perdí",
          "pierdo",
          "perdería"
        ],
        "correctIndex": 0,
        "explanation": "\"Me di cuenta de que había perdido las llaves\" = I realized I had lost the keys."
      },
      {
        "type": "build",
        "english": "When we arrived, the movie had already started.",
        "tokens": [
          "Cuando",
          "llegamos,",
          "la",
          "película",
          "ya",
          "había",
          "empezado"
        ],
        "answer": "Cuando llegamos, la película ya había empezado",
        "explanation": "Preterite (\"llegamos\") anchors the story; pluperfect (\"había empezado\") marks what happened earlier."
      }
    ]
  },
  {
    "id": "es-b1-10",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Work, Career & Personal Finance",
    "subtitle": "Budgeting, deadlines, interviews, and workplace vocabulary",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Workplace Essentials",
        "body": "Master high-frequency professional words: \"plazo\" (deadline), \"presupuesto\" (budget), \"sueldo / salario\" (salary), \"ascenso\" (promotion), and \"encargarse de\" (to be in charge of).",
        "examples": [
          {
            "target": "Debemos cumplir el plazo de entrega antes del viernes.",
            "english": "We must meet the delivery deadline before Friday."
          },
          {
            "target": "Sofía se encarga de coordinar las guardias del departamento.",
            "english": "Sofía is in charge of coordinating the department shifts."
          }
        ]
      },
      {
        "heading": "Everyday Personal Finance",
        "body": "Distinguish \"ahorrar\" (to save money), \"gastar\" (to spend), \"invertir\" (to invest), \"factura\" (invoice/bill), and \"cuenta de ahorros\" (savings account).",
        "examples": [
          {
            "target": "Cada mes ahorramos una parte del sueldo para imprevistos.",
            "english": "Every month we save part of our salary for unexpected expenses."
          },
          {
            "target": "Conviene revisar la factura antes de hacer la transferencia.",
            "english": "It is wise to check the invoice before making the bank transfer."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "What does \"plazo\" mean in \"el plazo vence mañana\"?",
        "options": [
          "deadline / time limit",
          "town square",
          "salary raise",
          "invoice"
        ],
        "correctIndex": 0,
        "explanation": "\"El plazo\" is a deadline or period of time (\"la plaza\" is a town square)."
      },
      {
        "type": "cloze",
        "sentence": "Queremos ___ suficiente dinero para viajar el próximo verano.",
        "translation": "Fill in the verb meaning \"to save (money)\":",
        "answer": "ahorrar",
        "hint": "Starts with ah-",
        "explanation": "\"Ahorrar\" means to save money or time (\"guardar\" means to keep/store)."
      },
      {
        "type": "choice",
        "prompt": "Complete: \"Mi compañera se ___ de preparar el presupuesto anual.\"",
        "options": [
          "encarga",
          "gasta",
          "invierte",
          "vence"
        ],
        "correctIndex": 0,
        "explanation": "\"Encargarse de\" = to be in charge of / take care of."
      },
      {
        "type": "build",
        "english": "It is wise to review the budget today.",
        "tokens": [
          "Conviene",
          "revisar",
          "el",
          "presupuesto",
          "hoy"
        ],
        "answer": "Conviene revisar el presupuesto hoy",
        "explanation": "\"Conviene + infinitive\" = \"It is advisable / wise to...\""
      }
    ]
  },
  {
    "id": "es-b1-11",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Media, News & Expressing Opinions",
    "subtitle": "Discussing headlines, agreeing politely, and framing viewpoints",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Framing Your Opinion Naturally",
        "body": "Move beyond \"creo que\" with \"a mi parecer\" (in my view), \"desde mi punto de vista\" (from my point of view), \"estoy de acuerdo con\" (I agree with), and \"no comparto esa idea\" (I do not share that view).",
        "examples": [
          {
            "target": "Desde mi punto de vista, las noticias locales merecen más atención.",
            "english": "From my point of view, local news deserves more attention."
          },
          {
            "target": "Estoy totalmente de acuerdo con el análisis del artículo.",
            "english": "I completely agree with the article’s analysis."
          }
        ]
      },
      {
        "heading": "Talking About Media & Sources",
        "body": "Key vocabulary: \"titular\" (headline), \"fuente\" (source), \"entrevista\" (interview), \"redes sociales\" (social media), and \"verificar\" (to fact-check/verify).",
        "examples": [
          {
            "target": "Siempre conviene verificar la fuente antes de compartir un titular.",
            "english": "It is always wise to verify the source before sharing a headline."
          },
          {
            "target": "Escuché una entrevista fascinante en un pódcast esta mañana.",
            "english": "I listened to a fascinating interview on a podcast this morning."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "What does \"titular\" mean in a newspaper?",
        "options": [
          "headline",
          "subscriber",
          "journalist",
          "advertisement"
        ],
        "correctIndex": 0,
        "explanation": "\"Un titular\" is a news headline (also a starter in sports)."
      },
      {
        "type": "cloze",
        "sentence": "Estoy de ___ contigo en ese punto.",
        "translation": "Complete the expression \"I agree\":",
        "answer": "acuerdo",
        "hint": "estar de ___",
        "explanation": "\"Estar de acuerdo\" is the standard phrase for \"to agree\"."
      },
      {
        "type": "choice",
        "prompt": "Which phrase means \"from my point of view\"?",
        "options": [
          "desde mi punto de vista",
          "a pesar de todo",
          "sin lugar a dudas",
          "por otro lado"
        ],
        "correctIndex": 0,
        "explanation": "\"Desde mi punto de vista\" introduces a personal perspective cleanly."
      },
      {
        "type": "build",
        "english": "It is important to verify the source.",
        "tokens": [
          "Es",
          "importante",
          "verificar",
          "la",
          "fuente"
        ],
        "answer": "Es importante verificar la fuente",
        "explanation": "\"Fuente\" means both fountain and news/information source."
      }
    ]
  },
  {
    "id": "es-b1-12",
    "unit": "Unit 3 · Intermediate Mastery",
    "level": "B1",
    "title": "Verbal Periphrases — Llevar, Seguir & Acabar De",
    "subtitle": "Sounding genuinely native when expressing duration and change",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Duration & Continuity: Llevar + Gerund · Seguir + Gerund",
        "body": "\"Llevar + [time] + gerund\" expresses how long you have been doing something. \"Seguir + gerund\" means \"to keep / still be doing something\".",
        "examples": [
          {
            "target": "Llevo dos años aprendiendo español por las mañanas.",
            "english": "I have been learning Spanish in the mornings for two years."
          },
          {
            "target": "Aunque ya es tarde, siguen trabajando en el diseño.",
            "english": "Even though it is already late, they are still working on the design."
          }
        ]
      },
      {
        "heading": "Recent Past & Stopping: Acabar De · Dejar De · Volver A",
        "body": "\"Acabar de + inf.\" = just did; \"dejar de + inf.\" = stop doing; \"volver a + inf.\" = do again. Three tiny formulas that replace wordy translations.",
        "examples": [
          {
            "target": "Acabo de recibir tu mensaje y te llamo enseguida.",
            "english": "I just received your message and I am calling you right away."
          },
          {
            "target": "Prometió volver a intentarlo la semana que viene.",
            "english": "He promised to try it again next week."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "How do you say \"I just arrived home\"?",
        "options": [
          "Acabo de llegar a casa.",
          "Vuelvo a llegar a casa.",
          "Dejo de llegar a casa.",
          "Sigo llegando a casa."
        ],
        "correctIndex": 0,
        "explanation": "\"Acabar de + infinitive\" expresses an action that just happened."
      },
      {
        "type": "cloze",
        "sentence": "Voy a ___ a leer ese capítulo con más calma.",
        "translation": "Complete \"to do again\" with the verb \"volver\":",
        "answer": "volver",
        "hint": "___ a + infinitive",
        "explanation": "\"Volver a + infinitive\" means \"to do something again\"."
      },
      {
        "type": "choice",
        "prompt": "Complete: \"___ tres meses estudiando todos los días.\"",
        "options": [
          "Llevo",
          "Hago",
          "Tengo",
          "Soy"
        ],
        "correctIndex": 0,
        "explanation": "\"Llevar + duration + gerund\" = \"have been doing for [duration]\"."
      },
      {
        "type": "build",
        "english": "It stopped raining ten minutes ago.",
        "tokens": [
          "Dejó",
          "de",
          "llover",
          "hace",
          "diez",
          "minutos"
        ],
        "answer": "Dejó de llover hace diez minutos",
        "explanation": "\"Dejar de + infinitive\" means to stop doing something."
      }
    ]
  }
];

export const spanishB2ExtraLessons: Lesson[] = [
  {
    "id": "es-b2-05",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Concessive Clauses — Aunque (Indicative vs. Subjunctive)",
    "subtitle": "Distinguishing known facts from hypothetical obstacles",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Aunque + Indicative = Known Fact (\"Even though\")",
        "body": "When the speaker treats the obstacle as a real, known fact, \"aunque\" takes the indicative: \"Aunque llueve, salimos a caminar\" (Even though it is raining right now, we are going out).",
        "examples": [
          {
            "target": "Aunque el proyecto es exigente, el equipo mantiene el entusiasmo.",
            "english": "Even though the project is demanding, the team keeps its enthusiasm."
          },
          {
            "target": "Pese a que dormí poco, me sentí despejado toda la mañana.",
            "english": "Despite having slept little, I felt clear-headed all morning."
          }
        ]
      },
      {
        "heading": "Aunque + Subjunctive = Hypothetical (\"Even if\")",
        "body": "When the obstacle is uncertain, future, or irrelevant to the outcome, \"aunque\" takes the subjunctive: \"Aunque llueva mañana, saldremos igual\" (Even if it rains tomorrow, we will go out anyway).",
        "examples": [
          {
            "target": "Aunque cueste más tiempo, prefiero hacerlo con precisión.",
            "english": "Even if it takes more time, I prefer to do it accurately."
          },
          {
            "target": "No cambiaré de opinión aunque insistan diez veces.",
            "english": "I will not change my mind even if they insist ten times."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Choose the mood for a hypothetical future obstacle: \"Iremos a la montaña aunque ___ frío.\"",
        "options": [
          "haga",
          "hace",
          "hizo",
          "hacía"
        ],
        "correctIndex": 0,
        "explanation": "Future/hypothetical \"even if\" triggers present subjunctive: hacer → haga."
      },
      {
        "type": "cloze",
        "sentence": "___ a que el tráfico era intenso, llegamos puntuales.",
        "translation": "Complete the formal concessive connector meaning \"despite the fact that\":",
        "answer": "Pese",
        "hint": "___ a que (4 letters)",
        "explanation": "\"Pese a que\" = \"a pesar de que\" (despite the fact that)."
      },
      {
        "type": "choice",
        "prompt": "Which sentence describes a KNOWN present fact?",
        "options": [
          "Aunque está cansada, termina su informe.",
          "Aunque esté cansada, terminará su informe.",
          "Aunque estuviera cansada, lo terminaría.",
          "Aunque llegue tarde, cenaremos."
        ],
        "correctIndex": 0,
        "explanation": "Indicative \"está\" states as a fact that she is tired right now."
      },
      {
        "type": "build",
        "english": "Even if it costs more, it is worth it.",
        "tokens": [
          "Aunque",
          "cueste",
          "más,",
          "vale",
          "la",
          "pena"
        ],
        "answer": "Aunque cueste más, vale la pena",
        "explanation": "\"Aunque + subjunctive (cueste)\" expresses \"even if\"."
      }
    ]
  },
  {
    "id": "es-b2-06",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Conditional Connectors — Siempre Que & A Menos Que",
    "subtitle": "Setting precise conditions, exceptions, and prerequisites",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Always-Subjunctive Conditional Triggers (ESCAPA)",
        "body": "\"A menos que\" (unless), \"con tal de que\" (provided that), \"siempre y cuando\" (as long as), \"antes de que\" (before), and \"para que\" (so that) ALWAYS require the subjunctive.",
        "examples": [
          {
            "target": "Aceptaremos la propuesta siempre y cuando se respete el calendario.",
            "english": "We will accept the proposal as long as the schedule is respected."
          },
          {
            "target": "No firmes el contrato a menos que entiendas cada cláusula.",
            "english": "Do not sign the contract unless you understand every clause."
          }
        ]
      },
      {
        "heading": "En Caso De Que & Sin Que",
        "body": "Use \"en caso de que\" (in case) to plan for contingencies and \"sin que\" (without someone doing X) when two different subjects are involved.",
        "examples": [
          {
            "target": "Guarda una copia de respaldo en caso de que falle la red.",
            "english": "Keep a backup copy in case the network fails."
          },
          {
            "target": "Salió de la sala sin que nadie se diera cuenta.",
            "english": "She left the room without anyone noticing."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Complete: \"Te presto el coche con tal de que lo ___ antes de las ocho.\"",
        "options": [
          "devuelvas",
          "devuelves",
          "devolviste",
          "devolverás"
        ],
        "correctIndex": 0,
        "explanation": "\"Con tal de que\" (provided that) always takes the subjunctive: devuelvas."
      },
      {
        "type": "cloze",
        "sentence": "Saldremos a las siete, a ___ que llueva fuerte.",
        "translation": "Complete the connector meaning \"unless\":",
        "answer": "menos",
        "hint": "a ___ que",
        "explanation": "\"A menos que\" = unless (always followed by subjunctive)."
      },
      {
        "type": "choice",
        "prompt": "Complete: \"Lleva efectivo en caso de que no ___ tarjeta.\"",
        "options": [
          "acepten",
          "aceptan",
          "aceptarán",
          "aceptaron"
        ],
        "correctIndex": 0,
        "explanation": "\"En caso de que\" always requires the subjunctive: acepten."
      },
      {
        "type": "build",
        "english": "I will go provided that you come too.",
        "tokens": [
          "Iré",
          "siempre",
          "y",
          "cuando",
          "vengas",
          "tú",
          "también"
        ],
        "answer": "Iré siempre y cuando vengas tú también",
        "explanation": "\"Siempre y cuando\" (provided that / as long as) triggers the subjunctive \"vengas\"."
      }
    ]
  },
  {
    "id": "es-b2-07",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Pluperfect Subjunctive & Past Counterfactuals",
    "subtitle": "Si hubiera sabido... habría hecho — reflecting on \"what if\"",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Past Counterfactual Formula",
        "body": "To talk about unreal past scenarios (\"If I had known, I would have...\"), pair \"si + hubiera/hubiese + participle\" with \"habría + participle\" (conditional perfect).",
        "examples": [
          {
            "target": "Si hubiera sabido que venías, habría preparado tu plato favorito.",
            "english": "If I had known you were coming, I would have made your favorite dish."
          },
          {
            "target": "Si hubiéramos salido antes, no habríamos perdido el vuelo.",
            "english": "If we had left earlier, we would not have missed the flight."
          }
        ]
      },
      {
        "heading": "Expressing Regret with Ojalá Hubiera...",
        "body": "\"Ojalá hubiera + participle\" means \"I wish I had...\" — a staple of natural B2 conversation.",
        "examples": [
          {
            "target": "Ojalá hubiera empezado a practicar conversación hace cinco años.",
            "english": "I wish I had started practicing conversation five years ago."
          },
          {
            "target": "Habría sido más prudente consultar los datos primero.",
            "english": "It would have been wiser to check the data first."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Complete: \"Si ___ la verdad antes, habríamos actuado distinto.\"",
        "options": [
          "hubiéramos sabido",
          "sabíamos",
          "supimos",
          "habríamos sabido"
        ],
        "correctIndex": 0,
        "explanation": "Never put \"habría\" inside the \"si\" clause; use pluperfect subjunctive \"hubiéramos sabido\"."
      },
      {
        "type": "cloze",
        "sentence": "Si me hubieras llamado, te ___ ayudado sin dudarlo.",
        "translation": "Complete the result clause with the conditional perfect of \"haber\" (yo):",
        "answer": "habría",
        "hint": "yo form of conditional haber",
        "explanation": "\"Te habría ayudado\" = \"I would have helped you\"."
      },
      {
        "type": "choice",
        "prompt": "How do you say \"I wish we had booked earlier\"?",
        "options": [
          "Ojalá hubiéramos reservado antes.",
          "Ojalá reservamos antes.",
          "Ojalá habríamos reservado antes.",
          "Ojalá reservaremos antes."
        ],
        "correctIndex": 0,
        "explanation": "\"Ojalá + pluperfect subjunctive\" expresses regret about a past event."
      },
      {
        "type": "build",
        "english": "If I had had time, I would have gone.",
        "tokens": [
          "Si",
          "hubiera",
          "tenido",
          "tiempo,",
          "habría",
          "ido"
        ],
        "answer": "Si hubiera tenido tiempo, habría ido",
        "explanation": "Classic 3rd conditional: Si + hubiera tenido ..., habría ido."
      }
    ]
  },
  {
    "id": "es-b2-08",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "High-Frequency Collocations & Idiomatic Expressions",
    "subtitle": "Natural verb-noun pairings that separate B2 from textbook Spanish",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Must-Know Collocations",
        "body": "Fluent speakers rely on fixed pairings: \"tomar una decisión\" (make a decision), \"prestar atención\" (pay attention), \"tener en cuenta\" (take into account), \"dar por hecho\" (take for granted), and \"poner en marcha\" (launch/put into action).",
        "examples": [
          {
            "target": "Debemos tener en cuenta todos los factores antes de decidir.",
            "english": "We must take all factors into account before deciding."
          },
          {
            "target": "El hospital puso en marcha un nuevo protocolo de diagnóstico.",
            "english": "The hospital launched a new diagnostic protocol."
          }
        ]
      },
      {
        "heading": "Conversational Idioms",
        "body": "Recognize and use \"dar en el clavo\" (hit the nail on the head), \"no tener ni idea\" (have no clue), \"estar al tanto\" (be up to date), and \"a fin de cuentas\" (after all).",
        "examples": [
          {
            "target": "Con esa observación diste en el clavo.",
            "english": "With that observation you hit the nail on the head."
          },
          {
            "target": "A fin de cuentas, la constancia importa más que la perfección.",
            "english": "After all, consistency matters more than perfection."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Which verb pairs naturally with \"en cuenta\" (\"take into account\")?",
        "options": [
          "tener",
          "hacer",
          "tomar",
          "dar"
        ],
        "correctIndex": 0,
        "explanation": "\"Tener en cuenta\" is the fixed collocation for \"to take into account\"."
      },
      {
        "type": "cloze",
        "sentence": "No podemos dar por ___ que el clima se mantendrá estable.",
        "translation": "Complete the idiom meaning \"to take for granted\":",
        "answer": "hecho",
        "hint": "dar por ___ (done/fact)",
        "explanation": "\"Dar por hecho\" = to take for granted / assume as certain."
      },
      {
        "type": "choice",
        "prompt": "What does \"estar al tanto\" mean?",
        "options": [
          "to be up to date / informed",
          "to be exhausted",
          "to be in a hurry",
          "to be mistaken"
        ],
        "correctIndex": 0,
        "explanation": "\"Mantener al tanto\" = keep informed; \"estar al tanto\" = be up to date."
      },
      {
        "type": "build",
        "english": "We launched the new plan yesterday.",
        "tokens": [
          "Pusimos",
          "en",
          "marcha",
          "el",
          "nuevo",
          "plan",
          "ayer"
        ],
        "answer": "Pusimos en marcha el nuevo plan ayer",
        "explanation": "\"Poner en marcha\" = to launch / set in motion."
      }
    ]
  },
  {
    "id": "es-b2-09",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Formal vs. Informal Register & Professional Writing",
    "subtitle": "Crafting crisp emails, requests, and formal correspondence",
    "durationMin": 6,
    "concepts": [
      {
        "heading": "Opening & Closing Professional Emails",
        "body": "In formal Spanish, open with \"Estimado/a...\" and close with \"Atentamente\" or \"Un cordial saludo\". Use \"Le escribo con el fin de...\" (I am writing in order to...) and \"Quedo a su disposición\" (I remain at your disposal).",
        "examples": [
          {
            "target": "Estimada doctora Morales: le escribo con el fin de confirmar la fecha.",
            "english": "Dear Dr. Morales: I am writing in order to confirm the date."
          },
          {
            "target": "Agradezco de antemano su pronta respuesta. Un cordial saludo.",
            "english": "Thank you in advance for your prompt reply. Kind regards."
          }
        ]
      },
      {
        "heading": "Upgrading Casual Verbs to Formal Equivalents",
        "body": "Compare casual vs. formal: \"pedir\" → \"solicitar\", \"dar\" → \"proporcionar / facilitar\", \"ver\" → \"comprobar\", \"empezar\" → \"iniciar\", \"mandar\" → \"remitir / adjuntar\".",
        "examples": [
          {
            "target": "Adjunto el informe actualizado para su revisión.",
            "english": "I am attaching the updated report for your review."
          },
          {
            "target": "Le agradecería que nos facilitara la documentación restante.",
            "english": "I would appreciate it if you could provide us with the remaining documentation."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Which verb is the most natural formal equivalent of \"mandar un archivo\"?",
        "options": [
          "adjuntar",
          "agarrar",
          "echar",
          "tirar"
        ],
        "correctIndex": 0,
        "explanation": "\"Adjuntar\" means \"to attach\" (a file/document) in emails."
      },
      {
        "type": "cloze",
        "sentence": "Agradezco de ___ su colaboración.",
        "translation": "Complete the formal phrase \"Thank you in advance\":",
        "answer": "antemano",
        "hint": "de ___ (beforehand)",
        "explanation": "\"De antemano\" = in advance / beforehand."
      },
      {
        "type": "choice",
        "prompt": "Which closing fits a professional email best?",
        "options": [
          "Quedo a su disposición. Un cordial saludo.",
          "Bueno, ahí nos vemos.",
          "Chao, cuídate mucho.",
          "Hablamos luego, vale."
        ],
        "correctIndex": 0,
        "explanation": "\"Quedo a su disposición\" + \"Un cordial saludo\" is crisp, polite, and universal."
      },
      {
        "type": "build",
        "english": "I am attaching the document for your review.",
        "tokens": [
          "Adjunto",
          "el",
          "documento",
          "para",
          "su",
          "revisión"
        ],
        "answer": "Adjunto el documento para su revisión",
        "explanation": "Concise, idiomatic business Spanish."
      }
    ]
  },
  {
    "id": "es-b2-10",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Healthcare, Science & Technology Discussions",
    "subtitle": "Evidence, diagnostics, innovation, and explaining complex topics clearly",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Medical & Scientific Vocabulary",
        "body": "Key precision terms: \"hallazgo\" (finding), \"muestra\" (sample), \"ensayo clínico\" (clinical trial), \"tratamiento\" (treatment), \"prevención\" (prevention), and \"descartar\" (to rule out).",
        "examples": [
          {
            "target": "Las pruebas de imagen permitieron descartar cualquier complicación grave.",
            "english": "The imaging tests made it possible to rule out any serious complication."
          },
          {
            "target": "El estudio analiza una muestra amplia de pacientes adultos.",
            "english": "The study analyzes a broad sample of adult patients."
          }
        ]
      },
      {
        "heading": "Discussing Technology & AI Nuancedly",
        "body": "Use \"herramienta\" (tool), \"automatizar\" (to automate), \"sesgo\" (bias), \"privacidad\" (privacy), and \"rendimiento\" (performance) to weigh benefits and trade-offs.",
        "examples": [
          {
            "target": "La inteligencia artificial agiliza el análisis, pero requiere supervisión humana.",
            "english": "Artificial intelligence speeds up analysis, but requires human oversight."
          },
          {
            "target": "Debemos proteger la privacidad de los datos sin frenar la innovación.",
            "english": "We must protect data privacy without slowing down innovation."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "In medicine, what does \"descartar un diagnóstico\" mean?",
        "options": [
          "to rule out a diagnosis",
          "to confirm a diagnosis",
          "to prescribe medication",
          "to delay a test"
        ],
        "correctIndex": 0,
        "explanation": "\"Descartar\" means to rule out or discard a possibility."
      },
      {
        "type": "cloze",
        "sentence": "El ___ principal del estudio sorprendió a los investigadores.",
        "translation": "Fill in the Spanish noun for a clinical/scientific \"finding\":",
        "answer": "hallazgo",
        "hint": "From hallar (to find)",
        "explanation": "\"Hallazgo\" = finding / discovery (very common in radiology & research)."
      },
      {
        "type": "choice",
        "prompt": "What does \"sesgo\" mean in data and research?",
        "options": [
          "bias",
          "speed",
          "sample",
          "accuracy"
        ],
        "correctIndex": 0,
        "explanation": "\"Sesgo\" = bias (e.g., sesgo de selección = selection bias)."
      },
      {
        "type": "build",
        "english": "The tool speeds up the analysis.",
        "tokens": [
          "La",
          "herramienta",
          "agiliza",
          "el",
          "análisis"
        ],
        "answer": "La herramienta agiliza el análisis",
        "explanation": "\"Agilizar\" = to speed up / streamline."
      }
    ]
  },
  {
    "id": "es-b2-11",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Debating Pros & Cons — Discourse Markers & Persuasion",
    "subtitle": "Por un lado... por otro, no obstante, en cambio & en definitiva",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Balancing Both Sides of an Argument",
        "body": "Structure clear arguments with \"por un lado... por otro lado\" (on one hand... on the other), \"en cambio\" (whereas / on the other hand), and \"no obstante\" (nevertheless).",
        "examples": [
          {
            "target": "Por un lado reduce costos; por otro lado exige una inversión inicial alta.",
            "english": "On one hand it lowers costs; on the other it requires a high upfront investment."
          },
          {
            "target": "El plan es ambicioso; no obstante, resulta viable si se divide en fases.",
            "english": "The plan is ambitious; nevertheless, it is viable if divided into phases."
          }
        ]
      },
      {
        "heading": "Summarizing & Concluding Persuasively",
        "body": "Land your conclusion cleanly with \"en definitiva\" (ultimately / all in all), \"en resumidas cuentas\" (in short), and \"cabe destacar que\" (it is worth highlighting that).",
        "examples": [
          {
            "target": "Cabe destacar que la calidad mejoró desde el primer trimestre.",
            "english": "It is worth highlighting that quality improved from the first quarter."
          },
          {
            "target": "En definitiva, invertir en prevención ahorra tiempo y recursos.",
            "english": "Ultimately, investing in prevention saves time and resources."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Which connector means \"nevertheless / however\"?",
        "options": [
          "no obstante",
          "en definitiva",
          "por ejemplo",
          "además"
        ],
        "correctIndex": 0,
        "explanation": "\"No obstante\" is a crisp B2 synonym for \"sin embargo\"."
      },
      {
        "type": "cloze",
        "sentence": "___ destacar que todos los indicadores subieron este mes.",
        "translation": "Complete the phrase \"It is worth highlighting that\":",
        "answer": "Cabe",
        "hint": "From caber (3rd sg.)",
        "explanation": "\"Cabe destacar que\" / \"Cabe señalar que\" are hallmark B2 discourse openers."
      },
      {
        "type": "choice",
        "prompt": "Which phrase smoothly introduces a final summary?",
        "options": [
          "En definitiva",
          "A menos que",
          "En cambio",
          "Sin que"
        ],
        "correctIndex": 0,
        "explanation": "\"En definitiva\" = ultimately / in short / all in all."
      },
      {
        "type": "build",
        "english": "On one hand it is fast; nevertheless, it is expensive.",
        "tokens": [
          "Por",
          "un",
          "lado",
          "es",
          "rápido;",
          "no",
          "obstante,",
          "es",
          "caro"
        ],
        "answer": "Por un lado es rápido; no obstante, es caro",
        "explanation": "Pairs contrast and concession cleanly."
      }
    ]
  },
  {
    "id": "es-b2-12",
    "unit": "Unit 4 · B2 Upper-Intermediate",
    "level": "B2",
    "title": "Verbs of Change — Ponerse, Volverse, Hacerse & Quedarse",
    "subtitle": "Choosing the exact Spanish verb for \"to become\"",
    "durationMin": 7,
    "concepts": [
      {
        "heading": "Ponerse (Temporary Mood/State) vs. Volverse (Lasting Trait)",
        "body": "English uses \"become/get\" for everything; Spanish specifies the kind of change. Use \"ponerse\" for sudden, temporary states (\"se puso nervioso\"), and \"volverse\" for lasting personality/character shifts (\"se volvió más paciente\").",
        "examples": [
          {
            "target": "Al escuchar la noticia, se puso muy contento.",
            "english": "Upon hearing the news, he became very happy."
          },
          {
            "target": "Con los años se ha vuelto mucho más prudente.",
            "english": "Over the years he has become much more cautious."
          }
        ]
      },
      {
        "heading": "Hacerse (Voluntary/Effort) vs. Quedarse (Resulting State)",
        "body": "Use \"hacerse\" for professions, beliefs, or gradual effort (\"se hizo médico\"), and \"quedarse\" for a resulting state after an event (\"se quedó sorprendido\", \"se quedó sin batería\").",
        "examples": [
          {
            "target": "Después de años de estudio se hizo especialista en imagenología.",
            "english": "After years of study she became an imaging specialist."
          },
          {
            "target": "Nos quedamos impresionados con la claridad de la exposición.",
            "english": "We were left impressed by the clarity of the presentation."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "prompt": "Choose the right verb of change: \"Se ___ muy nervioso antes de subir al escenario.\"",
        "options": [
          "puso",
          "hizo",
          "volvió",
          "quedó"
        ],
        "correctIndex": 0,
        "explanation": "\"Ponerse\" expresses sudden, temporary emotional or physical changes."
      },
      {
        "type": "cloze",
        "sentence": "Al ver la sorpresa, ella se ___ sin palabras.",
        "translation": "Complete with the preterite of \"quedarse\" (ella):",
        "answer": "quedó",
        "hint": "Resulting state after an event",
        "explanation": "\"Quedarse sin palabras\" = to be left speechless."
      },
      {
        "type": "choice",
        "prompt": "Which verb fits voluntary effort or profession: \"Se ___ socio del club\"?",
        "options": [
          "hizo",
          "puso",
          "quedó",
          "llegó"
        ],
        "correctIndex": 0,
        "explanation": "\"Hacerse\" is used for voluntary changes of role, membership, or profession."
      },
      {
        "type": "build",
        "english": "With time he became more patient.",
        "tokens": [
          "Con",
          "el",
          "tiempo",
          "se",
          "volvió",
          "más",
          "paciente"
        ],
        "answer": "Con el tiempo se volvió más paciente",
        "explanation": "\"Volverse\" captures lasting shifts in temperament or attitude."
      }
    ]
  }
];
