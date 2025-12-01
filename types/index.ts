// Core Types for HR Hotline Bot MVP

export interface Tenant {
  id: string;
  name: string;
  theme: TenantTheme;
}

export interface TenantTheme {
  logo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  botName?: string;
  botAvatar?: string;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  role: 'employee' | 'manager' | 'lva_analyst' | 'tenant_admin';
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  citations?: Citation[];
  confidence?: number;
  actions?: Action[];
  createdAt: string;
}

export interface Citation {
  docId: string;
  title: string;
  lastUpdated: string;
}

export interface Action {
  type: 'open_ticket' | 'clarify' | 'handoff';
  suggested: boolean;
  label?: string;
}

export interface Conversation {
  id: string;
  tenantId: string;
  userId: string;
  channel: 'web' | 'teams' | 'slack';
  messages: Message[];
  createdAt: string;
}

export interface Document {
  id: string;
  tenantId: string;
  title: string;
  audience: 'all' | 'manager';
  version: string;
  lastUpdated: string;
  effectiveStart?: string;
  effectiveEnd?: string;
  sourceUri: string;
  status: 'uploading' | 'parsing' | 'indexed' | 'live' | 'error';
  chunkCount?: number;
}

export interface FAQ {
  id: string;
  tenantId: string;
  question: string;
  answerMd: string;
  tags: string[];
  synonyms?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Ticket {
  id: string;
  tenantId: string;
  externalRef?: string;
  caseType: string;
  severity: 'P1' | 'P2' | 'P3' | 'P4';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  user: {
    id: string;
    email: string;
  };
  subject: string;
  transcript?: Message[];
  context?: {
    intent?: string;
    confidence?: number;
    policyHits?: string[];
  };
  createdAt: string;
  updatedAt?: string;
}

export interface ChatRequest {
  tenantId: string;
  user: {
    id: string;
    role: string;
    email: string;
  };
  message: string;
  channel: string;
  conversationId?: string;
}

export interface ChatResponse {
  reply: string;
  citations?: Citation[];
  confidence?: number;
  actions?: Action[];
  handoff?: boolean;
  conversationId: string;
}


