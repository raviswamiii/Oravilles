import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, Clock3, Mail, Phone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { contactUsPageData } from "@/app/data/contactUsData";
import { cormorant } from "@/app/lib/fonts";

const linkClass =
  "text-sm font-medium underline-offset-4 transition-colors hover:text-[var(--primary)] hover:underline";

type InfoItemProps = {
  icon: ReactNode;
  label: string;
  note: string;
  children: ReactNode;
};

/** One labelled entry in the contact grid (email, phone, hours, social). */
function InfoItem({ icon, label, note, children }: InfoItemProps) {
  return (
    <div className="mx-auto w-fit lg:mx-0">
      <div className="mb-3 flex items-center gap-3 text-[var(--primary)]">
        {icon}
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em]">
          {label}
        </p>
      </div>

      {children}

      <p className="mt-1 text-[11px] text-[var(--foreground)]/45">{note}</p>
    </div>
  );
}

/**
 * Left column of the contact section: the hero image (LCP) with its
 * overlay heading, then email, phone, working hours and Instagram. Static.
 */
export default function ContactDetails() {
  const { image, email, phone, workingHours, social } =
    contactUsPageData.contactInfo;

  return (
    <div className="flex flex-col lg:col-span-5">
      <div className="group relative h-[var(--hero-media-h)] lg:h-[clamp(360px,50svh,480px)] overflow-hidden rounded-[28px] lg:rounded-[34px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-9">
          {/* Section-title scale, but inherits white from the overlay */}
          <h2
            className={`${cormorant.className} max-w-md text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl`}
          >
            {image.heading}
          </h2>
        </div>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-7 sm:gap-10 md:gap-15">
        <InfoItem
          icon={<Mail size={16} strokeWidth={1.5} />}
          label={email.label}
          note={email.description}
        >
          <a href={`mailto:${email.address}`} className={linkClass}>
            {email.address}
          </a>
        </InfoItem>

        <InfoItem
          icon={<Phone size={16} strokeWidth={1.5} />}
          label={phone.label}
          note={phone.description}
        >
          <a
            href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}
            className={linkClass}
          >
            {phone.number}
          </a>
        </InfoItem>

        <InfoItem
          icon={<Clock3 size={16} strokeWidth={1.5} />}
          label={workingHours.label}
          note={workingHours.hours}
        >
          <p className="text-sm font-medium">{workingHours.days}</p>
        </InfoItem>

        <InfoItem
          icon={<FaInstagram size={16} />}
          label={social.label}
          note={social.description}
        >
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--primary)]"
          >
            {social.platform}
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </InfoItem>
      </div>
    </div>
  );
}
