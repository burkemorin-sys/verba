import { LanguagePack, StoryToken } from '../../types';

const PT_LEX: Record<string, { lemma: string; pos: string; en: string; note?: string }> = {
  'bom': { lemma: 'bom', pos: 'adj.', en: 'good (masc.)' },
  'dia': { lemma: 'dia', pos: 'n. (m.)', en: 'day' },
  'eu': { lemma: 'eu', pos: 'pron.', en: 'I' },
  'moro': { lemma: 'morar', pos: 'v.', en: 'I live / reside' },
  'perto': { lemma: 'perto', pos: 'adv.', en: 'near' },
  'da': { lemma: 'de + a', pos: 'contr.', en: 'of the / from the (fem.)' },
  'do': { lemma: 'de + o', pos: 'contr.', en: 'of the / from the (masc.)' },
  'praia': { lemma: 'praia', pos: 'n. (f.)', en: 'beach' },
  'e': { lemma: 'e', pos: 'conj.', en: 'and' },
  'gosto': { lemma: 'gostar', pos: 'v.', en: 'I like (always + de)' },
  'de': { lemma: 'de', pos: 'prep.', en: 'of / from' },
  'caminhar': { lemma: 'caminhar', pos: 'v.', en: 'to walk' },
  'cedo': { lemma: 'cedo', pos: 'adv.', en: 'early' },
  'depois': { lemma: 'depois', pos: 'adv.', en: 'afterward' },
  'paro': { lemma: 'parar', pos: 'v.', en: 'I stop' },
  'na': { lemma: 'em + a', pos: 'contr.', en: 'in the / at the (fem.)' },
  'no': { lemma: 'em + o', pos: 'contr.', en: 'in the / at the (masc.)' },
  'padaria': { lemma: 'padaria', pos: 'n. (f.)', en: 'bakery' },
  'para': { lemma: 'para', pos: 'prep.', en: 'for / in order to' },
  'tomar': { lemma: 'tomar', pos: 'v.', en: 'to drink / have' },
  'um': { lemma: 'um', pos: 'art.', en: 'a / an (masc.)' },
  'uma': { lemma: 'uma', pos: 'art.', en: 'a / an (fem.)' },
  'cafezinho': { lemma: 'café', pos: 'n. (m.)', en: 'small espresso coffee (BR)' },
  'pão': { lemma: 'pão', pos: 'n. (m.)', en: 'bread' },
  'queijo': { lemma: 'queijo', pos: 'n. (m.)', en: 'cheese' },
  'o': { lemma: 'o', pos: 'art.', en: 'the (masc.)' },
  'a': { lemma: 'a', pos: 'art.', en: 'the (fem.) / to' },
  'mar': { lemma: 'mar', pos: 'n. (m.)', en: 'sea' },
  'está': { lemma: 'estar', pos: 'v.', en: 'is (state/location)' },
  'calmo': { lemma: 'calmo', pos: 'adj.', en: 'calm' },
  'hoje': { lemma: 'hoje', pos: 'adv.', en: 'today' },
  'sol': { lemma: 'sol', pos: 'n. (m.)', en: 'sun' },
  'brilha': { lemma: 'brilhar', pos: 'v.', en: 'shines' },
  'com': { lemma: 'com', pos: 'prep.', en: 'with' },
  'os': { lemma: 'o', pos: 'art.', en: 'the (masc. pl.)' },
  'meus': { lemma: 'meu', pos: 'poss.', en: 'my (masc. pl.)' },
  'amigos': { lemma: 'amigo', pos: 'n. (m.)', en: 'friends' },
  'falamos': { lemma: 'falar', pos: 'v.', en: 'we speak / talk' },
  'sobre': { lemma: 'sobre', pos: 'prep.', en: 'about' },
  'música': { lemma: 'música', pos: 'n. (f.)', en: 'music' },
  'viagens': { lemma: 'viagem', pos: 'n. (f.)', en: 'trips / travels' },
  'português': { lemma: 'português', pos: 'n. (m.)', en: 'Portuguese' },
  'é': { lemma: 'ser', pos: 'v.', en: 'is (essence)' },
  'muito': { lemma: 'muito', pos: 'adv.', en: 'very / much' },
  'bonita': { lemma: 'bonito', pos: 'adj.', en: 'beautiful (fem.)' },
  'língua': { lemma: 'língua', pos: 'n. (f.)', en: 'language' }
};

