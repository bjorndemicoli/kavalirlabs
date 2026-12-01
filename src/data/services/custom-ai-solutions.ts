import { serviceNavigation } from '../site';
import type { ServicePageData } from './types';

export const customAiSolutions = {
  ...serviceNavigation.customAiSolutions,
  serviceType: 'Custom AI development and consulting',
  seo: {
    title: 'Custom AI Solutions & AI Consulting | Kavalir Labs',
    description:
      'Custom AI development and consulting for businesses. We build intelligent agents, AI assistants and secure AI solutions tailored to your business requirements.',
  },
  hero: {
    label: 'Your business. Your challenges. Your AI solution.',
    heading: 'Custom AI Solutions & Consulting',
    description: [
      'From intelligent AI agents and internal business assistants to private AI deployments, we design, build and integrate custom AI solutions that solve real business challenges.',
    ],
    trust: ['Custom AI development', 'Intelligent AI agents', 'AI strategy & consulting'],
    secondaryAction: 'capabilities',
  },
  useCases: {
    heading: 'What Can Custom AI Do for Your Business?',
    description: 'Practical applications for improving access to knowledge, making better use of business data and coordinating work.',
    items: [
      {
        icon: 'database',
        title: 'Internal Knowledge Assistant',
        description: 'Help employees find answers across company documents, policies and procedures.',
      },
      {
        icon: 'chart',
        title: 'Business Data Assistant',
        description: 'Ask questions about business data using natural language.',
      },
      {
        icon: 'flow',
        title: 'Intelligent AI Agents',
        description: 'Coordinate complex tasks across multiple systems with configurable human oversight.',
      },
      {
        icon: 'lock',
        title: 'Private AI Applications',
        description: 'Use AI within controlled infrastructure to meet sensitive data requirements.',
      },
    ],
  },
  benefits: {
    label: 'Business Benefits',
    heading: 'AI Built Around Your Business',
    description: 'Develop AI capabilities around your requirements, controls and long-term operational goals.',
    items: [
      {
        icon: 'chip',
        title: 'Tailored solutions',
        description: 'Solve specific business challenges without being limited by predefined software.',
      },
      {
        icon: 'chart',
        title: 'Smarter decisions',
        description: 'Turn business knowledge and data into actionable insights.',
      },
      {
        icon: 'target',
        title: 'Greater control',
        description: 'Maintain control over your data, AI infrastructure and business processes.',
      },
      {
        icon: 'trend',
        title: 'Built to scale',
        description: 'Develop AI solutions that evolve alongside your business.',
      },
    ],
  },
  capabilities: {
    label: 'Capabilities',
    heading: 'Custom AI Development & Consulting Services',
    description: 'Combine bespoke development and expert consulting to create AI solutions that are practical, secure and maintainable.',
    items: [
      {
        icon: 'sparkles',
        title: 'Custom AI Agents',
        description: 'Build intelligent agents that perform tasks, interact with business systems and coordinate complex operations.',
        relatedService: {
          before: 'Connect custom AI solutions with existing business systems through our',
          service: serviceNavigation.businessProcessAutomation,
          after: 'services.',
        },
      },
      {
        icon: 'users',
        title: 'AI Business Assistants',
        description: 'Empower employees with AI assistants that access business knowledge and support everyday tasks.',
        relatedService: {
          before: 'Explore how intelligent assistants can improve customer interactions with our',
          service: serviceNavigation.aiCustomerSupport,
          after: 'solutions.',
        },
      },
      {
        icon: 'database',
        title: 'AI Knowledge Management',
        description: 'Search internal documents, retrieve relevant information and generate answers grounded in company data.',
      },
      {
        icon: 'chart',
        title: 'AI-Powered Analytics',
        description: 'Extract insights from business data to support informed decision-making.',
      },
      {
        icon: 'chip',
        title: 'Private AI & Custom Applications',
        description: 'Develop bespoke AI applications with cloud, private or on-premises deployment options.',
      },
      {
        icon: 'clipboard',
        title: 'AI Consulting & Strategy',
        description: 'Identify valuable AI opportunities, assess technical feasibility and develop an implementation roadmap.',
      },
    ],
    callout: {
      heading: 'Have a specific AI idea or challenge?',
      description: 'We can assess feasibility, define a practical roadmap and build a solution around your requirements.',
      action: 'Discuss your requirements',
    },
  },
  process: {
    heading: 'From AI Strategy to Implementation',
    description: 'A structured delivery process keeps requirements, architecture and business outcomes aligned.',
    items: [
      { icon: 'chat', title: '01 — Discover', description: 'Understand your business challenges, requirements and opportunities for AI.' },
      { icon: 'clipboard', title: '02 — Design', description: 'Define the architecture, technology, integrations and success criteria.' },
      { icon: 'chip', title: '03 — Develop', description: 'Build, test and validate your custom AI solution against real business requirements.' },
      { icon: 'flow', title: '04 — Deploy & Optimise', description: 'Integrate the solution into your operations, monitor performance and continuously improve it.' },
    ],
  },
  security: {
    heading: 'Built for Real Business Operations',
    description: 'We engineer custom AI solutions with security, reliability and scalability in mind, ensuring your business retains control over its data and operations.',
    items: [
      'Secure architecture and controlled data access.',
      'Configurable AI guardrails and human oversight.',
      'Cloud, private and on-premises deployment options.',
      'Continuous monitoring and performance optimisation.',
      'Maintainable architecture designed for scalability.',
    ],
  },
  faq: {
    label: 'Frequently Asked Questions',
    heading: 'Frequently Asked Questions About Custom AI Solutions',
    description: 'Find answers to common questions about custom AI development, consulting, privacy and deployment.',
    items: [
      {
        question: 'What are custom AI solutions?',
        answer: ['Custom AI solutions are applications designed around specific business requirements, processes and data rather than relying solely on off-the-shelf AI software.'],
      },
      {
        question: 'Can you develop custom AI agents for my business?',
        answer: ['Yes. We build intelligent AI agents that interact with business systems, perform tasks and coordinate complex operations within defined guardrails.'],
      },
      {
        question: 'Can AI solutions be deployed privately?',
        answer: ['Yes. Depending on your requirements, we can design solutions for cloud, private infrastructure or on-premises environments.'],
      },
      {
        question: 'Do you offer AI consulting without development?',
        answer: ['Yes. We help businesses identify AI opportunities, evaluate technologies, assess feasibility and develop practical implementation strategies.'],
      },
      {
        question: 'How much does custom AI development cost?',
        answer: ['Pricing depends on solution complexity, infrastructure, integrations and ongoing support requirements. We provide a tailored proposal following a free consultation.'],
      },
      {
        question: 'Do you provide AI consulting outside Malta?',
        answer: ['Yes. Kavalir Labs is based in Malta and provides custom AI development and consulting services to businesses worldwide.'],
      },
    ],
  },
  final: {
    heading: 'Turn Your AI Ideas Into Business Solutions.',
    description: "Whether you're exploring AI opportunities or have a specific project in mind, we can help you turn your requirements into practical, reliable solutions.",
    trust: ['No obligation. Solutions tailored to your business.'],
    closing: '',
  },
} satisfies ServicePageData;
