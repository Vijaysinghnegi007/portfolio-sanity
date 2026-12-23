import { sanityFetch } from "@/sanity/lib/live";
import { HERO_QUERY } from "@/sanity/lib/queries";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { SlideSwapButton } from "@/components/ui/slide-swap-button";
import { SocialIcon } from "@/components/ui/social-icons";
import { urlFor } from "@/sanity/lib/image";
import { ProfileImage } from "./ProfileImage";
import { Globe, Mail, MapPin } from "lucide-react";

async function HeroSection() {
  const { data: profile } = await sanityFetch({ query: HERO_QUERY });

  if (!profile) {
    return null;
  }
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6 py-20"
    >
      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="@container">
          <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8 @lg:gap-12 items-center">
            {/* Text Content */}
            <div className="@container/hero space-y-4 @md/hero:space-y-6 py-10">
              <h1 className="text-4xl @md/hero:text-5xl @lg/hero:text-7xl font-bold tracking-tight">
                {profile.firstName}{" "}
                <span className="text-primary">{profile.lastName}</span>
              </h1>
              {profile.headlineStaticText &&
              profile.headlineAnimatedWords &&
              profile.headlineAnimatedWords.length > 0 ? (
                <LayoutTextFlip
                  text={profile.headlineStaticText}
                  words={profile.headlineAnimatedWords}
                  duration={profile.headlineAnimationDuration || 3000}
                  className="text-xl @md/hero:text-2xl @lg/hero:text-3xl text-muted-foreground font-medium"
                />
              ) : (
                <p className="text-xl @md/hero:text-2xl @lg/hero:text-3xl text-muted-foreground font-medium">
                  {profile.headline}
                </p>
              )}
              <p className="text-base @md/hero:text-lg text-muted-foreground leading-relaxed">
                {profile.shortBio}
              </p>

              {profile.socialLinks && (
                <div className="flex flex-wrap gap-3 @md/hero:gap-4 pt-4">
                  {profile.socialLinks.github && (
                    <SlideSwapButton
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<SocialIcon platform="github" />}
                    >
                      GitHub
                    </SlideSwapButton>
                  )}
                  {profile.socialLinks.linkedin && (
                    <SlideSwapButton
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<SocialIcon platform="linkedin" />}
                    >
                      LinkedIn
                    </SlideSwapButton>
                  )}
                  {profile.socialLinks.twitter && (
                    <SlideSwapButton
                      href={profile.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<SocialIcon platform="x" />}
                    >
                      Twitter
                    </SlideSwapButton>
                  )}
                  {profile.socialLinks.website && (
                    <SlideSwapButton
                      href={profile.socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<Globe />}
                    >
                      Website
                    </SlideSwapButton>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-4 @md/hero:gap-6 pt-4 text-xs @md/hero:text-sm text-muted-foreground">
                {profile.email && (
                  <div className="flex items-center gap-2">
                    <span>
                      <Mail />
                    </span>
                    <span className="truncate">{profile.email}</span>
                  </div>
                )}
                {profile.location && (
                  <div className="flex items-center gap-2">
                    <span>
                      <MapPin />
                    </span>
                    <span>{profile.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Image */}
            {profile.profileImage && (
              <ProfileImage
                imageUrl={urlFor(profile.profileImage)
                  .width(600)
                  .height(600)
                  .url()}
                firstName={profile.firstName || ""}
                lastName={profile.lastName || ""}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export default HeroSection;
