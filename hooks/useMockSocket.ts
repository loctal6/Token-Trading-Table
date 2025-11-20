"use client";

import { useEffect, useState } from "react";

export default function useMockSocket(seed: any[]) {
  const [tokens, setTokens] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    seed.forEach((t) => (initial[t.id] = t));
    return initial;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prev) => {
        const copy = { ...prev };
        Object.values(copy).forEach((token: any) => {
          token.green = Math.max(0, Math.min(100, token.green + (Math.random() * 6 - 3)));
          token.red = 100 - token.green;
          token.time = Math.floor(Math.random() * 60) + "s";
        });
        return copy;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return { tokens };
}
