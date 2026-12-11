import {
  CalendarDays,
  Check,
  ClipboardList,
  Search,
  type LucideIcon,
} from "lucide-react";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import JourneyStep from "@/app/booking-guide/_components/JourneyStep";

// One icon per step, in the same order as the data
const stepIcons: LucideIcon[] = [Search, CalendarDays, ClipboardList, Check];

/** "Four steps" section: heading plus the zig-zag list of steps. Static. */
export default function BookingJourney() {
  const { journey } = bookingGuidePageData;

  return (
    <section id="how-it-works" className="py-10 lg:py-15">
      <div className="mx-auto max-w-[1350px]">
        <div className="mb-5 flex flex-col justify-between gap-8 lg:mb-10 lg:flex-row lg:items-end">
          <div>
            <SectionHeading>
              {journey.heading}
              <br />
              <span className="italic text-[var(--primary)]">
                {journey.highlightedHeading}
              </span>
            </SectionHeading>
          </div>
        </div>

        <div className="space-y-10 lg:space-y-20">
          {journey.steps.map((step, index) => (
            <JourneyStep
              key={step.image}
              step={step}
              index={index}
              icon={stepIcons[index] ?? Check}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
