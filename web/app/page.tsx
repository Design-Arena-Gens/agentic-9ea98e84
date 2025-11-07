import { DevotionalIllustration } from "@/components/DevotionalIllustration";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b1518] text-[#faf4eb]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,193,99,0.55),_rgba(17,37,44,0.9))]" />
        <div className="absolute inset-0 mix-blend-screen blur-[120px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(255,224,160,0.4),rgba(47,155,129,0.05),rgba(255,201,120,0.45))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,240,214,0.4),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,214,153,0.28),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,20,0.05)_0%,rgba(7,12,18,0.8)_60%,rgba(5,11,16,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(17,48,52,0.65),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-20 pt-24 sm:px-10 md:pb-28 md:pt-28">
        <span className="rounded-full border border-white/20 bg-white/5 px-5 py-1 text-xs uppercase tracking-[0.35em] text-white/80 backdrop-blur">
          Sri Male Mahadeshwara Swamy
        </span>
        <h1 className="heading-display mt-8 text-center text-4xl font-semibold leading-tight text-[#ffe8c0] sm:text-5xl md:text-6xl">
          Ultra-realistic Cinematic Devotional Portrait in the MM Hills Dawn
        </h1>
        <p className="mt-6 max-w-3xl text-center text-base leading-relaxed text-white/75 sm:text-lg">
          Witness the sacred tranquility of the forested Male Mahadeshwara Hills
          at sunrise. The compassionate saint sits in serene meditation atop a
          majestic tiger, halo aglow, divine aura shimmering through the mist as
          golden light cascades across the ancient trees.
        </p>

        <div className="relative mt-16 w-full">
          <div className="absolute -inset-8 -z-10 rounded-[48px] bg-gradient-to-b from-[#ffe7a8]/30 via-[#ffb357]/20 to-transparent blur-3xl opacity-80" />
          <div className="relative overflow-hidden rounded-[36px] border border-white/15 bg-black/20 shadow-2xl shadow-[#ff9f40]/20 backdrop-blur-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,222,170,0.4),transparent_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(12,41,45,0.65),transparent_60%)] mix-blend-screen" />
            <div className="relative px-4 pb-6 pt-4 sm:px-10 sm:pb-10 sm:pt-10">
              <DevotionalIllustration />
            </div>
          </div>
        </div>

        <div className="mt-16 grid w-full gap-6 text-sm text-white/70 sm:grid-cols-3 sm:text-base">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h2 className="text-lg font-semibold text-[#ffe7bb]">Sacred Details</h2>
            <p className="mt-3 leading-relaxed">
              Vibhuti adorning the forehead, luminous halo, and the radiant
              Trishula emphasize divine grace, with orange robes echoing the
              spiritual fire of devotion.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h2 className="text-lg font-semibold text-[#ffe7bb]">Misty MM Hills</h2>
            <p className="mt-3 leading-relaxed">
              Golden sunrise rays filter through emerald woods, layered mist,
              and gentle birds in flight to capture the serenity of the sacred
              hills.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h2 className="text-lg font-semibold text-[#ffe7bb]">Divine Companions</h2>
            <p className="mt-3 leading-relaxed">
              The tiger&apos;s poised strength mirrors unwavering devotion,
              while shimmering aura particles and soft white light embody cosmic
              protection.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
