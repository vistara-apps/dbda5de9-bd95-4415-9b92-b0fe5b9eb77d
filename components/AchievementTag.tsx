'use client';

import { Trophy, Target, Zap, Star } from 'lucide-react';

interface AchievementTagProps {
  type: string;
  unlockedAt: Date;
}

const achievementIcons: Record<string, { icon: React.ComponentType<any>; color: string }> = {
  'First Goal Created': { icon: Target, color: 'text-blue-400' },
  'First $100 Saved': { icon: Trophy, color: 'text-yellow-400' },
  'Goal Completed': { icon: Star, color: 'text-green-400' },
  'Streak Master': { icon: Zap, color: 'text-purple-400' },
};

export function AchievementTag({ type, unlockedAt }: AchievementTagProps) {
  const achievement = achievementIcons[type] || { icon: Trophy, color: 'text-yellow-400' };
  const Icon = achievement.icon;

  return (
    <div className="inline-flex items-center gap-2 bg-surface px-3 py-1 rounded-full border border-gray-600">
      <Icon className={`w-4 h-4 ${achievement.color}`} />
      <span className="text-sm font-medium text-text-primary">{type}</span>
      <span className="text-xs text-text-secondary">
        {unlockedAt.toLocaleDateString()}
      </span>
    </div>
  );
}
