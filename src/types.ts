export interface Goal {
  id: string;
  title: string;
  targetAge: number;
  description?: string;
  aiInsight?: string;
  status: 'pending' | 'achieved';
}

export interface UserStats {
  currentAge: number;
  name: string;
}

export interface TimelineData {
  user: UserStats;
  goals: Goal[];
}
