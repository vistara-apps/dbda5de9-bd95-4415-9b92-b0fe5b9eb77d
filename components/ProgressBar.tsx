'use client';

import { getThemeColors } from '../lib/utils';

interface ProgressBarProps {
  progress: number;
  theme: string;
}

export function ProgressBar({ progress, theme }: ProgressBarProps) {
  const themeColors = getThemeColors(theme);

  return (
    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
      <div
        className="h-full transition-all duration-300 ease-out rounded-full"
        style={{
          width: `${progress}%`,
          background: themeColors.gradient,
          boxShadow: `0 0 8px ${themeColors.secondary}`,
        }}
      />
    </div>
  );
}
