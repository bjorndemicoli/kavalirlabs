import { serviceNavigation } from '../site';
import type { ServicePageData } from './types';

export const aiCustomerSupport = {
  ...serviceNavigation.aiCustomerSupport,
  serviceType: 'AI customer support and receptionist automation',
  seo: {
    title: 'AI Customer Support & Receptionists | Kavalir Labs',
    description:
      'Automate customer enquiries, calls and bookings with AI chatbots, receptionists and voice agents. Custom AI customer support solutions built for your business.',
  },
  hero: {
    label: 'Never miss a customer opportunity.',
    heading: 'AI Customer Support & Receptionists',
    description: [
      'Handle customer enquiries, telephone calls and appointment bookings around the clock with AI chatbots and intelligent receptionists that integrate with your existing business systems.',
    ],
    trust: ['Customer enquiries', 'Appointment booking', 'System integrations'],
  },
  benefits: {
    label: 'Business Benefits',
    heading: 'Better Customer Service. Less Manual Work.',
    description: 'Improve response times and reduce repetitive work while keeping your team available for customers who need human attention.',
    items: [
      {
        icon: 'clock',
        title: '24/7 availability',
        description: 'Respond to customers even outside business hours.',
      },
      {
        icon: 'bolt',
        title: 'Faster responses',
        description: 'Answer common enquiries without unnecessary delays.',
      },
      {
        icon: 'target',
        title: 'Fewer missed opportunities',
        description: 'Capture enquiries and booking requests automatically.',
      },
      {
        icon: 'users',
        title: 'Reduced workload',
        description: 'Free your team to focus on customers who need human attention.',
      },
    ],
  },
  capabilities: {
    label: 'Capabilities',
    heading: 'AI Customer Support Solutions Built Around Your Business',
    description:
      'Combine AI customer support capabilities to create a solution around your customers, processes and existing systems.',
    items: [
      {
        icon: 'chat',
        title: 'AI Chatbots',
        description: 'Answer customer enquiries across websites, messaging platforms and existing support channels.',
      },
      {
        icon: 'phone',
        title: 'AI Receptionists & Voice Agents',
        description: 'Handle incoming calls, answer questions and capture customer requests around the clock.',
        relatedService: {
          before: 'Turn customer enquiries into qualified sales opportunities with our',
          service: serviceNavigation.salesLeadAutomation,
          after: 'solutions.',
        },
      },
      {
        icon: 'calendar',
        title: 'Appointment Booking',
        description: 'Automate bookings, availability checks, confirmations and reminders.',
      },
      {
        icon: 'mail',
        title: 'Customer Support Automation',
        description: 'Handle routine enquiries, order updates and frequently asked questions.',
        relatedService: {
          before: 'For more specialised customer interactions and business requirements, explore our',
          service: serviceNavigation.customAiSolutions,
          after: 'services.',
        },
      },
      {
        icon: 'handoff',
        title: 'Human Escalation',
        description: 'Transfer complex or sensitive enquiries to your team with the relevant context.',
      },
      {
        icon: 'database',
        title: 'System Integration',
        description: 'Connect customer interactions with your existing CRM, calendar and business applications.',
      },
    ],
    callout: {
      heading: 'Need a solution for a specific process?',
      description: 'We design AI customer support around your processes, approved information and existing systems.',
      action: 'Discuss your requirements',
    },
  },
  process: {
    heading: 'How AI Customer Support Works',
    description: 'A clear process keeps customer interactions useful, controlled and easy for your team to oversee.',
    items: [
      { icon: 'chat', title: '01 — Receive', description: 'A customer contacts your business through chat, phone or messaging.' },
      { icon: 'sparkles', title: '02 — Understand', description: 'AI interprets the enquiry using your business knowledge and approved information.' },
      { icon: 'flow', title: '03 — Respond & Act', description: 'Provide relevant answers, capture requests or complete authorised actions.' },
      { icon: 'handoff', title: '04 — Escalate', description: 'Refer enquiries requiring human judgement to your team.' },
    ],
  },
  security: {
    heading: 'Reliable AI Customer Support. Human Control.',
    description: 'Our AI customer support solutions use approved business information, secure integrations and guardrails to handle customer interactions reliably while keeping your team in control.',
    items: [
      'Responses grounded in your business knowledge.',
      'Human escalation for complex enquiries.',
      'Secure data handling and access controls.',
      'Ongoing monitoring and maintenance.',
    ],
  },
  demos: {
    label: 'See It in Action',
    heading: 'See AI Customer Support in Action',
    description: 'See how an AI receptionist handles customer enquiries, captures booking requests and escalates questions when human assistance is needed.',
    items: [
      {
        title: 'AI receptionist demonstration',
        description: 'In this fictional dental clinic demonstration, a potential customer asks about opening hours and requests an appointment. The receptionist answers using the business information it was given, captures the appointment request and identifies when human assistance is needed.',
        features: [
          'Answers questions using approved business information.',
          'Captures appointment requests and customer details.',
          'Forwards relevant information to the team.',
          'Escalates enquiries when human assistance is required.',
        ],
        disclaimer: 'Demonstration using a fictional business. The AI interactions are real.',
        transcript: [
          'At 9:47 pm, a customer opens the website chat for the example clinic, Gardjola Dental, and asks about prices. The AI checks the clinic’s information and replies that a check-up costs €30 and a cleaning costs €55.',
          'The customer asks for a Thursday morning cleaning and shares their name and email. The AI forwards the request and explains that the clinic will contact them to confirm. A new booking request, including the requested time and contact details, appears in the team’s inbox.',
          'The customer asks about payment plans for braces. The AI cannot find an answer in the website information, so it forwards the question and asks the team to reply by email.',
          'The video closes with an invitation to discuss setting up an AI receptionist on your website.',
        ],
        video: {
          src: '/videos/ai-receptionist-demo.mp4',
          poster: '/videos/ai-receptionist-demo-poster.webp',
          uploadDate: '2026-11-27',
          duration: 'PT1M1.275S',
          portrait: true,
        },
      },
    ],
    callout: {
      heading: 'Explore AI customer support for your business.',
      description: 'We can design a solution around your customer journeys and existing systems.',
      action: 'Discuss your use case',
    },
  },
  faq: {
    label: 'Frequently Asked Questions',
    heading: 'Frequently Asked Questions About AI Customer Support',
    description: 'Find answers to common questions about AI receptionists, integrations, escalation and deployment.',
    items: [
      {
        question: 'What is an AI receptionist?',
        answer: ['An AI receptionist handles customer enquiries, answers questions, captures booking requests and can manage incoming calls without requiring constant human involvement.'],
      },
      {
        question: 'Can AI customer support integrate with our existing software?',
        answer: ['Yes. We design solutions around your existing CRM, booking systems, calendars and communication platforms, subject to integration compatibility.'],
      },
      {
        question: 'What happens when the AI cannot answer a question?',
        answer: ['The AI can escalate the enquiry to your team with the relevant conversation context rather than providing unreliable answers.'],
      },
      {
        question: 'Can AI customer support handle multiple languages?',
        answer: ['Yes. Multilingual support can be configured according to your customers\' needs, with language accuracy tested before deployment.'],
      },
      {
        question: 'How much does an AI receptionist cost?',
        answer: ['Pricing depends on your requirements, communication channels, integrations and usage. We provide a tailored proposal following a free consultation.'],
      },
      {
        question: 'Do you provide AI customer support solutions outside Malta?',
        answer: ['Yes. Kavalir Labs is based in Malta and provides AI customer support and receptionist solutions to businesses worldwide.'],
      },
    ],
  },
  final: {
    heading: 'Better Customer Support Starts Here.',
    description: 'Discover how AI can improve your customer experience, reduce manual work and capture more business opportunities.',
    trust: ['No obligation. Solutions tailored to your business.'],
    closing: '',
  },
} satisfies ServicePageData;
