import { NavLink } from 'react-router-dom';
import { Mic } from 'lucide-react';
import { NAV_ITEMS } from './navItems.js';
import BackendStatus from '../BackendStatus.jsx';
import { useWorkoutSession } from '../../context/WorkoutSessionContext.jsx';

export default function Sidebar() {
  const { session } = useWorkoutSession();
  const hasLiveSession = session && session.status !== 'completed';

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-charcoal-800 bg-charcoal-900/70 backdrop-blur lg:flex">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-accent/15 ring-1 ring-lime-accent/40"
        >
          <Mic className="h-5 w-5 text-lime-accent" />
        </span>
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Voice<span className="text-lime-accent">Mate</span>
        </span>
      </div>

      <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-lime-accent ${
                isActive
                  ? 'bg-lime-accent/15 text-lime-bright'
                  : 'text-zinc-400 hover:bg-charcoal-800 hover:text-zinc-100'
              }`
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
            {to === '/workout' && hasLiveSession && (
              <span
                className="ml-auto h-2 w-2 animate-pulse rounded-full bg-lime-accent"
                aria-label="Workout in progress"
              />
            )}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 px-4 py-5">
        <BackendStatus />
        <p className="px-1 text-xs text-zinc-600">Stage 2 · Interactive Dashboard</p>
      </div>
    </aside>
  );
}
