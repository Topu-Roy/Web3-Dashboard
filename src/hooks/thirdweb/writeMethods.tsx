"use client";

import { abi, contract } from "@/thirdweb/client";
import { prepareContractCall, type Address } from "thirdweb";
import { useSendTransaction } from "thirdweb/react";

export function useApproveMutation() {
  const approveMutation = useSendTransaction();
  function clickApprove({ spender, value }: { spender: Address; value: bigint }) {
    approveMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.approve.method,
        params: [spender, value],
      })
    );
  }
  return { clickApprove, approveMutation };
}

export function useBurnMutation() {
  const burnMutation = useSendTransaction();
  function clickBurn({ value }: { value: bigint }) {
    burnMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.burn.method,
        params: [value],
      })
    );
  }
  return { clickBurn, burnMutation };
}

export function useBurnFromMutation() {
  const burnFromMutation = useSendTransaction();
  function clickBurnFrom({ account, value }: { account: Address; value: bigint }) {
    burnFromMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.burnFrom.method,
        params: [account, value],
      })
    );
  }
  return { clickBurnFrom, burnFromMutation };
}

export function useMintMutation() {
  const mintMutation = useSendTransaction();
  function clickMint({ to, amount }: { to: Address; amount: bigint }) {
    mintMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.mint.method,
        params: [to, amount],
      })
    );
  }
  return { clickMint, mintMutation };
}

export function usePauseMutation() {
  const pauseMutation = useSendTransaction();
  function clickPause() {
    pauseMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.pause.method,
        params: [],
      })
    );
  }
  return { clickPause, pauseMutation };
}

export function useTransferMutation() {
  const transferMutation = useSendTransaction();
  function clickTransfer({ to, value }: { to: Address; value: bigint }) {
    transferMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.transfer.method,
        params: [to, value],
      })
    );
  }
  return { clickTransfer, transferMutation };
}

export function useTransferFromMutation() {
  const transferFromMutation = useSendTransaction();
  function clickTransferFrom({ from, to, value }: { from: Address; to: Address; value: bigint }) {
    transferFromMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.transferFrom.method,
        params: [from, to, value],
      })
    );
  }
  return { clickTransferFrom, transferFromMutation };
}

export function useTransferOwnershipMutation() {
  const transferOwnershipMutation = useSendTransaction();
  function clickTransferOwnership({ newOwner }: { newOwner: Address }) {
    transferOwnershipMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.transferOwnership.method,
        params: [newOwner],
      })
    );
  }
  return { clickTransferOwnership, transferOwnershipMutation };
}

export function useUnpauseMutation() {
  const unpauseMutation = useSendTransaction();
  function clickUnpause() {
    unpauseMutation.mutate(
      prepareContractCall({
        contract,
        method: abi.unpause.method,
        params: [],
      })
    );
  }
  return { clickUnpause, unpauseMutation };
}
