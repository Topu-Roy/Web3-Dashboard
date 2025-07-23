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
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {isContractInfoQueryLoading ? (
        <>
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="mb-2 h-8 w-24" />
                <Skeleton className="h-3 w-16" />
              </CardContent>
            </Card>
          ))}
        </>
      ) : (
        <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Token Info</CardTitle>
              <Info className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{contractInfoQuery?.[0] ?? "--"}</div>
              <p className="text-muted-foreground text-xs">{contractInfoQuery?.[1] ?? "--"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Supply</CardTitle>
              <TrendingUp className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatTokenAmount(contractInfoQuery?.[3], contractInfoQuery?.[2]) ?? "--"}
              </div>
              <p className="text-muted-foreground text-xs">
                Max: {formatTokenAmount(contractInfoQuery?.[4], contractInfoQuery?.[2]) ?? "--"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Your Balance</CardTitle>
              <Coins className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              {/* //TODO */}
              <div className="text-2xl font-bold">
                {formatTokenAmount(5000000000000000000000n, contractInfoQuery?.[2]) ?? "--"}
              </div>
              <p className="text-muted-foreground text-xs">{contractInfoQuery?.[1] ?? "--"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              {isPaused ? (
                <Pause className="h-4 w-4 text-red-500" />
              ) : isPausedLoading ? (
                <Skeleton className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 text-green-500" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isPaused ? "Paused" : isPausedLoading ? <Skeleton className="h-4 w-4" /> : "Active"}
              </div>
              <p className="text-muted-foreground text-xs">{isOwner ? "You are owner" : "Regular user"}</p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
