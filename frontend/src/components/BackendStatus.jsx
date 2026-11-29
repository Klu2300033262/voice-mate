import useBackendHealth from '../hooks/useBackendHealth.js';

const STATUS_CONFIG = {
  checking: {
    label: 'Checking backend…',
    dotClass: 'bg-amber-400 animate-pulse',
    textClass: 'text-amber-300',
  },
  connected: {
    label: 'Backend connected',
    dotClass: 'bg-lime-accent',
    textClass: 'text-lime-bright',
  },
  disconnected: {
    label: 'Backend unreachable',
    dotClass: 'bg-red-500',
    textClass: 'text-red-400',
  },
};

export default function BackendStatus() {
  const { status, info } = useBackendHealth();
  const { label, dotClass, textClass } = STATUS_CONFIG[status];

  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-2.5 rounded-full border border-charcoal-700 bg-charcoal-900 px-4 py-2"
    >
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
      <span className={`text-sm font-medium ${textClass}`}>{label}</span>
      {info && (
        <span className="hidden text-xs text-zinc-500 sm:inline">
          {info.application} v{info.version}
        </span>
      )}
    </div>
  );
}
