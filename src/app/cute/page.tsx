import Link from "next/link";
import Image from "next/image";
import { GardenSoft } from "@/components/cute/garden-soft";
import { CTA, NAV } from "@/components/nav-items";

export const metadata = { title: "Astha Khurana — soft" };

const PILL =
  "inline-flex items-center justify-center rounded-full border-[3px] border-outline bg-butter px-6 py-3 font-round text-[16px] text-outline transition-transform hover:-translate-y-[2px]";

export default function CutePage() {
  return (
    <div className="min-h-full bg-cream-soft font-soft text-outline">
      <header className="border-b-[3px] border-outline">
        <div className="mx-auto flex min-h-20 w-full max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/cute" className="flex items-center gap-3">
            <Image src="/logo.svg" alt="" width={40} height={40} />
            <span className="font-round text-[20px] font-bold">
              Astha Khurana
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-round text-[16px]">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="no-underline hover:underline hover:decoration-wavy hover:decoration-[2px] hover:underline-offset-[4px]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href={CTA.href} className={PILL}>
              {CTA.label}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
        <section>
          <div className="size-28 overflow-hidden rounded-full border-[4px] border-outline">
            <Image
              src="/astha.jpg"
              alt="Astha Khurana"
              width={244}
              height={223}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <h1 className="mt-6 font-round text-[34px] leading-[40px] font-bold">
            Hi! I&rsquo;m Astha :)
          </h1>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[28px]">
            Design leader, 0-1 specialist and chai-lover. Building AI tools used
            in thousands of Indian courtrooms at Adalat AI.
          </p>

          <ul className="mt-6 space-y-3 text-[18px] leading-[28px]">
            {[
              ["Hiring for my team at", "Adalat AI", "https://adalat.ai/careers"],
              ["Mentoring junior designers at", "adplist", "#adplist"],
              ["Writing about design on", "Linkedin", "#linkedin"],
            ].map(([lead, name, href]) => (
              <li key={name} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-[9px] block size-3 shrink-0 rounded-full border-[3px] border-outline bg-blush"
                />
                <span>
                  {lead}{" "}
                  <Link
                    href={href}
                    className="underline decoration-wavy decoration-[2px] underline-offset-[4px]"
                  >
                    {name}
                  </Link>
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[520px] text-[18px] leading-[28px]">
            Building for unexplored audiences? Or just want to chat about
            design?
          </p>

          <Link href={CTA.href} className={`${PILL} mt-6`}>
            {CTA.label}
          </Link>
        </section>

        <section className="rounded-[28px] border-[3px] border-outline bg-white p-5">
          <h2 className="mb-4 font-round text-[20px] font-bold">Zen Garden</h2>
          <GardenSoft />
        </section>
      </main>

      <footer className="border-t-[3px] border-outline">
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-[15px]">
          <p>🌹 tiny wins</p>
          <p>Designed and developed by Astha Khurana © 2026</p>
        </div>
      </footer>
    </div>
  );
}
