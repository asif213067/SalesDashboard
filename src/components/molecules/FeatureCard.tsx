import { Card } from "@/components/atoms/Card";
import { Icon, type IconName } from "@/components/atoms/Icon";

export interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </Card>
  );
}
