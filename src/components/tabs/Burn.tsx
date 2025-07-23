"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Flame, Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";
import { toUnits } from "thirdweb/utils";
import { z } from "zod";
import { useGetContractInfoQuery } from "@/hooks/thirdweb/readMethods";
import { useBurnMutation } from "@/hooks/thirdweb/writeMethods";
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
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine(val => !isNaN(Number(val)) && Number(val) > 0, "Amount must be greater than 0"),
});

export function BurnTab() {
  const { data: contractInfoQuery, isLoading: isContractInfoQueryLoading } = useGetContractInfoQuery();
  const { clickBurn, burnMutation } = useBurnMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!contractInfoQuery?.[2]) return;

    try {
      clickBurn({
        value: toUnits(values.amount.toString(), contractInfoQuery[2]),
      });
      form.reset();
    } catch (error) {
      console.error("Transfer error:", error);
    }
  }

  if (isContractInfoQueryLoading) return "isContractInfoQueryLoading";

  return (
    <TabsContent value="burn">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5" />
            Burn Tokens
          </CardTitle>
          <CardDescription>Permanently destroy tokens from your balance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount to Burn</FormLabel>
                    <FormControl>
                      <Input placeholder="0xa1b2c3...y4z5" {...field} />
                    </FormControl>
                    <FormDescription>Enter amount of tokens to burn permanently</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Error Alert */}
              {burnMutation.error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{burnMutation.error.message}</AlertDescription>
                </Alert>
              )}

              <Alert className="bg-rose-800/10 py-8">
                <Flame color="oklch(64.5% 0.246 16.439)" className="h-4 w-4" />
                <AlertDescription className="text-rose-500">
                  <span className="font-bold">Warning:</span> Burned tokens cannot be recovered.
                </AlertDescription>
              </Alert>

              <div className="flex gap-2">
                <Button
                  className="h-12 flex-1"
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={burnMutation.isPending}
                >
                  Clear
                </Button>

                <Button
                  type="submit"
                  disabled={burnMutation.isPending}
                  variant={"destructive"}
                  className="h-12 flex-1"
                >
                  {burnMutation.isPending ? (
                    <>
                      <Loader2Icon size={16} className="mr-2 animate-spin" />
                      Burning...
                    </>
                  ) : (
                    "Burn permanently"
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
