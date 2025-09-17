'use client';

import { useState } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { Button } from './Button';
import { Input } from './Input';
import { SavingsGoal } from '../lib/types';
import { formatCurrency } from '../lib/utils';

interface AddFundsFormProps {
  goal: SavingsGoal;
  onSubmit: (amount: number) => void;
  onCancel: () => void;
}

const quickAmounts = [10, 25, 50, 100];

export function AddFundsForm({ goal, onSubmit, onCancel }: AddFundsFormProps) {
  const { sendTransaction } = useMiniKit();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const remainingAmount = goal.targetAmount - goal.currentAmount;

  const validateAmount = (value: string) => {
    const numValue = parseFloat(value);

    if (!value || isNaN(numValue)) {
      return 'Amount is required';
    }

    if (numValue <= 0) {
      return 'Amount must be greater than 0';
    }

    if (numValue > remainingAmount) {
      return `Amount cannot exceed remaining ${formatCurrency(remainingAmount)}`;
    }

    return '';
  };

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setError(validateAmount(value));
  };

  const handleQuickAmount = (quickAmount: number) => {
    const finalAmount = Math.min(quickAmount, remainingAmount);
    setAmount(finalAmount.toString());
    setError(validateAmount(finalAmount.toString()));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateAmount(amount);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const numAmount = parseFloat(amount);

      // For demo purposes, we'll simulate a successful transaction
      // In production, this would integrate with actual payment processing
      // For now, we'll just call onSubmit directly
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

      onSubmit(numAmount);
    } catch (error) {
      console.error('Error processing transaction:', error);
      setError('Transaction failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Goal Info */}
      <div className="bg-background rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Current Amount:</span>
          <span className="text-text-primary font-medium">
            {formatCurrency(goal.currentAmount)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Target Amount:</span>
          <span className="text-text-primary font-medium">
            {formatCurrency(goal.targetAmount)}
          </span>
        </div>
        <div className="flex justify-between text-sm border-t border-gray-600 pt-2">
          <span className="text-text-secondary">Remaining:</span>
          <span className="text-accent font-medium">
            {formatCurrency(remainingAmount)}
          </span>
        </div>
      </div>

      {/* Quick Amount Buttons */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">
          Quick Add
        </label>
        <div className="grid grid-cols-4 gap-2">
          {quickAmounts.map((quickAmount) => {
            const isDisabled = quickAmount > remainingAmount;
            const finalAmount = Math.min(quickAmount, remainingAmount);
            
            return (
              <button
                key={quickAmount}
                type="button"
                onClick={() => handleQuickAmount(quickAmount)}
                disabled={isDisabled}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                  ${isDisabled 
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                    : 'bg-surface text-text-primary hover:bg-gray-600 border border-gray-600'
                  }
                `}
              >
                ${finalAmount}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Amount Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Custom Amount ($)"
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => handleAmountChange(e.target.value)}
          error={error}
          min="0.01"
          step="0.01"
          max={remainingAmount}
        />

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="flex-1"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            className="flex-1"
            disabled={isSubmitting || !!error || !amount}
          >
            {isSubmitting ? 'Processing...' : 'Add Funds'}
          </Button>
        </div>
      </form>

      {/* Transaction Note */}
      <p className="text-xs text-text-secondary text-center">
        💡 Demo: Funds will be added to your goal (production would connect to Base wallet)
      </p>
    </div>
  );
}