function tokPt(text: string): StoryToken[] {
  const parts = text.match(/[A-Za-zÁÂÃÀÇÉÊÍÓÔÕÚáâãàçéêíóôõú]+|[^A-Za-zÁÂÃÀÇÉÊÍÓÔÕÚáâãàçéêíóôõú\s]+/g) || [];
  return parts.map((p) => {
    if (!/^[A-Za-zÁÂÃÀÇÉÊÍÓÔÕÚáâãàçéêíóôõú]+$/.test(p)) return { text: p, punct: true };
    const e = PT_LEX[p.toLowerCase()];
    return e ? { text: p, ...e } : { text: p, lemma: p.toLowerCase(), pos: 'word', en: p };
  });
}

export const portuguesePack: LanguagePack = {
  meta: {
    id: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇧🇷',
    accentColor: '#2B9E6F',
    accentSoftDark: 'rgba(43, 158, 111, 0.16)',
    accentSoftLight: 'rgba(43, 158, 111, 0.11)',
    scriptType: 'latin',
    defaultDialect: 'pt-BR',
    dialects: [
      { id: 'pt-BR', label: 'Brazilian', shortLabel: 'Brazil', bcp47: 'pt-BR', voicePrefs: ['pt-BR'], note: 'Open vowels, você as default "you", gerunds (estou falando), and Brazilian vocabulary (trem, celular, suco).' },
      { id: 'pt-PT', label: 'European (Portugal)', shortLabel: 'Portugal', bcp47: 'pt-PT', voicePrefs: ['pt-PT'], note: 'Clipped unstressed vowels, tu among friends, estar a + infinitive (estou a falar), and Portugal vocabulary (comboio, telemóvel, sumo).' }
    ],
    specialChars: ['á', 'â', 'ã', 'à', 'ç', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú'],
    phonetics: [
      {
        symbol: 'ã · õ · ão',
        name: 'Nasal Vowels',
        guide: 'The tilde (~) sends air through both your nose and mouth at once. "ão" is the signature Portuguese ending—like "ow" hummed through the nose.',
        examples: [
          { word: 'pão / não', meaning: 'bread / no' },
          { word: 'coração', meaning: 'heart' },
          { word: 'manhã', meaning: 'morning' }
        ]
      },
      {
        symbol: 'lh · nh',
        name: 'Soft Palatals',
        guide: 'lh sounds like "lli" in "million"; nh sounds like Spanish ñ ("ny" in "canyon").',
        examples: [
          { word: 'trabalho', meaning: 'work' },
          { word: 'vinho', meaning: 'wine' }
        ]
      },
      {
        symbol: 'r / rr',
        name: 'Initial r & Double rr',
        guide: 'In Brazil, initial r and double rr sound like an English "h" (Rio = HEE-oo, carro = KAH-hoo). Between vowels, single r is a quick tap.',
        examples: [
          { word: 'carro / caro', meaning: 'car / expensive' },
          { word: 'Rio', meaning: 'river / Rio' }
        ]
      }
    ]
  },
  placement: [
    { id: 'pt-p1', level: 'A1', prompt: 'Pick the contraction for "em + a" (in the bakery):', options: ['da', 'na', 'no', 'ao'], correctIndex: 1, explanation: 'em + a contracts mandatorily to na ("na padaria").' },
    { id: 'pt-p2', level: 'A1', prompt: 'Complete: "Eu gosto ___ música brasileira."', options: ['a', 'de', 'em', 'por'], correctIndex: 1, explanation: 'Unlike Spanish gustar, Portuguese gostar ALWAYS pairs with de: "gosto de".' },
    { id: 'pt-p3', level: 'A1', prompt: 'Choose ser or estar: "Lisboa ___ em Portugal e ___ muito bonita."', options: ['fica / é', 'é / fica', 'está / está', 'sou / é'], correctIndex: 0, explanation: 'Ficar (or estar) expresses permanent location; ser (é) describes inherent beauty.' },
    { id: 'pt-p4', level: 'A2', prompt: 'How do you say "I am studying" in Brazil vs. Portugal?', options: ['Estou estudando (BR) / Estou a estudar (PT)', 'Sou estudando / Sou a estudar', 'Tenho estudando / Tenho a estudar', 'Vou estudando / Vou a estudar'], correctIndex: 0, explanation: 'Brazil uses estar + gerund (-ndo); Portugal uses estar a + infinitive.' },
    { id: 'pt-p5', level: 'A2', prompt: 'Complete the past: "Ontem nós ___ ao restaurante." (ir)', options: ['vamos', 'fomos', 'íamos', 'iremos'], correctIndex: 1, explanation: 'Preterite of ir for nós: fomos.' },
    { id: 'pt-p6', level: 'B1', prompt: 'Pick the subjunctive: "Espero que você ___ uma ótima viagem."', options: ['tem', 'tenha', 'terá', 'tinha'], correctIndex: 1, explanation: 'Espero que triggers present subjunctive: tenha.' }
  ],
  curriculum: [
    {
      id: 'pt-l1', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Essentials & Brazil vs. Portugal',
      subtitle: 'Warm greetings, obrigado/a, and dialect switches',
      durationMin: 6,
      concepts: [
        {
          heading: 'Tudo bem? & Gendered "Thank You"',
          body: 'Portuguese greetings are wonderfully warm: Bom dia, Boa tarde, Boa noite, Tudo bem? Men say "obrigado" and women say "obrigada".',
          examples: [
            { target: { 'pt-BR': 'Tudo bem? Quero um suco de laranja, por favor.', 'pt-PT': 'Tudo bem? Quero um sumo de laranja, por favor.' }, english: 'All good? I would like an orange juice, please.' },
            { target: { 'pt-BR': 'Estou aprendendo português.', 'pt-PT': 'Estou a aprender português.' }, english: 'I am learning Portuguese.' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'How do you say "Thank you" if you are male?', options: ['Obrigado', 'Obrigada', 'Por favor', 'De nada'], correctIndex: 0, explanation: 'Obrigado matches the speaker’s gender (m. obrigado, f. obrigada).' },
        { type: 'cloze', sentence: 'Eu gosto ___ café brasileiro.', translation: 'I like Brazilian coffee.', answer: 'de', explanation: 'Gostar always requires the preposition de.' }
      ]
    },
    {
      id: 'pt-l2', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Mandatory Contractions (do, da, no, na, ao)',
      subtitle: 'Prepositions fuse seamlessly with articles',
      durationMin: 7,
      concepts: [
        {
          heading: 'Never Say "de o" or "em a"!',
          body: 'Portuguese fuses prepositions and articles everywhere: de + o = do, de + a = da, em + o = no, em + a = na, a + o = ao, a + a = à.',
          examples: [
            { target: 'Trabalho no hospital e moro perto da praia.', english: 'I work at the hospital and live near the beach.' },
            { target: 'Vamos ao restaurante hoje à noite.', english: 'We are going to the restaurant tonight.' }
          ]
        }
      ],
      exercises: [
        { type: 'cloze', sentence: 'Ela mora ___ centro da cidade. (em + o)', translation: 'She lives in the city center.', answer: 'no', explanation: 'em + o = no.' },
        { type: 'cloze', sentence: 'O livro está em cima ___ mesa. (de + a)', translation: 'The book is on top of the table.', answer: 'da', explanation: 'de + a = da.' }
      ]
    },
    {
      id: 'pt-l3', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Ser, Estar & Ficar',
      subtitle: 'Adding "ficar" for permanent locations',
      durationMin: 7,
      concepts: [
        {
          heading: 'Three Ways to Say "To Be"',
          body: 'Just like Spanish, ser is for identity/origin and estar is for states/moods—plus Portuguese loves ficar for where buildings and places are located ("Onde fica o hotel?").',
          examples: [
            { target: 'Onde fica a estação?', english: 'Where is the station located?' },
            { target: 'Sou médico e hoje estou muito animado.', english: 'I am a doctor and today I am very excited.' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'How do you naturally ask "Where is the pharmacy?" in Portuguese?', options: ['Onde fica a farmácia?', 'Onde sou a farmácia?', 'Onde tenho a farmácia?', 'Onde faz a farmácia?'], correctIndex: 0, explanation: 'Ficar is the idiomatic verb for fixed locations.' }
      ]
    },
    {
      id: 'pt-l4', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'False Friends with Spanish',
      subtitle: 'Traps for Spanish learners switching to Portuguese',
      durationMin: 6,
      concepts: [
        {
          heading: 'Watch Out for These Classics',
          body: 'If you know Spanish, watch out: "exquisito" means WEIRD in Portuguese (not exquisite!), "acordar" means to wake up (not agree), "propina" means bribe in Brazil, and "sair" is to leave.',
          examples: [
            { target: 'Eu acordo às seis da manhã.', english: 'I wake up at six in the morning.' },
            { target: 'O almoço estava delicioso.', english: 'Lunch was delicious.' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'What does "acordar" mean in Portuguese?', options: ['To agree', 'To wake up', 'To remember', 'To run'], correctIndex: 1, explanation: 'Acordar = to wake up in Portuguese!' }
      ]
    }
  ],
  deck: [
    ['pt-1', 'A1', 'top-500', 'Bom dia! Tudo bem com você?', 'Tudo bem', 'Good morning! Is everything good with you?', 'Universal warm Portuguese greeting.', 'Greetings'],
    ['pt-2', 'A1', 'top-500', { 'pt-BR': 'Estou aprendendo português todos os dias.', 'pt-PT': 'Estou a aprender português todos os dias.' }, { 'pt-BR': 'aprendendo', 'pt-PT': 'a aprender' }, 'I am learning Portuguese every day.', 'Brazil uses gerund; Portugal uses a + infinitive.', 'Dialect'],
    ['pt-3', 'A1', 'top-500', 'Eu gosto muito de café com leite.', 'gosto muito de', 'I really like coffee with milk.', 'Gostar always takes de.', 'Gostar'],
    ['pt-4', 'A1', 'top-500', 'Onde fica o restaurante mais próximo?', 'fica', 'Where is the nearest restaurant?', 'Ficar expresses permanent location.', 'Ser/Estar/Ficar'],
    ['pt-5', 'A1', 'top-500', 'Moro perto da praia e trabalho no centro.', 'da', 'I live near the beach and work downtown.', 'de + a = da; em + o = no.', 'Contractions'],
    ['pt-6', 'A1', 'top-500', 'Quero um pão de queijo e um cafezinho, por favor.', 'pão de queijo', 'I would like a cheese bread and a small coffee, please.', 'Iconic Brazilian café order.', 'Café'],
    ['pt-7', 'A1', 'top-500', { 'pt-BR': 'Esqueci meu celular no carro.', 'pt-PT': 'Esqueci-me do meu telemóvel no carro.' }, { 'pt-BR': 'celular', 'pt-PT': 'telemóvel' }, 'I forgot my cell phone in the car.', 'BR celular vs PT telemóvel.', 'Dialect'],
    ['pt-8', 'A1', 'top-500', 'Pode falar um pouco mais devagar, por favor?', 'devagar', 'Could you speak a little more slowly, please?', 'Devagar = slowly.', 'Everyday'],
    ['pt-9', 'A1', 'top-500', 'A conta, por favor. Aceitam cartão?', 'cartão', 'The check, please. Do you accept card?', 'O cartão = card.', 'Restaurant'],
    ['pt-10', 'A1', 'top-500', 'Ontem fomos jantar com nossos amigos.', 'fomos', 'Yesterday we went to dinner with our friends.', 'Preterite of ir: fomos.', 'Past Tense'],
    ['pt-11', 'A1', 'top-500', 'Tenho dois cachorros muito simpáticos.', 'cachorros', 'I have two very friendly dogs.', 'Cachorro (BR) / cão (PT) = dog.', 'Family'],
    ['pt-12', 'A1', 'top-500', 'O mar está calmo e o sol brilha hoje.', 'está', 'The sea is calm and the sun is shining today.', 'Current condition takes estar.', 'Ser/Estar'],
    ['pt-13', 'A1', 'top-500', 'Eu acordo cedo mesmo nos fins de semana.', 'acordo', 'I wake up early even on weekends.', 'Acordar = to wake up.', 'Daily Routine'],
    ['pt-14', 'A1', 'top-500', 'Muito obrigado pela sua ajuda!', 'pela', 'Thank you very much for your help!', 'por + a = pela.', 'Contractions'],
    ['pt-15', 'A1', 'top-500', 'Vou viajar para Lisboa no mês que vem.', 'Vou viajar', 'I am going to travel to Lisbon next month.', 'Ir + infinitive (no "a" needed in Portuguese!).', 'Near Future'],
    ['pt-16', 'A1', 'top-500', 'Não entendi bem essa palavra.', 'entendi', 'I did not understand that word well.', 'Preterite of entender: entendi.', 'Everyday'],
    ['pt-17', 'A1', 'top-500', 'Que horas são agora?', 'Que horas', 'What time is it right now?', 'Standard way to ask the time.', 'Time'],
    ['pt-18', 'A1', 'top-500', 'A comida portuguesa é deliciosa.', 'é', 'Portuguese food is delicious.', 'General characteristic uses ser.', 'Ser/Estar'],
    ['pt-19', 'A1', 'top-500', 'Vamos ao mercado comprar frutas frescas.', 'ao', 'Let us go to the market to buy fresh fruit.', 'a + o = ao.', 'Contractions'],
    ['pt-20', 'A1', 'top-500', 'Espero que você tenha um ótimo dia.', 'tenha', 'I hope you have a great day.', 'Subjunctive after esperar que.', 'Subjunctive']
  ].map(([id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag]) => ({
    id: id as string, level: level as 'A1', freqBand: freqBand as 'top-500', sentence, clozeTarget, translation: translation as string, literalNote, grammarTag: grammarTag as string
  })),
  stories: [
    {
      id: 'pt-st-1', level: 'A1', title: 'Manhã na padaria', subtitle: 'A morning walk by the beach and a fresh pão de queijo', category: 'Everyday Life', readingMin: 2,
      sentences: [
        { id: 'p1', text: 'Bom dia! Eu moro perto da praia e gosto de caminhar cedo.', english: 'Good morning! I live near the beach and like to walk early.', tokens: tokPt('Bom dia! Eu moro perto da praia e gosto de caminhar cedo.') },
        { id: 'p2', text: 'O mar está calmo hoje e o sol brilha.', english: 'The sea is calm today and the sun is shining.', tokens: tokPt('O mar está calmo hoje e o sol brilha.') },
        { id: 'p3', text: 'Depois paro na padaria para tomar um cafezinho e comer pão de queijo.', english: 'Afterward I stop at the bakery to have a small coffee and eat cheese bread.', tokens: tokPt('Depois paro na padaria para tomar um cafezinho e comer pão de queijo.') },
        { id: 'p4', text: 'Com os meus amigos falamos sobre música e viagens.', english: 'With my friends we talk about music and travels.', tokens: tokPt('Com os meus amigos falamos sobre música e viagens.') },
        { id: 'p5', text: 'A língua portuguesa é muito bonita.', english: 'The Portuguese language is very beautiful.', tokens: tokPt('A língua portuguesa é muito bonita.') }
      ]
    }
  ],
  conjugation: {
    supported: true,
    tenseLabels: { present: 'Present', preterite: 'Preterite' },
    pronounsByDialect: {
      'pt-BR': ['eu', 'você', 'ele / ela', 'nós', 'vocês', 'eles / elas'],
      'pt-PT': ['eu', 'tu', 'ele / ela / você', 'nós', 'vocês', 'eles / elas']
    },
    verbs: [
      { id: 'pt-ser', infinitive: 'ser', english: 'to be (essence)', regular: false, tenses: { present: { forms: ['sou', 'é', 'é', 'somos', 'são', 'são'] }, preterite: { forms: ['fui', 'foi', 'foi', 'fomos', 'foram', 'foram'] } } },
      { id: 'pt-estar', infinitive: 'estar', english: 'to be (state)', regular: false, tenses: { present: { forms: ['estou', 'está', 'está', 'estamos', 'estão', 'estão'] }, preterite: { forms: ['estive', 'esteve', 'esteve', 'estivemos', 'estiveram', 'estiveram'] } } },
      { id: 'pt-ter', infinitive: 'ter', english: 'to have', regular: false, tenses: { present: { forms: ['tenho', 'tem', 'tem', 'temos', 'têm', 'têm'] }, preterite: { forms: ['tive', 'teve', 'teve', 'tivemos', 'tiveram', 'tiveram'] } } },
      { id: 'pt-ir', infinitive: 'ir', english: 'to go', regular: false, tenses: { present: { forms: ['vou', 'vai', 'vai', 'vamos', 'vão', 'vão'] }, preterite: { forms: ['fui', 'foi', 'foi', 'fomos', 'foram', 'foram'] } } },
      { id: 'pt-falar', infinitive: 'falar', english: 'to speak', regular: true, tenses: { present: { forms: ['falo', 'fala', 'fala', 'falamos', 'falam', 'falam'] }, preterite: { forms: ['falei', 'falou', 'falou', 'falamos', 'falaram', 'falaram'] } } }
    ]
  },
  grammarDrills: [
    {
      id: 'pt-gd-contractions', title: 'Contractions (do / da / no / na / ao)', subtitle: 'Fuse prepositions and articles naturally', level: 'A1',
      cheatSheet: {
        title: 'Portuguese Contraction Grid',
        points: [
          'de + o/a/os/as → do, da, dos, das (of the / from the)',
          'em + o/a/os/as → no, na, nos, nas (in/on/at the)',
          'a + o/a → ao, à (to the) · por + o/a → pelo, pela (by/for the)'
        ]
      },
      questions: [
        { id: 'pc1', prompt: 'Combine em + a:', sentence: 'Estou ___ padaria.', options: ['da', 'na', 'no', 'ao'], correctIndex: 1, explanation: 'em + a = na.' },
        { id: 'pc2', prompt: 'Combine de + o:', sentence: 'Gosto ___ café brasileiro.', options: ['do', 'no', 'ao', 'pelo'], correctIndex: 0, explanation: 'de + o = do.' },
        { id: 'pc3', prompt: 'Combine a + o:', sentence: 'Vamos ___ cinema hoje.', options: ['no', 'do', 'ao', 'pelo'], correctIndex: 2, explanation: 'a + o = ao.' },
        { id: 'pc4', prompt: 'Combine por + a:', sentence: 'Obrigado ___ ajuda!', options: ['pelo', 'pela', 'na', 'da'], correctIndex: 1, explanation: 'por + a = pela.' },
        { id: 'pc5', prompt: 'Combine em + o:', sentence: 'Ele trabalha ___ hospital.', options: ['no', 'na', 'do', 'ao'], correctIndex: 0, explanation: 'em + o = no.' }
      ]
    }
  ],
  shadowing: [
    { id: 'pt-sh-1', level: 'A1', text: 'Bom dia! Quero um cafezinho e um pão de queijo, por favor.', english: 'Good morning! I would like a small coffee and a cheese bread, please.', focus: 'Nasal ão (pão) & nh (cafezinho)' },
    { id: 'pt-sh-2', level: 'A1', text: 'Com licença, onde fica a estação de metrô mais próxima?', english: 'Excuse me, where is the nearest subway station?', focus: 'Ç sound & nasal ão (estação)' },
    { id: 'pt-sh-3', level: 'A1', text: 'Muito obrigado, a comida estava deliciosa!', english: 'Thank you very much, the food was delicious!', focus: 'Warm Brazilian cadence' }
  ],
  roleplays: [
    {
      id: 'pt-rp-1', level: 'A1', title: 'At a Padaria in Rio or Lisbon', setting: 'Ordering morning coffee and pastries.', partnerRole: 'Attendant',
      turns: [
        {
          id: 't1', partnerLine: 'Bom dia! Tudo bem? O que vai querer hoje?', partnerEnglish: 'Good morning! All good? What will you have today?',
          userPrompt: 'Greet them and order a coffee with milk and a pão de queijo.',
          hints: ['Bom dia! Quero um café com leite...', 'e um pão de queijo, por favor.'],
          quickReplies: ['Bom dia, tudo ótimo! Quero um café com leite e um pão de queijo, por favor.'],
          modelAnswer: 'Bom dia, tudo bem! Eu queria um café com leite e um pão de queijo, por favor.',
          modelEnglish: 'Good morning, all good! I would like a coffee with milk and a cheese bread, please.'
        }
      ]
    }
  ]
};
