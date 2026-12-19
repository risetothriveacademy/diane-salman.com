import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/trauma-and-mental-health" },
  title: "Trauma, Mental Health & Faith",
  description: "Understanding the emotional, physical, and spiritual impact of trauma — and how healing begins.",
};

export default function TraumaAndMentalHealthPage() {
  return (
    <div className="min-h-screen py-20 bg-[#202A30] text-[#CBD5E1]">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Trauma, Mental Health & Faith</h1>
          <p className="text-xl text-[#CBD5E1] max-w-3xl mx-auto">
            Understanding the emotional, physical, and spiritual impact of trauma — and how healing begins.
          </p>
        </div>

        {/* What Trauma Really Is */}
        <section className="mb-16 bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6">What Trauma Really Is</h2>
          <p className="text-lg text-[#CBD5E1] mb-4">
            Trauma is not the event itself — it is the emotional injury left behind.
          </p>
          <p className="text-[#CBD5E1] mb-4">It affects:</p>
          <ul className="grid md:grid-cols-2 gap-3 text-[#CBD5E1]">
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> the brain</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> the nervous system</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> identity</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotions</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> relationships</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> decision-making</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> faith</li>
          </ul>
          <p className="text-[#CBD5E1] mt-6">
            Trauma creates patterns, emotional cycles, and reactions even long after the event has passed.
          </p>
        </section>

        {/* Trauma & the Brain */}
        <section className="mb-16 bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6">Trauma & the Brain</h2>
          <p className="text-[#CBD5E1] mb-4">Trauma can cause:</p>
          <ul className="space-y-2 text-[#CBD5E1]">
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> an overactive fear response</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> difficulty concentrating</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotional shutdown</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> memory gaps</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> hypervigilance</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> impulsive reactions</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> avoidance patterns</li>
          </ul>
          <p className="text-white mt-6 font-semibold">
            This is not "being weak." It is how the brain protects itself after pain.
          </p>
        </section>

        {/* Trauma & the Body */}
        <section className="mb-16 bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6">Trauma & the Body</h2>
          <p className="text-lg text-white mb-4 font-semibold">
            The body remembers what the mind tries to forget.
          </p>
          <p className="text-[#CBD5E1] mb-4">Trauma may show up as:</p>
          <ul className="space-y-2 text-[#CBD5E1]">
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> tightness or heaviness</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> anxiety symptoms</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> stomach issues</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> headaches</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> fatigue</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotional flooding</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> fight / flight / freeze / fawn patterns</li>
          </ul>
          <p className="text-[#CBD5E1] mt-6">
            Your nervous system carries the weight of unprocessed wounds.
          </p>
        </section>

        {/* Spiritual Warfare & Trauma */}
        <section className="mb-16 bg-[#182126] border-t-4 border-[#0097B2] rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6">Spiritual Warfare & Trauma</h2>
          <p className="text-[#CBD5E1] mb-4">Where trauma creates insecurity, the enemy whispers:</p>
          <div className="bg-red-500/10 border-l-4 border-red-400/60 p-6 rounded-lg mb-6">
            <ul className="space-y-2 text-[#CBD5E1] italic">
              <li>"You're not enough."</li>
              <li>"You're not safe."</li>
              <li>"God is far from you."</li>
              <li>"You are alone."</li>
              <li>"You'll always be broken."</li>
            </ul>
          </div>
          <p className="text-white mb-4 font-semibold">But God speaks:</p>
          <div className="bg-[#0097B2]/10 border-l-4 border-[#0097B2] p-6 rounded-lg">
            <ul className="space-y-2 text-[#CBD5E1]">
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> identity</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> truth</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> restoration</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> safety</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> purpose</li>
              <li><span className="text-[#0097B2]" aria-hidden="true">•</span> peace</li>
            </ul>
          </div>
          <p className="text-[#CBD5E1] mt-6">
            Healing involves both emotional processing and spiritual renewal.
          </p>
        </section>

        {/* How Healing Begins */}
        <section className="bg-[#182126] border border-[#DB910F]/40 rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6">How Healing Begins</h2>
          <p className="text-[#CBD5E1] mb-4">Trauma healing includes:</p>
          <ul className="grid md:grid-cols-2 gap-3 text-[#CBD5E1]">
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> emotional awareness</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> nervous system calming</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> scripture-based truth</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> identity work</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> practical tools</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> community</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> trauma-informed support</li>
            <li><span className="text-[#0097B2]" aria-hidden="true">•</span> renewing the mind through faith</li>
          </ul>
          <p className="text-white mt-6 text-lg font-semibold">
            You can rise again — and God restores layer by layer.
          </p>
        </section>
      </div>
    </div>
  );
}
