import { useState } from 'react';
import { Mic, X } from 'lucide-react';

/**
 * Floating microphone control. Stage 2 is honest about capability: voice
 * recognition does not exist yet, so the button only explains what is coming.
 * Stage 3 will replace the panel content with a real speech pipeline.
 */
export default function MicrophoneButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-24 lg:bottom-8 lg:right-8">
      {open && (
        <div
          role="note"
          aria-label="Voice assistant availability"
          className="w-72 rounded-2xl border border-charcoal-700 bg-charcoal-900 p-4 shadow-xl shadow-black/40"
        >
          <p className="font-display text-sm font-semibold text-white">Voice assistant</p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Voice commands will be available in Stage 3. Use the workout controls for now.
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close voice assistant info' : 'Voice assistant — coming in Stage 3'}
        className="mic-glow flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-lime-accent to-lime-dim text-charcoal-950 shadow-lg shadow-lime-accent/25 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-accent"
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Mic className="h-6 w-6" aria-hidden="true" />}
      </button>
      <span className="rounded-full border border-charcoal-700 bg-charcoal-900/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
        Voice · Stage 3
      </span>
    </div>
  );
}
