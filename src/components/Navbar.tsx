"use client";

import { ModeToggle } from "@/theme/ThemeToggle";
import { ChartCandlestick, Menu } from "lucide-react";
import Link from "next/link";
import { useGetContractInfoQuery } from "@/hooks/thirdweb/readMethods";
import { ConnectBTN } from "@/components/ConnectBtn";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "./ui/skeleton";

export default function Navbar() {
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();
  return (
    <header className="border-border bg-background w-full border-b py-2 shadow-sm">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          {isContractInfoQueryLoading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <div className="flex items-center justify-start gap-2">
              <div className="bg-secondary flex size-8 items-center justify-center rounded-full p-0.5">
                <ChartCandlestick size={18} className="text-foreground" />
              </div>
              {contractInfoQuery?.[1] ?? "MyToken"}
            </div>
          )}
        </Link>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 md:flex">
          <ModeToggle />
          <ConnectBTN />
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger aria-label="Open mobile menu">
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="text-left text-xl font-bold">
                  {isContractInfoQueryLoading ? (
                    <Skeleton className="h-8 w-24" />
                  ) : (
                    <div className="flex items-center justify-start gap-2">
                      <div className="bg-secondary flex size-8 items-center justify-center rounded-full p-0.5">
                        <ChartCandlestick size={18} className="text-primary" />
                      </div>
                      {contractInfoQuery?.[1] ?? "MyToken"}
                    </div>
                  )}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col items-center justify-center gap-8">
                <ModeToggle buttonStyles="w-[10rem] h-[3rem]" />
                <ConnectBTN />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
