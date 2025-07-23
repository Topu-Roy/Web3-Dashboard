"use client";

import { abi, contract } from "@/thirdweb/client";
import type { Address } from "thirdweb";
import { useReadContract } from "thirdweb/react";

export function useAllowanceQuery({ owner, spender }: { owner: Address; spender: Address }) {
  return useReadContract({
    contract,
    method: abi.allowance.method,
    params: [owner, spender],
    queryOptions: {
      enabled: !!owner && !!spender,
    },
  });
}

export function useBalanceOfQuery({ account }: { account: Address }) {
  return useReadContract({
    contract,
    method: abi.balanceOf.method,
    params: [account],
    queryOptions: {
      enabled: !!account,
    },
  });
}

export function useCapQuery() {
  return useReadContract({
    contract,
    method: abi.cap.method,
    params: [],
  });
}

export function useDecimalsQuery() {
  return useReadContract({
    contract,
    method: abi.decimals.method,
    params: [],
  });
}

export function useGetContractInfoQuery() {
  return useReadContract({
    contract,
    method: abi.getContractInfo.method,
    params: [],
  });
}

export function useNameQuery() {
  return useReadContract({
    contract,
    method: abi.name.method,
    params: [],
  });
}

export function useNoncesQuery({ owner }: { owner: Address }) {
  return useReadContract({
    contract,
    method: abi.nonces.method,
    params: [owner],
    queryOptions: {
      enabled: !!owner,
    },
  });
}

export function useOwnerQuery() {
  return useReadContract({
    contract,
    method: abi.owner.method,
    params: [],
  });
}

export function usePausedQuery() {
  return useReadContract({
    contract,
    method: abi.paused.method,
    params: [],
  });
}

export function useSymbolQuery() {
  return useReadContract({
    contract,
    method: abi.symbol.method,
    params: [],
  });
}

export function useTotalSupplyQuery() {
  return useReadContract({
    contract,
    method: abi.totalSupply.method,
    params: [],
  });
}
