interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
}

export default function TestimonialCard({ name, role, quote }: TestimonialCardProps) {
  return (
    <article className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_35px_120px_-80px_rgba(139,92,246,0.35)] transition hover:-translate-y-1 hover:bg-slate-950/95">
      <p className="text-base leading-7 text-slate-200">“{quote}”</p>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-500/10 text-indigo-400 ring-1 ring-white/10">
          {name[0]}
        </div>
        <div>
          <p className="font-semibold text-white">{name}</p>
          <p className="text-sm text-slate-400">{role}</p>
        </div>
      </div>
    </article>
  );
}
