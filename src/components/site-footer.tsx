import { HubSpotForm } from "./hubspot-form";

export function SiteFooter() {
  return (
    <footer className="bg-[#182126] text-white">
      {/* Site-wide Footer Banner */}
      <section className="bg-[#0097B2] text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center md:py-14">
          <p className="text-[26px] font-bold leading-tight sm:text-[28px] md:text-[32px]">
            Transforming Pain Into Power<span className="align-super text-sm md:text-base">™</span>
          </p>
          <span className="mx-auto my-4 block h-0.5 w-16 rounded bg-white md:my-5" aria-hidden="true" />
          <p className="text-2xl font-medium leading-snug">
            One Life, One Family, One Generation at a Time.
          </p>
        </div>
      </section>
      {/* Newsletter Section */}
      <section className="border-b border-white/10 py-12 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-[#DB910F] mb-3">
            Stay Connected
          </h2>
          <p className="text-[#CBD5E1] mb-6 max-w-2xl mx-auto">
            Receive encouragement, trauma recovery insights, and updates on new resources to help you transform pain into power.
          </p>

          <div className="max-w-md mx-auto">
            <HubSpotForm
              portalId="46765588"
              formId="f7b7ce24-7f0b-43f1-9f3d-3f4ed9ba0155"
              region="na1"
            />
          </div>
        </div>
      </section>

      {/* Footer Links & Copyright */}
      <section className="bg-[#202A30] py-8 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-6 text-sm text-[#CBD5E1]">
              <a href="/about" className="hover:text-white transition-colors">About</a>
              <a href="/speaking" className="hover:text-white transition-colors">Speaking</a>
              <a href="/book" className="hover:text-white transition-colors">Book</a>
              <a href="/corporate-sponsorships" className="hover:text-white transition-colors">Sponsorships</a>
            </div>

            <p className="text-[#CBD5E1] text-sm">
              © {new Date().getFullYear()} Diane Salman, MBA. All rights reserved.
            </p>

            <p className="text-[#CBD5E1] text-xs">
              Contact: <a href="mailto:diane@diane-salman.com" className="text-[#0097B2] hover:text-white">diane@diane-salman.com</a>
            </p>

            <p className="text-[#CBD5E1] text-xs mt-4">
              Support: <a href="mailto:support@risetothrive-academy.com" className="text-[#0097B2] hover:text-white">support@risetothrive-academy.com</a>
            </p>
            <p className="text-[#CBD5E1] text-xs">
              All customer support must be handled in writing.
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}
