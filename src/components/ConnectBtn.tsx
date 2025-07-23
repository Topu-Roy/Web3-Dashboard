"use client";

import { useEffect, useState } from "react";
import { client } from "@/thirdweb/client";
import { useTheme } from "next-themes";
import { ConnectButton } from "thirdweb/react";
import { createWallet, inAppWallet } from "thirdweb/wallets";

const wallets = [
  inAppWallet({
    auth: {
      options: ["email", "google", "apple", "facebook"],
    },
  }),
  createWallet("io.metamask"),
  createWallet("com.coinbase.wallet"),
  createWallet("me.rainbow"),
];

export function ConnectBTN() {
  const [currentTheme, setCurrentTheme] = useState<"dark" | "light">("dark");
  const { theme } = useTheme();

  useEffect(() => {
    if (theme) {
      if (theme === "system") {
        setCurrentTheme("dark");
      } else {
        setCurrentTheme(theme as "dark" | "light");
      }
    }
  }, [theme]);

  return (
    <ConnectButton
      client={client}
      wallets={wallets}
      connectModal={{
        size: "wide",
        title: "Connect to Your App",
        showThirdwebBranding: false,
      }}
      theme={currentTheme}
    />
  );
}
