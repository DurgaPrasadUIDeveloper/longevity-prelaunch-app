import type { AdultStation } from '@/types/horizon';

/** Copy shared by the three Horizon pages. */
export const stationsSection = {
  title: 'Inside your assessment.',
  intro: 'Explore each assessment and what it covers.',
} as const;

/** The closing line under the Men's and Women's stations. */
export const assessmentGuidance =
  'Assessments are tailored to your health history and clinical suitability. Findings may need further assessment.';

/** The three facts of the Men's and Women's hero. */
export const adultFacts = [
  { term: 'About 150 minutes', detail: 'Assessment duration' },
  { term: '9 assessment areas', detail: 'A connected health picture' },
  { term: 'Physician-led', detail: 'Results and next steps' },
] as const;

/** "From results to a plan." (Men and Women only). */
export const nextStep = {
  title: 'From results to a plan.',
  text: 'Your results, priorities and next steps in My Health. Access reports and follow-up, and track your health over time.',
  explore: 'Explore My Health',
} as const;

/**
 * The nine Men and Women stations, written once. Each pathway adds its own photos, groups and notes
 * (see `overrides` in men.ts and women.ts).
 */
export const adultStations: readonly AdultStation[] = [
  {
    id: 'blood',
    railLabel: 'Lab tests',
    railIcon: 'hematology',
    title: 'Laboratory tests',
    overview: 'Blood and urine checks for key areas of your health.',
    image: {
      file: 'blood',
      version: 1,
      alt: 'Sample collection and assessment room in the Yoda centre design',
    },
    figcaption: 'Laboratory tests',
    groups: [
      {
        icon: 'hematology',
        title: 'Red blood cells',
        items: [
          'Haemoglobin',
          'Red blood cell count',
          'Haematocrit',
          'Mean cell volume (MCV)',
          'Mean cell haemoglobin (MCH)',
          'Mean cell haemoglobin concentration (MCHC)',
          'Red-cell distribution width (RDW-CV and RDW-SD)',
        ],
      },
      {
        icon: 'hematology',
        title: 'White blood cells',
        items: [
          'White blood cell count',
          'Neutrophils',
          'Lymphocytes',
          'Monocytes',
          'Eosinophils',
          'Basophils',
        ],
      },
      {
        icon: 'hematology',
        title: 'Platelets',
        items: ['Platelet count', 'Plateletcrit', 'Platelet distribution width'],
      },
      {
        icon: 'cardiology',
        title: 'Cholesterol and blood sugar',
        items: [
          'Total cholesterol',
          'LDL cholesterol',
          'HDL cholesterol',
          'Non-HDL cholesterol',
          'Triglycerides',
          'HbA1c, average blood sugar',
        ],
      },
      {
        icon: 'gastroenterology',
        title: 'Liver health',
        items: ['ALT', 'AST', 'GGT', 'Albumin', 'Total protein'],
      },
      {
        icon: 'nephrology',
        title: 'Kidney health',
        items: [
          'Creatinine',
          'Estimated kidney filtration rate (eGFR)',
          'Blood urea nitrogen',
          'Uric acid',
        ],
      },
      {
        icon: 'water_drop',
        title: 'Urine assessment',
        items: [
          'Albumin-to-creatinine ratio',
          'Protein in urine',
          'Glucose in urine',
          'Blood in urine',
        ],
      },
      {
        icon: 'endocrinology',
        title: 'Thyroid function',
        items: ['Thyroid-stimulating hormone (TSH)', 'Free T4', 'Free T3'],
      },
      {
        icon: 'nutrition',
        title: 'Vitamin status',
        items: ['25-hydroxy vitamin D', 'Vitamin B12', 'Folate'],
      },
    ],
    note: 'Your physician reads the results together with your history and examination. Testing and follow-up are guided by your clinical needs.',
  },
  {
    id: 'body',
    railLabel: 'Body composition',
    railIcon: 'monitor_weight',
    title: 'Body composition',
    overview: 'A closer look at fat, muscle, body measurements and water balance.',
    image: {
      file: 'body',
      version: 1,
      alt: 'Body composition assessment in the Yoda centre design',
    },
    figcaption: 'Body composition assessment',
    groups: [
      {
        icon: 'monitoring',
        title: 'Body measurements',
        items: [
          'Height',
          'Weight',
          'Body mass index (BMI)',
          'Waist measurement',
          'Hip measurement',
          'Waist-to-hip ratio',
        ],
      },
      {
        icon: 'monitor_weight',
        title: 'Body fat',
        items: ['Body-fat percentage', 'Fat mass', 'Fat distribution'],
      },
      {
        icon: 'directions_run',
        title: 'Muscle and lean tissue',
        items: ['Skeletal muscle mass', 'Fat-free mass', 'Muscle distribution across the body'],
      },
      {
        icon: 'water_drop',
        title: 'Water balance',
        items: ['Total body water', 'Fluid distribution'],
      },
    ],
    note: 'Body composition gives estimates of fat, lean tissue and body water. Your care team reads these alongside your measurements, history and other findings.',
  },
  {
    id: 'ecg',
    railLabel: 'Heart and circulation',
    railIcon: 'cardiology',
    title: 'Heart and circulation',
    overview: 'Blood pressure and a resting ECG assess your heart’s rhythm and electrical signals.',
    image: {
      file: 'ecg',
      version: 3,
      alt: 'A resting ECG being recorded by a Yoda Longevity technician, seen from above',
      pathway: 'male',
    },
    figcaption: 'Heart and circulation',
    groups: [
      {
        icon: 'monitor_heart',
        title: 'Blood pressure and pulse',
        items: ['Systolic blood pressure', 'Diastolic blood pressure', 'Resting pulse'],
      },
      {
        icon: 'cardiology',
        title: 'Heart rate and rhythm',
        items: ['Heart rate', 'Heart rhythm', 'Irregular rhythm findings'],
      },
      {
        icon: 'monitor_heart',
        title: 'Electrical conduction',
        items: [
          'PR interval',
          'QRS duration',
          'QT and corrected QT (QTc)',
          'Electrical axis',
          'ST/T-wave interpretation',
        ],
      },
    ],
    note: 'Blood pressure and ECG findings are read alongside your symptoms, medicines and medical history. A resting ECG does not rule out every heart condition.',
  },
  {
    id: 'cpet',
    railLabel: 'Fitness and breathing',
    railIcon: 'directions_run',
    title: 'Fitness and breathing',
    overview: 'Exercise and breathing tests assess how your heart and lungs perform.',
    image: {
      file: 'cpet',
      version: 1,
      alt: 'Fitness and breathing assessment in the Yoda centre design',
      pathway: 'male',
    },
    figcaption: 'Fitness and breathing assessment',
    groups: [
      {
        icon: 'directions_run',
        title: 'Exercise capacity',
        items: [
          'Measured peak oxygen uptake',
          'VO₂max, when supported by the test',
          'Anaerobic threshold',
          'Workload',
          'Metabolic equivalents (METs)',
        ],
      },
      {
        icon: 'cardiology',
        title: 'Heart and breathing response',
        items: [
          'Oxygen pulse',
          'Respiratory exchange ratio',
          'Ventilatory efficiency',
          'Heart-rate response',
          'Heart-rate recovery',
          'Exercise blood pressure',
        ],
      },
      {
        icon: 'pulmonology',
        title: 'Breathing capacity',
        items: [
          'Forced vital capacity (FVC)',
          'Air breathed out in one second (FEV1)',
          'FEV1/FVC ratio',
        ],
      },
      {
        icon: 'pulmonology',
        title: 'Airflow',
        items: [
          'Peak expiratory flow',
          'Mid-expiratory flow',
          'Comparison with predicted values for you',
        ],
      },
    ],
    note: 'Exercise testing follows clinical clearance. Your results help guide suitable activity. Further assessment may be needed to explain symptoms or unusual findings.',
  },
  {
    id: 'ct',
    railLabel: 'CT scan',
    railIcon: 'radiology',
    scanIcon: true,
    title: 'CT assessment',
    overview: 'Imaging of the brain, chest and abdomen, selected for your clinical needs.',
    image: {
      file: 'ct',
      version: 1,
      alt: 'Internal imaging in the Yoda centre design',
      pathway: 'male',
    },
    figcaption: 'CT assessment',
    groups: [
      {
        icon: 'labs',
        title: 'Brain',
        items: ['Brain structure', 'Bleeding', 'Signs of a previous stroke', 'Fluid build-up'],
      },
      {
        icon: 'pulmonology',
        title: 'Lungs',
        items: ['Lung nodules', 'Suspicious lesions', 'Emphysema'],
      },
      {
        icon: 'cardiology',
        title: 'Heart arteries',
        items: ['Coronary calcium, with a suitable scan protocol'],
      },
      {
        icon: 'gastroenterology',
        title: 'Liver',
        items: ['Fatty changes', 'Liver enlargement', 'Focal abnormalities'],
      },
      {
        icon: 'nephrology',
        title: 'Kidneys',
        items: [
          'Kidney stones',
          'Urinary obstruction',
          'Structural changes and suspicious lesions',
        ],
      },
      {
        icon: 'gastroenterology',
        title: 'Gallbladder and pancreas',
        items: ['Gallstones', 'Visible pancreatic abnormalities'],
      },
      {
        icon: 'monitor_weight',
        title: 'Abdominal fat',
        items: ['Internal abdominal fat', 'Fat beneath the skin'],
      },
      {
        icon: 'orthopedics',
        title: 'Bones and muscle',
        items: [
          'Vertebral bone changes',
          'Spinal fractures',
          'Muscle quantity',
          'Muscle-fat changes',
        ],
      },
    ],
    note: 'Scans of the brain, chest and abdomen are selected for your clinical needs. Measurements depend on the scan protocol. Bone findings on CT may need further assessment and do not replace a DXA bone-density scan. Screening cannot rule out every cancer.',
  },
  {
    id: 'eye',
    railLabel: 'Eyes',
    railIcon: 'ophthalmology',
    title: 'Eye assessment',
    overview: 'Vision checks and eye images help identify changes that need attention.',
    image: {
      file: 'eye',
      version: 1,
      alt: 'Vision assessment in the Yoda centre design',
    },
    figcaption: 'Vision assessment',
    groups: [
      {
        icon: 'visibility',
        title: 'Vision and prescription',
        items: [
          'Visual clarity, with and without glasses',
          'Objective and subjective refraction',
          'Current and final glasses prescription',
          'Binocular balance',
        ],
      },
      {
        icon: 'ophthalmology',
        title: 'Eye measurements',
        items: ['Eye length', 'Corneal curvature', 'Corneal thickness'],
      },
      {
        icon: 'remove_red_eye',
        title: 'Front of the eye',
        items: ['Eyelids and conjunctiva', 'Cornea and anterior chamber', 'Iris and lens'],
      },
      {
        icon: 'photo_camera',
        title: 'Retinal review',
        items: ['Retinal photograph of each eye', 'Optic disc', 'Macula', 'Retinal blood vessels'],
      },
    ],
    note: 'Findings may show changes that need further eye care. Screening does not replace a full eye examination when you have symptoms or concerns.',
  },
  {
    id: 'hearing',
    railLabel: 'Hearing',
    railIcon: 'hearing',
    title: 'Hearing assessment',
    overview: 'Hearing checks at different pitches, separately for each ear.',
    image: {
      file: 'hearing',
      version: 1,
      alt: 'Hearing assessment room visualisation with warm cream and oak finishes',
    },
    figcaption: 'Hearing assessment',
    groups: [
      {
        icon: 'hearing',
        title: 'Hearing sensitivity, each ear',
        items: ['250 Hz', '500 Hz', '1,000 Hz', '2,000 Hz', '4,000 Hz', '8,000 Hz'],
      },
      {
        icon: 'headphones',
        title: 'Hearing patterns',
        items: [
          'Pure-tone average',
          'Speech-frequency average',
          'Differences between ears',
          'High-frequency changes',
          'Noise-related patterns',
        ],
      },
    ],
    note: 'Hearing is tested separately for each ear. Results are read with your symptoms and history, and concerns may need an audiology or ENT review.',
  },
  {
    id: 'oral',
    railLabel: 'Dental and oral',
    railIcon: 'dentistry',
    title: 'Dental and oral assessment',
    overview: 'An examination of your teeth, gums and mouth tissues.',
    image: {
      file: 'oral',
      version: 2,
      alt: 'Oral health assessment in the Yoda centre design',
    },
    figcaption: 'Oral health assessment',
    groups: [
      {
        icon: 'dentistry',
        title: 'Teeth',
        items: ['Tooth decay', 'Missing teeth', 'Restored or filled teeth'],
      },
      {
        icon: 'dentistry',
        title: 'Gums',
        items: ['Gum health', 'Periodontal findings'],
      },
      {
        icon: 'stethoscope',
        title: 'Mouth tissues',
        items: ['Suspicious patches', 'Persistent ulcers', 'Other oral lesions'],
      },
      {
        icon: 'photo_camera',
        title: 'Photographs',
        items: ['Intraoral photographs'],
      },
    ],
    note: 'Your dental findings guide advice and any follow-up we recommend. Suspicious changes may need further investigation. Dental treatment is arranged separately.',
  },
  {
    id: 'skin',
    railLabel: 'Skin',
    railIcon: 'dermatology',
    title: 'Skin assessment',
    overview: 'Images and assessment of visible skin features.',
    image: {
      file: 'skin',
      version: 1,
      alt: 'Skin assessment room visualisation with warm cream and oak finishes',
    },
    figcaption: 'Skin assessment',
    groups: [
      {
        icon: 'dermatology',
        title: 'Skin appearance',
        items: ['Pigmentation', 'Texture', 'Pores'],
      },
      {
        icon: 'face',
        title: 'Visible ageing',
        items: ['Fine lines', 'Wrinkles', 'Surface changes'],
      },
    ],
    note: 'Photographs and a clinical assessment record visible skin features. Findings guide personalised skin-care advice and further checks where needed.',
  },
];
