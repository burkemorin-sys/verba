import { Story } from '../../types';
import { tokPt } from './storiesHelper';
import { ptA1ExtraStories, ptA2ExtraStories } from './storiesFoundations';
import { ptB1Stories } from './storiesIntermediate';
import { ptB2Stories, ptC1Stories } from './storiesAdvanced';
import { ptC2Stories } from './storiesMastery';

const ptCoreStoryA1: Story = {
  id: 'pt-st-1',
  level: 'A1',
  title: 'Manhã na Praia',
  subtitle: 'A bright coastal morning in Rio',
  category: 'Daily Life',
  readingMin: 2,
  sentences: [
    { id: 'ps1', text: 'Bom dia! Eu moro perto da praia e gosto de caminhar cedo.', english: 'Good morning! I live near the beach and I like to walk early.', tokens: tokPt('Bom dia! Eu moro perto da praia e gosto de caminhar cedo.') },
    { id: 'ps2', text: 'O mar está calmo hoje e o sol brilha.', english: 'The sea is calm today and the sun shines.', tokens: tokPt('O mar está calmo hoje e o sol brilha.') },
    { id: 'ps3', text: { 'pt-BR': 'Depois paro na padaria para tomar um cafezinho e um pão de queijo.', 'pt-PT': 'Depois paro na pastelaria para tomar uma bica e um pastel de nata.' }, english: 'Afterward I stop at the bakery to have a small coffee and a pastry.', tokens: tokPt('Depois paro na padaria para tomar um cafezinho e um pão de queijo.'), dialectNote: 'Brazil: padaria / cafezinho / pão de queijo · Portugal: pastelaria / bica / pastel de nata' },
    { id: 'ps4', text: 'Com os meus amigos falamos sobre música e viagens.', english: 'With my friends we talk about music and travels.', tokens: tokPt('Com os meus amigos falamos sobre música e viagens.') },
    { id: 'ps5', text: 'Português é uma língua muito bonita.', english: 'Portuguese is a very beautiful language.', tokens: tokPt('Português é uma língua muito bonita.') }
  ]
};

export const portugueseStories: Story[] = [
  ptCoreStoryA1,
  ...ptA1ExtraStories,
  ...ptA2ExtraStories,
  ...ptB1Stories,
  ...ptB2Stories,
  ...ptC1Stories,
  ...ptC2Stories
];
