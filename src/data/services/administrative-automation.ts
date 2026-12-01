import { serviceNavigation } from '../site';
import type { ServicePageData } from './types';

export const administrativeAutomation = {
  ...serviceNavigation.administrativeAutomation,
  serviceType: 'Administrative and document automation',
  seo: {
    title: 'AI Document Processing & Administrative Automation | Kavalir Labs',
    description:
      'Automate document processing, data extraction, invoices and repetitive administrative tasks with custom AI solutions that reduce manual work and improve efficiency.',
  },
  hero: {
    label: 'Less paperwork. More productivity.',
    heading: 'Administrative & Document Automation',
    description: [
      'Automate repetitive administrative tasks, process documents intelligently and extract valuable information with AI solutions that integrate with your existing business systems.',
    ],
    trust: ['Document processing', 'Data extraction', 'Administrative workflows'],
  },
  demos: {
    label: 'See It in Action',
    heading: 'See AI Document Processing in Action',
    description: 'Discover how AI can extract information from business documents, validate it against predefined rules and flag exceptions for human review.',
    items: [
      {
        title: 'Document processing demonstration',
        description: 'Automatic document data extraction, validation against predefined business rules and exception identification for human review. Invoice processing is one example. The same approach can be adapted to other business documents.',
        features: [
          'Automatic document data extraction',
          'Validation against business rules',
          'Identification of discrepancies',
          'Human review when required',
        ],
        transcript: [
          'An example invoice from Acme Office Supplies arrives as a PDF. The workflow extracts the invoice number, supplier, purchase order and €472 total.',
          'It confirms the supplier is approved, finds no duplicate invoice, and checks the amounts, VAT, purchase order and bank details. After every check passes, it creates the accounting entry.',
          'A second invoice passes the supplier, duplicate and amount checks, but its bank details differ from the approved record. The workflow stops, flags the invoice for review and notifies the finance team.',
          'The video closes with the three steps: extract, validate and route.',
        ],
        video: {
          src: '/videos/administrative-automation-demo.mp4',
          poster: '/videos/administrative-automation-demo-poster.webp',
          uploadDate: '2026-11-29',
          duration: 'PT41.073S',
          schemaNote: 'Illustrative demonstration using a fictional invoice.',
          portrait: true,
        },
      },
    ],
    callout: {
      heading: 'Adapt document processing to your documents.',
      description: 'Invoice processing is one example. The same approach can be adapted to other business documents.',
      action: 'Discuss your requirements',
    },
  },
  benefits: {
    label: 'Business Benefits',
    heading: 'Less Administration. More Time for Your Business.',
    description: 'Reduce manual document work while keeping validation and exceptions under your team’s control.',
    items: [
      {
        icon: 'clock',
        title: 'Save valuable time',
        description: 'Reduce hours spent processing documents and entering data manually.',
      },
      {
        icon: 'target',
        title: 'Reduce human error',
        description: 'Validate extracted information before it reaches your business systems.',
      },
      {
        icon: 'bolt',
        title: 'Faster processing',
        description: 'Process documents and administrative requests without unnecessary delays.',
      },
      {
        icon: 'coins',
        title: 'Lower operational costs',
        description: 'Handle growing workloads without proportionally increasing administrative resources.',
      },
    ],
  },
  capabilities: {
    label: 'Capabilities',
    heading: 'Intelligent Document Processing & Administrative Automation',
    description: 'Automate document-heavy operations while retaining the controls and integrations your business requires.',
    items: [
      {
        icon: 'clipboard',
        title: 'Intelligent Document Processing',
        description: 'Automatically classify and process invoices, receipts, contracts, forms and other business documents.',
        relatedService: {
          before: 'For complex documents and specialised processing requirements, explore our',
          service: serviceNavigation.customAiSolutions,
          after: 'services.',
        },
      },
      {
        icon: 'database',
        title: 'Automated Data Extraction',
        description: 'Extract relevant information from PDFs, images, emails and spreadsheets.',
      },
      {
        icon: 'target',
        title: 'Data Validation',
        description: 'Check extracted information against business rules and flag discrepancies for review.',
      },
      {
        icon: 'mail',
        title: 'Email Automation',
        description: 'Classify incoming emails, process attachments and route requests to the appropriate team.',
      },
      {
        icon: 'chart',
        title: 'Reporting Automation',
        description: 'Collect business data and generate structured reports automatically.',
      },
      {
        icon: 'flow',
        title: 'System Integration',
        description: 'Transfer validated information into your existing accounting, ERP and business applications.',
        relatedService: {
          before: 'Connect document processing with approvals, data transfers and operational workflows through our',
          service: serviceNavigation.businessProcessAutomation,
          after: 'services.',
        },
      },
    ],
    callout: {
      heading: 'Need to automate a different document workflow?',
      description: 'We can adapt document automation to your document types, approval rules and existing systems.',
      action: 'Discuss your requirements',
    },
  },
  process: {
    heading: 'How Intelligent Document Processing Works',
    description: 'A controlled workflow helps ensure extracted information is validated before it is used.',
    items: [
      { icon: 'mail', title: '01 — Capture', description: 'Receive documents from emails, uploads or existing business systems.' },
      { icon: 'sparkles', title: '02 — Extract', description: 'Classify documents and extract relevant information using AI.' },
      { icon: 'target', title: '03 — Validate', description: 'Check extracted data against business rules and flag exceptions for human review.' },
      { icon: 'flow', title: '04 — Integrate', description: 'Transfer validated and authorised data into your existing systems.' },
    ],
  },
  security: {
    heading: 'Accurate Data. Reliable Automation.',
    description: 'Our administrative automation solutions incorporate validation rules, secure integrations and human oversight to help maintain data accuracy and protect sensitive business information.',
    items: [
      'Automated validation and discrepancy detection.',
      'Human approval where required.',
      'Secure data handling and access controls.',
      'Monitoring, error handling and audit trails.',
    ],
  },
  faq: {
    label: 'Frequently Asked Questions',
    heading: 'Frequently Asked Questions About Document Automation',
    description: 'Find answers to common questions about document processing, validation, integration and deployment.',
    items: [
      {
        question: 'What is intelligent document processing?',
        answer: ['Intelligent document processing uses AI to classify documents, extract relevant information and validate data, reducing the need for manual processing.'],
      },
      {
        question: 'What types of documents can you automate?',
        answer: ['We can process invoices, receipts, contracts, purchase orders, application forms and other structured or unstructured business documents.'],
      },
      {
        question: 'What happens if the extracted information is incorrect?',
        answer: ['Validation rules can identify discrepancies and route exceptions to your team for review before information is transferred to your systems.'],
      },
      {
        question: 'Can document automation integrate with our accounting software?',
        answer: ['Yes. We build integrations with existing accounting software, ERP systems, databases and business applications, subject to compatibility.'],
      },
      {
        question: 'How much does document automation cost?',
        answer: ['Pricing depends on document complexity, processing volumes, validation requirements and system integrations. We provide a tailored proposal following a free consultation.'],
      },
      {
        question: 'Do you provide document automation services outside Malta?',
        answer: ['Yes. Kavalir Labs is based in Malta and provides administrative and document automation solutions to businesses worldwide.'],
      },
    ],
  },
  final: {
    heading: 'Spend Less Time on Administration.',
    description: 'Discover how intelligent document processing and administrative automation can reduce manual work and improve your business operations.',
    trust: ['No obligation. Solutions tailored to your business.'],
    closing: '',
  },
} satisfies ServicePageData;
