// components/pulse/PulseHeaderBar.tsx
"use client";
import { StarIcon, ChartIcon } from "@/components/ui/icons";

export default function PulseHeaderBar() {
  return (
    <div className="max-w-[1600px] mx-auto px-6 mt-10 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-semibold text-white">Pulse</h1>
        <div className="flex gap-2">
          <div className="w-9 h-9 bg-[#13171D] border border-white/10 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <div className="w-9 h-9 bg-[#13171D] border border-white/10 rounded-lg flex items-center justify-center">
            <StarIcon />
          </div>
          <div className="w-9 h-9 bg-[#13171D] border border-white/10 rounded-lg flex items-center justify-center">
            <ChartIcon />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="px-4 py-2 bg-[#13171D] border border-white/10 rounded-lg">Display ▾</button>
        <div className="w-9 h-9 bg-[#13171D] border border-white/10 rounded-lg" />
        <div className="px-3 py-2 bg-[#13171D] border border-white/10 rounded-lg">1 | 3</div>
      </div>
    </div>
  );
}
