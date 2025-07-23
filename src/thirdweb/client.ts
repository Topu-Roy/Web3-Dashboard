import { env } from "@/env";
import { createThirdwebClient, getContract } from "thirdweb";
import { defineChain } from "thirdweb/chains";

// create the client with your clientId, or secretKey if in a server environment
export const client = createThirdwebClient({
  clientId: env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID,
});

// connect to your contract
export const contract = getContract({
  client,
  chain: defineChain(11155111),
  address: env.NEXT_PUBLIC_SEPOLIA_CONTRACT_ADDRESS,
});

// contract abi and params
export const abi = {
  // ------------------------- Read Methods -------------------------
  allowance: {
    method: "function allowance(address owner, address spender) view returns (uint256)",
    params: ["address", "address"], // [owner, spender]
  },
  balanceOf: {
    method: "function balanceOf(address account) view returns (uint256)",
    params: ["address"], // [account]
  },
  cap: {
    method: "function cap() view returns (uint256)",
    params: [],
  },
  decimals: {
    method: "function decimals() pure returns (uint8)",
    params: [],
  },
  getContractInfo: {
    method:
      "function getContractInfo() view returns (string _name, string _symbol, uint8 _decimals, uint256 _totalSupply, uint256 _maxSupply, address _owner, uint256 _ownerBalance)",
    params: [],
  },
  name: {
    method: "function name() view returns (string)",
    params: [],
  },
  nonces: {
    method: "function nonces(address owner) view returns (uint256)",
    params: ["address"], // [owner],
  },
  owner: {
    method: "function owner() view returns (address)",
    params: [],
  },
  paused: {
    method: "function paused() view returns (bool)",
    params: [],
  },
  symbol: {
    method: "function symbol() view returns (string)",
    params: [],
  },
  totalSupply: {
    method: "function totalSupply() view returns (uint256)",
    params: [],
  },

  // ------------------------- Write Methods -------------------------

  approve: {
    method: "function approve(address spender, uint256 value) returns (bool)",
    params: ["address", "uint256"], // [spender, value]
  },
  burn: {
    method: "function burn(uint256 value)",
    params: ["uint256"], // [value]
  },
  burnFrom: {
    method: "function burnFrom(address account, uint256 value)",
    params: ["address", "uint256"], // [account, value],
  },
  mint: {
    method: "function mint(address to, uint256 amount)",
    params: ["address", "uint256"], // [to, amount]
  },
  pause: {
    method: "function pause()",
    params: [],
  },
  transfer: {
    method: "function transfer(address to, uint256 value) returns (bool)",
    params: ["address", "uint256"], // [to, value]
  },
  transferFrom: {
    method: "function transferFrom(address from, address to, uint256 value) returns (bool)",
    params: ["address", "address", "uint256"], // [from, to, value]
  },
  transferOwnership: {
    method: "function transferOwnership(address newOwner)",
    params: ["address"], // [newOwner]
  },
  unpause: {
    method: "function unpause()",
    params: [],
  },
} as const;
