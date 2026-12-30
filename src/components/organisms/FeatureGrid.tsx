import type { IconName } from "@/components/atoms/Icon";
import { FeatureCard } from "@/components/molecules/FeatureCard";

interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "chart",
    title: "Interactive charts",
    description:
      "Switch between bar, line, and pie views to compare monthly sales at a glance.",
  },
  {
    icon: "report",
    title: "API-driven data",
    description:
      "Sales figures load from an internal API route with built-in loading and error states.",
  },
  {
    icon: "settings",
    title: "Flexible filtering",
    description:
      "Choose a year and set a minimum sales threshold to focus on the months that matter.",
  },
];

export function FeatureGrid() {
  return (
    <section
      aria-labelledby="features-heading"
      className="border-t border-slate-200 py-10 sm:py-16"
    >
      <h2
        id="features-heading"
        className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        Built for clear sales analysis
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
