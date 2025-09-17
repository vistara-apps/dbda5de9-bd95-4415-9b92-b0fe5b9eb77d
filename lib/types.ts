export interface User {
  farcasterId: string;
  baseWalletAddress?: string;
  createdAt: Date;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  goalName: string;
  targetAmount: number;
  currentAmount: number;
  visualTheme: 'green' | 'blue' | 'purple' | 'yellow';
  createdAt: Date;
  isCompleted: boolean;
}

export interface Transaction {
  id: string;
  savingsGoalId: string;
  amount: number;
  timestamp: Date;
  transactionType: 'deposit' | 'withdrawal';
}

export interface Achievement {
  id: string;
  userId: string;
  achievementType: string;
  unlockedAt: Date;
}

export type JarTheme = 'green' | 'blue' | 'purple' | 'yellow';

export interface CreateGoalFormData {
  goalName: string;
  targetAmount: number;
  visualTheme: JarTheme;
}
