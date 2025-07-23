"use client";

import { Web3Dashboard } from "@/components/Dashboard";

export default function HomePage() {
  return (
    <main className="bg-background w-full">
      <div className="container mx-auto px-4 py-12 lg:py-12">
        <Web3Dashboard />
      </div>
    </main>
  );
}
