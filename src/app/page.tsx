import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollingBanner } from "@/components/ScrollingBanner";
import { FeaturedVideoPlayer, PlayVideoButton } from "@/components/featured-video-player";

const GEB_VIDEO_ID = "Q_2k1c9btGk";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Diane Salman, MBA - Transforming Pain Into Power™",
  description: "A journey of healing, identity, and faith. Diane Salman, MBA is an author, speaker, and trauma recovery advocate whose testimony is transforming lives.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#202A30] text-white">
        <div className="mx-auto grid max-w-7xl items-stretch md:grid-cols-[1.35fr_1fr]">
          {/* Text column — sits beside the photo on desktop so it never covers Diane's face */}
          <div className="order-2 flex flex-col justify-center px-5 py-8 text-center md:order-1 md:px-8 md:py-7 md:text-left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#DB910F]">
              Diane Salman, MBA
            </p>
            <h2 className="mb-3 text-4xl font-bold leading-tight md:text-5xl">
              Transforming Pain Into Power<span className="align-super text-lg md:text-2xl">™</span>
            </h2>
            <p className="mb-6 max-w-xl text-lg text-slate-200 md:text-xl mx-auto md:mx-0">
              A journey of healing, identity, and faith. Diane Salman, MBA is an author, speaker, and trauma recovery advocate whose testimony is transforming lives.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href="/book">
                <Button
                  size="lg"
                  className="bg-white px-5 py-5 text-[15px] font-semibold text-[#202A30] hover:bg-slate-100"
                >
                  Read the Book
                </Button>
              </Link>
              <Link href="/speaking">
                <Button
                  size="lg"
                  className="bg-[#0097B2] px-5 py-5 text-[15px] font-semibold text-white hover:bg-[#007f96]"
                >
                  Book Diane to Speak
                </Button>
              </Link>
              <Link href="/trauma-and-mental-health">
                <Button
                  size="lg"
                  className="bg-[#DB910F] px-5 py-5 text-[15px] font-semibold text-white hover:bg-[#bf7d0b]"
                >
                  Explore Trauma Resources
                </Button>
              </Link>
            </div>
          </div>

          {/* Photo column */}
          <div className="relative order-1 h-[320px] sm:h-[380px] md:order-2 md:h-auto md:min-h-[340px] lg:min-h-[360px]">
            <img
              src="/diane-salman-hero.jpg"
              alt="Diane Salman, MBA looking out of a window"
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
              fetchPriority="high"
            />
            {/* soft blend into the charcoal text column */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#202A30] to-transparent md:hidden" />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-[#202A30] to-transparent md:block" />
          </div>
        </div>
      </section>

      {/* Christian legacy ribbon */}
      <ScrollingBanner text="A Legacy in Honour of Jesus Christ — Together We Rise Against Pain, Grief, Depression, Anxiety, Abuse & Poverty." />

      {/* GEB America Featured Interview */}
      <section className="bg-[#182126] pb-12 pt-8 md:pb-16 md:pt-8" aria-labelledby="geb-heading">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-5 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-[#0097B2]">
              As Featured on GEB America
            </p>
            <h2 id="geb-heading" className="text-3xl font-bold text-[#DB910F] md:text-4xl">
              Transforming Pain Into Power<span className="align-super text-base md:text-xl">™</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded bg-[#DB910F]" />
          </div>

          <FeaturedVideoPlayer
            anchorId="geb-interview"
            videoId={GEB_VIDEO_ID}
            title="Diane Salman, MBA on GEB America — Transforming Pain Into Power"
            thumbnailSrc="/media/geb-america/GEB-001-THUMBNAIL.png"
            thumbnailAlt="Diane Salman, MBA featured on GEB America — Transforming Pain Into Power"
            disclosure="Promotional thumbnail AI-retouched."
            captionClassName="text-[#CBD5E1]"
          />

          <div className="mt-6 text-center">
            <PlayVideoButton
              videoId={GEB_VIDEO_ID}
              className="inline-flex items-center justify-center rounded-md bg-[#0097B2] px-8 py-3 text-base font-semibold text-white shadow transition-colors hover:bg-[#007f96] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DB910F]"
            >
              Watch the Full Interview
            </PlayVideoButton>
          </div>
        </div>
      </section>

      {/* Meet Diane Salman, MBA Section */}
      <section className="py-20 bg-[#202A30]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold text-[#DB910F] mb-8 text-center">
            Meet Diane Salman, MBA
          </h2>
          <div className="space-y-6 text-[#CBD5E1] text-lg leading-relaxed">
            <p>
              Diane Salman, MBA survived childhood wounds, heartbreak, betrayal, financial devastation, and overwhelming spiritual warfare — and encountered God in a way that transformed everything.
            </p>
            <div className="bg-[#0097B2]/10 p-6 rounded-lg border-l-4 border-[#0097B2]">
              <p className="font-semibold text-xl text-white mb-2">Her message is simple:</p>
              <p className="text-lg">Your story is not over. God can rebuild you from the deepest pain.</p>
            </div>
            <p>
              Today she helps individuals, churches, and organizations break trauma cycles, restore emotional health, and rebuild identity through faith-based principles.
            </p>
          </div>
        </div>
      </section>

      {/* Transforming Pain into Power (The Book) Section */}
      <section className="py-20 bg-[#182126]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-[#DB910F] mb-6">
            Transforming Pain into Power (The Book)
          </h2>
          <p className="text-xl text-[#CBD5E1] mb-8 leading-relaxed">
            Discover Diane's full testimony in <span className="font-semibold">Transforming Pain into Power</span> — a raw and powerful story of trauma, faith, and God's restoration.
          </p>
          <Link href="/book">
            <Button
              size="lg"
              className="bg-[#0097B2] text-white hover:bg-[#007f96] font-semibold px-8 py-6 text-lg"
            >
              Read the Book
            </Button>
          </Link>
        </div>
      </section>

      {/* Speaking & Keynotes Section */}
      <section className="py-20 bg-[#202A30]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-[#DB910F] mb-6">
            Speaking & Keynotes
          </h2>
          <p className="text-xl text-[#CBD5E1] mb-8 leading-relaxed">
            Invite Diane to bring trauma-informed, faith-based emotional healing to your church, conference, or organization.
          </p>
          <Link href="/speaking">
            <Button
              size="lg"
              className="bg-[#DB910F] text-[#202A30] hover:bg-[#bf7d0b] font-semibold px-8 py-6 text-lg"
            >
              Speaking Info
            </Button>
          </Link>
        </div>
      </section>

      {/* Trauma & Mental Health Education Section */}
      <section className="py-20 bg-[#182126]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-[#DB910F] mb-6">
            Trauma & Mental Health Education
          </h2>
          <p className="text-xl text-[#CBD5E1] mb-8 leading-relaxed">
            Learn how trauma affects the mind, body, identity, and spiritual life — and how healing begins.
          </p>
          <Link href="/trauma-and-mental-health">
            <Button
              size="lg"
              className="bg-[#0097B2] text-white hover:bg-[#007f96] font-semibold px-8 py-6 text-lg"
            >
              Explore Trauma Resources
            </Button>
          </Link>
        </div>
      </section>
      {/* Rise to Thrive Hub Connection */}
      <section className="bg-[#202A30] py-16 text-white">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#0097B2]">
            The Wider Ecosystem
          </p>
          <h2 className="mb-5 text-3xl font-bold text-[#DB910F] md:text-4xl">Rise to Thrive Hub</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#CBD5E1]">
            Rise to Thrive Hub is the gateway to Diane&apos;s wider work — speaking, consulting, retreats, recovery education, coaching and devotional resources, all in one place.
          </p>
          <ul className="mx-auto mb-10 flex max-w-3xl flex-wrap justify-center gap-2 text-sm">
            {["Speaking", "Consulting", "Retreats", "Recovery Education", "Coaching", "Devotional Resources"].map((item) => (
              <li key={item} className="rounded-full border border-[#0097B2]/70 px-4 py-1.5 text-white">
                {item}
              </li>
            ))}
          </ul>
          <a
            href="https://risetothrive-hub.com"
            className="inline-flex items-center justify-center rounded-md bg-[#0097B2] px-8 py-4 text-base font-semibold text-white shadow-lg ring-2 ring-[#DB910F] transition-colors hover:bg-[#007f96]"
          >
            Explore the Rise to Thrive Hub
          </a>
        </div>
      </section>
    </div>
  );
}
