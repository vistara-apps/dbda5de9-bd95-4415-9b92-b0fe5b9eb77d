// API client functions for GoalJar

const API_BASE = '/api';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export interface UserStats {
  totalSaved: number;
  activeGoals: number;
  completedGoals: number;
  totalTransactions: number;
  achievementsCount: number;
}

// User API
export async function createOrUpdateUser(farcasterId: string, baseWalletAddress?: string) {
  try {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        farcasterId,
        baseWalletAddress,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const user = await response.json();
    return { data: user };
  } catch (error) {
    console.error('Error creating/updating user:', error);
    return { error: 'Failed to create or update user' };
  }
}

export async function getUser(farcasterId: string) {
  try {
    const response = await fetch(`${API_BASE}/users?farcasterId=${encodeURIComponent(farcasterId)}`);

    if (!response.ok) {
      if (response.status === 404) {
        return { data: null };
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const user = await response.json();
    return { data: user };
  } catch (error) {
    console.error('Error fetching user:', error);
    return { error: 'Failed to fetch user' };
  }
}

// Goals API
export async function createGoal(goalData: {
  userId: string;
  goalName: string;
  targetAmount: number;
  visualTheme: string;
}) {
  try {
    const response = await fetch(`${API_BASE}/goals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(goalData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const goal = await response.json();
    return { data: goal };
  } catch (error) {
    console.error('Error creating goal:', error);
    return { error: 'Failed to create goal' };
  }
}

export async function getUserGoals(userId: string) {
  try {
    const response = await fetch(`${API_BASE}/goals?userId=${encodeURIComponent(userId)}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const goals = await response.json();
    return { data: goals };
  } catch (error) {
    console.error('Error fetching goals:', error);
    return { error: 'Failed to fetch goals' };
  }
}

export async function updateGoal(goalId: string, updates: Partial<any>) {
  try {
    const response = await fetch(`${API_BASE}/goals/${goalId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const goal = await response.json();
    return { data: goal };
  } catch (error) {
    console.error('Error updating goal:', error);
    return { error: 'Failed to update goal' };
  }
}

// Transactions API
export async function createTransaction(transactionData: {
  savingsGoalId: string;
  amount: number;
  transactionType: 'deposit' | 'withdrawal';
}) {
  try {
    const response = await fetch(`${API_BASE}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transactionData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const transaction = await response.json();
    return { data: transaction };
  } catch (error) {
    console.error('Error creating transaction:', error);
    return { error: 'Failed to create transaction' };
  }
}

export async function getGoalTransactions(goalId: string) {
  try {
    const response = await fetch(`${API_BASE}/transactions?goalId=${encodeURIComponent(goalId)}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const transactions = await response.json();
    return { data: transactions };
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return { error: 'Failed to fetch transactions' };
  }
}

// Achievements API
export async function createAchievement(achievementData: {
  userId: string;
  achievementType: string;
}) {
  try {
    const response = await fetch(`${API_BASE}/achievements`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(achievementData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const achievement = await response.json();
    return { data: achievement };
  } catch (error) {
    console.error('Error creating achievement:', error);
    return { error: 'Failed to create achievement' };
  }
}

export async function getUserAchievements(userId: string) {
  try {
    const response = await fetch(`${API_BASE}/achievements?userId=${encodeURIComponent(userId)}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const achievements = await response.json();
    return { data: achievements };
  } catch (error) {
    console.error('Error fetching achievements:', error);
    return { error: 'Failed to fetch achievements' };
  }
}

// Stats API
export async function getUserStats(userId: string): Promise<ApiResponse<UserStats>> {
  try {
    const response = await fetch(`${API_BASE}/stats/${userId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const stats = await response.json();
    return { data: stats };
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return { error: 'Failed to fetch user stats' };
  }
}

