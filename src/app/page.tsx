"use client";

import { Web3Dashboard } from "@/components/Dash";

export default function HomePage() {
  return (
    <main className="bg-background min-h-screen w-full">
      <div className="container mx-auto px-4 py-16">
        <Web3Dashboard />
      </div>
    </main>
  );
}
