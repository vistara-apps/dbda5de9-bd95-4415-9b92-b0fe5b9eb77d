// Simple in-memory database for demo purposes
// In production, this would be replaced with a real database

import { User, SavingsGoal, Transaction, Achievement } from './types';

class Database {
  private users: Map<string, User> = new Map();
  private goals: Map<string, SavingsGoal> = new Map();
  private transactions: Map<string, Transaction> = new Map();
  private achievements: Map<string, Achievement> = new Map();

  // Users
  createUser(user: User): User {
    this.users.set(user.farcasterId, user);
    return user;
  }

  getUser(farcasterId: string): User | undefined {
    return this.users.get(farcasterId);
  }

  updateUser(farcasterId: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(farcasterId);
    if (user) {
      const updatedUser = { ...user, ...updates };
      this.users.set(farcasterId, updatedUser);
      return updatedUser;
    }
    return undefined;
  }

  // Savings Goals
  createGoal(goal: SavingsGoal): SavingsGoal {
    this.goals.set(goal.id, goal);
    return goal;
  }

  getGoalsByUser(userId: string): SavingsGoal[] {
    return Array.from(this.goals.values()).filter(goal => goal.userId === userId);
  }

  getGoal(id: string): SavingsGoal | undefined {
    return this.goals.get(id);
  }

  updateGoal(id: string, updates: Partial<SavingsGoal>): SavingsGoal | undefined {
    const goal = this.goals.get(id);
    if (goal) {
      const updatedGoal = { ...goal, ...updates };
      this.goals.set(id, updatedGoal);
      return updatedGoal;
    }
    return undefined;
  }

  deleteGoal(id: string): boolean {
    return this.goals.delete(id);
  }

  // Transactions
  createTransaction(transaction: Transaction): Transaction {
    this.transactions.set(transaction.id, transaction);
    return transaction;
  }

  getTransactionsByGoal(goalId: string): Transaction[] {
    return Array.from(this.transactions.values())
      .filter(tx => tx.savingsGoalId === goalId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  getTransactionsByUser(userId: string): Transaction[] {
    const userGoals = this.getGoalsByUser(userId).map(goal => goal.id);
    return Array.from(this.transactions.values())
      .filter(tx => userGoals.includes(tx.savingsGoalId))
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  // Achievements
  createAchievement(achievement: Achievement): Achievement {
    this.achievements.set(achievement.id, achievement);
    return achievement;
  }

  getAchievementsByUser(userId: string): Achievement[] {
    return Array.from(this.achievements.values())
      .filter(achievement => achievement.userId === userId)
      .sort((a, b) => b.unlockedAt.getTime() - a.unlockedAt.getTime());
  }

  // Utility methods
  getUserStats(userId: string) {
    const goals = this.getGoalsByUser(userId);
    const transactions = this.getTransactionsByUser(userId);
    const achievements = this.getAchievementsByUser(userId);

    const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
    const activeGoals = goals.filter(goal => !goal.isCompleted).length;
    const completedGoals = goals.filter(goal => goal.isCompleted).length;
    const totalTransactions = transactions.length;

    return {
      totalSaved,
      activeGoals,
      completedGoals,
      totalTransactions,
      achievementsCount: achievements.length,
    };
  }
}

// Singleton instance
export const db = new Database();

