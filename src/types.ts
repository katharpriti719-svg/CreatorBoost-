export type PlanType = 'free' | 'pro';

export interface UserUsage {
  scripts: number;
  captions: number;
  lastReset: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  niche?: string;
  followerCount?: number;
  contentType?: string;
  plan: PlanType;
  usage: UserUsage;
  createdAt: string;
}

export interface Generation {
  id: string;
  userId: string;
  type: 'script' | 'idea' | 'caption';
  input: any;
  output: string;
  createdAt: string;
}

export interface ReelMetric {
  id: string;
  userId: string;
  title: string;
  seoTitle?: string;
  views: number;
  shares: number;
  saves: number;
  comments: number;
  date: string;
  createdAt: string;
}
