import { unstable_rethrow } from "next/navigation";
import { Mail, MapPin } from "lucide-react";

import { sanityFetch } from "@/sanity/lib/live";
import { HERO_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { SlideSwapButton } from "@/components/ui/slide-swap-button";
import {
  SITE_FULL_NAME,
  SITE_HERO_IDENTITY,
  SITE_LOCATION,
  SITE_ROLE,
} from "@/lib/site";
import { ProfileImage } from "./ProfileImage";

const DEFAULT_FLIP_DURATION = 3000;
const MIN_FLIP_DURATION = 1000;

const nameParts = SITE_FULL_NAME.trim().split(" ");
const LAST_NAME = nameParts.pop();
const FIRST_NAMES = nameParts.join(" ");

/** Returns a trimmed string, or undefined if missing or blank. */
function cleanText(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

async function getHeroProfile() {
  try {
    const { data } = await sanityFetch({ query: HERO_QUERY });
    return data;
  } catch (error) {
    unstable_rethrow(error); // let Next.js internal errors pass through
    console.error("Hero profile fetch failed:", error);
    return null;
  }
}

function getImageUrl(image: Parameters<typeof urlFor>[0] | null | undefined) {
  if (!image) return undefined;

  try {
    return urlFor(image)
      .width(560)
      .height(560)
      .auto("format")
      .quality(78)
      .url();
  } catch (error) {
    console.error("Hero image URL generation failed:", error);
    return undefined;
  }
}

async function getHeroContent() {
  const profile = await getHeroProfile();
  const duration = profile?.headlineAnimationDuration;

  return {
    headline: cleanText(profile?.headline) ?? SITE_ROLE,
    location: cleanText(profile?.location) ?? SITE_LOCATION,
    email: cleanText(profile?.email),
    imageUrl: getImageUrl(profile?.profileImage),
    flipText: cleanText(profile?.headlineStaticText),
    flipWords:
      profile?.headlineAnimatedWords
        ?.map(cleanText)
        .filter((word): word is string => Boolean(word)) ?? [],
    flipDuration:
      typeof duration === "number" && duration >= MIN_FLIP_DURATION
        ? duration
        : DEFAULT_FLIP_DURATION,
  };
}

async function HeroSection() {
  const {
    headline,
    location,
    email,
    imageUrl,
    flipText,
    flipWords,
    flipDuration,
  } = await getHeroContent();

  const headlineClass =
    "text-[clamp(1.25rem,2.5vw,1.875rem)] leading-snug font-medium text-muted-foreground";

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-[clamp(1rem,4vw,2rem)] py-[clamp(5rem,10vh,8rem)]"
    >
      <div className="@container relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] items-center gap-[clamp(2rem,5vw,3.5rem)]">
          <div className="flex min-w-0 flex-col gap-[clamp(1rem,2vw,1.5rem)]">
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.05] font-bold tracking-tight"
            >
              {FIRST_NAMES} <span className="text-primary">{LAST_NAME}</span>
            </h1>

            {flipText && flipWords.length > 0 ? (
              <LayoutTextFlip
                text={flipText}
                words={flipWords}
                duration={flipDuration}
                className={headlineClass}
              />
            ) : (
              <p className={headlineClass}>{headline}</p>
            )}

            <p className="max-w-[65ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-muted-foreground">
              {SITE_HERO_IDENTITY}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <SlideSwapButton href="#projects">View my work</SlideSwapButton>
              <SlideSwapButton href="#contact">Contact me</SlideSwapButton>
            </div>

            <div className="flex flex-wrap items-center gap-x-[clamp(1rem,2vw,1.5rem)] gap-y-3 pt-2 text-[clamp(0.75rem,1vw,0.875rem)] text-muted-foreground">
              {email && (
                <a
                  href={`mailto:${email}`}
                  aria-label={`Email ${SITE_FULL_NAME} at ${email}`}
                  className="link-brand flex min-w-0 items-center gap-2"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  <span className="truncate">{email}</span>
                </a>
              )}

              <div className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                <span>{location}</span>
              </div>
            </div>
          </div>

          {imageUrl && (
            <ProfileImage imageUrl={imageUrl} name={SITE_FULL_NAME} />
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
