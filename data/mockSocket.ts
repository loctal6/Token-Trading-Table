// data/mockSocket.ts
import { useEffect, useState } from "react";
import type { TokenData } from "@/components/pulse/mockData";

export default function useMockSocket(seed: TokenData[]) {
  const [tokens, setTokens] = useState<Record<string, TokenData>>(() => {
    const map: Record<string, TokenData> = {};
    seed.forEach((t) => (map[t.id] = t));
    return map;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prev) => {
        const updated: Record<string, TokenData> = {};

        Object.values(prev).forEach((t) => {
          updated[t.id] = {
            ...t,
            green: Math.max(0, Math.min(100, t.green + (Math.random() * 6 - 3))),
            red: Math.max(0, Math.min(100, t.red + (Math.random() * 6 - 3))),
            _lastUpdated: Date.now(),
          };
        });

        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return { tokens };
}
