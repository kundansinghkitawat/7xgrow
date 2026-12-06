type Props = {
  heading: string;
  subHeading?: string;
  className?: string;
};

export function SectionHeadlineSupport({
  heading,
  subHeading,
  className,
}: Props) {
  return (
    <div className={`text-center max-w-xl mx-auto ${className}`}>
      <h2
        className={`${subHeading ? "mb-5" : "mb-10"} text-2xl sm:text-3xl font-semibold tracking-tighter leading-none`}
      >
        {heading}
      </h2>
      {subHeading && (
        <p className="mb-15 md:mb-25 text-white/50 text-base sm:text-lg tracking-tight leading-snug">
          {subHeading}
        </p>
      )}
    </div>
  );
}
