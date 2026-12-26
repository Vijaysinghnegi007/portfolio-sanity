import { sanityFetch } from "@/sanity/lib/live";
import { HERO_QUERY } from "@/sanity/lib/queries";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { SlideSwapButton } from "@/components/ui/slide-swap-button";
import { SocialIcon } from "@/components/ui/social-icons";
import { urlFor } from "@/sanity/lib/image";
import { ProfileImage } from "./ProfileImage";
import { Globe, Mail, MapPin } from "lucide-react";

const FALLBACK_PROFILE = {
  firstName: "Vijay",
  lastName: "Negi",
  headline: "Frontend Developer & Creative Web Designer",
  shortBio:
    "I build responsive websites and modern digital experiences using React, Next.js, TypeScript, and Tailwind CSS.",
  location: "Dehradun, Uttarakhand, India",
};

async function getHeroProfile() {
  try {
    const { data } = await sanityFetch({ query: HERO_QUERY });
    return data ?? null;
  } catch (error) {
    console.error("Hero profile fetch failed:", error);
    return null;
  }
}

function getProfileImageUrl(image: Parameters<typeof urlFor>[0]) {
  try {
    if (!image) return undefined;

    return urlFor(image).width(600).height(600).url();
  } catch (error) {
    console.error("Hero profile image URL generation failed:", error);
    return undefined;
  }
}

async function HeroSection() {
  const profile = await getHeroProfile();

  const firstName = profile?.firstName || FALLBACK_PROFILE.firstName;
  const lastName = profile?.lastName || FALLBACK_PROFILE.lastName;
  const headline = profile?.headline || FALLBACK_PROFILE.headline;
  const shortBio = profile?.shortBio || FALLBACK_PROFILE.shortBio;
  const location = profile?.location || FALLBACK_PROFILE.location;

  const animatedWords = profile?.headlineAnimatedWords;

  const profileImageUrl = profile?.profileImage
    ? getProfileImageUrl(profile.profileImage)
    : undefined;

  const socialLinks = [
    {
      label: "GitHub",
      href: profile?.socialLinks?.github,
      icon: <SocialIcon platform="github" />,
    },
    {
      label: "LinkedIn",
      href: profile?.socialLinks?.linkedin,
      icon: <SocialIcon platform="linkedin" />,
    },
    {
      label: "Twitter",
      href: profile?.socialLinks?.twitter,
      icon: <SocialIcon platform="x" />,
    },
    {
      label: "Website",
      href: profile?.socialLinks?.website,
      icon: <Globe aria-hidden="true" className="size-4" />,
    },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-[clamp(1rem,4vw,2rem)] py-[clamp(5rem,10vh,8rem)]"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="@container">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] items-center gap-[clamp(2rem,5vw,3.5rem)]">
            {/* Hero Content */}
            <div className="flex min-w-0 flex-col gap-[clamp(1rem,2vw,1.5rem)]">
              {/* Primary Heading */}
              <h1
                id="hero-heading"
                className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.05] font-bold tracking-tight"
              >
                {firstName} <span className="text-primary">{lastName}</span>
              </h1>

              {/* Professional Headline */}
              {profile?.headlineStaticText && animatedWords?.length ? (
                <LayoutTextFlip
                  text={profile.headlineStaticText}
                  words={animatedWords}
                  duration={profile.headlineAnimationDuration || 3000}
                  className="text-[clamp(1.25rem,2.5vw,1.875rem)] leading-snug font-medium text-muted-foreground"
                />
              ) : (
                <p className="text-[clamp(1.25rem,2.5vw,1.875rem)] leading-snug font-medium text-muted-foreground">
                  {headline}
                </p>
              )}

              {/* Introduction */}
              <p className="max-w-[65ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-muted-foreground">
                {shortBio}
              </p>

              {/* Social Links */}
              {socialLinks.some((item) => item.href) && (
                <nav
                  aria-label="Professional social profiles"
                  className="flex flex-wrap gap-[clamp(0.625rem,1.5vw,1rem)] pt-2"
                >
                  {socialLinks.map(
                    ({ label, href, icon }) =>
                      href && (
                        <SlideSwapButton
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={icon}
                        >
                          {label}
                        </SlideSwapButton>
                      ),
                  )}
                </nav>
              )}

              {/* Contact Information */}
              {(profile?.email || location) && (
                <div className="flex flex-wrap items-center gap-x-[clamp(1rem,2vw,1.5rem)] gap-y-3 pt-2 text-[clamp(0.75rem,1vw,0.875rem)] text-muted-foreground">
                  {profile?.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label={`Email ${firstName} ${lastName}`}
                      className="link-brand flex min-w-0 items-center gap-2"
                    >
                      <Mail aria-hidden="true" className="size-4 shrink-0" />
                      <span className="truncate">{profile.email}</span>
                    </a>
                  )}

                  {location && (
                    <div className="flex items-center gap-2">
                      <MapPin aria-hidden="true" className="size-4 shrink-0" />
                      <span>{location}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile Image */}
            {profileImageUrl && (
              <ProfileImage
                imageUrl={profileImageUrl}
                firstName={firstName}
                lastName={lastName}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
