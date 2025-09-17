'use client';

import { useState } from 'react';
import { SavingsGoal } from '../lib/types';
import { Button } from './Button';
import { Modal } from './Modal';
import { AddFundsForm } from './AddFundsForm';
import { TransactionHistory } from './TransactionHistory';
import { ProgressBar } from './ProgressBar';
import { formatCurrency, calculateProgress, getJarGlowClass, getThemeColors } from '../lib/utils';
import { Plus, CheckCircle, History } from 'lucide-react';

interface JarCardProps {
  goal: SavingsGoal;
  onAddFunds: (goalId: string, amount: number) => void;
}

export function JarCard({ goal, onAddFunds }: JarCardProps) {
  const [isAddFundsModalOpen, setIsAddFundsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
  const themeColors = getThemeColors(goal.visualTheme);

  const handleAddFunds = (amount: number) => {
    onAddFunds(goal.id, amount);
    setIsAddFundsModalOpen(false);
  };

  return (
    <>
      <div className="bg-surface rounded-lg p-6 space-y-4 shadow-card hover:shadow-lg transition-shadow duration-200">
        {/* Goal Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary truncate">
            {goal.goalName}
          </h3>
          {goal.isCompleted && (
            <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
          )}
        </div>

        {/* Jar Visualization */}
        <div className="relative mx-auto w-32 h-40 flex items-end justify-center">
          {/* Jar Container */}
          <div 
            className={`
              relative w-24 h-32 rounded-lg border-2 border-opacity-50 overflow-hidden
              ${getJarGlowClass(goal.visualTheme)}
              ${goal.isCompleted ? 'animate-pulse-glow' : ''}
            `}
            style={{
              borderColor: themeColors.primary,
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            {/* Jar Fill */}
            <div
              className="absolute bottom-0 left-0 right-0 transition-all duration-300 ease-out"
              style={{
                height: `${progress}%`,
                background: themeColors.gradient,
                transformOrigin: 'bottom',
              }}
            />
            
            {/* Jar Label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span 
                className="text-xs font-medium text-center px-1 drop-shadow-lg"
                style={{ color: progress > 50 ? '#000' : themeColors.primary }}
              >
                {goal.goalName}
              </span>
            </div>
          </div>

          {/* Jar Lid */}
          <div 
            className="absolute top-0 w-28 h-3 rounded-full border-2"
            style={{
              borderColor: themeColors.primary,
              backgroundColor: themeColors.secondary,
            }}
          />
        </div>

        {/* Progress Info */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Progress</span>
            <span className="text-text-primary font-medium">
              {progress.toFixed(1)}%
            </span>
          </div>
          <ProgressBar progress={progress} theme={goal.visualTheme} />
          <div className="flex justify-between text-sm">
            <span className="text-text-primary font-medium">
              {formatCurrency(goal.currentAmount)}
            </span>
            <span className="text-text-secondary">
              of {formatCurrency(goal.targetAmount)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {!goal.isCompleted && (
            <Button
              variant="primary"
              onClick={() => setIsAddFundsModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Funds
            </Button>
          )}

          {goal.isCompleted && (
            <div className="flex-1 text-center py-2">
              <span className="text-accent font-medium">🎉 Goal Completed!</span>
            </div>
          )}

          <Button
            variant="secondary"
            onClick={() => setIsHistoryModalOpen(true)}
            className="flex items-center justify-center gap-2 px-3"
          >
            <History className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Add Funds Modal */}
      <Modal
        isOpen={isAddFundsModalOpen}
        onClose={() => setIsAddFundsModalOpen(false)}
        title={`Add Funds to ${goal.goalName}`}
      >
        <AddFundsForm
          goal={goal}
          onSubmit={handleAddFunds}
          onCancel={() => setIsAddFundsModalOpen(false)}
        />
      </Modal>

      {/* Transaction History Modal */}
      <Modal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        title={`Transaction History - ${goal.goalName}`}
      >
        <TransactionHistory goalId={goal.id} />
      </Modal>
    </>
  );
}
