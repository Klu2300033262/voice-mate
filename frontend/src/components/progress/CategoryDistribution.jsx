/** Horizontal bars showing real workout distribution per category. */
export default function CategoryDistribution({ byCategory, total }) {
  const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  return (
    <section
      aria-label="Workout category distribution"
      className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-6"
    >
      <h2 className="font-display text-base font-semibold text-white">Category distribution</h2>
      <ul className="mt-4 space-y-4">
        {entries.map(([category, count]) => {
          const pct = total === 0 ? 0 : Math.round((count / total) * 100);
          return (
            <li key={category}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-zinc-200">{category}</span>
                <span className="text-zinc-400">
                  {count} {count === 1 ? 'workout' : 'workouts'} · {pct}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${category} share`}
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-charcoal-700"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lime-dim to-lime-accent transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
