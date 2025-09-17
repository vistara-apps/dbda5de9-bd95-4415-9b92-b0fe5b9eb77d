import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/database';
import { Achievement } from '../../../lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, achievementType } = body;

    if (!userId || !achievementType) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, achievementType' },
        { status: 400 }
      );
    }

    const achievement: Achievement = {
      id: `achievement_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      achievementType,
      unlockedAt: new Date(),
    };

    const createdAchievement = db.createAchievement(achievement);
    return NextResponse.json(createdAchievement);
  } catch (error) {
    console.error('Error creating achievement:', error);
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

    const achievements = db.getAchievementsByUser(userId);
    return NextResponse.json(achievements);
  } catch (error) {
    console.error('Error fetching achievements:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

