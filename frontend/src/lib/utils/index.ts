// Utility Functions — GovProcure
// Shared utility functions used across the frontend
// TODO: Implement utility functions as needed

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency in INR
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

// TODO: Add more utility functions
// - formatDate(date: Date): string
// - getInitials(name: string): string
// - generateAvatar(name: string): string
// - debounce<T extends Function>(fn: T, delay: number): T
// - getStatusColor(status: string): string
