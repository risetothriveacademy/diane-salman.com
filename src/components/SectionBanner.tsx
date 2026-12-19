type SectionBannerProps = {
  text: string;
};

export function SectionBanner({ text }: SectionBannerProps) {
  return (
    <div className="my-10 rounded-2xl bg-[#202A30] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#DB910F] md:text-base">
      {text}
    </div>
  );
}
