"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2Icon, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { isAddress, toUnits, type Address } from "thirdweb/utils";
import { z } from "zod";
import { useGetContractInfoQuery } from "@/hooks/thirdweb/readMethods";
import { useTransferMutation } from "@/hooks/thirdweb/writeMethods";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { TabsContent } from "@/components/ui/tabs";

const formSchema = z.object({
  transferTo: z
    .string()
    .min(1, "Address is required")
    .startsWith("0x", "Address must start with 0x")
    .length(42, "Address must be 42 characters long")
    .refine(val => isAddress(val as Address), "Invalid Ethereum address"),
  transferAmount: z
    .string()
    .min(1, "Amount is required")
    .refine(val => !isNaN(Number(val)) && Number(val) > 0, "Amount must be greater than 0"),
});

export function TransferTab() {
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();
  const { clickTransfer, transferMutation } = useTransferMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      transferAmount: "",
      transferTo: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!isAddress(values.transferTo)) return;
    if (!contractInfoQuery?.[2]) return;

    try {
      clickTransfer({
        to: values.transferTo,
        value: toUnits(values.transferAmount.toString(), contractInfoQuery[2]),
      });
      form.reset();
    } catch (error) {
      console.error("Transfer error:", error);
    }
  }

  if (isContractInfoQueryLoading) return "isContractInfoQueryLoading";

  return (
    <TabsContent value="transfer">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Transfer Tokens
          </CardTitle>
          <CardDescription>Send tokens to another address</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="transferTo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Receiver address</FormLabel>
                    <FormControl>
                      <Input placeholder="0xa1b2c3...y4z5" {...field} />
                    </FormControl>
                    <FormDescription>Enter the Ethereum address of the recipient</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="transferAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="10000" {...field} />
                    </FormControl>
                    <FormDescription>Enter the amount of tokens to transfer</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Error Alert */}
              {transferMutation.error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{transferMutation.error.message}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button
                  className="h-12 flex-1"
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={transferMutation.isPending}
                >
                  Clear
                </Button>

                <Button type="submit" disabled={transferMutation.isPending} className="h-12 flex-1">
                  {transferMutation.isPending ? (
                    <>
                      <Loader2Icon size={16} className="mr-2 animate-spin" />
                      Transferring...
                    </>
                  ) : (
                    "Transfer Tokens"
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </TabsContent>
  );
}
