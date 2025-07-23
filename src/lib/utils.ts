import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { toTokens } from "thirdweb/utils";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTokenAmount(amount: bigint | undefined, decimals: number | undefined) {
  if (amount && decimals) {
    return toTokens(amount, decimals);
  }
}
