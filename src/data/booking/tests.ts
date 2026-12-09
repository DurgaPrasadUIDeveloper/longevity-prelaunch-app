import type { AdvancedTest, TestGroup } from '@/types/booking';

/* Mr Yoda advanced tests: done during a Horizon, or on their own with home collection. */
const ed = (n: string) => `/assets/img/addons-editorial/${n}.webp`;

export const tests: readonly AdvancedTest[] = [
  {
    id: 'DNA Decoder Comprehensive',
    g: 'gene',
    name: 'DNA Decoder Comprehensive',
    line: 'Your genes across health, medicine response, nutrition and fitness.',
    price: 49999,
    img: ed('dna-comprehensive'),
  },
  {
    id: 'DNA Decoder Basic',
    g: 'gene',
    name: 'DNA Decoder Basic',
    line: 'An introduction to inherited and long-term health risks.',
    price: 16999,
    img: ed('dna'),
  },
  {
    id: 'MedMatch',
    g: 'gene',
    name: 'MedMatch',
    line: 'How your genes may shape your response to certain medicines.',
    price: 16999,
    img: ed('medicine'),
  },
  {
    id: 'Nutrigenomics',
    g: 'gene',
    name: 'Nutrigenomics',
    line: 'How your body handles food and nutrients.',
    price: 16999,
    img: ed('nutrition'),
  },
  {
    id: 'Sports Genetics',
    g: 'gene',
    name: 'Sports Genetics',
    line: 'Genetic traits linked to performance and recovery.',
    price: 16999,
    img: ed('fitness'),
  },
  {
    id: 'Gut Microbiome',
    g: 'other',
    name: 'Gut Microbiome',
    line: 'A stool-based profile of your gut microorganisms.',
    price: 15000,
    img: ed('microbiome'),
  },
  {
    id: 'Food Intolerance',
    g: 'other',
    name: 'Food Intolerance',
    line: 'Food-related symptoms, with targeted testing where it helps.',
    price: 15000,
    img: ed('food'),
  },
];

export const testGroups: readonly TestGroup[] = [
  { id: 'gene', name: 'Genetic tests' },
  { id: 'other', name: 'Gut and food' },
];
