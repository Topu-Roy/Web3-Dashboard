"use client";

import { useActiveAccount } from "thirdweb/react";
import { useGetContractInfoQuery, usePausedQuery } from "@/hooks/thirdweb/readMethods";

// Mock contract data - in real app this would come from blockchain
// const mockContractData = {
//   name: "MyToken",
//   symbol: "MTK",
//   decimals: 18,
//   totalSupply: 1000000000000000000000000n, // 1M tokens
//   maxSupply: 10000000000000000000000000n, // 10M tokens
//   owner: "0x742d35Cc6634C0532925a3b8D4C9db96590c6C87",
//   paused: false,
//   userBalance: 5000000000000000000000n, // 5000 tokens
//   userAddress: "0x8ba1f109551bD432803012645Hac136c22C177ec",
// };

// string _name,
// string _symbol,
// uint8 _decimals,
// uint256 _totalSupply,
// uint256 _maxSupply,
// address _owner,
// uint256 _ownerBalance

// bool

export function useContractInfo() {
  const {} = useGetContractInfoQuery();
  const {} = usePausedQuery();
  const account = useActiveAccount();
  return;
}
