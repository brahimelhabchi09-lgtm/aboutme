import { Sparkle } from "./Icons";

const WORDS = [
  "Full Stack",
  "AI",
  "Machine Learning",
  "React",
  "Laravel",
  "Python",
  "Docker",
  "Grand Line",
];

/**
 * Gold horizon strip between the hero and the captain's story. The band fades
 * from the hero night at the top into the ocean blue of the next section at
 * the bottom, so it reads as a band of sunlight instead of a cut.
 */
export default function Ticker() {
  const row = [...WORDS, ...WORDS, ...WORDS, ...WORDS];
  return (
    <div className="relative z-10 overflow-hidden" aria-hidden="true">
      <div className="ticker-band relative py-8 text-ink md:py-10">
        <div className="flex w-max animate-marquee items-center">
          {row.map((word, index) => (
            <span
              key={index}
              className="flex items-center whitespace-nowrap px-5 font-display text-2xl uppercase leading-none tracking-wide md:text-4xl"
            >
              {word}
              <Sparkle className="ml-8 h-4 w-4 shrink-0 md:ml-10 md:h-5 md:w-5" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
