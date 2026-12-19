import { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  HandHelping,
  UsersRound,
  GraduationCap,
  BookOpenCheck,
  Mountain,
  ArrowDown,
} from "lucide-react";
import { VideoPlaceholder } from "@/components/video-placeholder";

export const metadata: Metadata = {
  alternates: { canonical: "/non-clinicians" },
  title: "Supporting Someone in Trauma",
  description: "Practical guidance for family, friends, pastors, and support groups caring for someone in emotional distress.",
};

const Bullet = () => (
  <span className="text-[#0097B2]" aria-hidden="true">
    •
  </span>
);

const FOUNDATION_URL = "https://foundation.risetothrive-academy.com/offer-video-a";
// No verified destination exists yet for the 18 Root-Cause Mini-Courses — temporarily routed to the Hub.
const MINI_COURSES_URL = "https://risetothrive-hub.com/";
const RETREAT_URL = "/professional-retreat";

export default function NonCliniciansPage() {
  return (
    <div className="min-h-screen bg-[#202A30] text-[#CBD5E1]">
      {/* Hero */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-14">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <span className="mb-5 inline-block h-1 w-16 rounded bg-[#DB910F]" aria-hidden="true" />
          <h1 className="mb-5 text-3xl font-bold leading-tight text-white md:text-5xl">
            How to Support Someone Through Their Trauma
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-[#CBD5E1] md:mb-10 md:text-xl">
            Equipping Family Members, Close Friends, Churches, Ministries and Community Support Groups.
          </p>

          <VideoPlaceholder label="Who Supports Those Who Support Others?" />

          <p className="mx-auto mt-10 max-w-3xl text-lg leading-relaxed text-[#CBD5E1] md:text-xl">
            As a family member, close friend, church, ministry or community support group, you are often the first to
            witness the pain, the first to recognize that something has changed, and the first to be asked for help.
          </p>
        </div>
      </section>

      {/* Featured statement */}
      <section aria-labelledby="equipped-heading">
        <div className="bg-[#0097B2] px-4 py-10 text-center md:py-14">
          <h2 id="equipped-heading" className="text-3xl font-extrabold uppercase tracking-wide text-white md:text-5xl">
            But Are You Equipped to Respond?
          </h2>
        </div>
        <div className="bg-[#202A30] px-4 py-12 md:py-16">
          <div className="container mx-auto max-w-5xl">
            <p className="mx-auto max-w-4xl text-center text-2xl font-bold leading-snug text-white md:text-3xl">
              Can you support someone through their trauma without becoming overwhelmed by the emotional weight of what
              they are experiencing?
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                { Icon: Shield, text: "Protect the Survivor.", color: "text-[#DB910F]", ring: "border-[#DB910F]/40 bg-[#DB910F]/10" },
                { Icon: HandHelping, text: "Equip the Supporter.", color: "text-[#0097B2]", ring: "border-[#0097B2]/50 bg-[#0097B2]/10" },
                { Icon: UsersRound, text: "Strengthen the Community.", color: "text-[#DB910F]", ring: "border-[#DB910F]/40 bg-[#DB910F]/10" },
              ].map(({ Icon, text, color, ring }) => (
                <div
                  key={text}
                  className="flex flex-col items-center rounded-lg border border-white/10 bg-[#182126] px-6 py-8 text-center shadow-md"
                >
                  <span className={`mb-5 flex h-14 w-14 items-center justify-center rounded-full border ${ring}`} aria-hidden="true">
                    <Icon className={`h-7 w-7 ${color}`} strokeWidth={1.5} />
                  </span>
                  <p className={`text-xl font-bold ${color}`}>{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="#educational-pathways"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#DB910F] px-8 py-4 text-base font-bold text-[#202A30] shadow-lg transition-colors hover:bg-[#bf7d0b] focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                Learn How to Become Better Equipped
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="space-y-12">
          {/* For Family & Friends */}
          <section className="rounded-lg border-t-4 border-[#0097B2] bg-[#182126] p-8 shadow-md">
            <h2 className="mb-6 text-3xl font-bold text-[#DB910F]">For Family & Friends</h2>
            <p className="mb-4 text-lg font-semibold text-white">Your role matters more than you realize.</p>
            <p className="mb-4 text-[#CBD5E1]">People in trauma need:</p>
            <ul className="mb-6 space-y-2 text-[#CBD5E1]">
              <li><Bullet /> emotional safety</li>
              <li><Bullet /> patience</li>
              <li><Bullet /> consistency</li>
              <li><Bullet /> listening without judgment</li>
              <li><Bullet /> space to process</li>
              <li><Bullet /> assurance they're not alone</li>
            </ul>

            <div className="mb-6 rounded-lg border-l-4 border-[#0097B2] bg-[#0097B2]/10 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">Helpful phrases:</h3>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>"I'm here with you."</li>
                <li>"You're safe."</li>
                <li>"You're not alone."</li>
                <li>"I won't rush you."</li>
              </ul>
            </div>

            <div className="rounded-lg border-l-4 border-red-400/60 bg-red-500/10 p-6">
              <h3 className="mb-3 text-lg font-semibold text-red-300">Avoid minimizing statements like:</h3>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>"You're overreacting"</li>
                <li>"Just move on"</li>
              </ul>
            </div>
          </section>

          {/* For Churches & Ministries */}
          <section className="rounded-lg border-t-4 border-[#0097B2] bg-[#182126] p-8 shadow-md">
            <h2 className="mb-6 text-3xl font-bold text-[#DB910F]">For Churches & Ministries</h2>
            <p className="mb-4 text-lg font-semibold text-white">Trauma-informed ministry means:</p>
            <ul className="mb-6 space-y-2 text-[#CBD5E1]">
              <li><Bullet /> avoiding spiritual pressure or shame</li>
              <li><Bullet /> creating emotionally safe environments</li>
              <li><Bullet /> understanding triggers</li>
              <li><Bullet /> using scripture with compassion</li>
              <li><Bullet /> validating emotional wounds</li>
              <li><Bullet /> supporting inner healing</li>
              <li><Bullet /> avoiding toxic positivity</li>
              <li><Bullet /> recognizing nervous system overwhelm</li>
            </ul>
            <p className="text-lg font-semibold text-white">The church should be the safest place for the wounded.</p>
          </section>

          {/* For Community Support Groups */}
          <section className="rounded-lg border-t-4 border-[#0097B2] bg-[#182126] p-8 shadow-md">
            <h2 className="mb-6 text-3xl font-bold text-[#DB910F]">For Community Support Groups</h2>
            <p className="mb-4 text-[#CBD5E1]">Groups help survivors rebuild by offering:</p>
            <ul className="mb-6 space-y-2 text-[#CBD5E1]">
              <li><Bullet /> empathy</li>
              <li><Bullet /> peer encouragement</li>
              <li><Bullet /> understanding emotional patterns</li>
              <li><Bullet /> gentle accountability</li>
              <li><Bullet /> faith-based insight</li>
              <li><Bullet /> consistent support</li>
            </ul>
            <p className="text-lg font-semibold text-white">Healing happens in community.</p>
          </section>

          {/* Understanding the Responsibility of Supporting Others */}
          <section className="rounded-lg border border-[#DB910F]/40 bg-[#182126] p-8 shadow-md" aria-labelledby="responsibility-heading">
            <h2 id="responsibility-heading" className="mb-4 text-3xl font-bold text-[#DB910F]">
              Understanding the Responsibility of Supporting Others
            </h2>
            <p className="mb-8 text-lg text-[#CBD5E1]">
              Walking alongside someone through trauma is a meaningful responsibility. Being well supported yourself
              begins with understanding:
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  t: "What lies beneath the surface",
                  d: "Recognizing the impact of trauma beneath visible symptoms.",
                },
                {
                  t: "Every journey is different",
                  d: "Understanding that individuals experience and respond to trauma differently.",
                },
                {
                  t: "Coping versus recovery",
                  d: "Recognizing the difference between coping with symptoms and longer-term recovery.",
                },
                {
                  t: "Our faith-based educational framework",
                  d: "Understanding the Unseen Battle™, Inner Voice™ and Three Spheres Recovery™ within our faith-based educational framework.",
                },
                {
                  t: "Caring for the carer",
                  d: "Recognizing emotional exhaustion, compassion fatigue and the importance of protecting the wellbeing of supporters.",
                },
                {
                  t: "Knowing your limits",
                  d: "Recognizing the boundaries of informal support and when qualified professional assistance is needed.",
                },
              ].map(({ t, d }) => (
                <div key={t} className="rounded-lg border-l-4 border-[#0097B2] bg-[#202A30] p-5">
                  <h3 className="mb-2 text-lg font-semibold text-white">{t}</h3>
                  <p className="text-[#CBD5E1]">{d}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Educational Pathways */}
        <section id="educational-pathways" className="mt-16 scroll-mt-32" aria-labelledby="pathways-heading">
          <div className="mb-10 text-center">
            <h2 id="pathways-heading" className="text-3xl font-bold text-[#DB910F] md:text-4xl">
              Educational Pathways
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded bg-[#0097B2]" aria-hidden="true" />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { Icon: GraduationCap, title: "5-Day Foundation Course", href: FOUNDATION_URL, cta: "Explore the Foundation Course", external: true },
              { Icon: BookOpenCheck, title: "18 Root-Cause Mini-Courses", href: MINI_COURSES_URL, cta: "Explore via Rise to Thrive Hub", external: true },
              { Icon: Mountain, title: "Professional Retreat", href: RETREAT_URL, cta: "Explore the Professional Retreat", external: false },
            ].map(({ Icon, title, href, cta, external }) => (
              <div
                key={title}
                className="flex flex-col items-center rounded-lg border-t-4 border-[#0097B2] bg-[#182126] p-8 text-center shadow-md"
              >
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#DB910F]/40 bg-[#DB910F]/10" aria-hidden="true">
                  <Icon className="h-7 w-7 text-[#DB910F]" strokeWidth={1.5} />
                </span>
                <h3 className="mb-6 text-xl font-bold text-white">{title}</h3>
                {external ? (
                  <a
                    href={href}
                    className="mt-auto inline-flex items-center justify-center rounded-md bg-[#0097B2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#007f96]"
                  >
                    {cta}
                  </a>
                ) : (
                  <Link
                    href={href}
                    className="mt-auto inline-flex items-center justify-center rounded-md bg-[#0097B2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#007f96]"
                  >
                    {cta}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Final Message */}
        <div className="mt-16 rounded-lg border-t-4 border-[#DB910F] bg-[#182126] p-12 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold text-[#DB910F]">You Don't Have to Be a Professional to Make a Difference</h2>
          <p className="mx-auto max-w-3xl text-xl text-[#CBD5E1]">
            Sometimes the most healing thing you can offer is simply your presence, patience, and the reminder that they are not alone.
          </p>
        </div>
      </div>
    </div>
  );
}
