import { NewlyStartupBadge } from "./NewlyStartupBadge";
import { LaunchLlamaBadge } from "./LaunchLlamaBadge";

interface DirectoryBadge {
  name: string;
  href: string;
  imgSrc: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  launchAfBadge?: boolean;
  className?: string;
}

// Yahan bas apne badges add/update karte jao
const BADGES: DirectoryBadge[] = [
  {
    name: "Product Hunt",
    href: "https://www.producthunt.com/products/skillta?utm_source=badge-follow&utm_medium=badge&utm_source=badge-skillta",
    imgSrc: "https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=1242760&theme=light",
    alt: "SkillTa on Product Hunt",
  },
  {
    name: "Fazier",
    href: "https://fazier.com/launches/www.skillta.tech",
    imgSrc: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light",
    alt: "Featured on Fazier",
  },
  {
    name: "FrogDR",
    href: "https://frogdr.com/skillta.tech?utm_source=skillta.tech",
    imgSrc: "https://frogdr.com/skillta.tech/badge-white.svg?badge=1&round=1",
    alt: "Monitor your Domain Rating with FrogDR",
  },
  {
    name: "ScrollLaunch",
    href: "https://www.scrolllaunch.com/products/skillta?ref=badge",
    imgSrc: "https://www.scrolllaunch.com/api/badge/skillta?variant=featured&theme=light",
    alt: "SkillTa - Featured on ScrollLaunch",
  },
  {
    name: "CodeHype",
    href: "https://codehype.ai/product/skillta?utm_source=codehype_badge",
    imgSrc: "https://codehype.ai/badges/skillta.svg?variant=find-us&v=20",
    alt: "Featured on CodeHype",
  },
  {
    name: "LaunchBuff",
    href: "https://launchbuff.com/products/skillta-dz3ysa",
    imgSrc: "https://launchbuff.com/badge-featured-light.svg",
    alt: "Featured on LaunchBuff",
  },
  {
    name: "LaunchNest",
    href: "https://launchnest.io/p/skillta",
    imgSrc: "https://launchnest.io/badge/skillta.svg?variant=featured&theme=light",
    alt: "Featured on LaunchNest",
  },
  {
    name: "Launchpadly",
    href: "https://launchpadly.co/startup/skillta?ref=badge",
    imgSrc: "https://launchpadly.co/embed/badges/startup/skillta.svg?variant=light",
    alt: "Featured on Launchpadly",
  },
  {
    name: "Startup Fast",
    href: "https://startupfa.st/projects/skillta",
    imgSrc: "https://startupfa.st/badge-light.png",
    alt: "Featured on Startup Fast",
  },
  {
    name: "Twelve Tools",
    href: "https://twelve.tools",
    imgSrc: "https://twelve.tools/badge0-white.svg",
    alt: "Featured on Twelve Tools",
  },
  {
    name: "Findly",
    href: "https://findly.tools/skillta?utm_source=skillta",
    imgSrc: "https://findly.tools/badges/findly-tools-badge-light.svg",
    alt: "Featured on Findly.tools",
  },
  {
    name: "Startup Fame",
    href: "https://startupfa.me/s/skillta?utm_source=www.skillta.tech",
    imgSrc: "https://startupfa.me/badges/featured-badge.webp",
    alt: "SkillTa - Featured on Startup Fame",
  },
  {
    name: "ufind.best",
    href: "https://ufind.best/products/skillta",
    imgSrc: "https://ufind.best/badges/ufind-best-badge-light.svg",
    alt: "Featured on ufind.best",
  },
  {
    name: "Verified DR",
    href: "https://verifieddr.com/website/skillta-tech",
    imgSrc: "https://verifieddr.com/badge/skillta-tech.svg?metric=truedr",
    alt: "Verified DR - Verified Domain Rating for skillta.tech",
  },
  {
    name: "ProgrammerNeeds",
    href: "https://programmerneeds.com/tools/skillta?utm_source=maker-site&utm_medium=badge&utm_campaign=skillta",
    imgSrc: "https://programmerneeds.com/api/badge/skillta?v=10",
    alt: "Find SkillTa on ProgrammerNeeds",
    width: 220,
    height: 54,
  },
  {
    name: "Newly Startup",
    href: "https://newlystartup.com/",
    imgSrc: "https://newlystartup.com/wp-content/uploads/2026/11/newly-startup-rocket-mark.svg",
    alt: "Newly Startup logo",
  },
  {
    name: "LaunchAF",
    href: "https://launchaf.com/",
    imgSrc: "https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2",
    alt: "Featured on LaunchAF",
    width: 200,
    height: 56,
    launchAfBadge: true,
  },
  {
    name: "neeed.directory",
    href: "https://neeed.directory",
    imgSrc: "https://neeed.directory/badges/neeed-badge-light.svg",
    alt: "Featured on neeed.directory",
    width: 139,
    height: 44,
  },
  {
    name: "Smol Launch",
    href: "https://smollaunch.com",
    imgSrc: "https://smollaunch.com/badges/featured.svg",
    alt: "SkillTa — Featured on Smol Launch",
    width: 250,
    height: 60,
  },
  {
    name: "ToolFame",
    href: "https://toolfame.com/",
    imgSrc: "https://toolfame.com/badge-light.svg",
    alt: "Featured on toolfame.com",
    width: 160,
    height: 54,
  },
  {
    name: "Nick Launches",
    href: "https://nicklaunches.com/products/skillta/",
    imgSrc: "https://nicklaunches.com/badges/featured.png",
    alt: "SkillTa on Nick Launches",
    width: 244,
    height: 56,
  },
  {
    name: "LaunchKiwi",
    href: "https://launchkiwi.com/p/skillta",
    imgSrc: "https://launchkiwi.com/badge-light.svg",
    alt: "Featured on LaunchKiwi",
    width: 198,
    height: 62,
  },
  {
    name: "ProductWatch",
    href: "https://productwatch.io/products/skillta?utm_source=badge",
    imgSrc: "https://productwatch.io/backend/api/v1/badge/featured?productId=0c00f85e-0f66-4594-a087-7b3a8fb60c9d&darkMode=false",
    alt: "SkillTa on ProductWatch",
    width: 260,
    height: 54,
  },
  {
    name: "Launch Llama Tools",
    href: "https://tools.launchllama.co/products/skillta",
    imgSrc: "https://tools.launchllama.co/featured-badge.png?v=2",
    alt: "Launch Llama Tools",
    width: 200,
    height: 57,
  },
  {
    name: "What’s New Today",
    href: "https://whatisnew.today/p/skillta?ref=badge",
    imgSrc: "https://whatisnew.today/badge/skillta.svg?theme=light",
    alt: "SkillTa on What’s New Today",
    width: 172,
    height: 40,
  },
  {
    name: "BuiltByIndies",
    href: "https://builtbyindies.com/products/skillta?utm_source=badge&utm_medium=embed&utm_campaign=live",
    imgSrc: "https://builtbyindies.com/badge/8656e4e7-210b-4719-a885-d139f5572ce8.svg?count=0",
    alt: "BuiltByIndies",
    width: 201,
    height: 60,
  },
  {
    name: "SaaSHub",
    href: "https://www.saashub.com/skillta-tech?utm_source=badge&utm_campaign=badge&utm_content=skillta-tech&badge_variant=color&badge_kind=approved",
    imgSrc: "https://cdn-b.saashub.com/img/badges/approved-color.png?v=1",
    alt: "SkillTa.tech badge",
    width: 150,
    height: 50,
  },
];

