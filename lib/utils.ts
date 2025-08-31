import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function getPercentageColor(percentage: number): string {
  if (percentage >= 15) return 'text-red-500';
  if (percentage >= 10) return 'text-orange-500';
  if (percentage >= 5) return 'text-yellow-500';
  return 'text-green-500';
}

export function getEconomyBadgeColor(savings: number): string {
  if (savings >= 50) return 'bg-green-500';
  if (savings >= 20) return 'bg-green-400';
  if (savings >= 10) return 'bg-yellow-400';
  return 'bg-gray-400';
}