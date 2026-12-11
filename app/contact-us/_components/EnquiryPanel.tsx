import { contactUsPageData } from "@/app/data/contactUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import ContactForm from "@/app/contact-us/_components/ContactForm";

/**
 * Right column of the contact section: the static heading and intro,
 * with the interactive form as a client island underneath.
 */
export default function EnquiryPanel() {
  const { heading, highlight, description } = contactUsPageData.enquirySection;

  return (
    <div className="relative flex flex-col overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 lg:col-span-7 lg:rounded-[36px] lg:p-12">
      <div className="mb-10 lg:mb-12">
        <SectionHeading>
          {heading}
          <span className="block italic text-[var(--primary)]">{highlight}</span>
        </SectionHeading>

        <p className="mt-5 max-w-md text-xs leading-7 text-[var(--foreground)]/55 sm:text-sm">
          {description}
        </p>
      </div>

      <ContactForm />
    </div>
  );
}
