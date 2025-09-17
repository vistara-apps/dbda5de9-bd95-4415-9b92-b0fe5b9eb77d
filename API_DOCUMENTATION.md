# GoalJar API Documentation

## Overview

GoalJar is a Base MiniApp that provides a gamified savings experience. This document outlines the API endpoints and data structures used by the application.

## Base URL

All API endpoints are relative to the application base URL.

## Authentication

The API uses Farcaster ID for user identification. Users must be connected through the Base MiniApp framework.

## Data Models

### User
```typescript
interface User {
  farcasterId: string;
  baseWalletAddress?: string;
  createdAt: Date;
}
```

### SavingsGoal
```typescript
interface SavingsGoal {
  id: string;
  userId: string;
  goalName: string;
  targetAmount: number;
  currentAmount: number;
  visualTheme: 'green' | 'blue' | 'purple' | 'yellow';
  createdAt: Date;
  isCompleted: boolean;
}
```

### Transaction
```typescript
interface Transaction {
  id: string;
  savingsGoalId: string;
  amount: number;
  timestamp: Date;
  transactionType: 'deposit' | 'withdrawal';
}
```

### Achievement
```typescript
interface Achievement {
  id: string;
  userId: string;
  achievementType: string;
  unlockedAt: Date;
}
```

## API Endpoints

### Users

#### POST /api/users
Create or update a user.

**Request Body:**
```json
{
  "farcasterId": "string",
  "baseWalletAddress": "string (optional)"
}
```

**Response:**
```json
{
  "farcasterId": "string",
  "baseWalletAddress": "string",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### GET /api/users?farcasterId={farcasterId}
Get user information.

**Response:**
```json
{
  "farcasterId": "string",
  "baseWalletAddress": "string",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Savings Goals

#### POST /api/goals
Create a new savings goal.

**Request Body:**
```json
{
  "userId": "string",
  "goalName": "string",
  "targetAmount": 1000,
  "visualTheme": "green"
}
```

**Response:**
```json
{
  "id": "goal_1234567890_abc123def456",
  "userId": "string",
  "goalName": "string",
  "targetAmount": 1000,
  "currentAmount": 0,
  "visualTheme": "green",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "isCompleted": false
}
```

#### GET /api/goals?userId={userId}
Get all savings goals for a user.

**Response:**
```json
[
  {
    "id": "goal_1234567890_abc123def456",
    "userId": "string",
    "goalName": "Vacation Fund",
    "targetAmount": 2000,
    "currentAmount": 850,
    "visualTheme": "green",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "isCompleted": false
  }
]
```

#### GET /api/goals/{id}
Get a specific savings goal.

**Response:** Same as individual goal object above.

#### PUT /api/goals/{id}
Update a savings goal.

**Request Body:** Partial goal object with fields to update.

**Response:** Updated goal object.

#### DELETE /api/goals/{id}
Delete a savings goal.

**Response:**
```json
{
  "success": true
}
```

### Transactions

#### POST /api/transactions
Create a new transaction (deposit/withdrawal).

**Request Body:**
```json
{
  "savingsGoalId": "string",
  "amount": 50,
  "transactionType": "deposit"
}
```

**Response:**
```json
{
  "id": "tx_1234567890_abc123def456",
  "savingsGoalId": "string",
  "amount": 50,
  "timestamp": "2024-01-01T00:00:00.000Z",
  "transactionType": "deposit"
}
```

#### GET /api/transactions?goalId={goalId}&userId={userId}
Get transactions for a goal or user.

**Response:**
```json
[
  {
    "id": "tx_1234567890_abc123def456",
    "savingsGoalId": "string",
    "amount": 50,
    "timestamp": "2024-01-01T00:00:00.000Z",
    "transactionType": "deposit"
  }
]
```

### Achievements

#### POST /api/achievements
Create a new achievement.

**Request Body:**
```json
{
  "userId": "string",
  "achievementType": "First Goal Created"
}
```

**Response:**
```json
{
  "id": "achievement_1234567890_abc123def456",
  "userId": "string",
  "achievementType": "First Goal Created",
  "unlockedAt": "2024-01-01T00:00:00.000Z"
}
```

#### GET /api/achievements?userId={userId}
Get all achievements for a user.

**Response:**
```json
[
  {
    "id": "achievement_1234567890_abc123def456",
    "userId": "string",
    "achievementType": "First Goal Created",
    "unlockedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Statistics

#### GET /api/stats/{userId}
Get user statistics.

**Response:**
```json
{
  "totalSaved": 1250,
  "activeGoals": 2,
  "completedGoals": 1,
  "totalTransactions": 15,
  "achievementsCount": 3
}
```

## Error Handling

All API endpoints return appropriate HTTP status codes:

- `200`: Success
- `400`: Bad Request (invalid input)
- `404`: Not Found
- `500`: Internal Server Error

Error responses include a JSON object with an `error` field:

```json
{
  "error": "Error message description"
}
```

## Rate Limiting

API endpoints may implement rate limiting to prevent abuse. Clients should handle 429 (Too Many Requests) responses appropriately.

## Future Enhancements

- WebSocket support for real-time updates
- Bulk operations for multiple goals/transactions
- Advanced filtering and sorting options
- Export functionality for transaction history

