// Mock data for MVP demonstration
import { Tenant, Document, FAQ, Ticket, Message } from '@/types';

export const mockTenant: Tenant = {
  id: 'acme',
  name: 'ACME Corporation',
  theme: {
    logo: '/acme-logo.svg',
    primaryColor: '#2563eb',
    secondaryColor: '#7c3aed',
    botName: 'ACME HR Assistant',
    botAvatar: '🤖',
  },
};

export const mockDocuments: Document[] = [
  {
    id: 'd_45',
    tenantId: 'acme',
    title: 'PTO Policy v3',
    audience: 'all',
    version: '3.0',
    lastUpdated: '2025-01-05',
    effectiveStart: '2025-01-01',
    sourceUri: 's3://acme-kb/pto-policy-v3.pdf',
    status: 'live',
    chunkCount: 24,
  },
  {
    id: 'd_46',
    tenantId: 'acme',
    title: 'Holiday Calendar 2025',
    audience: 'all',
    version: '1.0',
    lastUpdated: '2024-11-01',
    effectiveStart: '2025-01-01',
    effectiveEnd: '2025-12-31',
    sourceUri: 's3://acme-kb/holidays-2025.pdf',
    status: 'live',
    chunkCount: 8,
  },
  {
    id: 'd_47',
    tenantId: 'acme',
    title: 'Benefits Summary 2025',
    audience: 'all',
    version: '2.0',
    lastUpdated: '2024-10-15',
    effectiveStart: '2025-01-01',
    sourceUri: 's3://acme-kb/benefits-2025.pdf',
    status: 'live',
    chunkCount: 42,
  },
  {
    id: 'd_48',
    tenantId: 'acme',
    title: 'Manager PIP Guidelines',
    audience: 'manager',
    version: '1.2',
    lastUpdated: '2024-09-20',
    sourceUri: 's3://acme-kb/pip-guidelines.pdf',
    status: 'live',
    chunkCount: 18,
  },
];

export const mockFAQs: FAQ[] = [
  {
    id: 'faq_1',
    tenantId: 'acme',
    question: 'How many PTO days do I get?',
    answerMd: 'Full-time employees accrue **15 days** per year. Part-time employees accrue PTO on a pro-rated basis.',
    tags: ['pto', 'time-off', 'vacation'],
    synonyms: ['vacation days', 'paid time off', 'annual leave'],
    createdAt: '2024-10-01T10:00:00Z',
    updatedAt: '2024-10-01T10:00:00Z',
  },
  {
    id: 'faq_2',
    tenantId: 'acme',
    question: 'When do I get paid?',
    answerMd: 'Payroll is processed **bi-weekly** on Fridays. Direct deposit typically arrives by end of business day.',
    tags: ['payroll', 'payment', 'salary'],
    synonyms: ['pay schedule', 'payday', 'salary payment'],
    createdAt: '2024-10-01T10:00:00Z',
    updatedAt: '2024-10-01T10:00:00Z',
  },
  {
    id: 'faq_3',
    tenantId: 'acme',
    question: 'How do I access my W-2?',
    answerMd: 'W-2 forms are available in the **Employee Portal** by January 31st each year. Login at portal.acme.com and navigate to Tax Documents.',
    tags: ['tax', 'w2', 'documents'],
    synonyms: ['tax form', 'W2', 'tax documents'],
    createdAt: '2024-10-01T10:00:00Z',
    updatedAt: '2024-10-01T10:00:00Z',
  },
];

export const mockTickets: Ticket[] = [
  {
    id: 'ZEND-123',
    tenantId: 'acme',
    externalRef: 'ZEND-123',
    caseType: 'payroll_issue',
    severity: 'P1',
    status: 'in_progress',
    user: {
      id: 'u_123',
      email: 'jane.doe@acme.com',
    },
    subject: 'Paycheck discrepancy - missing overtime hours',
    context: {
      intent: 'payroll',
      confidence: 0.41,
      policyHits: ['PTO Policy v3'],
    },
    createdAt: '2025-11-20T14:30:00Z',
    updatedAt: '2025-11-21T09:15:00Z',
  },
  {
    id: 'ZEND-124',
    tenantId: 'acme',
    externalRef: 'ZEND-124',
    caseType: 'harassment',
    severity: 'P1',
    status: 'open',
    user: {
      id: 'u_456',
      email: 'john.smith@acme.com',
    },
    subject: 'Workplace concern - escalated by bot',
    context: {
      intent: 'harassment',
      confidence: 0.89,
    },
    createdAt: '2025-11-21T16:45:00Z',
  },
  {
    id: 'ZEND-125',
    tenantId: 'acme',
    caseType: 'benefits_question',
    severity: 'P3',
    status: 'resolved',
    user: {
      id: 'u_789',
      email: 'sarah.johnson@acme.com',
    },
    subject: 'Question about dental coverage',
    context: {
      intent: 'benefits',
      confidence: 0.72,
      policyHits: ['Benefits Summary 2025'],
    },
    createdAt: '2025-11-18T11:20:00Z',
    updatedAt: '2025-11-19T10:00:00Z',
  },
];

export const mockMessages: Message[] = [
  {
    id: 'msg_1',
    conversationId: 'conv_1',
    role: 'user',
    content: 'How many PTO days do I get?',
    createdAt: '2025-11-22T10:00:00Z',
  },
  {
    id: 'msg_2',
    conversationId: 'conv_1',
    role: 'assistant',
    content: 'Full-time employees accrue **15 days** per year. Part-time employees accrue PTO on a pro-rated basis. You can carry over up to 5 unused days to the next calendar year.',
    citations: [
      {
        docId: 'd_45',
        title: 'PTO Policy v3',
        lastUpdated: '2025-01-05',
      },
    ],
    confidence: 0.92,
    createdAt: '2025-11-22T10:00:03Z',
  },
];


