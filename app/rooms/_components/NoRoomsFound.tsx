import { BedDouble } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { noRoomsContent as text } from "@/app/data/roomsPageData";

type NoRoomsFoundProps = {
  /** The home-page search still applies, so suggest changing it too. */
  isSearchActive: boolean;
  onReset: () => void;
};

/** Shown under the grid when no room matches. Stateless. */
export default function NoRoomsFound({
  isSearchActive,
  onReset,
}: NoRoomsFoundProps) {
  return (
    <div className="py-24 text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10">
        <BedDouble size={24} className="text-[var(--primary)]" />
      </div>

      <h3 className={`${cormorant.className} text-4xl`}>{text.heading}</h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--foreground)]/55">
        {isSearchActive ? text.searchMessage : text.filterMessage}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl bg-[var(--primary)] px-6 py-3 text-xs font-semibold text-[var(--on-primary)] transition hover:brightness-90"
      >
        {text.resetLabel}
      </button>
    </div>
  );
}
