import type { HorizonPathway, JuniorStation } from '@/types/horizon';

/** /horizon-for-kids ("Horizon for Children" on the page). */
export const kids: HorizonPathway = {
  key: 'junior',
  horizon: 'children',
  hero: {
    title: 'Horizon for Children.',
    pricePrefix: 'Ages 7 to 17',
    lead: 'Horizon for Children brings CogniLearn blood and genetic assessment together with growth, posture, movement, vision, hearing and dental checks. Testing is guided by clinical review, with results explained by your care team.',
    facts: [
      { term: 'Ages 7 to 17', detail: 'Children and teenagers' },
      { term: 'About 150 minutes', detail: 'Assessment duration' },
      { term: 'Development review', detail: 'By a developmental paediatrician' },
    ],
    model: 'children',
    wideVersion: 4,
  },
  panel: { kind: 'junior' },
  showNextStep: false,
};

/** The Children's introduction above the stations. */
export const juniorIntro = {
  title: 'Children’s assessment, ages 7 to 17.',
  text: 'Growing well starts with understanding your child’s health.',
  selectionNote:
    'Your assessment begins with a child development review by a developmental paediatrician. The blood testing plan is agreed before collection, based on age, health history, examination and previous reports. Genetic testing requires a clinical indication, specialist review and informed consent. Every completed report is reviewed with you.',
} as const;

