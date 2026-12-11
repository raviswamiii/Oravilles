import { bookingsPageContent } from "@/app/data/bookingsData";

type CancelBookingControlsProps = {
  /** Showing the "Cancel this booking?" confirmation instead of the button. */
  isConfirming: boolean;
  onRequest: () => void;
  onConfirm: () => void;
  onKeep: () => void;
};

const { cancel: text } = bookingsPageContent;

/**
 * "Cancel booking", which turns into an inline yes/no confirmation.
 * Stateless: the page decides which booking is confirming.
 */
export default function CancelBookingControls({
  isConfirming,
  onRequest,
  onConfirm,
  onKeep,
}: CancelBookingControlsProps) {
  if (!isConfirming) {
    return (
      <button
        type="button"
        onClick={onRequest}
        className="rounded-full border border-[var(--border)] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
      >
        {text.button}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={text.groupLabel}
      className="flex flex-wrap items-center gap-2 text-[11px]"
    >
      <span className="text-[var(--muted)]">{text.question}</span>
      <button
        type="button"
        onClick={onConfirm}
        className="rounded-full bg-[var(--primary)] px-4 py-2 font-semibold text-[var(--on-primary)]"
      >
        {text.confirm}
      </button>
      <button
        type="button"
        // Safer default: focus "keep" so a stray Enter doesn't cancel
        autoFocus
        onClick={onKeep}
        className="rounded-full border border-[var(--border)] px-4 py-2 font-semibold"
      >
        {text.keep}
      </button>
    </div>
  );
}
