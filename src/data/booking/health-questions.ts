import type { HealthQuestion } from '@/types/booking';

/*
 * Health questions before wellness sessions. defer = high, plain = moderate (both: the lounge doctor
 * reviews before use), mild = usual checks. Nothing here stops the booking.
 */
export const QS: Record<string, HealthQuestion> = {
  soreness: [
    'After your usual exercise, do you have familiar mild muscle soreness with normal recovery and no new pain or swelling?',
    'mild',
  ],
  lightWarm: [
    'On a previous light-bed visit, did you feel only comfortable warmth that stopped after the session, with no skin reaction or eye pain? Choose No for a first visit.',
    'mild',
  ],
  heatNow: ['Do you have a fever, feel dehydrated or feel light-headed today?', 'defer'],
  heartNow: ['Do you have unstable heart symptoms or uncontrolled blood pressure?', 'defer'],
  heatReview: [
    'Have you fainted in heat, have reduced heat sensation, or take medicines that affect fluid balance?',
  ],
  pregnancy: ['Are you pregnant or could you be pregnant?', 'pemf'],
  coldReaction: ['Have you had hives or a severe reaction to cold?', 'defer'],
  circulation: ["Have you been diagnosed with Raynaud's or another blood vessel condition?"],
  coldSafety: [
    'Do you have an unstable heart rhythm, unexplained fainting or difficulty entering or leaving the plunge safely?',
    'defer',
  ],
  hotCold: ['Have you had significant symptoms when switching between hot and cold?', 'defer'],
  lightHold: [
    'Do you have photosensitivity, a current reaction to light or a new or changing skin lesion in the treatment area?',
    'defer',
  ],
  eyeProtection: ['Are you unable to use the required eye protection?', 'defer'],
  lightReview: [
    'Do you take light-sensitive medicines, have an eye condition or have you recently had a skin or eye procedure?',
  ],
  faceSkin: [
    'Do you have a skin infection, severe dermatitis or a history of pigment sensitivity?',
  ],
  bedHeat: ['Do you have difficulty tolerating heat in the light bed?'],
  bedPosition: ['Would it be difficult to position yourself safely in the light bed?', 'defer'],
  clot: [
    'Do you have a known or suspected blood clot, a newly painful swollen limb or an active skin infection?',
    'defer',
  ],
  fluid: ['Do you have worsening heart failure or fluid in the lungs?', 'defer'],
  limb: [
    'Do you have an artery condition, an open wound, recent surgery or reduced feeling in the limb?',
  ],
  lung: ['Do you have an untreated collapsed lung (pneumothorax)?', 'defer'],
  chamberHistory: [
    'Do you have ear, sinus or lung problems, a history of seizures or a risk of low blood sugar?',
  ],
  chamberReview: [
    'Have you had a recent procedure or are you taking medicines your chamber specialist has yet to review?',
  ],
  breathingNow: [
    'Do you have new breathlessness, chest symptoms or a low oxygen reading?',
    'defer',
  ],
  oxygenHistory: ['Do you have significant heart or lung disease or use supplemental oxygen?'],
  implantE: ['Do you have a pacemaker or another electronic medical implant?', 'defer'],
  implantO: ['Do you have another implant that has yet to be checked for this mat?'],
  earNow: ['Do you have active vertigo, ear pain or marked distress from sound?', 'defer'],
  brainHistory: [
    'Do you have vibration sensitivity, migraines or a history of seizures, including light-triggered seizures?',
  ],
  audioHistory: [
    'Do you have tinnitus, migraines triggered by vibration or difficulty tolerating headphones?',
  ],
};

const QG = {
  heat: ['heatNow', 'heartNow', 'heatReview', 'pregnancy'],
  cold: ['coldReaction', 'heartNow', 'circulation', 'coldSafety', 'pregnancy'],
  light: ['lightHold', 'eyeProtection', 'lightReview'],
};

/** Questions per bookable session (therapy id → question ids). */
export const devQs: Record<string, readonly string[]> = {
  sauna: [...QG.heat, 'soreness'],
  led: [...QG.light, 'faceSkin'],
  compression: ['clot', 'fluid', 'limb', 'soreness'],
  plunge: QG.cold,
  contrast: [...new Set([...QG.heat, ...QG.cold, 'hotCold'])],
  redlight: [...QG.light, 'bedHeat', 'bedPosition', 'lightWarm'],
  braingym: ['earNow', 'brainHistory'],
  aurasens: ['earNow', 'audioHistory'],
  hydrogen: ['breathingNow', 'oxygenHistory', 'pregnancy'],
  pemf: ['implantE', 'implantO', 'pregnancy'],
  hbot: ['lung', 'chamberHistory', 'chamberReview'],
};
