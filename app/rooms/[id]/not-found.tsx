import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { notFound: copy } = detailedRoomPageContent;

/** Shown (with a 404 status) when /rooms/[id] has no room with that id. */
export default function RoomNotFound() {
  return (
    <main className="flex min-h-[70svh] flex-col items-center justify-center px-5 text-center">
      <h1 className={`${cormorant.className} text-5xl`}>{copy.heading}</h1>

      <Link
        href="/rooms"
        className="mt-8 inline-flex items-center gap-2 border-b border-[var(--foreground)] pb-2 text-xs uppercase tracking-[0.15em]"
      >
        <ArrowLeft size={14} />
        {copy.backLink}
      </Link>
    </main>
  );
}
