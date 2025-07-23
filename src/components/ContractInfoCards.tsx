"use client";

import { Coins, Info, Pause, Play, TrendingUp } from "lucide-react";
import { formatTokenAmount } from "@/lib/utils";
import { useGetContractInfoQuery, usePausedQuery } from "@/hooks/thirdweb/readMethods";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "./ui/skeleton";

export function ContractInfoCards({ isOwner }: { isOwner: boolean }) {
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();
  const { data: isPaused, isLoading: isPausedLoading } = usePausedQuery();

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {isContractInfoQueryLoading ? (
        <>
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent className="pt-0">
                <Skeleton className="mb-2 h-6 w-24 sm:h-8" />
                <Skeleton className="h-3 w-16" />
              </CardContent>
            </Card>
          ))}
        </>
      ) : (
        <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium lg:text-sm">Token Info</CardTitle>
              <Info className="text-muted-foreground h-3 w-3 flex-shrink-0 lg:h-4 lg:w-4" />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="truncate pb-1 text-sm font-bold sm:text-lg lg:text-xl xl:text-2xl">
                {contractInfoQuery?.[0] ?? "--"}
              </div>
              <p className="text-muted-foreground truncate text-xs">{contractInfoQuery?.[1] ?? "--"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium lg:text-sm">Total Supply</CardTitle>
              <TrendingUp className="text-muted-foreground h-3 w-3 flex-shrink-0 lg:h-4 lg:w-4" />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="truncate pb-1 text-sm font-bold sm:text-lg lg:text-xl xl:text-2xl">
                {formatTokenAmount(contractInfoQuery?.[3], contractInfoQuery?.[2]) ?? "--"}
              </div>
              <p className="text-muted-foreground truncate text-xs">
                Max: {formatTokenAmount(contractInfoQuery?.[4], contractInfoQuery?.[2]) ?? "--"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium lg:text-sm">Your Balance</CardTitle>
              <Coins className="text-muted-foreground h-3 w-3 flex-shrink-0 lg:h-4 lg:w-4" />
            </CardHeader>
            <CardContent className="pt-0">
              {/* //TODO */}
              <div className="truncate pb-1 text-sm font-bold sm:text-lg lg:text-xl xl:text-2xl">
                {formatTokenAmount(5000000000000000000000n, contractInfoQuery?.[2]) ?? "--"}
              </div>
              <p className="text-muted-foreground truncate text-xs">{contractInfoQuery?.[1] ?? "--"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium lg:text-sm">Status</CardTitle>
              {isPaused ? (
                <Pause className="h-3 w-3 flex-shrink-0 lg:h-4 lg:w-4" />
              ) : isPausedLoading ? (
                <Skeleton className="h-3 w-3 lg:h-4 lg:w-4" />
              ) : (
                <Play className="h-3 w-3 flex-shrink-0 lg:h-4 lg:w-4" />
              )}
            </CardHeader>
            <CardContent className="pt-0">
              <div className="py-1 text-sm font-bold sm:text-lg lg:text-xl xl:text-2xl">
                {isPaused ? "Paused" : isPausedLoading ? <Skeleton className="h-4 w-16" /> : "Active"}
              </div>
              <p className="text-muted-foreground truncate text-xs">
                {isOwner ? "You are owner" : "Regular user"}
              </p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
