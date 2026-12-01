export const serviceNavigation = {
  aiCustomerSupport: {
    name: 'AI Customer Support & Receptionists',
    path: '/services/ai-customer-support/',
  },
  administrativeAutomation: {
    name: 'Administrative & Document Automation',
    path: '/services/administrative-automation/',
  },
  customAiSolutions: {
    name: 'Custom AI Solutions & Consulting',
    path: '/services/custom-ai-solutions/',
  },
  businessProcessAutomation: {
    name: 'Business Process Automation & Integration',
    path: '/services/business-process-automation/',
  },
  salesLeadAutomation: {
    name: 'Sales & Lead Automation',
    path: '/services/sales-lead-automation/',
  },
} as const;

export type ServiceLink = (typeof serviceNavigation)[keyof typeof serviceNavigation];

export const SERVICES_URL = '/#services';
export const BLOG_URL = '/blog/';
export const CONTACT_URL = '/#contact';
export const CALENDLY_URL = 'https://calendly.com/kavalirlabs/meeting-30-minutes';
export const ORGANIZATION_ID = '/#organization';
export const WEBSITE_ID = '/#website';
export const SITE_NAME = 'Kavalir Labs';
