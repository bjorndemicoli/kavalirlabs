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
// Linked from the footer. The LinkedIn and Facebook pages are also named to search engines.
export const LINKEDIN_URL = 'https://www.linkedin.com/company/kavalirlabs';
export const FACEBOOK_URL = 'https://www.facebook.com/kavalirlabs';
// Opens a WhatsApp chat. The number is written in full with the country code (356) and no plus sign or spaces.
export const WHATSAPP_URL = 'https://wa.me/35699112230';
export const ORGANIZATION_ID = '/#organization';
export const WEBSITE_ID = '/#website';
export const SITE_NAME = 'Kavalir Labs';
