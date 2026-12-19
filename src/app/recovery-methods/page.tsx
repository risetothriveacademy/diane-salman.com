import { Metadata } from "next";
import { Pill, MessageCircleHeart, Cross } from "lucide-react";
import { FeaturedVideoPlayer } from "@/components/featured-video-player";

export const metadata: Metadata = {
  alternates: { canonical: "/recovery-methods" },
  title: "Recovery Methods That Support Healing",
  description: "A trauma-informed overview of medication, therapy, and faith-based healing approaches.",
};

export default function RecoveryMethodsPage() {
  return (
    <div className="min-h-screen bg-[#202A30] text-[#CBD5E1]">
      {/* Hero */}
      <section className="border-b border-white/10">
        <div className="container mx-auto max-w-4xl px-4 py-10 text-center md:py-12">
          <span className="mb-5 inline-block h-1 w-16 rounded bg-[#DB910F]" aria-hidden="true" />
          <h1 className="text-3xl font-bold leading-tight text-white mb-5 md:text-4xl lg:text-5xl">
            Recovery Methods That Go Beyond Coping With Symptoms and Support Long-Term Healing
          </h1>
          <p className="text-xl text-[#CBD5E1] max-w-3xl mx-auto mb-8 md:mb-10">
            A trauma-informed overview of medication, therapy, and faith-based healing approaches.
          </p>

          {/* Three Sphere Recovery Framework — video ("Three Sphere Recovery Framework(1).mp4") not yet supplied.
              When it is available, add its videoId here to enable the gold play button and in-page playback. */}
          <FeaturedVideoPlayer
            anchorId="three-spheres-video"
            title="Three Spheres Recovery Framework"
            thumbnailSrc="/media/three-spheres/TSR-001-THUMBNAIL.png"
            thumbnailAlt="Three Spheres Recovery Framework — Bridge the Gap: Mind, Body and Spirit. Managing symptoms, bridging the gap, restoring the whole person."
            captionClassName="text-[#CBD5E1]"
          />
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Medication */}
          <section className="flex flex-col bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#DB910F]/40 bg-[#DB910F]/10" aria-hidden="true">
              <Pill className="h-6 w-6 text-[#DB910F]" strokeWidth={1.75} />
            </span>
            <h2 className="text-2xl font-bold text-[#DB910F] mb-6 lg:min-h-[4rem]">
              Medication — Regaining Stability
            </h2>
            <p className="text-[#CBD5E1] mb-4">Medication can help:</p>
            <ul className="space-y-2 text-[#CBD5E1] mb-6">
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> stabilize mood</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> reduce anxiety</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> improve sleep</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> support clarity</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> reduce overwhelm</li>
            </ul>
            <p className="mt-auto border-t border-white/10 pt-5 text-lg text-white font-semibold">
              There is no shame in using medical support. It is a tool — not an identity.
            </p>
          </section>

          {/* Therapy */}
          <section className="flex flex-col bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#DB910F]/40 bg-[#DB910F]/10" aria-hidden="true">
              <MessageCircleHeart className="h-6 w-6 text-[#DB910F]" strokeWidth={1.75} />
            </span>
            <h2 className="text-2xl font-bold text-[#DB910F] mb-6 lg:min-h-[4rem]">
              Therapy — Emotional Processing
            </h2>
            <p className="text-[#CBD5E1] mb-4">Therapy provides:</p>
            <ul className="space-y-2 text-[#CBD5E1] mb-6">
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> a safe, consistent space</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotional regulation skills</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> trauma processing tools</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> inner child work</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> coping strategies</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> identity rebuilding</li>
            </ul>
            <p className="mt-auto border-t border-white/10 pt-5 text-lg text-white font-semibold">
              Healing is not linear, but it is possible.
            </p>
          </section>

          {/* Faith-Based Recovery */}
          <section className="flex flex-col bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#DB910F]/40 bg-[#DB910F]/10" aria-hidden="true">
              <Cross className="h-6 w-6 text-[#DB910F]" strokeWidth={1.75} />
            </span>
            <h2 className="text-2xl font-bold text-[#DB910F] mb-6 lg:min-h-[4rem]">
              Faith-Based Recovery
            </h2>
            <p className="text-[#CBD5E1] mb-4">Faith brings:</p>
            <ul className="space-y-2 text-[#CBD5E1] mb-6">
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> spiritual grounding</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> identity restoration</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotional renewal</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> prayer support</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> scriptural truth</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> peace and direction</li>
            </ul>
            <p className="mt-auto border-t border-white/10 pt-5 text-lg text-white font-semibold">
              God heals through wisdom, truth, and community.
            </p>
          </section>
        </div>

        {/* Final Message */}
        <div className="mt-16 text-center bg-[#182126] border-t-4 border-[#DB910F] text-white rounded-lg p-12">
          <h2 className="text-[#DB910F] text-3xl font-bold mb-4">God Is the Ultimate Healer</h2>
          <p className="text-white text-xl max-w-3xl mx-auto">
            We believe God&apos;s healing grace can work through many pathways — the wisdom of medicine, the guidance of therapy, the support of community, and the power of prayer and faith.
          </p>
          <p className="text-[#CBD5E1] text-xl italic max-w-3xl mx-auto mt-4">
            In Him, we find hope, renewal, restoration and the strength to begin again.
          </p>
        </div>
      </div>
    </div>
  );
}
