"use client";

import Link from "next/link";
import { SearchIcon } from "./icons/SearchIcon";
import { StarIcon } from "./icons/StarIcon";
import { BellIcon } from "./icons/BellIcon";
import { SettingsIcon } from "./icons/SettingsIcon";
import { ChartIcon } from "./icons/ChartIcon";
import { WalletButton } from "./WalletButton";
import { IconButton } from "./IconButton";

export default function Header() {
  return (
    <header className="w-full bg-[#0C0F13]/80 backdrop-blur-xl border-b border-white/10">

      {/* ========================= */}
      {/*        TOP NAVBAR         */}
      {/* ========================= */}
      <div className="max-w-[1600px] mx-auto h-16 flex items-center justify-between px-6">

        {/* LEFT: Logo + Main Nav */}
        <div className="flex items-center gap-10">
          {/* Axiom Logo */}
          <div className="w-6 h-6 border-b-[14px] border-l-[8px] border-r-[8px] border-transparent border-b-white"></div>

          {/* Nav links */}
          <nav className="flex items-center gap-8 text-sm text-gray-300 font-light">
            <Link href="/" className="hover:text-white">Discover</Link>
            <Link href="/pulse" className="text-blue-400 font-medium">Pulse</Link>
            <Link href="/trackers" className="hover:text-white">Trackers</Link>
            <Link href="/perpetuals" className="hover:text-white">Perpetuals</Link>
            <Link href="/yield" className="hover:text-white">Yield</Link>
            <Link href="/vision" className="hover:text-white">Vision</Link>
            <Link href="/portfolio" className="hover:text-white">Portfolio</Link>
            <Link href="/rewards" className="hover:text-white">Rewards</Link>
          </nav>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <IconButton icon={<SearchIcon />} />

          {/* Chain Selector */}
          <button className="flex items-center gap-2 px-4 py-1.5 bg-[#13171D] border border-white/10 rounded-xl hover:bg-[#1B1F27] transition">
            <img src="/solana.png" className="w-5 h-5" />
            <span className="text-sm">SOL</span>
          </button>

          {/* Deposit */}
          <button className="px-4 py-1.5 bg-[#4C6FFF] hover:bg-[#355BFF] transition text-sm font-medium rounded-xl">
            Deposit
          </button>

          {/* Icons */}
          <IconButton icon={<StarIcon />} />
          <IconButton icon={<BellIcon />} />

          {/* Wallet */}
          <WalletButton />
        </div>
      </div>

      {/* ========================= */}
      {/*        SUB NAVBAR         */}
      {/* ========================= */}
      <div className="max-w-[1600px] mx-auto h-12 flex items-center gap-4 px-6 border-t border-white/10">

        <IconButton icon={<SettingsIcon />} />
        <IconButton icon={<StarIcon />} />
        <IconButton icon={<ChartIcon />} />

        {/* Vertical Divider */}
        <div className="w-px h-6 bg-white/10" />

      </div>
    </header>
  );
}
