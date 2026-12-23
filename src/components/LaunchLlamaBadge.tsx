/** Directory-supplied Launch Llama badge, scaled to match neighboring badges. */
export function LaunchLlamaBadge() {
  return (
    <span className="relative inline-block h-10 w-[140.35px] shrink-0 align-middle opacity-90 transition-opacity hover:opacity-100 sm:h-11 sm:w-[154.39px]">
      <span
        className="absolute left-0 top-0 origin-top-left scale-[0.7017544] sm:scale-[0.7719298]"
        style={{
          display: "inline-block",
          width: 200,
          height: 57,
          textAlign: "center",
          fontFamily: "system-ui,sans-serif",
          lineHeight: 1,
        }}
      >
        <a
          href="https://tools.launchllama.co/products/skillta"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block", lineHeight: 0 }}
        >
          <img
            src="https://tools.launchllama.co/featured-badge.png?v=2"
            alt="Launch Llama Tools"
            width={200}
            height={52}
            loading="lazy"
            style={{ display: "block", border: 0 }}
          />
        </a>
        <a
          href="https://launchmcp.co/?utm_source=badge&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            marginTop: -2,
            paddingTop: 0,
            fontSize: 7,
            fontWeight: 600,
            color: "#888",
            textDecoration: "none",
            lineHeight: 1,
            letterSpacing: "0.02em",
          }}
        >
          Launch MCP
        </a>
      </span>
    </span>
  );
}
