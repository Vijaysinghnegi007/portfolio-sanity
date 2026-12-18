import { credentials } from "./CredentialsData";
import { CredentialsGrid } from "./CredentialsGrid";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 max-w-2xl">
          <h2
            id="certifications-heading"
            className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Proof of growth.
            <span className="block text-white/35">Recognition of work.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7  sm:text-base">
            A collection of professional achievements and learning milestones
            that reflect my commitment to continuous growth, creative work and
            emerging technologies.
          </p>
        </div>

        {/* Credential count */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <p className="text-xs uppercase tracking-[0.2em] ">
            Selected credentials
          </p>

          <p className="text-xs tabular-nums ">
            {String(credentials.length).padStart(2, "0")} Items
          </p>
        </div>

        {/* Automatic Bento Grid */}
        <CredentialsGrid credentials={credentials} />
      </div>
    </section>
  );
}
