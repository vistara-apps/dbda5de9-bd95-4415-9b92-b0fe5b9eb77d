import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/database';
import { Transaction } from '../../../lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { savingsGoalId, amount, transactionType } = body;

    if (!savingsGoalId || !amount || !transactionType) {
      return NextResponse.json(
        { error: 'Missing required fields: savingsGoalId, amount, transactionType' },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be greater than 0' },
        { status: 400 }
      );
    }

    if (!['deposit', 'withdrawal'].includes(transactionType)) {
      return NextResponse.json(
        { error: 'Transaction type must be either "deposit" or "withdrawal"' },
        { status: 400 }
      );
    }

    // Verify goal exists
    const goal = db.getGoal(savingsGoalId);
    if (!goal) {
      return NextResponse.json(
        { error: 'Savings goal not found' },
        { status: 404 }
      );
    }

    const transaction: Transaction = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      savingsGoalId,
      amount: Number(amount),
      timestamp: new Date(),
      transactionType,
    };

    const createdTransaction = db.createTransaction(transaction);

    // Update goal's current amount
    const currentAmount = goal.currentAmount;
    const newAmount = transactionType === 'deposit'
      ? currentAmount + amount
      : Math.max(0, currentAmount - amount);

    const isCompleted = newAmount >= goal.targetAmount;

    db.updateGoal(savingsGoalId, {
      currentAmount: newAmount,
      isCompleted,
    });

    return NextResponse.json(createdTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const goalId = searchParams.get('goalId');
    const userId = searchParams.get('userId');

    if (!goalId && !userId) {
      return NextResponse.json(
        { error: 'Either goalId or userId is required' },
        { status: 400 }
      );
    }

    let transactions: Transaction[] = [];

    if (goalId) {
      transactions = db.getTransactionsByGoal(goalId);
    } else if (userId) {
      transactions = db.getTransactionsByUser(userId);
    }

    return NextResponse.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

