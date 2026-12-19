import dynamic from "next/dynamic";
import Link from "next/link";

const FuzzyText = dynamic(() => import("@/components/ui/FuzzyText"));

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-6 py-16 text-center">
      <div className="mb-4 text-deep-green">
        <FuzzyText
          colorSplit={0}
          trigger="hover"
          direction="horizontal"
          baseIntensity={0.2}
          hoverIntensity={0.5}
          fuzzRange={30}
          sliceSize={1}
          fps={60}
          transitionDuration={0}
          intro={true}
          introDuration={1400}
          letterSpacing={0}
          enableHover={true}
          clickEffect={false}
          glitchMode={false}
          glitchInterval={2000}
          glitchDuration={200}
        >
          404
        </FuzzyText>
      </div>

      <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-deep-green mb-3">
        Route not found
      </h1>
      <p className="text-sm sm:text-base text-muted max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Head back to the TCE Cyclothon home page to explore the route and
        event details.
      </p>

      <Link
        href="/"
        className="inline-flex ui-button ui-button--primary ui-button--large"
      >
        Back to Home
      </Link>
    </main>
  );
}
