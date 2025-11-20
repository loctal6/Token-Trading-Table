export default function BottomStatusBar() {
    return (
      <div
        className="
          fixed bottom-0 left-0 right-0
          h-[38px]
          bg-[#0b0e11]/90
          backdrop-blur-xl
          border-t border-white/5
          flex items-center justify-between
          px-4
          text-[13px]
          z-[99999]
        "
      >
        {/* LEFT SIDE */}
        <div className="flex items-center gap-3 text-gray-300">
          <span className="flex items-center gap-1 text-green-400">
            <span className="inline-block w-[8px] h-[8px] bg-green-400 rounded-full"></span>
            Connection is stable
          </span>
  
          <span className="text-gray-500">|</span>
  
          <span className="text-gray-300 flex items-center gap-1">
            GLOBAL
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-70"
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
  
        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 text-gray-300">
          <span className="flex items-center gap-1">
            PnL
            <span className="text-green-400 font-semibold">$143.17</span>
          </span>
  
          <span className="text-gray-500">|</span>
  
          <span className="flex items-center gap-1">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-70"
            >
              <path
                d="M4 4h16v16H4z"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            Docs
          </span>
        </div>
      </div>
    );
  }
  