/** The seven Children's stations. */
export const juniorStations: readonly JuniorStation[] = [
  {
    id: 'junior-labs',
    railLabel: 'Blood',
    railIcon: 'hematology',
    title: 'Blood assessment',
    overview:
      'Blood profiles for blood health, nutrition and metabolism, selected after your child’s clinical review.',
    image: {
      file: 'blood',
      version: 1,
      alt: 'Sample collection room at Yoda Longevity',
    },
    figcaption: 'Sample collection room',
    kind: 'labs',
    groups: [
      {
        icon: 'hematology',
        title: 'Blood health and iron',
        items: ['Complete blood count (CBC)', 'Iron Profile I', 'Ferritin'],
      },
      {
        icon: 'nutrition',
        title: 'Vitamins',
        items: ['Vitamin B12', '25-hydroxy vitamin D', 'Folate'],
      },
      {
        icon: 'endocrinology',
        title: 'Thyroid and metabolism',
        items: ['Thyroid profile (T3, T4, TSH)', 'Fasting plasma glucose', 'Lipid profile'],
      },
      {
        icon: 'nephrology',
        title: 'Liver and kidney markers',
        items: ['Liver function panel', 'Serum creatinine', 'Serum uric acid'],
      },
      {
        icon: 'water_drop',
        title: 'Minerals and electrolytes',
        items: ['Total calcium', 'Serum magnesium', 'Serum electrolytes'],
      },
      {
        icon: 'biotech',
        title: 'Specialised investigations',
        items: ['Homocysteine', 'Omega-3 and omega-6 fatty acids'],
      },
    ],
    note: 'These investigations are not all routinely needed for every child. Your developmental paediatrician confirms which tests are appropriate and provides preparation instructions for the agreed testing plan.',
  },
  {
    id: 'junior-genetics',
    railLabel: 'Genetics',
    railIcon: 'genetics',
    title: 'Genetic assessment',
    overview:
      'Genetic investigation interpreted alongside your child’s development, medical history and assessment findings.',
    image: {
      file: 'consult1',
      version: 1,
      alt: 'Genetic review room at Yoda Longevity',
    },
    figcaption: 'Genetic assessment and specialist review',
    kind: 'genetics',
    card: {
      title: 'CogniLearn Plus: Children',
      tests: [
        {
          icon: 'genetics',
          label: 'Whole exome sequencing',
        },
      ],
      coverageLabel: 'CogniLearn’s published panel coverage',
      coverage: [
        {
          value: '20+ SNPs',
          label: 'Selected genetic variants',
        },
        {
          value: '67',
          label: 'Single-gene conditions',
        },
        {
          value: '13',
          label: 'Polygenic risk conditions',
        },
      ],
    },
    note: {
      before: 'Coverage is reported in the ',
      link: {
        label: 'CogniLearn Plus package',
        href: 'https://www.mryoda.com/diagnostics/ameerpet-(hq)/cognilearn-plus-children/',
      },
      after:
        '. Your developmental paediatrician and genetics specialist guide testing and explain which findings are relevant for your child. Genetic risk estimates do not diagnose disease or measure learning ability.',
    },
  },
  {
    id: 'junior-growth',
    railLabel: 'Growth and movement',
    railIcon: 'monitor_weight',
    title: 'Growth, posture and movement',
    overview:
      'A connected review of growth, body measurements, posture, balance and everyday movement.',
    image: {
      file: 'body',
      version: 1,
      alt: 'Body measurement room at Yoda Longevity',
    },
    figcaption: 'Body measurement room',
    kind: 'grid',
    groups: [
      {
        icon: 'monitor_weight',
        title: 'Growth',
        items: [
          'Height and weight',
          'Age-appropriate growth charts',
          'Progress against previous measurements',
        ],
      },
      {
        icon: 'monitoring',
        title: 'Body measurements',
        items: ['BMI interpreted for age and sex', 'Body-fat and muscle estimates, when suitable'],
      },
      {
        icon: 'orthopedics',
        title: 'Posture and comfort',
        items: [
          'Standing posture',
          'Sitting posture',
          'Movement habits',
          'Discomfort and activity concerns',
        ],
      },
      {
        icon: 'directions_walk',
        title: 'Balance and coordination',
        items: [
          'Age-appropriate balance tasks',
          'Coordination',
          'Guided reaching',
          'Responses to visual cues',
        ],
      },
      {
        icon: 'directions_walk',
        title: 'Movement support',
        items: ['Exercises guided by the findings', 'Safe home practice', 'Referrals when needed'],
      },
    ],
    note: 'Body composition is an estimate; it does not measure bone density or diagnose a nutritional condition.',
    banner: {
      number: '01',
      icon: 'directions_walk',
      title: 'One supervised posture and movement session included',
      text: 'When indicated by the assessment results. Your therapist guides exercises and home practice; any further sessions are planned and priced separately.',
    },
  },
  {
    id: 'junior-vision',
    railLabel: 'Vision',
    railIcon: 'ophthalmology',
    title: 'Vision assessment',
    overview: 'Checks that help identify when a child needs further eye care.',
    image: {
      file: 'eye',
      version: 1,
      alt: 'Eye assessment room at Yoda Longevity',
    },
    figcaption: 'Eye assessment room',
    kind: 'grid',
    groups: [
      {
        icon: 'visibility',
        title: 'Visual clarity',
        items: ['Vision in each eye', 'Age-appropriate vision testing'],
      },
      {
        icon: 'remove_red_eye',
        title: 'Everyday vision',
        items: ['Blurred vision', 'Eye strain', 'Difficulty seeing in the classroom'],
      },
      {
        icon: 'ophthalmology',
        title: 'Glasses prescription',
        items: [
          'Refraction when the screen or symptoms suggest a need',
          'Advice on further eye care',
        ],
      },
    ],
    note: 'A screening result does not replace a complete eye examination when a concern is identified.',
  },
  {
    id: 'junior-hearing',
    railLabel: 'Hearing',
    railIcon: 'hearing',
    title: 'Hearing assessment',
    overview: 'An age-appropriate hearing screen, guided by your child’s history.',
    image: {
      file: 'hearing',
      version: 1,
      alt: 'Hearing assessment room at Yoda Longevity',
    },
    figcaption: 'Hearing assessment room',
    kind: 'grid',
    groups: [
      {
        icon: 'hearing',
        title: 'Hearing responses',
        items: [
          'Age-appropriate hearing screen',
          'Testing adapted to the child’s ability to participate',
        ],
      },
      {
        icon: 'headphones',
        title: 'Everyday listening',
        items: [
          'Difficulty following speech',
          'Needing a higher volume',
          'Classroom hearing concerns',
        ],
      },
      {
        icon: 'headset',
        title: 'Ear health history',
        items: ['Previous ear infections', 'Hearing changes', 'Relevant noise exposure'],
      },
      {
        icon: 'stethoscope',
        title: 'Follow-up',
        items: ['Audiology or ENT referral when needed'],
      },
    ],
    note: 'Screening identifies children who may need further testing; it does not establish the cause of a hearing problem.',
  },
  {
    id: 'junior-oral',
    railLabel: 'Dental and oral',
    railIcon: 'dentistry',
    title: 'Dental and oral assessment',
    overview: 'A dental check focused on developing teeth and healthy gums.',
    image: {
      file: 'oral',
      version: 2,
      alt: 'Dental assessment room at Yoda Longevity',
    },
    figcaption: 'Dental assessment room',
    kind: 'grid',
    groups: [
      {
        icon: 'dentistry',
        title: 'Teeth and gums',
        items: ['Tooth decay', 'Gum inflammation', 'Oral hygiene'],
      },
      {
        icon: 'dentistry',
        title: 'Developing teeth',
        items: ['Tooth eruption', 'Bite concerns'],
      },
      {
        icon: 'checklist',
        title: 'Oral care',
        items: ['Brushing advice', 'Fluoride-toothpaste guidance', 'Healthy oral-care habits'],
      },
      {
        icon: 'stethoscope',
        title: 'Next steps',
        items: ['Summary of findings', 'Recommended dental follow-up'],
      },
    ],
    note: 'Dental treatment and X-rays are not routine inclusions. They are considered separately when clinically needed.',
  },
  {
    id: 'junior-review',
    railLabel: 'Development review',
    railIcon: 'stethoscope',
    title: 'Child development review',
    overview:
      'A developmental paediatrician brings your child’s development, health history and assessment findings together.',
    image: {
      file: 'consult',
      version: 1,
      alt: 'Consultation room at Yoda Longevity',
    },
    figcaption: 'Consultation room',
    kind: 'grid',
    groups: [
      {
        icon: 'stethoscope',
        title: 'Your child’s development and health',
        items: [
          'Developmental, medical and family history',
          'Growth, nutrition and sleep',
          'Age-appropriate concerns',
          'Clinical examination',
        ],
      },
      {
        icon: 'assignment',
        title: 'Before testing',
        items: [
          'Review of previous reports',
          'Selection of appropriate blood investigations',
          'Specialist genetic review when appropriate',
        ],
      },
      {
        icon: 'labs',
        title: 'Review of all findings',
        items: [
          'Every completed laboratory result and assessment report',
          'Genetic findings explained with appropriate specialist counselling',
          'Practical recommendations and referrals',
        ],
      },
      {
        icon: 'folder_open',
        title: 'Your records in My Health',
        items: [
          'Assessment reports together in one place',
          'Personalised recommendations',
          'Family access appropriate to the child’s age',
        ],
      },
    ],
    note: 'Includes an initial child development review and one results-review consultation with a developmental paediatrician. Care beyond the listed inclusions is arranged separately.',
  },
];
