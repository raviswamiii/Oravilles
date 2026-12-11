import { ShieldCheck, Sparkles } from "lucide-react";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { goodToKnow, roomPolicies } = detailedRoomPageContent;

/** "Good to know" card with the numbered stay policies. Server Component. */
export default function GoodToKnow() {
  return (
    <div className="mt-9 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/10">
            <ShieldCheck
              size={18}
              strokeWidth={1.4}
              className="text-[var(--primary)]"
            />
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.17em]">
              {goodToKnow.title}
            </p>
            <p className="mt-1 text-[10px] text-[var(--muted)]">
              {goodToKnow.subtitle}
            </p>
          </div>
        </div>

        <Sparkles
          size={17}
          strokeWidth={1.2}
          className="text-[var(--primary)]/60"
        />
      </div>

      <div className="space-y-5">
        {roomPolicies.map((policy, index) => (
          <div key={policy} className="flex items-start gap-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[9px] text-[var(--primary)]">
              0{index + 1}
            </span>

            <p className="pt-1 text-xs leading-[1.8] text-[var(--muted)]">
              {policy}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
