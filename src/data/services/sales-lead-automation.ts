import { serviceNavigation } from '../site';
import type { ServicePageData } from './types';

export const salesLeadAutomation = {
  ...serviceNavigation.salesLeadAutomation,
  serviceType: 'Sales and lead automation',
  seo: {
    title: 'AI Sales & Lead Automation Services | Kavalir Labs',
    description:
      'Automate lead capture, qualification, CRM updates and sales follow-ups with intelligent automation solutions that help your business convert more opportunities.',
  },
  hero: {
    label: 'More opportunities. Less manual work.',
    heading: 'Sales & Lead Automation',
    description: [
      'Capture and qualify leads, automate follow-ups and streamline your sales pipeline with intelligent automation that integrates with your existing CRM and business systems.',
    ],
    trust: ['Lead qualification', 'CRM automation', 'Automated follow-ups'],
    secondaryAction: 'demo',
  },
  demos: {
    heading: 'See Sales & Lead Automation in Action',
    description: 'Follow a website enquiry from first contact to an accepted quotation.',
    items: [
      {
        title: 'Sales & Lead Automation',
        description: 'An incoming enquiry triggers lead qualification, a CRM update and a quotation prepared using approved pricing.',
        features: [
          'Qualifies the lead against business criteria and alerts the sales team.',
          'Sends the quotation and follow-up when business rules allow.',
          'Marks the deal as won after the customer accepts and stops scheduled follow-ups.',
        ],
        disclaimer: 'Illustrative demonstration using fictional customer information.',
        transcript: [
          'A fictional business, Horizon Digital, submits a website enquiry with a budget of €3,000–€5,000 and a 30-day timeline. The workflow checks the service, budget and timing, records a high-priority lead in the CRM and alerts the sales team.',
          'The workflow prepares a €4,000 quotation for website design, development, testing and launch. The approved pricing check allows the quote to be sent automatically and the CRM moves the lead to Quotation Sent.',
          'Three days later, the customer has not replied. The workflow checks their communication preferences, sends a follow-up email and records it in the CRM.',
          'When the customer accepts the quote, the CRM marks the deal as won, alerts the sales team and stops scheduled follow-ups.',
        ],
        video: {
          src: '/videos/sales-lead-automation-demo.mp4',
          poster: '/videos/sales-lead-automation-demo-poster.webp',
          uploadDate: '2026-11-29',
          duration: 'PT36.08S',
          portrait: true,
        },
      },
    ],
  },
  useCases: {
    heading: 'Turn More Leads Into Customers',
    items: [
      {
        icon: 'bolt',
        title: 'Instant Lead Capture',
        description: 'Automatically register new enquiries in your CRM and notify the sales team.',
      },
      {
        icon: 'chart',
        title: 'Intelligent Lead Scoring',
        description: 'Identify high-potential prospects and prioritise sales activities.',
      },
      {
        icon: 'mail',
        title: 'Automated Lead Nurturing',
        description: 'Send relevant follow-ups based on customer interest and engagement.',
      },
      {
        icon: 'clipboard',
        title: 'Proposal Generation',
        description: 'Create personalised proposals using customer requirements and approved pricing.',
      },
    ],
  },
  benefits: {
    heading: 'Spend Less Time Managing Leads. More Time Closing Deals.',
    columns: 2,
    items: [
      {
        icon: 'target',
        title: 'Better lead qualification',
        description: 'Identify promising opportunities and prioritise leads based on your business criteria.',
      },
      {
        icon: 'clock',
        title: 'Faster lead response',
        description: 'Engage potential customers promptly when they express interest.',
      },
      {
        icon: 'trend',
        title: 'More sales opportunities',
        description: 'Reduce missed follow-ups and keep opportunities moving through your sales pipeline.',
      },
      {
        icon: 'flow',
        title: 'Reduced sales workload',
        description: 'Automate repetitive CRM updates, communications and administrative tasks.',
      },
    ],
  },
  capabilities: {
    heading: 'Intelligent Sales & Lead Automation Solutions',
    items: [
      {
        icon: 'channels',
        title: 'Lead Capture',
        description: 'Automatically collect enquiries from websites, forms, emails and other sales channels.',
        relatedService: {
          before: 'Capture customer enquiries across your support channels with our',
          service: serviceNavigation.aiCustomerSupport,
          after: 'solutions.',
        },
      },
      {
        icon: 'target',
        title: 'AI Lead Qualification',
        description: 'Evaluate potential customers against your business criteria and prioritise relevant opportunities.',
      },
      {
        icon: 'database',
        title: 'CRM Automation',
        description: 'Automatically create and update customer records, sales activities and pipeline stages.',
      },
      {
        icon: 'mail',
        title: 'Automated Follow-Ups',
        description: 'Send personalised, timely communications based on customer interactions and sales progress.',
      },
      {
        icon: 'clipboard',
        title: 'Proposal & Quotation Automation',
        description: 'Generate tailored proposals and quotations using approved templates and pricing rules.',
      },
      {
        icon: 'flow',
        title: 'Sales Pipeline Automation',
        description: 'Track opportunities, trigger actions and notify your team when attention is required.',
        relatedService: {
          before: 'Connect your sales pipeline with customer onboarding and operational workflows through our',
          service: serviceNavigation.businessProcessAutomation,
          after: 'services.',
        },
      },
    ],
  },
  process: {
    heading: 'From Initial Enquiry to Sales Opportunity',
    items: [
      {
        icon: 'channels',
        title: '01 — Capture',
        description: 'Collect incoming leads from your existing sales and marketing channels.',
      },
      {
        icon: 'target',
        title: '02 — Qualify',
        description: 'Evaluate customer requirements, interest and suitability.',
      },
      {
        icon: 'chat',
        title: '03 — Engage',
        description: 'Trigger personalised communications, follow-ups and relevant sales actions.',
      },
      {
        icon: 'trend',
        title: '04 — Convert',
        description: 'Support your sales team with qualified opportunities, automated proposals and up-to-date CRM information.',
      },
    ],
  },
  security: {
    heading: 'Intelligent Sales Automation. Full Business Control.',
    description:
      'Our sales automation solutions are designed to maintain data accuracy, protect customer information and ensure communications follow your business rules.',
    items: [
      'Secure CRM integrations and controlled data access.',
      'Communication preferences and consent management.',
      'Configurable lead qualification criteria.',
      'Human approval for sensitive sales actions.',
      'Workflow monitoring and error handling.',
    ],
  },
  faq: {
    heading: 'Frequently Asked Questions About Sales & Lead Automation',
    items: [
      {
        question: 'What is AI sales automation?',
        answer: [
          'AI sales automation uses artificial intelligence and automated workflows to capture leads, qualify opportunities, manage customer communications and reduce repetitive sales tasks.',
        ],
      },
      {
        question: 'How does automated lead qualification work?',
        answer: [
          'Incoming leads are evaluated against predefined business criteria, helping your sales team identify and prioritise relevant opportunities.',
        ],
      },
      {
        question: 'Can you integrate automation with our existing CRM?',
        answer: [
          'Yes. We build integrations with existing CRM platforms, sales tools and business applications, subject to technical compatibility.',
        ],
      },
      {
        question: 'Can AI automate sales follow-ups?',
        answer: [
          'Yes. Automated workflows can trigger personalised follow-ups based on customer interactions, sales progress and communication preferences.',
        ],
      },
      {
        question: 'How much does sales automation cost?',
        answer: [
          'Pricing depends on workflow complexity, integration requirements and usage. We provide a tailored proposal following a free consultation.',
        ],
      },
      {
        question: 'Do you provide sales automation services outside Malta?',
        answer: [
          'Yes. Kavalir Labs is based in Malta and provides sales and lead automation solutions to businesses worldwide.',
        ],
      },
    ],
  },
  final: {
    heading: 'More Sales. Less Manual Work.',
    description:
      'Discover how intelligent sales automation can help your business capture more opportunities, improve lead management and streamline your sales pipeline.',
    trust: ['No obligation. Solutions tailored to your business.'],
    closing: '',
  },
} satisfies ServicePageData;
