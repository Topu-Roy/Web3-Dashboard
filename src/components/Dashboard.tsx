"use client";

import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { useActiveAccount } from "thirdweb/react";
import { useGetContractInfoQuery } from "@/hooks/thirdweb/readMethods";
import { ConnectBTN } from "@/components/ConnectBtn";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContractInfoCards } from "./ContractInfoCards";
import { AdminTab } from "./tabs/Admin";
import { ApproveTab } from "./tabs/Approve";
import { BurnTab } from "./tabs/Burn";
import { MintTab } from "./tabs/Mint";
import { TransferTab } from "./tabs/Transfer";
import { Skeleton } from "./ui/skeleton";

export function Web3Dashboard() {
  const [isOwner, setIsOwner] = useState(false);
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();
  const account = useActiveAccount();

  useEffect(() => {
    if (contractInfoQuery === undefined || account === undefined) {
      setIsOwner(false);
    } else {
      setIsOwner(contractInfoQuery[5] === account.address);
    }
  }, [contractInfoQuery, account]);

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>

            <p className="">Manage your crypto asset in one place</p>
          </div>
        </div>

        {!account?.address ? (
          <Card className="py-12 text-center">
            <CardContent>
              <Wallet className="mx-auto mb-4 h-16 w-16" />
              <h3 className="mb-2 text-xl font-semibold">Connect Your Wallet</h3>
              <p className="mb-6">Connect your wallet to interact with the token contract</p>
              <ConnectBTN />
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Contract Overview */}
            <ContractInfoCards isOwner={isOwner} />

            {/* Main Dashboard */}
            {isContractInfoQueryLoading ? (
              <div className="space-y-4">
                <Card className="flex flex-row items-center justify-between px-2 py-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </Card>
                <Card className="h-[25rem] w-full p-2">
                  <div className="space-y-4 pt-4">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="mb-2 h-8 w-full" />
                  </div>
                  <div className="space-y-4">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="mb-2 h-8 w-full" />
                  </div>
                  <div className="space-y-4">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="mb-2 h-8 w-full" />
                  </div>

                  <div className="flex flex-row items-center justify-between gap-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                </Card>
              </div>
            ) : (
              <Tabs defaultValue="transfer" className="space-y-4">
                <TabsList className="flex w-full items-center justify-center gap-4">
                  <TabsTrigger className="cursor-pointer" value="transfer">
                    Transfer
                  </TabsTrigger>
                  <TabsTrigger className="cursor-pointer" value="approve">
                    Approve
                  </TabsTrigger>
                  <TabsTrigger className="cursor-pointer" value="burn">
                    Burn
                  </TabsTrigger>
                  {isOwner ? (
                    <TabsTrigger className="cursor-pointer" value="mint">
                      Mint
                    </TabsTrigger>
                  ) : null}
                  {isOwner ? (
                    <TabsTrigger className="cursor-pointer" value="admin">
                      Admin
                    </TabsTrigger>
                  ) : null}
                </TabsList>

                <TransferTab />
                <ApproveTab />
                <BurnTab />
                {isOwner ? <MintTab /> : null}
                {isOwner ? <AdminTab /> : null}
              </Tabs>
            )}
          </>
        )}
      </div>
    </>
  );
}
