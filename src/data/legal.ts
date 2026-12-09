import { pages } from '@/data/pages';
import { site } from '@/data/site';
import { routes } from '@/lib/routes';

/** Text with inline links: plain strings and { text, href } pieces. */
export type RichText = readonly (string | { text: string; href: string })[];

export interface LegalSection {
  id: string;
  title: string;
  body: RichText;
}

export interface LegalDoc {
  title: string;
  lead: string;
  updated: string;
  sections: readonly LegalSection[];
  /** The other legal page, linked at the end. */
  next: { text: string; href: string };
}

const email = { text: site.email, href: `mailto:${site.email}` };

export const legal = {
  privacy: {
    title: 'Privacy policy',
    lead: pages.privacy.description,
    updated: 'Last updated: 30 October 2026',
    sections: [
      {
        id: 'collect',
        title: 'Information you share',
        body: [
          'Yoda Longevity collects the name, contact details and interests you provide when you register or enquire. If you later receive care, relevant health information and assessment results help us deliver and explain your care.',
        ],
      },
      {
        id: 'use',
        title: 'How we use information',
        body: [
          'We use your details to respond to enquiries, share opening updates you request and arrange services. Where available, My Health brings your results together and helps you compare visits. We do not sell personal or health information.',
        ],
      },
      {
        id: 'access',
        title: 'Access and protection',
        body: [
          'Information is handled by people and service providers who need it to support the website, your enquiry or your care. Health information is used for the service you request and the associated clinical review.',
        ],
      },
      {
        id: 'choices',
        title: 'Your choices',
        body: [
          'You can request access to your information, corrections or deletion, and ask to stop receiving opening updates. Some records may need to be retained where law or clinical obligations require it.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        body: ['For privacy questions or requests, contact us at ', email, '.'],
      },
    ],
    next: { text: 'Terms of use', href: routes.terms },
  },
  terms: {
    title: 'Terms of use',
    lead: pages.terms.description,
    updated: 'Last updated: 30 October 2026',
    sections: [
      {
        id: 'website',
        title: 'Using this website',
        body: [
          'This website introduces Yoda Longevity and lets you register interest in the centre and its services. Registration is an enquiry, not a confirmed appointment or payment.',
        ],
      },
      {
        id: 'care',
        title: 'Health information and care',
        body: [
          'Website information and illustrative My Health screens support understanding; they do not replace individual medical advice. Discuss your results, assessment suitability and treatment with a qualified physician.',
        ],
      },
      {
        id: 'booking',
        title: 'Appointments and information',
        body: [
          'Please provide accurate contact and personal details. Our team will confirm appointment availability, service inclusions, pricing and any preparation requirements. A valid prescription may be required for particular tests. Any membership or programme terms will be supplied separately.',
        ],
      },
      {
        id: 'responsibility',
        title: 'Our responsibilities',
        body: [
          'Services are provided with reasonable skill and care. Subject to applicable law, Yoda Longevity is not responsible for indirect losses arising from use of this website. Nothing here excludes rights or responsibilities that cannot lawfully be excluded.',
        ],
      },
      {
        id: 'questions',
        title: 'Questions and privacy',
        body: [
          'Read our ',
          { text: 'Privacy policy', href: routes.privacy },
          ' for information handling. For questions about these terms, contact us at ',
          email,
          '.',
        ],
      },
    ],
    next: { text: 'Privacy policy', href: routes.privacy },
  },
} as const satisfies Record<'privacy' | 'terms', LegalDoc>;
