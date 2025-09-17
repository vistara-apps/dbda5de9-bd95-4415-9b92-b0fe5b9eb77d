'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '../components/AppShell';
import { JarCard } from '../components/JarCard';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { CreateGoalForm } from '../components/CreateGoalForm';
import { AchievementTag } from '../components/AchievementTag';
import { Plus, Trophy, Target } from 'lucide-react';
import { SavingsGoal, Achievement, User } from '../lib/types';

export default function HomePage() {
  // Mock user data for demonstration - replace with actual Base Mini App user context
  const user = { fid: 'demo-user' };
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for demonstration
  useEffect(() => {
    const mockGoals: SavingsGoal[] = [
      {
        id: '1',
        userId: user?.fid || 'demo',
        goalName: 'Vacation Fund',
        targetAmount: 2000,
        currentAmount: 850,
        visualTheme: 'green',
        createdAt: new Date('2024-01-15'),
        isCompleted: false,
      },
      {
        id: '2',
        userId: user?.fid || 'demo',
        goalName: 'Emergency Fund',
        targetAmount: 5000,
        currentAmount: 1200,
        visualTheme: 'blue',
        createdAt: new Date('2024-01-10'),
        isCompleted: false,
      },
      {
        id: '3',
        userId: user?.fid || 'demo',
        goalName: 'New Laptop',
        targetAmount: 1500,
        currentAmount: 1500,
        visualTheme: 'purple',
        createdAt: new Date('2024-01-05'),
        isCompleted: true,
      },
    ];

    const mockAchievements: Achievement[] = [
      {
        id: '1',
        userId: user?.fid || 'demo',
        achievementType: 'First Goal Created',
        unlockedAt: new Date('2024-01-05'),
      },
      {
        id: '2',
        userId: user?.fid || 'demo',
        achievementType: 'First $100 Saved',
        unlockedAt: new Date('2024-01-12'),
      },
    ];

    setSavingsGoals(mockGoals);
    setAchievements(mockAchievements);
    setIsLoading(false);
  }, [user]);

  const handleCreateGoal = (goalData: Omit<SavingsGoal, 'id' | 'userId' | 'createdAt' | 'isCompleted'>) => {
    const newGoal: SavingsGoal = {
      id: Date.now().toString(),
      userId: user?.fid || 'demo',
      ...goalData,
      createdAt: new Date(),
      isCompleted: false,
    };
    
    setSavingsGoals(prev => [...prev, newGoal]);
    setIsCreateModalOpen(false);
  };

  const handleAddFunds = (goalId: string, amount: number) => {
    setSavingsGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newAmount = goal.currentAmount + amount;
        const isCompleted = newAmount >= goal.targetAmount;
        
        // Check for new achievements
        if (isCompleted && !goal.isCompleted) {
          const newAchievement: Achievement = {
            id: Date.now().toString(),
            userId: user?.fid || 'demo',
            achievementType: 'Goal Completed',
            unlockedAt: new Date(),
          };
          setAchievements(prev => [...prev, newAchievement]);
        }
        
        return {
          ...goal,
          currentAmount: Math.min(newAmount, goal.targetAmount),
          isCompleted,
        };
      }
      return goal;
    }));
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
        </div>
      </AppShell>
    );
  }

  const completedGoals = savingsGoals.filter(goal => goal.isCompleted);
  const activeGoals = savingsGoals.filter(goal => !goal.isCompleted);
  const totalSaved = savingsGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);

  return (
    <AppShell>
      <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-text-primary">
            💰 GoalJar
          </h1>
          <p className="text-text-secondary">
            Visualize, gamify, and conquer your savings goals
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent">{activeGoals.length}</div>
            <div className="text-sm text-text-secondary">Active Goals</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">${totalSaved.toLocaleString()}</div>
            <div className="text-sm text-text-secondary">Total Saved</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">{achievements.length}</div>
            <div className="text-sm text-text-secondary">Achievements</div>
          </div>
        </div>

        {/* Recent Achievements */}
        {achievements.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-semibold">Recent Achievements</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {achievements.slice(-3).map((achievement) => (
                <AchievementTag
                  key={achievement.id}
                  type={achievement.achievementType}
                  unlockedAt={achievement.unlockedAt}
                />
              ))}
            </div>
          </div>
        )}

        {/* Active Goals */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-semibold">Your Savings Jars</h2>
            </div>
            <Button
              variant="primary"
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Goal
            </Button>
          </div>

          {activeGoals.length === 0 && completedGoals.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="text-6xl">🏺</div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Start Your First Savings Goal</h3>
                <p className="text-text-secondary">
                  Create a virtual jar and watch your savings grow!
                </p>
              </div>
              <Button
                variant="primary"
                onClick={() => setIsCreateModalOpen(true)}
                className="mt-4"
              >
                Create Your First Goal
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGoals.map((goal) => (
                <JarCard
                  key={goal.id}
                  goal={goal}
                  onAddFunds={handleAddFunds}
                />
              ))}
            </div>
          )}
        </div>

        {/* Completed Goals */}
        {completedGoals.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-accent">🎉 Completed Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedGoals.map((goal) => (
                <JarCard
                  key={goal.id}
                  goal={goal}
                  onAddFunds={handleAddFunds}
                />
              ))}
            </div>
          </div>
        )}

        {/* Create Goal Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Create New Savings Goal"
        >
          <CreateGoalForm
            onSubmit={handleCreateGoal}
            onCancel={() => setIsCreateModalOpen(false)}
          />
        </Modal>
      </div>
    </AppShell>
  );
}
