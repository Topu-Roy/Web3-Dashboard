"use client";

import { ThirdwebProvider as Provider } from "thirdweb/react";

export function ThirdwebProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Provider>{children}</Provider>;
}
