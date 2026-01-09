
export enum UrgencyLevel {
  GREEN = 'GREEN',
  YELLOW = 'YELLOW',
  RED = 'RED'
}

export interface TriageResponse {
  original_english: string;
  urgency: UrgencyLevel;
  recommendation_rw: string;
  reason_rw: string;
  disclaimer_rw: string;
}

export interface TriageState {
  loading: boolean;
  error: string | null;
  result: TriageResponse | null;
}
