import { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  alternates: { canonical: "/speaking" },
  title: "Book Diane Salman, MBA to Speak",
  description: "Trauma-informed, faith-centered, Spirit-led teaching that brings emotional and spiritual transformation.",
};

export default function SpeakingPage() {
  return (
    <div className="min-h-screen py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Hope for Trauma Recovery That No One Talks About</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Speaking from lived experience, emotional recovery, and the Three Sphere Recovery approach to trauma-informed healing and restoration.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:diane@diane-salman.com?subject=Speaking Request">
              <Button size="lg" className="bg-[#0097B2] hover:bg-[#007f96] text-white">
                Request Availability
              </Button>
            </a>
            <Button size="lg" variant="outline">
              Download Media Kit
            </Button>
          </div>
        </div>

        {/* Who Diane Speaks To */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-8 text-center">Who Diane Speaks To</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-[#0097B2]">A. Churches & Ministries</h3>
              <p className="text-gray-700">
                Trauma-informed teaching through a biblical lens.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-[#DB910F]">B. Corporations & Leadership</h3>
              <p className="text-gray-700">
                Workplace trauma, burnout recovery, emotional intelligence.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-[#0097B2]">C. Nonprofits & Survivor Groups</h3>
              <p className="text-gray-700">
                Support for vulnerable communities and recovery groups.
              </p>
            </div>
          </div>
        </section>
<div>
            <h2 className="text-3xl font-semibold mb-6 text-[#DB910F]">
              Faith-Based Trauma Recovery Speaker
            </h2>

        
              <p className="text-gray-700 mb-6 text-lg">
  Diane Salman, MBA speaks from lived experience, emotional recovery, and the Three Sphere Recovery approach to trauma-informed healing and restoration. Her message brings hope for trauma recovery that many people feel no one talks about — integrating emotional healing, faith-centered restoration, and resilience-building principles for individuals, organizations, churches, and corporate communities.
</p>

            <div className="space-y-4">
              <h3 className="font-semibold text-xl text-[#0097B2]">Speaking Topics:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Transforming Pain Into Power</li>
                <li>• Faith-Based Trauma Recovery</li>
                <li>• Overcoming Anxiety, Depression, and Grief</li>
                <li>• Spiritual Resilience for Business Owners</li>
                <li>• Finding Hope in Devastating Circumstances</li>
              </ul>
            </div>
         
        {/* Signature Topics */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-8 text-center">Signature Topics</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-[#0097B2]">1. Transforming Pain into Power</h3>
              <p className="text-gray-700">
                Diane's testimony — powerful, emotional, transformative.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-[#DB910F]">2. The Unseen Battle</h3>
              <p className="text-gray-700">
                Trauma, spiritual warfare, identity wounds.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-[#0097B2]">3. Rewiring the Mind Through Faith</h3>
              <p className="text-gray-700">
                Breaking fear, shame, anxiety, rejection, and trauma cycles.
              </p>
            </div>
          </div>
        </section>

        {/* Why Event Organizers Love Working With Diane */}
        <section className="mb-16 bg-white rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-6 text-center">
            Why Event Organizers Love Working With Diane
          </h2>
          <ul className="space-y-3 text-gray-700 text-lg max-w-2xl mx-auto">
            <li className="flex items-start">
              <span className="text-[#0097B2] mr-3">✓</span>
              <span>Biblically grounded</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0097B2] mr-3">✓</span>
              <span>Trauma-informed</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0097B2] mr-3">✓</span>
              <span>Compassionate & safe</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0097B2] mr-3">✓</span>
              <span>Professional & clear</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0097B2] mr-3">✓</span>
              <span>Transformational impact</span>
            </li>
          </ul>
        </section>

        {/* Speaker Bio */}
        <section className="mb-16 bg-gradient-to-r from-[#0097B2]/5 to-[#DB910F]/10 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Speaking From Lived Experience & Recovery</h2>
         
            <p className="text-slate-700 leading-relaxed text-lg mb-4">
  Speaking from lived experience, emotional recovery, and the Three Sphere Recovery approach to trauma-informed healing and restoration.
</p>

<p className="text-slate-700 leading-relaxed text-lg">
  Diane Salman, MBA is an author and trauma-recovery advocate whose testimony of God’s healing has helped countless individuals reclaim identity, emotional stability, and purpose.
</p>
      
{/* Featured Speaker Bio */}
<section className="mb-16 bg-white rounded-lg p-10 shadow-md">
  <div className="max-w-4xl mx-auto">
    
    <h2 className="text-3xl font-bold text-[#DB910F] mb-6 text-center">
      Featured Speaker Bio
    </h2>

    <p className="text-gray-700 text-lg leading-relaxed mb-6">
      Diane Salman, MBA is a faith-based trauma recovery speaker, author, and advocate known for delivering powerful messages of hope, emotional restoration, and transformational healing through lived experience.
    </p>

    <p className="text-gray-700 text-lg leading-relaxed mb-6">
      Drawing from her personal journey through trauma, grief, emotional distress, and recovery, Diane speaks with rare authenticity and compassion — helping audiences understand the hidden emotional battles that often remain unseen behind anxiety, burnout, fear, rejection, and hopelessness.
    </p>

    <p className="text-gray-700 text-lg leading-relaxed mb-6">
      Her message integrates trauma-informed emotional recovery, faith-centered healing, and practical restoration principles through her Three Sphere Recovery approach — addressing emotional, spiritual, and life restoration together.
    </p>

    <p className="text-gray-700 text-lg leading-relaxed">
      Diane speaks at churches, conferences, wellness events, leadership gatherings, recovery communities, and corporate wellness initiatives — equipping audiences with insight, encouragement, and practical tools for healing, resilience, and transformation.
    </p>

  </div>
</section>
        {/* Workshops & Breakouts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#DB910F] mb-8 text-center">Workshops & Breakouts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-2 text-[#0097B2]">Healing Fear, Shame & Rejection</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-2 text-[#DB910F]">Breaking Generational Trauma</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-2 text-[#0097B2]">Understanding Trauma in the Church</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-2 text-[#DB910F]">Emotional Triggers & Subconscious Patterns</h3>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center bg-[#202A30] border-t-4 border-[#DB910F] text-white rounded-lg p-12">
          <h2 className="text-[#DB910F] text-3xl font-bold mb-4">Invite Diane to Your Event</h2>
          <p className="text-[#CBD5E1] text-xl mb-6">Transform your audience with a message of hope and restoration</p>
          <a href="mailto:diane@diane-salman.com?subject=Speaking Engagement Request">
            <Button size="lg" className="bg-[#0097B2] text-white hover:bg-[#007f96]">
              Request Booking
            </Button>
          </a>
        </div>
          </section>
        </div>
      </div>
    </div>
  );
}