export function FeaturedTicker() {
  // Badges array ko repeat kiya hai continuous seamless infinite scroll ke liye
  const displayBadges = [...BADGES, ...BADGES, ...BADGES];

  return (
    <div className="mx-auto mt-6 mb-10 w-full max-w-4xl overflow-hidden px-4">
      {/* Header with glowing dots */}
      <div className="mb-4 flex items-center justify-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-foreground">
          Featured & Listed On
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
      </div>

      {/* Marquee viewport with gradient blur fades */}
      <div className="relative w-full overflow-hidden py-1">
        {/* Left Blur Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-background via-background/80 to-transparent" />
        
        {/* Right Blur Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-background via-background/80 to-transparent" />

        {/* Scrolling track */}
        <div className="animate-ticker flex items-center gap-6 sm:gap-8">
          {displayBadges.map((badge, idx) => badge.name === "Newly Startup" ? (
            <NewlyStartupBadge key={`${badge.name}-${idx}`} />
          ) : badge.name === "Launch Llama Tools" ? (
            <LaunchLlamaBadge key={`${badge.name}-${idx}`} />
          ) : (
            <a
              key={`${badge.name}-${idx}`}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              data-launchaf-badge={badge.launchAfBadge ? "true" : undefined}
              title={badge.title}
              className="inline-flex shrink-0 items-center justify-center transition-all duration-200 hover:scale-105 hover:opacity-100 opacity-90"
            >
              <img
                src={badge.imgSrc}
                alt={badge.alt}
                width={badge.width ?? 160}
                height={badge.height ?? 40}
                className="h-10 sm:h-11 w-auto max-w-[220px] object-contain drop-shadow-xs"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}