
export enum LeadScore {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface LeadStatus {
  intent: string;
  score: LeadScore;
  escalate: boolean;
  lastUpdate: string;
  emotion?: string;
  strategy?: string;
  conversionProbability?: number;
  mismatchCount?: number;
  spamScore?: number;
  spamSignals?: string[];
  isSpam?: boolean;
  aiProbability?: number;
  aiSignals?: string[];
}

export interface Message {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface LeadDetails {
  name?: string;
  company?: string;
  email?: string;
  budget?: string;
  timeline?: string;
  useCase?: string;
}

export interface CallSession {
  id: string;
  status: 'idle' | 'active' | 'connected' | 'ended';
  leadStatus: LeadStatus;
  leadDetails: LeadDetails;
  history: Message[];
}

export interface CallRecord extends CallSession {
  duration: string;
  timestamp: string;
}

export type ViewType = 'live' | 'history' | 'analytics' | 'escalations' | 'settings';
