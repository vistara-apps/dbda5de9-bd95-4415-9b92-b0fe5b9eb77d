import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/database';
import { SavingsGoal } from '../../../lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, goalName, targetAmount, visualTheme } = body;

    if (!userId || !goalName || !targetAmount || !visualTheme) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, goalName, targetAmount, visualTheme' },
        { status: 400 }
      );
    }

    if (targetAmount <= 0) {
      return NextResponse.json(
        { error: 'Target amount must be greater than 0' },
        { status: 400 }
      );
    }

    const goal: SavingsGoal = {
      id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      goalName,
      targetAmount: Number(targetAmount),
      currentAmount: 0,
      visualTheme,
      createdAt: new Date(),
      isCompleted: false,
    };

    const createdGoal = db.createGoal(goal);
    return NextResponse.json(createdGoal);
  } catch (error) {
    console.error('Error creating goal:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const goals = db.getGoalsByUser(userId);
    return NextResponse.json(goals);
  } catch (error) {
    console.error('Error fetching goals:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

