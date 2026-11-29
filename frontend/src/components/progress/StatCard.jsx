export default function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-5">
      <Icon className="h-5 w-5 text-lime-accent" aria-hidden="true" />
      <p className="font-display mt-3 text-2xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</p>
    </div>
  );
}
