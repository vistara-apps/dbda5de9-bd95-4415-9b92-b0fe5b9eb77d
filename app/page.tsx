'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { AppShell } from '../components/AppShell';
import { JarCard } from '../components/JarCard';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { CreateGoalForm } from '../components/CreateGoalForm';
import { AchievementTag } from '../components/AchievementTag';
import { Plus, Trophy, Target, AlertCircle } from 'lucide-react';
import { SavingsGoal, Achievement, User } from '../lib/types';
import {
  createOrUpdateUser,
  getUserGoals,
  getUserAchievements,
  getUserStats,
  createGoal as apiCreateGoal,
  createTransaction as apiCreateTransaction,
  createAchievement as apiCreateAchievement,
} from '../lib/api';

export default function HomePage() {
  const { user } = useMiniKit();
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userStats, setUserStats] = useState<any>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize user and load data
  useEffect(() => {
    if (user?.fid && !isInitialized) {
      initializeUser();
    }
  }, [user?.fid, isInitialized]);

  const initializeUser = async () => {
    if (!user?.fid) return;

    try {
      setIsLoading(true);
      setError(null);

      // Create or update user
      const userResult = await createOrUpdateUser(user.fid, user.wallet?.address);
      if (userResult.error) {
        throw new Error(userResult.error);
      }

      // Load user data in parallel
      const [goalsResult, achievementsResult, statsResult] = await Promise.all([
        getUserGoals(user.fid),
        getUserAchievements(user.fid),
        getUserStats(user.fid),
      ]);

      if (goalsResult.error) throw new Error(goalsResult.error);
      if (achievementsResult.error) throw new Error(achievementsResult.error);
      if (statsResult.error) throw new Error(statsResult.error);

      setSavingsGoals(goalsResult.data || []);
      setAchievements(achievementsResult.data || []);
      setUserStats(statsResult.data || null);
      setIsInitialized(true);
    } catch (err) {
      console.error('Error initializing user:', err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateGoal = async (goalData: Omit<SavingsGoal, 'id' | 'userId' | 'createdAt' | 'isCompleted'>) => {
    if (!user?.fid) return;

    try {
      const result = await apiCreateGoal({
        userId: user.fid,
        goalName: goalData.goalName,
        targetAmount: goalData.targetAmount,
        visualTheme: goalData.visualTheme,
      });

      if (result.error) {
        throw new Error(result.error);
      }

      if (result.data) {
        setSavingsGoals(prev => [...prev, result.data]);

        // Check for first goal achievement
        if (savingsGoals.length === 0) {
          const achievementResult = await apiCreateAchievement({
            userId: user.fid,
            achievementType: 'First Goal Created',
          });

          if (achievementResult.data) {
            setAchievements(prev => [...prev, achievementResult.data]);
          }
        }
      }

      setIsCreateModalOpen(false);
    } catch (err) {
      console.error('Error creating goal:', err);
      setError(err instanceof Error ? err.message : 'Failed to create goal');
    }
  };

  const handleAddFunds = async (goalId: string, amount: number) => {
    if (!user?.fid) return;

    try {
      const result = await apiCreateTransaction({
        savingsGoalId: goalId,
        amount,
        transactionType: 'deposit',
      });

      if (result.error) {
        throw new Error(result.error);
      }

      // Update local state
      setSavingsGoals(prev => prev.map(goal => {
        if (goal.id === goalId) {
          const newAmount = goal.currentAmount + amount;
          const isCompleted = newAmount >= goal.targetAmount;

          // Check for goal completion achievement
          if (isCompleted && !goal.isCompleted) {
            apiCreateAchievement({
              userId: user.fid,
              achievementType: 'Goal Completed',
            }).then(achievementResult => {
              if (achievementResult.data) {
                setAchievements(prev => [...prev, achievementResult.data]);
              }
            });
          }

          return {
            ...goal,
            currentAmount: Math.min(newAmount, goal.targetAmount),
            isCompleted,
          };
        }
        return goal;
      }));

      // Refresh stats
      const statsResult = await getUserStats(user.fid);
      if (statsResult.data) {
        setUserStats(statsResult.data);
      }
    } catch (err) {
      console.error('Error adding funds:', err);
      setError(err instanceof Error ? err.message : 'Failed to add funds');
    }
  };

  if (!user?.fid) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <div className="text-6xl">🔗</div>
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Connect Your Wallet</h2>
              <p className="text-text-secondary">
                Please connect your wallet to start saving with GoalJar
              </p>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
        </div>
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Something went wrong</h2>
              <p className="text-text-secondary">{error}</p>
              <Button onClick={() => initializeUser()}>
                Try Again
              </Button>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  const completedGoals = savingsGoals.filter(goal => goal.isCompleted);
  const activeGoals = savingsGoals.filter(goal => !goal.isCompleted);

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
        {userStats && (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent">{userStats.activeGoals}</div>
              <div className="text-sm text-text-secondary">Active Goals</div>
            </div>
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">${userStats.totalSaved.toLocaleString()}</div>
              <div className="text-sm text-text-secondary">Total Saved</div>
            </div>
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">{userStats.achievementsCount}</div>
              <div className="text-sm text-text-secondary">Achievements</div>
            </div>
          </div>
        )}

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
