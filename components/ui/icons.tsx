// components/ui/icons.tsx
export function SearchIcon(props: { size?: number }) {
    const s = props.size ?? 18;
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="6" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    );
  }
  
  export function StarIcon(props: { size?: number }) {
    const s = props.size ?? 16;
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 17.3 7.2 20l1-5.6L4 11l5.7-.5L12 5l2.3 5.5L20 11l-4.2 3.4L17 20z" />
      </svg>
    );
  }
  
  export function BellIcon(props: { size?: number }) {
    const s = props.size ?? 16;
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 17H9" />
        <path d="M18 8a6 6 0 10-12 0v3l-2 2v1h16v-1l-2-2V8z" />
      </svg>
    );
  }
  
  export function ChartIcon(props: { size?: number }) {
    const s = props.size ?? 16;
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 12 8 6 13 11 21 3" />
        <polyline points="21 21 21 3" />
      </svg>
    );
  }
  
  export function GlobeIcon(props: { size?: number }) {
    const s = props.size ?? 20;
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2c3 4 3 16 0 20" />
      </svg>
    );
  }
  