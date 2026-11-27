import Link from "next/link";
import { ArrowRight, Heart, LockKeyhole, UsersRound } from "lucide-react";
import type { Metadata } from "next";

const pillars = [
  {
    icon: Heart,
    title: "Courtship with purpose",
    description:
      "A future match is meant to begin with shared faith, honest conversation and marriage in view.",
  },
  {
    icon: UsersRound,
    title: "Room for wise counsel",
    description:
      "Berith is being shaped to let trusted family, pastors and mentors support the journey when invited.",
  },
  {
    icon: LockKeyhole,
    title: "Trust, with care",
    description:
      "Privacy and consent come first. Stellar is planned for transparent payments and shared wedding savings.",
  },
];

export const metadata: Metadata = {
  title: "Berith — Christian courtship with purpose",
  description:
    "A faith-centred Christian matchmaking platform in early development, built for adults seeking marriage with Christ at the centre.",
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8f2] text-[#20251f]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Berith home">
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-[#31483d] text-xl text-[#f5e8ca]"
          >
            ✦
          </span>
          <span className="text-xl font-semibold tracking-tight">Berith</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-3 text-sm">
          <Link
            href="/login"
            className="rounded-full px-4 py-2.5 font-medium text-[#31483d] transition hover:bg-[#31483d]/5"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[#31483d] px-5 py-2.5 font-medium text-white transition hover:bg-[#24382f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31483d]"
          >
            Join Berith
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-32">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8d1c2] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#53665a]">
            <span className="size-2 rounded-full bg-[#a67b45]" />
            A covenant-minded beginning
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Build a love rooted in <span className="text-[#8b6741]">faith.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#5b625b]">
            Berith is being built for Christian adults who are seeking a
            lifelong partner — with Christ at the centre, wise counsel
            welcome and trust given room to grow.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-[#31483d] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#24382f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31483d]"
            >
              Create an account <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <a
              href="#our-heart"
              className="rounded-full px-5 py-3.5 text-sm font-semibold text-[#31483d] transition hover:bg-[#31483d]/5"
            >
              Discover our heart
            </a>
          </div>
          <p className="mt-6 text-sm text-[#74786f]">
            For adults 18+ from all Christian traditions. Denomination
            preferences are intended to be optional.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[48%] bg-[#e8dfce] sm:-inset-10"
          />
          <div className="relative rounded-[2rem] border border-white/80 bg-[#f2eadc] p-5 shadow-[0_32px_80px_-40px_rgba(46,57,47,0.42)] sm:p-8">
            <div className="flex aspect-[4/4.2] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#d8c6a9] via-[#ede3d2] to-[#aeb9a8] p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#45594a]">
                  Made for meaningful connection
                </span>
                <span className="font-serif text-3xl text-[#53665a]" aria-hidden="true">
                  ♡
                </span>
              </div>
              <div className="max-w-xs rounded-2xl border border-white/70 bg-[#fbf8f2]/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
                <p className="font-serif text-2xl leading-snug text-[#34483b]">
                  “Let all that you do be done in love.”
                </p>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.13em] text-[#73786e]">
                  1 Corinthians 16:14 · WEB
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-5 text-sm text-[#596157]">
              <span>Faith. Intention. A life together.</span>
              <span className="font-serif text-lg text-[#8b6741]" aria-hidden="true">
                ✦
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="our-heart" className="border-y border-[#e7e0d4] bg-white/65">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b6741]">
              Why Berith
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              A more intentional way to seek marriage.
            </h2>
            <p className="mt-4 leading-7 text-[#626960]">
              Berith means “covenant.” We believe the path toward marriage
              deserves more than a swipe: it deserves purpose, patience and
              room for the people you trust.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e8e2d8] bg-[#fbf8f2] p-6 sm:p-7"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-[#e9eee7] text-[#31483d]">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#9a7951]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#29382f]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#626960]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 sm:flex-row sm:items-center sm:justify-between sm:py-16 lg:px-10">
        <div>
          <p className="text-sm font-semibold text-[#31483d]">A note on where we are</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#626960]">
            Berith is in early development. Account sign-in and wallet/payment
            foundations exist; matching, messaging and the courtship features
            are still being built. See the roadmap for what is planned.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#b9c3b9] px-5 py-3 text-sm font-semibold text-[#31483d] transition hover:bg-white sm:self-center"
        >
          Join the journey <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>

      <footer className="border-t border-[#e7e0d4] px-6 py-6 text-center text-xs text-[#74786f]">
        Berith · Built with care for adults seeking a Christ-centred marriage.
      </footer>
    </main>
  );
}
