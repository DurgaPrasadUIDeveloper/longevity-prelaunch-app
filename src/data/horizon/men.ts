import { adultFacts } from '@/data/horizon/shared';
import type { HorizonPathway } from '@/types/horizon';

/** /horizon-for-men */
export const men: HorizonPathway = {
  key: 'male',
  horizon: 'men',
  hero: {
    title: 'Horizon for Men.',
    pricePrefix: 'About 150 minutes',
    lead: 'All nine areas, with a focus on prostate health. About 150 minutes.',
    facts: adultFacts,
    model: 'men',
    wideVersion: 5,
  },
  panel: {
    kind: 'adult',
    health: {
      headingId: 'mens-health-title',
      title: 'Men’s health',
      items: [
        {
          title: 'Prostate history and symptoms',
          text: 'Prostate health, symptoms and family history.',
        },
        {
          icon: 'stethoscope',
          title: 'Horizon for Men, PSA*',
          items: ['Raised PSA', 'Prostate assessment'],
          pathway: 'male',
        },
      ],
      note: {
        text: '*PSA testing is selected according to age, health history and clinical suitability.',
        pathway: 'male',
      },
    },
    overrides: {
      extraGroups: {
        blood: [
          {
            icon: 'stethoscope',
            title: 'Prostate assessment, Horizon for Men',
            items: [
              'Prostate-specific antigen (PSA), when clinically appropriate',
              'Prostate-related symptoms and family history',
            ],
            pathway: 'male',
          },
        ],
      },
    },
  },
  showNextStep: true,
};
