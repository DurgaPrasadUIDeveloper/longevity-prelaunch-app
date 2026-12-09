import { adultFacts } from '@/data/horizon/shared';
import type { HorizonPathway } from '@/types/horizon';

/** /horizon-for-women */
export const women: HorizonPathway = {
  key: 'female',
  horizon: 'women',
  hero: {
    title: 'Horizon for Women.',
    pricePrefix: 'About 150 minutes',
    lead: 'All nine areas, plus menstrual, menopausal and bone health, and mammography where appropriate. About 150 minutes.',
    facts: adultFacts,
    model: 'women',
    wideVersion: 4,
  },
  panel: {
    kind: 'adult',
    health: {
      headingId: 'womens-health-title',
      title: 'Women’s health',
      items: [
        {
          title: 'Menstrual and menopausal history',
          text: 'Review of menstrual and menopausal health.',
        },
        {
          title: 'Hormone tests, if included',
          text: 'Selected according to your clinical assessment.',
        },
        { title: 'Bone health', text: 'Review of bone findings alongside your health history.' },
      ],
      breastScreening: {
        title: 'Horizon for Women · Breast screening',
        lead: 'Mammography · A separate imaging assessment',
        items: ['Breast tissue and density, read by a radiologist'],
        note: 'Selected according to age, risk and symptoms.',
      },
    },
    // The CT slot shows the mammogram room (static site, 19 Nov), under the same "CT assessment" heading.
    overrides: {
      images: {
        ecg: {
          file: 'ecg-women',
          version: 1,
          alt: 'A Yoda Longevity technician attaching ECG leads for a guest resting on the daybed',
          pathway: 'female',
        },
        cpet: {
          file: 'cpet-women',
          version: 1,
          alt: 'A guest in the Yoda clinical set on the exercise bike during the fitness and breathing assessment',
          pathway: 'female',
        },
        ct: {
          file: 'mammo',
          version: 1,
          alt: 'Mammogram room at Yoda Longevity, with a guest in the Yoda clinical gown',
          pathway: 'female',
        },
      },
      extraGroups: {
        ct: [
          {
            icon: 'female',
            title: 'Breast imaging, Horizon for Women',
            items: [
              'Mammography breast screening, when appropriate',
              'Radiologist findings',
              'Breast density',
              'BI-RADS assessment category',
            ],
            pathway: 'female',
          },
          {
            icon: 'stethoscope',
            title: 'Women’s health review, Horizon for Women',
            items: [
              'Breast symptoms and screening history',
              'Relevant menstrual or menopausal history',
            ],
            pathway: 'female',
          },
        ],
      },
      extraNotes: {
        ct: [
          {
            text: 'Mammography is a separate assessment, selected according to your age, risk and symptoms.',
            pathway: 'female',
          },
        ],
      },
    },
  },
  showNextStep: true,
};
