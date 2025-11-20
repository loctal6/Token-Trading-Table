"use client";

export function SearchBar() {
  return (
    <div className="flex items-center px-3 py-1.5 bg-[#1A1D23] rounded-lg border border-white/10">
      <input
        className="bg-transparent outline-none text-sm text-gray-200 placeholder-gray-400 w-40"
        placeholder="Search..."
      />
    </div>
  );
}
