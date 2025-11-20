"use client";

export function IconButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="p-2 rounded-lg bg-[#1A1D23] border border-white/10 hover:bg-[#23262d] transition">
      {icon}
    </button>
  );
}
