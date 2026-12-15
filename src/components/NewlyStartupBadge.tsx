/** Preserve the directory-supplied artwork and verification attribute. */
export function NewlyStartupBadge() {
  return (
    <a
      href="https://newlystartup.com/"
      data-ld="8f6b64c3b46237bd72d178087761c053"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Featured on Newly Startup"
      className="relative inline-flex h-10 w-[147.37px] shrink-0 transition-opacity hover:opacity-100 opacity-90 sm:h-11 sm:w-[162.11px]"
      style={{ maxWidth: "100%", textDecoration: "none" }}
    >
      <span
        className="absolute left-0 top-0 origin-top-left scale-[0.5263158] sm:scale-[0.5789474]"
        style={{ display: "inline-flex", alignItems: "center", gap: 13, boxSizing: "border-box", width: 280, height: 76, padding: "11px 16px 11px 12px", border: "1px solid #E8E1F5", borderRadius: 14, background: "linear-gradient(135deg,#FFFFFF 0%,#F8F6FF 100%)", fontFamily: "Arial,Helvetica,sans-serif", boxShadow: "0 3px 12px rgba(77,49,130,.07)" }}
      >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, flex: "0 0 48px", borderRadius: 11, background: "#FFFFFF", border: "1px solid #EEE8FA", overflow: "hidden" }}>
        <img src="https://newlystartup.com/wp-content/uploads/2026/11/newly-startup-rocket-mark.svg" alt="Newly Startup logo" width={42} height={42} loading="lazy" style={{ display: "block", width: 42, height: 42, objectFit: "contain", border: 0 }} />
      </span>
      <span style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 5, minWidth: 0, lineHeight: 1.15 }}>
        <span style={{ fontSize: 9, letterSpacing: 1.5, fontWeight: 700, color: "#9186A8", whiteSpace: "nowrap" }}>FEATURED ON</span>
        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-.4px", whiteSpace: "nowrap" }}>
          <span style={{ color: "#30234F" }}>Newly</span><span style={{ color: "#7650D8" }}>Startup</span>
        </span>
      </span>
      </span>
    </a>
  );
}