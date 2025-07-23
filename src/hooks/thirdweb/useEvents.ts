import { contract } from "@/thirdweb/client";
import { prepareEvent } from "thirdweb";
import { useContractEvents } from "thirdweb/react";

export const useEvents = () =>
  useContractEvents({
    contract,
    events: [
      prepareEvent({ signature: "event Transfer(address,address,uint256)" }),
      prepareEvent({ signature: "event Approval(address,address,uint256)" }),
      prepareEvent({ signature: "event Paused(address)" }),
      prepareEvent({
        signature: "event OwnershipTransferred(address,address)",
      }),
    ],
  });
