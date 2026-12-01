import { serviceNavigation } from '../site';
import type { ServicePageData } from './types';

export const businessProcessAutomation = {
  ...serviceNavigation.businessProcessAutomation,
  serviceType: 'Business process automation and system integration',
  seo: {
    title: 'Business Process Automation & Integration | Kavalir Labs',
    description:
      'Streamline business operations with workflow automation, API integrations and automated approvals. Connect your systems and reduce repetitive manual work.',
  },
  hero: {
    label: 'Connected systems. Smarter operations.',
    heading: 'Business Process Automation & Integration',
    description: [
      'Connect your existing systems, automate repetitive workflows and streamline business operations with reliable automation solutions built around your processes.',
    ],
    trust: ['Workflow automation', 'System integration', 'Automated approvals'],
    secondaryAction: 'demo',
  },
  demos: {
    heading: 'See Business Process Automation in Action',
    description: 'Discover how connected business systems can automate customer onboarding, re-engagement and subscription management, reducing manual work throughout the customer lifecycle.',
    items: [
      {
        title: 'Customer Lifecycle Automation',
        description: 'This demonstration illustrates how customer signups, inactivity and subscription renewals can trigger automated workflows across multiple business systems.',
        features: [
          'Automated customer onboarding and CRM updates.',
          'Personalised communications and welcome rewards.',
          'Customer inactivity detection and re-engagement.',
          'Automated subscription renewals and payment notifications.',
        ],
        supportingText: 'Customer lifecycle automation is one example. The same approach can be adapted to a wide range of business processes and system integrations.',
        disclaimer: 'Illustrative demonstration using fictional customer information.',
        transcript: [
          'A customer signs up for a premium membership at the fictional Larkwell Club and gives marketing consent. The workflow creates an active CRM record and sends a welcome email.',
          'The workflow checks eligibility, credits a €10 welcome bonus and adds the customer to the newsletter after confirming their marketing consent.',
          'After 30 days without activity, the workflow detects that the customer is inactive, checks their communication preferences and sends a re-engagement email.',
          'As the membership renewal approaches, the workflow sends a reminder. On the renewal date it processes the €29.99 recurring payment, renews the membership and sends a receipt.',
        ],
        video: {
          src: '/videos/customer-lifecycle-automation-demo.mp4',
          poster: '/videos/customer-lifecycle-automation-demo-poster.webp',
          uploadDate: '2026-11-29',
          duration: 'PT34.084S',
          portrait: true,
        },
      },
    ],
  },
  useCases: {
    heading: 'What Business Processes Can You Automate?',
    description: 'Common opportunities for connecting operations, reducing manual handovers and applying consistent business rules.',
    items: [
      {
        icon: 'cart',
        title: 'Order Management',
        description: 'Connect orders, inventory, fulfilment and customer notifications.',
      },
      {
        icon: 'clipboard',
        title: 'Approval Workflows',
        description: 'Automate purchase requests, expense approvals and internal authorisations.',
      },
      {
        icon: 'users',
        title: 'Employee Onboarding',
        description: 'Coordinate account creation, onboarding tasks and departmental notifications.',
      },
      {
        icon: 'database',
        title: 'Data Synchronisation',
        description: 'Keep customer, product and operational information consistent across applications.',
      },
    ],
  },
  benefits: {
    label: 'Business Benefits',
    heading: 'Streamline Operations. Eliminate Inefficiencies.',
    description: 'Create clearer workflows and connected operations while keeping exceptions and approvals under control.',
    items: [
      {
        icon: 'bolt',
        title: 'Reduce manual work',
        description: 'Automate repetitive tasks and free your team to focus on higher-value activities.',
      },
      {
        icon: 'flow',
        title: 'Connected systems',
        description: 'Eliminate data silos and unnecessary manual transfers between applications.',
      },
      {
        icon: 'clock',
        title: 'Faster operations',
        description: 'Reduce processing delays and unnecessary handovers between teams.',
      },
      {
        icon: 'trend',
        title: 'Improve efficiency',
        description: 'Scale business operations without proportionally increasing operational costs.',
      },
    ],
  },
  capabilities: {
    label: 'Capabilities',
    heading: 'Business Process Automation & Integration Services',
    description: 'Combine rule-based workflow automation, integrations and AI where it provides practical value.',
    items: [
      {
        icon: 'flow',
        title: 'Workflow Automation',
        description: 'Automate repetitive, multi-step business processes across departments and applications.',
        relatedService: {
          before: 'Extend business automation into lead management, CRM updates and customer acquisition with our',
          service: serviceNavigation.salesLeadAutomation,
          after: 'services.',
        },
      },
      {
        icon: 'channels',
        title: 'API & System Integration',
        description: 'Connect existing software, platforms and databases to enable seamless information exchange.',
      },
      {
        icon: 'database',
        title: 'ERP Integration',
        description: 'Connect enterprise resource planning systems with other business applications and operational workflows.',
      },
      {
        icon: 'handoff',
        title: 'Automated Approvals',
        description: 'Route requests, manage approvals and trigger subsequent actions based on business rules.',
        relatedService: {
          before: 'Streamline document-heavy workflows with our',
          service: serviceNavigation.administrativeAutomation,
          after: 'solutions.',
        },
      },
      {
        icon: 'chart',
        title: 'Data Synchronisation',
        description: 'Keep information consistent across multiple business systems without manual data entry.',
      },
      {
        icon: 'sparkles',
        title: 'AI-Powered Workflow Automation',
        description: 'Incorporate intelligent decision support, classification and automated actions where AI adds value.',
      },
    ],
    callout: {
      heading: 'Have a process that crosses multiple systems?',
      description: 'We can define the workflow, integrations and approval rules around your operational requirements.',
      action: 'Discuss your requirements',
    },
  },
  process: {
    heading: 'From Manual Processes to Automated Workflows',
    description: 'A structured approach keeps automation aligned with your operational rules and existing systems.',
    items: [
      { icon: 'chat', title: '01 — Analyse', description: 'Identify repetitive tasks, operational bottlenecks and integration requirements.' },
      { icon: 'clipboard', title: '02 — Design', description: 'Define workflows, business rules, system integrations and approval requirements.' },
      { icon: 'flow', title: '03 — Automate', description: 'Build, integrate and test automation solutions around your existing processes.' },
      { icon: 'chart', title: '04 — Monitor & Optimise', description: 'Monitor workflow execution, handle exceptions and improve operational performance.' },
    ],
  },
  security: {
    heading: 'Reliable Automation. Connected Operations.',
    description: 'Our business process automation solutions are designed to maintain operational reliability, protect business data and keep your team in control.',
    items: [
      'Secure integrations and controlled access.',
      'Automated error handling and recovery.',
      'Configurable business rules and human approvals.',
      'Workflow monitoring and audit trails.',
      'Scalable and maintainable architecture.',
    ],
  },
  faq: {
    label: 'Frequently Asked Questions',
    heading: 'Frequently Asked Questions About Business Process Automation',
    description: 'Find answers to common questions about workflow automation, integrations and implementation.',
    items: [
      {
        question: 'What is business process automation?',
        answer: ['Business process automation uses technology to automate repetitive tasks, connect systems and streamline multi-step business operations.'],
      },
      {
        question: 'What business processes can be automated?',
        answer: ['Common examples include order processing, employee onboarding, approval workflows, inventory updates and data synchronisation between applications.'],
      },
      {
        question: 'Can you integrate with our existing software?',
        answer: ['Yes. We develop integrations with existing ERP systems, CRM platforms, databases and business applications, subject to technical compatibility.'],
      },
      {
        question: 'Does business process automation always require AI?',
        answer: ['No. We combine traditional rule-based automation with AI where it adds measurable value, selecting the most appropriate technology for each process.'],
      },
      {
        question: 'How much does business process automation cost?',
        answer: ['Pricing depends on workflow complexity, integration requirements and ongoing support needs. We provide a tailored proposal following a free consultation.'],
      },
      {
        question: 'Do you provide business process automation services outside Malta?',
        answer: ['Yes. Kavalir Labs is based in Malta and provides workflow automation and system integration services to businesses worldwide.'],
      },
    ],
  },
  final: {
    heading: 'Make Your Business Work Smarter.',
    description: 'Discover how business process automation and system integration can eliminate repetitive work and improve operational efficiency.',
    trust: ['No obligation. Solutions tailored to your business.'],
    closing: '',
  },
} satisfies ServicePageData;
