"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { AdminTab } from "./Admin";
import { ApproveTab } from "./Approve";
import { BurnTab } from "./Burn";
import { MintTab } from "./Mint";
import { TransferTab } from "./Transfer";

type Tabs = "transfer" | "approve" | "burn" | "mint" | "admin";

export function RenderTabs({ isOwner }: { isOwner: boolean }) {
  const [activeTab, setActiveTab] = useState<Tabs>("transfer");

  function Trigger({ children, value }: { children: ReactNode; value: Tabs }) {
    return (
      <TabsTrigger
        className={cn(`hover:bg-muted-foreground/5 cursor-pointer transition-all duration-300`, {
          "!bg-accent !text-secondary-foreground": activeTab === value,
        })}
        value={value}
      >
        {children}
      </TabsTrigger>
    );
  }

  useEffect(() => {
    console.log(activeTab);
  }, [activeTab]);

  return (
    <Tabs
      value={activeTab}
      onValueChange={v => setActiveTab(v as Tabs)}
      defaultValue="transfer"
      className="space-y-4"
    >
      <TabsList className="flex w-full items-center justify-center gap-4">
        <Trigger value="transfer">Transfer</Trigger>
        <Trigger value="approve">Approve</Trigger>
        <Trigger value="burn">Burn</Trigger>
        {isOwner ? <Trigger value="mint">Mint</Trigger> : null}
        {isOwner ? <Trigger value="admin">Admin</Trigger> : null}
      </TabsList>

      <TransferTab />
      <ApproveTab />
      <BurnTab />
      {isOwner ? <MintTab /> : null}
      {isOwner ? <AdminTab /> : null}
    </Tabs>
  );
}
