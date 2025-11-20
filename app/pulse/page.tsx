import PulseHeaderBar from "@/components/pulse/PulseHeaderBar";
import TokenGrid from "@/components/pulse/TokenGrid";
import BottomStatusBar from "@/components/pulse/BottomStatusBar";

export default function PulsePage() {
  return (
    <main className="min-h-screen relative">
      {/* Content wrapper WITH BOTTOM PADDING */}
      <div className="max-w-[1600px] mx-auto px-6 pb-[80px]">
        <PulseHeaderBar />
        <TokenGrid />
      </div>

      {/* FIXED BOTTOM BAR */}
      <BottomStatusBar />
    </main>
  );
}
