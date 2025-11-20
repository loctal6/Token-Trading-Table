"use client";

import { TokenData } from "@/data/mockTokens";

export default function FullTokenCard({ token }: { token: TokenData }) {
  return (
    <div
      className="
        w-full
        bg-transparent
        px-4 py-5
        flex items-center justify-between
        hover:bg-[#111820]
        transition-colors
      "
    >
      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">

        {/* ICON + BORDER */}
        <div className="relative w-18 h-16 rounded-md border-[2.2px] border-[#ff3477] bg-black/40 overflow-hidden">
          <img
            src="/stealth.png"
            alt="token-icon"
            className="w-full h-full object-cover"
          />
        </div>

        {/* NAME + STATS */}
        <div className="flex flex-col leading-[1.2]">
          <span className="text-[16px] font-semibold text-white tracking-tight uppercase">
            {token.name}
          </span>

          <div className="flex items-center gap-2 text-[12px] text-gray-400">
            <span>{token.time}</span>
            <span className="text-gray-600">·</span>

            <span className="text-gray-300">MC ${token.mc}</span>
            <span className="text-gray-600">·</span>

            <span className="text-gray-300">Vol ${token.vol}</span>
            <span className="text-gray-600">·</span>

            <span className="text-gray-300 font-medium">${token.price}</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-5">

        {/* % COLUMN */}
        <div className="flex flex-col items-end leading-tight">
          <span className="text-[13px] font-semibold text-[#00E676]">
            {token.green}%
          </span>
          <span className="text-[13px] font-semibold text-[#FF5252]">
            {token.red}%
          </span>
        </div>

        {/* SPARKLINE */}
        <div className="flex items-end gap-0.5">
          {token.spark.slice(-22).map((v, i) => (
            <div
              key={i}
              className="bg-[#00E676]/90 rounded-sm"
              style={{
                width: "3px",
                height: `${Math.max(5, v * 20)}px`,
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
