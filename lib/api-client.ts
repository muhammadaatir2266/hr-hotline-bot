// API client layer for backend integration (Phase 2)
// Currently returns mock data for Phase 1 frontend development

import { ChatRequest, ChatResponse, Document, FAQ, Ticket } from '@/types';
import { mockDocuments, mockFAQs, mockTickets, mockMessages } from './mock-data';

// API_BASE_URL will be used in Phase 2 for real API calls
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api/v1';

// Helper to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const apiClient = {
  // Chat endpoints
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    await delay(800); // Simulate network delay
    
    // Mock response based on message content
    const message = request.message.toLowerCase();
    
    if (message.includes('pto') || message.includes('vacation')) {
      return {
        conversationId: 'conv_' + Date.now(),
        reply: 'Full-time employees accrue **15 days** per year. Part-time employees accrue PTO on a pro-rated basis. You can carry over up to 5 unused days to the next calendar year.',
        citations: [
          {
            docId: 'd_45',
            title: 'PTO Policy v3',
            lastUpdated: '2025-01-05',
          },
        ],
        confidence: 0.92,
        actions: [
          {
            type: 'open_ticket',
            suggested: false,
            label: 'Talk to HR',
          },
        ],
      };
    }
    
    if (message.includes('harassment') || message.includes('discrimination')) {
      return {
        conversationId: 'conv_' + Date.now(),
        reply: 'This topic may require review by HR. I can open a confidential ticket now and someone will reach out to you within 24 hours.',
        confidence: 0.89,
        actions: [
          {
            type: 'open_ticket',
            suggested: true,
            label: 'Open Confidential Ticket',
          },
        ],
        handoff: true,
      };
    }
    
    return {
      conversationId: 'conv_' + Date.now(),
      reply: "I understand you're asking about " + request.message + ". Let me help you with that. Based on our policies, I'd recommend reaching out to HR for specific guidance on this matter.",
      confidence: 0.65,
      actions: [
        {
          type: 'open_ticket',
          suggested: false,
          label: 'Talk to HR',
        },
      ],
    };
  },

  // Document endpoints
  async getDocuments(tenantId: string): Promise<Document[]> {
    await delay(300);
    return mockDocuments.filter(doc => doc.tenantId === tenantId);
  },

  async uploadDocument(file: File, metadata: Partial<Document>): Promise<Document> {
    await delay(1500);
    const newDoc: Document = {
      id: 'd_' + Date.now(),
      tenantId: metadata.tenantId || 'acme',
      title: file.name,
      audience: metadata.audience || 'all',
      version: '1.0',
      lastUpdated: new Date().toISOString().split('T')[0],
      sourceUri: 's3://temp/' + file.name,
      status: 'indexed',
      chunkCount: 0,
    };
    return newDoc;
  },

  async deleteDocument(docId: string): Promise<void> {
    await delay(300);
    console.log('Deleted document:', docId);
  },

  // FAQ endpoints
  async getFAQs(tenantId: string): Promise<FAQ[]> {
    await delay(300);
    return mockFAQs.filter(faq => faq.tenantId === tenantId);
  },

  async createFAQ(faq: Omit<FAQ, 'id' | 'createdAt' | 'updatedAt'>): Promise<FAQ> {
    await delay(300);
    const newFAQ: FAQ = {
      ...faq,
      id: 'faq_' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return newFAQ;
  },

  async updateFAQ(id: string, updates: Partial<FAQ>): Promise<FAQ> {
    await delay(300);
    const existing = mockFAQs.find(f => f.id === id);
    if (!existing) throw new Error('FAQ not found');
    return {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
  },

  async deleteFAQ(id: string): Promise<void> {
    await delay(300);
    console.log('Deleted FAQ:', id);
  },

  // Ticket endpoints
  async getTickets(tenantId: string): Promise<Ticket[]> {
    await delay(300);
    return mockTickets.filter(ticket => ticket.tenantId === tenantId);
  },

  async getTicket(id: string): Promise<Ticket> {
    await delay(300);
    const ticket = mockTickets.find(t => t.id === id);
    if (!ticket) throw new Error('Ticket not found');
    return {
      ...ticket,
      transcript: mockMessages,
    };
  },

  async createTicket(ticket: Partial<Ticket>): Promise<Ticket> {
    await delay(500);
    const newTicket: Ticket = {
      id: 'ZEND-' + Math.floor(Math.random() * 1000),
      tenantId: ticket.tenantId || 'acme',
      caseType: ticket.caseType || 'general',
      severity: ticket.severity || 'P3',
      status: 'open',
      user: ticket.user || { id: 'unknown', email: 'unknown@example.com' },
      subject: ticket.subject || 'New ticket',
      context: ticket.context,
      createdAt: new Date().toISOString(),
    };
    return newTicket;
  },
};

