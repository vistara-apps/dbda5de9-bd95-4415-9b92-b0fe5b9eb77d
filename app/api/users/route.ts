import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/database';
import { User } from '../../../lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { farcasterId, baseWalletAddress } = body;

    if (!farcasterId) {
      return NextResponse.json(
        { error: 'Farcaster ID is required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    let user = db.getUser(farcasterId);

    if (user) {
      // Update existing user with wallet address if provided
      if (baseWalletAddress && !user.baseWalletAddress) {
        user = db.updateUser(farcasterId, { baseWalletAddress })!;
      }
    } else {
      // Create new user
      user = db.createUser({
        farcasterId,
        baseWalletAddress,
        createdAt: new Date(),
      });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error creating/updating user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const farcasterId = searchParams.get('farcasterId');

    if (!farcasterId) {
      return NextResponse.json(
        { error: 'Farcaster ID is required' },
        { status: 400 }
      );
    }

    const user = db.getUser(farcasterId);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

