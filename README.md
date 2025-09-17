# GoalJar - Base MiniApp

A Base MiniApp for users to visually track savings goals using virtual jars and gamified mechanics.

## Features

- **Visual Savings Jars**: Create virtual jars for specific savings goals with beautiful visual representations
- **Gamified Savings**: Streaks, badges, and achievements to encourage consistent saving behavior
- **Effortless Fund Allocation**: Easy fund deposits directly from Base wallet
- **Progress Tracking**: Visual progress bars and completion tracking
- **Multiple Themes**: Choose from different jar themes (Green, Blue, Purple, Yellow)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Copy `.env.local` and add your OnchainKit API key:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in Base App:**
   Navigate to `http://localhost:3000` in your Base App or Farcaster client.

## Architecture

- **Next.js 15** with App Router
- **MiniKit** for Base integration
- **OnchainKit** for wallet functionality
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Key Components

- `JarCard`: Visual jar representation with fill animation
- `ProgressBar`: Themed progress visualization
- `CreateGoalForm`: Goal creation with theme selection
- `AddFundsForm`: Fund addition with quick amounts
- `AchievementTag`: Gamification elements

## Data Model

- **User**: Farcaster ID and wallet address
- **SavingsGoal**: Goal details with visual theme
- **Transaction**: Fund deposits and withdrawals
- **Achievement**: Gamification rewards

## Deployment

The app is designed to be deployed as a Base MiniApp and accessed through Farcaster clients.

## License

MIT License
