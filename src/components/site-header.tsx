import Image from "next/image";
import Link from "next/link";
import { CTA, NAV } from "./nav-items";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="border-b border-ink/100">
      <div className="mx-auto flex h-24 w-full max-w-rail items-center justify-between px-4 sm:px-6 [@media(max-height:800px)]:h-[72px]">
        <Link href="/" className="flex items-center gap-[12px]">
          {/* Figma "logo white" (5:222) — the mark stands alone; its bloom
              overflows the box to inset -22.73%, as percentages so it scales. */}
          <span className="relative block size-[clamp(32px,4.4vh,40px)] shrink-0">
            <Image
              src="/logo.svg"
              alt=""
              width={264}
              height={264}
              priority
              className="absolute left-[-22.73%] top-[-22.73%] h-[145.46%] w-[145.46%] max-w-none"
            />
          </span>
          <span className="text-[16px] leading-[20px] font-bold text-ink">
            Astha Khurana
          </span>
        </Link>

        <div className="hidden items-center gap-x-8 sm:flex">
          <nav className="flex items-center gap-x-5">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[16px] leading-[20px] whitespace-nowrap text-ink no-underline hover:underline hover:decoration-wavy hover:decoration-[1.5px] hover:underline-offset-[2px] hover:decoration-[#101828]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href={CTA.href}
            className="inline-flex items-center justify-center rounded-[3px] border-2 border-accent bg-white px-6 py-3 text-[15px] leading-[18px] font-bold tracking-[0.01em] text-accent shadow-[4px_4px_0_0_var(--color-accent-shadow)] transition-[transform,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_var(--color-accent-shadow)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none whitespace-nowrap"
          >
            {CTA.label}
          </Link>
        </div>
        <MobileNav className="sm:hidden" />
      </div>
    </header>
  );
}
