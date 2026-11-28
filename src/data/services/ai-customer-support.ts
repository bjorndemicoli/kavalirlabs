import { AI_CUSTOMER_SUPPORT_PATH } from '../site';
import type { ServicePageData } from './types';

export const aiCustomerSupport = {
  name: 'AI Customer Support',
  path: AI_CUSTOMER_SUPPORT_PATH,
  seo: {
    title: 'AI Customer Support & Chatbots Malta | Kavalir Labs',
    description:
      'Custom AI customer support, chatbots and AI receptionists for businesses in Malta and worldwide. Automate enquiries, bookings and routine support 24/7.',
  },
  hero: {
    label: 'AI Customer Support',
    heading: 'AI customer support that works around the clock.',
    description: [
      'Deliver faster, smarter customer support with AI-powered assistants that answer questions, capture booking requests and handle routine enquiries — 24/7.',
      'Kavalir Labs builds AI customer support solutions for businesses in Malta and worldwide, designed around your existing systems and the way your team works.',
    ],
    trust: ['24/7 availability', 'Security-focused', 'Custom integrations'],
  },
  benefits: {
    label: 'Business Benefits',
    heading: 'Faster customer support. Less work for your team.',
    description: 'Give your customers the support they need while freeing your team to focus on work that matters.',
    items: [
      {
        icon: 'clock',
        title: 'Available around the clock',
        description: 'Respond to customer enquiries outside business hours, including weekends and public holidays.',
      },
      {
        icon: 'bolt',
        title: 'Faster response times',
        description: 'Provide immediate answers to common questions without making customers wait.',
      },
      {
        icon: 'coins',
        title: 'Lower operational costs',
        description: 'Reduce the time and resources spent handling repetitive customer enquiries.',
      },
      {
        icon: 'users',
        title: 'Reduced team workload',
        description: 'Free your employees from routine support tasks so they can focus on more complex customer needs.',
      },
      {
        icon: 'target',
        title: 'Capture more opportunities',
        description: 'Collect customer details and booking requests, even when your team is unavailable.',
      },
      {
        icon: 'trend',
        title: 'Scale without increasing headcount',
        description: 'Handle growing enquiry volumes without proportionally increasing your support team.',
      },
    ],
  },
  capabilities: {
    label: 'Capabilities',
    heading: 'AI chatbots, receptionists and automated support workflows.',
    description:
      'From answering simple questions to executing complex workflows, we build AI customer support solutions around your business requirements.',
    items: [
      {
        icon: 'chat',
        title: 'Intelligent customer enquiries',
        description: 'Answer questions using your business knowledge, product information, policies and documentation.',
      },
      {
        icon: 'calendar',
        title: 'Appointment scheduling',
        description: 'Check availability, schedule appointments, manage cancellations and send reminders.',
      },
      {
        icon: 'phone',
        title: 'AI voice receptionists',
        description: 'Handle incoming calls, respond to enquiries and route customers to the appropriate team.',
      },
      {
        icon: 'mail',
        title: 'Email support automation',
        description: 'Classify incoming emails, generate responses and automate routine support requests.',
      },
      {
        icon: 'channels',
        title: 'Multi-channel support',
        description: 'Support customers across websites, WhatsApp, email and other communication channels.',
      },
      {
        icon: 'database',
        title: 'Real-time business information',
        description: 'Retrieve order statuses, product availability, customer records and other live business data.',
      },
      {
        icon: 'flow',
        title: 'Automated support workflows',
        description: 'Create support tickets, update CRM records, process requests and trigger business actions.',
      },
      {
        icon: 'handoff',
        title: 'Intelligent human escalation',
        description: 'Transfer complex or sensitive enquiries to your team with the relevant conversation context.',
      },
      {
        icon: 'globe',
        title: 'Multilingual support',
        description: 'Communicate with customers in multiple languages without requiring a dedicated support team for each.',
      },
      {
        icon: 'chart',
        title: 'Analytics and insights',
        description: 'Identify recurring customer questions, monitor support performance and uncover opportunities for improvement.',
      },
    ],
    callout: {
      heading: 'Your business is unique. Your AI solution should be too.',
      description: 'These are just some of the possibilities. We design custom solutions around your processes, systems and business objectives.',
      action: 'Discuss your requirements',
    },
  },
  integrations: {
    heading: 'AI support that connects to the tools you already use.',
    description: 'Connect your AI customer support solution with your existing business systems, without unnecessarily replacing your technology.',
    items: [
      { icon: 'users', title: 'CRM systems' },
      { icon: 'calendar', title: 'Booking systems' },
      { icon: 'cart', title: 'E-commerce platforms' },
      { icon: 'headset', title: 'Helpdesk platforms' },
      { icon: 'database', title: 'Databases and APIs' },
      { icon: 'channels', title: 'Communication tools' },
    ],
    note: "Integration capabilities depend on the availability of suitable interfaces, permissions and access to the client's existing systems.",
  },
  demos: {
    label: 'See It in Action',
    heading: 'How an AI receptionist handles customer enquiries.',
    description: 'See how an AI-powered receptionist handles customer enquiries, captures booking requests and works alongside your team.',
    items: [
      {
        title: 'AI receptionist for a dental clinic',
        description: 'A potential customer contacts a dental clinic outside working hours. Instead of waiting until the next business day, they receive immediate assistance.',
        features: [
          'Answers questions using existing business information.',
          'Captures appointment requests and customer details.',
          'Forwards relevant information to the team.',
          'Escalates enquiries when human assistance is required.',
        ],
        disclaimer: 'The clinic is fictional. The AI responses are real.',
        video: {
          src: '/videos/ai-receptionist-demo.mp4',
          poster: '/videos/ai-receptionist-demo-poster.webp',
          portrait: true,
          // First public deployment containing the recording (commit 5df294d).
          uploadDate: '2026-11-27',
          duration: 'PT1M1.275S',
        },
      },
    ],
    callout: {
      heading: 'Imagine what this could do for your business.',
      description: 'Every solution is customised to your business, your customers and your existing systems.',
      action: 'Discuss your use case',
    },
  },
  industries: {
    label: 'Industry Use Cases',
    heading: 'Customer support built for the way your industry works.',
    description: 'From small businesses to large enterprises, we design AI customer support solutions around the way your organisation operates.',
    items: [
      {
        title: 'Healthcare & Clinics',
        description: 'Handle patient enquiries, appointment scheduling, reminders and general practice information.',
      },
      {
        title: 'Real Estate',
        description: 'Answer property enquiries, qualify prospective buyers and tenants, and arrange property viewings.',
      },
      {
        title: 'Hospitality & Tourism',
        description: 'Manage guest enquiries, reservation requests, service information and multilingual support.',
      },
      {
        title: 'Retail & E-commerce',
        description: 'Answer product questions, track orders, handle return requests and provide personalised assistance.',
      },
      {
        title: 'Professional Services',
        description: 'Qualify prospective clients, schedule consultations and respond to routine service enquiries.',
      },
      {
        title: 'Financial Services & Insurance',
        description: 'Handle general service enquiries, collect information securely and route sensitive requests to qualified staff.',
      },
      {
        title: 'Gaming & iGaming',
        description: 'Handle routine account enquiries, explain platform features and escalate sensitive or responsible gaming matters.',
      },
      {
        title: 'Logistics & Transportation',
        description: 'Provide shipment updates, delivery information and automated customer notifications.',
      },
      {
        title: 'Education & Training',
        description: 'Answer course enquiries, assist with enrolment and provide student support.',
      },
    ],
    callout: {
      heading: "Don't see your industry?",
      description: 'Our solutions are not limited to specific industries. If your business handles customer enquiries, repetitive support tasks or complex customer workflows, we can help you explore what can be automated.',
      action: "Let's discuss your business",
    },
  },
  faq: {
    label: 'Frequently Asked Questions',
    heading: 'Answers about pricing, setup and ongoing support.',
    description: 'Everything you need to know about implementing AI customer support in your business.',
    items: [
      {
        question: 'What is AI customer support?',
        answer: ['AI customer support uses artificial intelligence to handle customer enquiries, provide information, execute routine tasks and assist your team. It can operate across websites, email, phone, WhatsApp and other communication channels.'],
      },
      {
        question: 'How much does an AI customer support solution cost?',
        answer: ['Pricing depends on the complexity of your requirements, integrations and expected usage. We offer tailored solutions for businesses of different sizes and provide transparent pricing following an initial consultation.'],
      },
      {
        question: 'Can AI integrate with my existing business systems?',
        answer: ['Yes, where technically supported. We design solutions that integrate with existing CRM platforms, booking systems, databases, helpdesk software and other business applications.'],
      },
      {
        question: 'Will AI replace my customer support team?',
        answer: ['Our solutions are designed to complement your team by automating repetitive tasks, allowing employees to focus on complex enquiries and higher-value work.'],
      },
      {
        question: 'What happens if the AI cannot answer a question?',
        answer: ['We implement configurable safeguards and escalation mechanisms that allow the AI to transfer enquiries to your team rather than provide unsupported answers.'],
      },
      {
        question: 'Is my customer data secure and GDPR compliant?',
        answer: ['We design solutions with security and data protection in mind, including access controls, data minimisation and configurable retention policies. GDPR requirements are assessed according to your specific implementation.'],
      },
      {
        question: 'Can AI customer support handle multiple languages?',
        answer: ['Yes. Solutions can support multiple languages, including English and Maltese, subject to language-specific accuracy testing and your business requirements.'],
      },
      {
        question: 'How long does implementation take?',
        answer: ['Implementation timelines depend on the scope, complexity and required integrations. Simpler solutions can be delivered relatively quickly, while more advanced enterprise implementations require additional development and testing.'],
      },
      {
        question: 'Can the AI perform actions rather than just answer questions?',
        answer: ['Yes. Depending on your requirements and system integrations, AI can schedule appointments, update customer records, create support tickets and execute automated business workflows.'],
      },
      {
        question: 'Do you provide ongoing maintenance and support?',
        answer: ['Yes. We offer ongoing support, monitoring, maintenance and improvements to help your solution remain reliable and adapt to changing business requirements.'],
      },
      {
        question: 'Do you only work with businesses in Malta?',
        answer: ['No. Kavalir Labs is based in Malta, but we work with businesses worldwide. Our solutions can be developed, deployed and supported remotely.'],
      },
    ],
  },
  final: {
    label: "Let's Build Something Better",
    heading: 'Your customers deserve better. Your team deserves more time.',
    description: "Whether you're looking to automate routine customer enquiries or transform your entire customer support operation, we'll help you identify what's possible and build the right solution for your business.",
    trust: ['No obligation', 'Tailored solutions', 'Businesses of all sizes'],
    closing: 'Based in Malta. Serving businesses worldwide.',
  },
} satisfies ServicePageData;
