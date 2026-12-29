import PortfolioContent from "@/components/PortfolioContent";

// Render the HTML per request so a freshly deployed page never points at
// stale hashed client chunks from an earlier build or cached HTML response.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      {/* Radial Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 90%, #fff 20%, #475569 100%)",
        }}
      />

      {/* Portfolio Content */}
      <div className="relative z-10">
        <PortfolioContent />
      </div>
    </main>
  );
}
