import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <article className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_35px_120px_-80px_rgba(14,165,233,0.4)] transition hover:-translate-y-1 hover:border-white/15 hover:bg-slate-950/90 md:p-8">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 text-white shadow-lg shadow-indigo-500/20">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
      <p className="text-sm leading-6 text-slate-300">{description}</p>
    </article>
  );
}
