"use client";

import { client } from "@/thirdweb/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Crown, Flame, Loader2Icon, Pause, Play } from "lucide-react";
import { useForm } from "react-hook-form";
import { AccountAddress, AccountProvider } from "thirdweb/react";
import { isAddress, shortenAddress, type Address } from "thirdweb/utils";
import { z } from "zod";
import { useGetContractInfoQuery, usePausedQuery } from "@/hooks/thirdweb/readMethods";
import { usePauseMutation, useTransferOwnershipMutation, useUnpauseMutation } from "@/hooks/thirdweb/writeMethods";
import { CopyButton } from "@/components/CopyButton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { TabsContent } from "@/components/ui/tabs";

const formSchema = z.object({
  newOwnerAddress: z
    .string()
    .min(1, "Address is required")
    .startsWith("0x", "Address must start with 0x")
    .length(42, "Address must be 42 characters long")
    .refine(val => isAddress(val as Address), "Invalid Ethereum address"),
});

export function AdminTab() {
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();

  contractInfoQuery?.[5].slice();
  const { data: isPaused, isLoading: isPausedLoading } = usePausedQuery();
  const { clickPause, pauseMutation } = usePauseMutation();
  const { clickUnpause, unpauseMutation } = useUnpauseMutation();
  const { clickTransferOwnership, transferOwnershipMutation } = useTransferOwnershipMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newOwnerAddress: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!isAddress(values.newOwnerAddress)) return;

    try {
      clickTransferOwnership({
        newOwner: values.newOwnerAddress,
      });
      form.reset();
    } catch (error) {
      console.error("Transfer error:", error);
    }
  }

  return (
    <TabsContent value="admin">
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5" />
              Admin Controls
            </CardTitle>
            <CardDescription>Contract administration functions (Owner only)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Button
                onClick={() => clickPause()}
                disabled={(pauseMutation.isPending || isPaused) ?? isPausedLoading}
                variant="outline"
                className="h-12 flex-1"
              >
                <Pause className="mr-2 h-4 w-4" />
                Pause Contract
              </Button>
              <Button
                onClick={() => clickUnpause()}
                disabled={(unpauseMutation.isPending || !isPaused) ?? isPausedLoading}
                variant="outline"
                className="h-12 flex-1"
              >
                <Play className="mr-2 h-4 w-4" />
                Unpause Contract
              </Button>
            </div>

            <Separator />

            <div className="space-y-2">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="newOwnerAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New address</FormLabel>
                        <FormControl>
                          <Input placeholder="0xa1b2c3...y4z5" {...field} />
                        </FormControl>
                        <FormDescription>Enter address of the new owner</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Error Alert */}
                  {transferOwnershipMutation.error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{transferOwnershipMutation.error.message}</AlertDescription>
                    </Alert>
                  )}

                  <Alert>
                    <Flame className="h-4 w-4" />
                    <AlertDescription>
                      Warning: You will no longer have control over this contract not can access the admin panel.
                    </AlertDescription>
                  </Alert>

                  <div className="flex gap-2">
                    <Button
                      className="h-12 flex-1"
                      type="button"
                      variant="outline"
                      onClick={() => form.reset()}
                      disabled={transferOwnershipMutation.isPending}
                    >
                      Clear
                    </Button>

                    <Button
                      type="submit"
                      disabled={transferOwnershipMutation.isPending}
                      variant={"destructive"}
                      className="h-12 flex-1"
                    >
                      {transferOwnershipMutation.isPending ? (
                        <>
                          <Loader2Icon size={16} className="mr-2 animate-spin" />
                          Transferring ownership...
                        </>
                      ) : (
                        "Transfer ownership"
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contract Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {isContractInfoQueryLoading ? (
              <div>Loading...</div>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Owner:</span>
                  <div className="flex items-center justify-between gap-2 font-mono text-sm">
                    <AccountProvider address={contractInfoQuery?.[5] ?? ""} client={client}>
                      <AccountAddress formatFn={shortenAddress} />
                    </AccountProvider>

                    <CopyButton value={contractInfoQuery?.[5] ?? ""} />
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Decimals:</span>
                  <span className="text-sm">{contractInfoQuery?.[2]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Status:</span>
                  <Badge variant={isPaused && !isPausedLoading ? "destructive" : "default"}>
                    {isPaused ? "Paused" : isPausedLoading ? "Loading" : "Active"}
                  </Badge>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
}
