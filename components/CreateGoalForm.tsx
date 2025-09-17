'use client';

import { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { SavingsGoal, JarTheme } from '../lib/types';
import { getThemeColors } from '../lib/utils';

interface CreateGoalFormProps {
  onSubmit: (goalData: Omit<SavingsGoal, 'id' | 'userId' | 'createdAt' | 'isCompleted'>) => void;
  onCancel: () => void;
}

const themes: { value: JarTheme; label: string; emoji: string }[] = [
  { value: 'green', label: 'Green', emoji: '💚' },
  { value: 'blue', label: 'Blue', emoji: '💙' },
  { value: 'purple', label: 'Purple', emoji: '💜' },
  { value: 'yellow', label: 'Yellow', emoji: '💛' },
];

export function CreateGoalForm({ onSubmit, onCancel }: CreateGoalFormProps) {
  const [formData, setFormData] = useState({
    goalName: '',
    targetAmount: '',
    visualTheme: 'green' as JarTheme,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.goalName.trim()) {
      newErrors.goalName = 'Goal name is required';
    } else if (formData.goalName.length > 50) {
      newErrors.goalName = 'Goal name must be 50 characters or less';
    }

    const amount = parseFloat(formData.targetAmount);
    if (!formData.targetAmount || isNaN(amount)) {
      newErrors.targetAmount = 'Target amount is required';
    } else if (amount <= 0) {
      newErrors.targetAmount = 'Target amount must be greater than 0';
    } else if (amount > 1000000) {
      newErrors.targetAmount = 'Target amount must be less than $1,000,000';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      onSubmit({
        goalName: formData.goalName.trim(),
        targetAmount: parseFloat(formData.targetAmount),
        currentAmount: 0,
        visualTheme: formData.visualTheme,
      });
    } catch (error) {
      console.error('Error creating goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Goal Name"
        placeholder="e.g., Vacation Fund, New Laptop"
        value={formData.goalName}
        onChange={(e) => setFormData(prev => ({ ...prev, goalName: e.target.value }))}
        error={errors.goalName}
        maxLength={50}
      />

      <Input
        label="Target Amount ($)"
        type="number"
        placeholder="e.g., 2000"
        value={formData.targetAmount}
        onChange={(e) => setFormData(prev => ({ ...prev, targetAmount: e.target.value }))}
        error={errors.targetAmount}
        min="0.01"
        step="0.01"
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">
          Jar Theme
        </label>
        <div className="grid grid-cols-2 gap-2">
          {themes.map((theme) => {
            const themeColors = getThemeColors(theme.value);
            const isSelected = formData.visualTheme === theme.value;
            
            return (
              <button
                key={theme.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, visualTheme: theme.value }))}
                className={`
                  p-3 rounded-lg border-2 transition-all duration-200 flex items-center gap-2
                  ${isSelected 
                    ? 'border-opacity-100 shadow-lg' 
                    : 'border-opacity-30 hover:border-opacity-60'
                  }
                `}
                style={{
                  borderColor: themeColors.primary,
                  backgroundColor: isSelected ? themeColors.secondary : 'transparent',
                }}
              >
                <span className="text-lg">{theme.emoji}</span>
                <span className="text-sm font-medium text-text-primary">
                  {theme.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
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
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating...' : 'Create Goal'}
        </Button>
      </div>
    </form>
  );
}
