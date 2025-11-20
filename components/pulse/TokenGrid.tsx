"use client";

import { useMemo } from "react";
import FullTokenCard from "./FullTokenCard";
import useMockSocket from "@/data/mockSocket";
import { seedTokens } from "@/data/mockTokens";
import { partitionTokens } from "@/components/pulse/mockData";

export default function TokenGrid() {
  const { tokens } = useMockSocket(seedTokens);
  const list = useMemo(() => Object.values(tokens), [tokens]);
  const parts = partitionTokens(list);

  return (
    <div className="border border-white/10 p-5 h-[calc(100vh-250px)] bg-transparent overflow-hidden">

      <div className="grid grid-cols-1 lg:grid-cols-3 h-full divide-x divide-white/5">

        {/* NEW PAIRS */}
        <section className="h-full overflow-y-auto">
          <div className="sticky top-0 bg-[#0C1117] z-20 pt-1 pb-1">
            <h3 className="text-[18px] text-white tracking-tight pl-3">New Pairs</h3>
            <div className="w-full h-px bg-white/10 mt-1"></div>
          </div>

          <div className="flex flex-col px-3">
            {parts.newPairs.map((t, i) => (
              <div key={t.id}>
                <FullTokenCard token={t} />
                {i < parts.newPairs.length - 1 && (
                  <div className="w-full h-px bg-white/5"></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FINAL STRETCH */}
        <section className="h-full overflow-y-auto">
          <div className="sticky top-0 bg-[#0C1117] z-20 pt-1 pb-1">
            <h3 className="text-[18px] text-white tracking-tight pl-3">Final Stretch</h3>
            <div className="w-full h-px bg-white/10 mt-1"></div>
          </div>

          <div className="flex flex-col px-3">
            {parts.finalStretch.map((t, i) => (
              <div key={t.id}>
                <FullTokenCard token={t} />
                {i < parts.finalStretch.length - 1 && (
                  <div className="w-full h-px bg-white/5"></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* MIGRATED */}
        <section className="h-full overflow-y-auto">
          <div className="sticky top-0 bg-[#0C1117] z-20 pt-1 pb-1">
            <h3 className="text-[18px] text-white tracking-tight pl-3">Migrated</h3>
            <div className="w-full h-px bg-white/10 mt-1"></div>
          </div>

          <div className="flex flex-col px-3">
            {parts.migrated.map((t, i) => (
              <div key={t.id}>
                <FullTokenCard token={t} />
                {i < parts.migrated.length - 1 && (
                  <div className="w-full h-px bg-white/5"></div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
