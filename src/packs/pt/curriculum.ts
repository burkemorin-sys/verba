import { Lesson } from '../../types';
import { ptCurriculumA1Extra, ptCurriculumA2 } from './curriculumA1A2Extra';
import { ptCurriculumB1, ptCurriculumB2 } from './curriculumB1B2Extra';
import { ptCurriculumC1, ptCurriculumC2 } from './curriculumC1C2Extra';

const ptCurriculumCoreA1: Lesson[] = [
  {
    id: 'pt-l1',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Greetings, Courtesy & Nasal Sounds',
    subtitle: 'Sound warm and natural from your first bom dia',
    durationMin: 6,
    concepts: [
      {
        heading: 'Core Lusophone Greetings',
        body: 'Portuguese greetings shift by time of day. In Brazil, "Tudo bem?" (All good?) is almost universal right after "Oi!" or "Olá!".',
        tip: 'Male speakers say "obrigado"; female speakers say "obrigada". Both mean "thank you".',
        examples: [
          { target: 'Bom dia! Tudo bem?', english: 'Good morning! All good?' },
          { target: 'Boa tarde! Como vai você?', english: 'Good afternoon! How are you?' },
          { target: 'Boa noite! Muito obrigado.', english: 'Good evening / night! Thank you very much.' },
          { target: 'Por favor / Com licença.', english: 'Please / Excuse me.' }
        ]
      },
      {
        heading: 'The Signature Nasal -ão',
        body: 'The tilde (~) signals nasal airflow through nose and mouth together. Avoid closing into a hard English "n" sound.',
        examples: [
          { target: 'Não, obrigado.', english: 'No, thank you.' },
          { target: 'Um pão de queijo, por favor.', english: 'A cheese bread, please.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which greeting is standard in the afternoon?',
        options: ['Bom dia', 'Boa tarde', 'Boa noite', 'Até logo'],
        correctIndex: 1,
        explanation: 'Boa tarde is used from noon until sunset.'
      },
      {
        type: 'cloze',
        sentence: 'Bom dia! Tudo ___?',
        translation: 'Good morning! All good?',
        answer: 'bem',
        hint: 'good / well',
        explanation: 'Tudo bem? is the classic Portuguese check-in.'
      },
      {
        type: 'build',
        english: 'Good morning, thank you very much!',
        tokens: ['Bom', 'dia,', 'muito', 'obrigado!'],
        answer: 'Bom dia, muito obrigado!',
        explanation: 'Muito obrigado literally means "much obliged".'
      },
      {
        type: 'choice',
        prompt: 'How do you politely say "Excuse me" when passing someone or starting a question?',
        options: ['De nada', 'Com licença', 'Tudo ótimo', 'Até amanhã'],
        correctIndex: 1,
        explanation: 'Com licença means "excuse me / with your permission".'
      }
    ]
  },
  {
    id: 'pt-l2',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Ser, Estar & Ficar',
    subtitle: 'The three pillars of "to be" in Portuguese',
    durationMin: 7,
    concepts: [
      {
        heading: 'Ser vs. Estar',
        body: 'Use ser for identity, nationality, profession, material, and time. Use estar for temporary states, moods, weather, and where movable things are right now.',
        examples: [
          { target: 'Eu sou médico e brasileiro.', english: 'I am a doctor and Brazilian.' },
          { target: 'Hoje estou muito feliz.', english: 'Today I am very happy.' },
          { target: 'Está muito calor hoje.', english: 'It is very hot today.' }
        ]
      },
      {
        heading: 'Ficar: Fixed Location & Becoming',
        body: 'Unlike Spanish, Portuguese uses ficar for permanent geographic locations ("Where is the museum?") and for changes of state ("I got happy").',
        tip: 'Memorize "Onde fica...?" — you will use it every day when traveling in Brazil or Portugal.',
        examples: [
          { target: 'Onde fica a estação de metrô?', english: 'Where is the subway station?' },
          { target: 'O hotel fica perto da praia.', english: 'The hotel is located near the beach.' },
          { target: 'Fiquei muito contente com a notícia.', english: 'I became very happy with the news.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the right verb: "Where is the museum?"',
        options: ['Onde está o museu?', 'Onde fica o museu?', 'Onde tem o museu?', 'Onde vai o museu?'],
        correctIndex: 1,
        explanation: 'Fixed landmarks and buildings use ficar: Onde fica o museu?'
      },
      {
        type: 'cloze',
        sentence: 'Eu ___ cansado hoje, mas amanhã vou descansar.',
        translation: 'I am tired today, but tomorrow I will rest.',
        answer: 'estou',
        hint: 'temporary state (estar)',
        explanation: 'Temporary physical states use estar (eu estou).'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Minha amiga ___ arquiteta em Lisboa."',
        options: ['está', 'é', 'fica', 'tem'],
        correctIndex: 1,
        explanation: 'Professions always take ser (é).'
      },
      {
        type: 'build',
        english: 'The hotel is near the beach.',
        tokens: ['O', 'hotel', 'fica', 'perto', 'da', 'praia.'],
        answer: 'O hotel fica perto da praia.',
        explanation: 'Fica + perto da praia expresses permanent location.'
      }
    ]
  },
  {
    id: 'pt-l3',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Mandatory Contractions',
    subtitle: 'Why you never say "em o" or "de a" in Portuguese',
    durationMin: 7,
    concepts: [
      {
        heading: 'Preposition + Definite Article',
        body: 'In Portuguese, the prepositions em, de, a, and por ALWAYS fuse with the definite articles o, a, os, as.',
        tip: 'em + o/a = no/na · de + o/a = do/da · a + o/a = ao/à · por + o/a = pelo/pela.',
        examples: [
          { target: 'Moro na cidade do Porto.', english: 'I live in the city of Porto.' },
          { target: 'Vamos ao restaurante perto do mar.', english: 'We are going to the restaurant near the sea.' },
          { target: 'Caminhamos pela praia ao pôr do sol.', english: 'We walk along the beach at sunset.' }
        ]
      },
      {
        heading: 'Contractions with Indefinite Articles',
        body: 'In everyday speech and writing, em + um/uma frequently contracts to num/numa ("in a").',
        examples: [
          { target: 'Trabalho num escritório no centro.', english: 'I work in an office downtown.' },
          { target: 'Ficamos numa pousada tranquila.', english: 'We stayed in a quiet guesthouse.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What is em + a?',
        options: ['da', 'na', 'pela', 'à'],
        correctIndex: 1,
        explanation: 'em + a = na.'
      },
      {
        type: 'cloze',
        sentence: 'O café ___ Brasil é famoso no mundo inteiro.',
        translation: 'Brazil\'s coffee is famous around the whole world.',
        answer: 'do',
        hint: 'de + o',
        explanation: 'Brasil takes masculine article o, so de + o = do.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Obrigado ___ sua ajuda!"',
        options: ['no', 'do', 'pela', 'ao'],
        correctIndex: 2,
        explanation: 'Obrigado por + a ajuda → pela ajuda.'
      },
      {
        type: 'build',
        english: 'We are going to the park.',
        tokens: ['Nós', 'vamos', 'ao', 'parque.'],
        answer: 'Nós vamos ao parque.',
        explanation: 'Ir a + o parque contracts to ao parque.'
      }
    ]
  },
  {
    id: 'pt-l4',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Regular -AR, -ER & -IR Verbs',
    subtitle: 'Unlocking hundreds of everyday actions in the present tense',
    durationMin: 8,
    concepts: [
      {
        heading: 'Present Tense Patterns',
        body: 'Drop -ar, -er, or -ir and add personal endings. In Brazil, você takes the 3rd-person singular form (-a / -e), making conjugation remarkably streamlined.',
        examples: [
          { target: 'Eu falo português e você fala inglês.', english: 'I speak Portuguese and you speak English.' },
          { target: 'Nós comemos juntos todos os dias.', english: 'We eat together every day.' },
          { target: 'Eles abrem a padaria às seis.', english: 'They open the bakery at six.' }
        ]
      },
      {
        heading: 'Gostar de + Noun or Verb',
        body: 'Unlike English "like" or Spanish "gustar", Portuguese gostar is a regular -ar verb whose subject is the person who likes, always followed by de.',
        examples: [
          { target: 'Eu gosto de música brasileira.', english: 'I like Brazilian music.' },
          { target: 'Você gosta de viajar de trem?', english: 'Do you like traveling by train?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Nós ___ português todas as manhãs.',
        translation: 'We study Portuguese every morning.',
        answer: 'estudamos',
        hint: 'estudar (nós)',
        explanation: 'Regular -ar verbs end in -amos for nós.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "She eats bread"?',
        options: ['Ela como pão.', 'Ela come pão.', 'Ela comem pão.', 'Ela coma pão.'],
        correctIndex: 1,
        explanation: 'Comer in 3rd-person singular is come.'
      },
      {
        type: 'cloze',
        sentence: 'Eu gosto ___ caminhar no parque.',
        translation: 'I like to walk in the park.',
        answer: 'de',
        hint: 'required preposition after gostar',
        explanation: 'Gostar always requires the preposition de.'
      },
      {
        type: 'build',
        english: 'They live near the sea.',
        tokens: ['Eles', 'moram', 'perto', 'do', 'mar.'],
        answer: 'Eles moram perto do mar.',
        explanation: 'Morar for eles is moram.'
      }
    ]
  }
];

export const portugueseCurriculum: Lesson[] = [
  ...ptCurriculumCoreA1,
  ...ptCurriculumA1Extra,
  ...ptCurriculumA2,
  ...ptCurriculumB1,
  ...ptCurriculumB2,
  ...ptCurriculumC1,
  ...ptCurriculumC2
];
