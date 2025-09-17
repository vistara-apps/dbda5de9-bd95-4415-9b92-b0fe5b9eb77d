'use client';

import { useState, useEffect } from 'react';
import { Transaction } from '../lib/types';
import { formatCurrency } from '../lib/utils';
import { ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react';

interface TransactionHistoryProps {
  goalId: string;
}

export function TransactionHistory({ goalId }: TransactionHistoryProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from the API
    // For now, we'll show mock data
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        savingsGoalId: goalId,
        amount: 50,
        timestamp: new Date('2024-01-15T10:30:00'),
        transactionType: 'deposit',
      },
      {
        id: '2',
        savingsGoalId: goalId,
        amount: 25,
        timestamp: new Date('2024-01-14T14:20:00'),
        transactionType: 'deposit',
      },
      {
        id: '3',
        savingsGoalId: goalId,
        amount: 75,
        timestamp: new Date('2024-01-13T09:15:00'),
        transactionType: 'deposit',
      },
    ];

    setTransactions(mockTransactions);
    setIsLoading(false);
  }, [goalId]);

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="animate-pulse">
          <div className="h-4 bg-surface rounded w-1/4 mb-2"></div>
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 bg-surface rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <Calendar className="w-8 h-8 text-text-secondary mx-auto mb-2" />
        <p className="text-text-secondary">No transactions yet</p>
        <p className="text-sm text-text-secondary">Add funds to see your transaction history</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-text-primary">Transaction History</h4>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 bg-surface rounded-lg"
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center
                ${transaction.transactionType === 'deposit'
                  ? 'bg-accent/20 text-accent'
                  : 'bg-red-500/20 text-red-400'
                }
              `}>
                {transaction.transactionType === 'deposit' ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownLeft className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="text-sm font-medium text-text-primary">
                  {transaction.transactionType === 'deposit' ? 'Deposit' : 'Withdrawal'}
                </div>
                <div className="text-xs text-text-secondary">
                  {transaction.timestamp.toLocaleDateString()} at{' '}
                  {transaction.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
            <div className={`
              text-sm font-medium
              ${transaction.transactionType === 'deposit'
                ? 'text-accent'
                : 'text-red-400'
              }
            `}>
              {transaction.transactionType === 'deposit' ? '+' : '-'}
              {formatCurrency(transaction.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

