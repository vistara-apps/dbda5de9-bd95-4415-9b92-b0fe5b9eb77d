import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function calculateProgress(current: number, target: number): number {
  return Math.min((current / target) * 100, 100);
}

export function getJarGlowClass(theme: string): string {
  switch (theme) {
    case 'green':
      return 'jar-glow-green';
    case 'blue':
      return 'jar-glow-blue';
    case 'purple':
      return 'jar-glow-purple';
    case 'yellow':
      return 'jar-glow-yellow';
    default:
      return 'jar-glow-green';
  }
}

export function getThemeColors(theme: string) {
  switch (theme) {
    case 'green':
      return {
        primary: 'rgb(130, 255, 130)',
        secondary: 'rgba(130, 255, 130, 0.3)',
        gradient: 'linear-gradient(180deg, rgba(130, 255, 130, 0.8) 0%, rgba(130, 255, 130, 0.4) 100%)',
      };
    case 'blue':
      return {
        primary: 'rgb(130, 180, 255)',
        secondary: 'rgba(130, 180, 255, 0.3)',
        gradient: 'linear-gradient(180deg, rgba(130, 180, 255, 0.8) 0%, rgba(130, 180, 255, 0.4) 100%)',
      };
    case 'purple':
      return {
        primary: 'rgb(180, 130, 255)',
        secondary: 'rgba(180, 130, 255, 0.3)',
        gradient: 'linear-gradient(180deg, rgba(180, 130, 255, 0.8) 0%, rgba(180, 130, 255, 0.4) 100%)',
      };
    case 'yellow':
      return {
        primary: 'rgb(255, 220, 130)',
        secondary: 'rgba(255, 220, 130, 0.3)',
        gradient: 'linear-gradient(180deg, rgba(255, 220, 130, 0.8) 0%, rgba(255, 220, 130, 0.4) 100%)',
      };
    default:
      return {
        primary: 'rgb(130, 255, 130)',
        secondary: 'rgba(130, 255, 130, 0.3)',
        gradient: 'linear-gradient(180deg, rgba(130, 255, 130, 0.8) 0%, rgba(130, 255, 130, 0.4) 100%)',
      };
  }
}
