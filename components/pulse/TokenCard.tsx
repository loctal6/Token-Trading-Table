// components/pulse/TokenCard.tsx
"use client";
import React, { useEffect, useState } from "react";
import type { TokenData } from "./mockData";
import { GlobeIcon, ChartIcon } from "@/components/ui/icons";

type Props = { token: TokenData };

function Sparkline({ data }: { data?: number[] }) {
  const points = (data || []).map((v, i, arr) => {
    const min = Math.min(...arr, 0);
    const max = Math.max(...arr, 1);
    const x = (i / Math.max(1, arr.length - 1)) * 100;
    const y = 100 - ((v - min) / Math.max(1e-6, max - min)) * 100;
    return `${x},${y}`;
  });
  return (
    <svg className="w-24 h-8" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke="#6EE7B7"
        strokeWidth="2"
        strokeLinejoin="round"
        points={points.join(" ")}
        strokeOpacity={0.95}
      />
    </svg>
  );
}

export default function TokenCard({ token }: Props) {
  const [lastPerc, setLastPerc] = useState<number>(parseFloat(token.perc24 || "0"));
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const now = parseFloat(token.perc24 || "0");
    if (now > lastPerc) setFlash("up");
    else if (now < lastPerc) setFlash("down");
    setLastPerc(now);
    const t = setTimeout(() => setFlash(null), 700);
    return () => clearTimeout(t);
  }, [token.perc24]);

  return (
    <div className="rounded-xl border border-white/8 bg-[#0c1115] p-4 hover:shadow-[0_6px_30px_rgba(20,30,40,0.6)] transition">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
          {/* token image fallback */}
          <img src={token.image ?? "/file.svg"} alt={token.name} className="w-10 h-10 object-contain" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-semibold">{token.name}</div>
              <div className="text-xs text-gray-400">{token.time}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-300">MC: <span className="text-white">{token.mc}</span></div>
              <div className="text-sm text-gray-300">Vol: <span className="text-white">{token.vol}</span></div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`text-sm ${flash === "up" ? "text-green-300 animate-pulse" : ""} ${flash === "down" ? "text-red-300" : ""}`}>
                {parseFloat(token.perc24 || "0").toFixed(2)}%
              </div>
              <div className="text-xs text-gray-400">{`$${parseFloat(token.price).toFixed(4)}`}</div>
            </div>

            <div className="flex items-center gap-2">
              <Sparkline data={token.spark} />
              <div className="p-2 rounded-md bg-[#0f1418] border border-white/6">
                <GlobeIcon size={14} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
