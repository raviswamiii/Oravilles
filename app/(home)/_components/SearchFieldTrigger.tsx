import type { LucideIcon } from "lucide-react";

type SearchFieldTriggerProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  /** Bold value line. Off for occupancy, which inherits the bar's text style. */
  emphasizeValue?: boolean;
  expanded: boolean;
  onClick: () => void;
};

/**
 * One column of the desktop search bar (icon + label, value underneath)
 * that toggles its dropdown. Desktop only (`hidden lg:flex`). Stateless.
 */
export default function SearchFieldTrigger({
  icon: Icon,
  label,
  value,
  emphasizeValue = true,
  expanded,
  onClick,
}: SearchFieldTriggerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="hidden w-full lg:flex flex-col items-center justify-center gap-1 text-center cursor-pointer"
    >
      <span className="flex flex-col lg:flex-row items-center justify-center gap-2">
        <Icon className="text-[var(--primary)]" size={18} />
        <span className="text-sm xl:text-base">{label}</span>
      </span>

      {emphasizeValue ? (
        <span className="text-sm xl:text-base font-semibold">{value}</span>
      ) : (
        value
      )}
    </button>
  );
}
