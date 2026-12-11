"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";
import { rooms, roomLocations } from "./data/roomsPageData";
import Link from "next/link";
import {
  MapPin,
  CalendarDays,
  Users,
  ArrowUpRight,
  Search,
  Heart,
  Star,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { BRAND_NAME } from "./components/brand";
import { useEscapeKey } from "./utils/useEscapeKey";
import { getLargestPartySize, getRoomsLeft } from "./utils/roomAvailability";
import { getWishlist, saveWishlist } from "./utils/wishlist";
import { useSignInGate } from "@/app/utils/auth";
import { useRoomRating } from "./utils/roomReviews";
import { useRouter } from "next/navigation";
import {
  homeHeroData,
  featuredExperiencesData,
  hotelCollectionData,
  editorialShowcaseData,
  homeNewsletterData,
  editorialHotelsData,
} from "./data/homePageData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLIDE_COUNT = editorialShowcaseData.slides.length;
const SLIDE_INTERVAL_MS = 3000;
import { formatCurrency } from "./components/Currency";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sectionHeadingBaseClass = `${cormorant.className} text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-[var(--foreground)]`;
// Section headings center on phones; the editorial slideshow keeps the base (left) style
const sectionHeadingClass = `${sectionHeadingBaseClass} max-sm:text-center`;

const HomePage = () => {
  // Live room rating (built-in + visitor reviews), same as the room page
  const getRoomRating = useRoomRating();
  const [destination, setDestination] = useState("");
  const [activeCategory, setActiveCategory] = useState("Dining");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Inline calendar inside the phone search sheet
  const [showMobileCalendar, setShowMobileCalendar] = useState(false);

  const [today, setToday] = useState("");
  const [showDates, setShowDates] = useState(false);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomCount, setRoomCount] = useState(1);

  // The desktop date and guest popups edit these drafts. Apply copies them
  // into the real search values; closing any other way throws them away.
  const [draftCheckIn, setDraftCheckIn] = useState("");
  const [draftCheckOut, setDraftCheckOut] = useState("");
  const [draftAdults, setDraftAdults] = useState(2);
  const [draftChildren, setDraftChildren] = useState(0);
  const [draftRoomCount, setDraftRoomCount] = useState(1);
  const [favorites, setFavorites] = useState<number[]>([]);

  const [showDestinations, setShowDestinations] = useState(false);
  const [showOccupancy, setShowOccupancy] = useState(false);
  const searchPopoverRef = useRef<HTMLDivElement | null>(null);

  const [searchError, setSearchError] = useState("");

  const [showMobileSearchPanel, setShowMobileSearchPanel] = useState(false);

  const [activeSlide, setActiveSlide] = useState(0);
  // True while the pointer or keyboard focus is on the slideshow
  const [isSlideshowHeld, setIsSlideshowHeld] = useState(false);

  const [activeHotelTab, setActiveHotelTab] = useState("All Locations");

  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const errorRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);

  const [calendarMonth, setCalendarMonth] = useState<Date | null>(null);

  const router = useRouter();

  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // "2026-12-10" -> "10 Dec 2026", matching the rest of the site
  const formatDisplayDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getCalendarDays = (month: Date): (number | null)[] => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();

    const firstDay = new Date(year, monthIndex, 1).getDay();
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    return [
      ...Array<number | null>(firstDay).fill(null),
      ...Array.from({ length: totalDays }, (_, i) => i + 1),
    ];
  };

  const changeMonth = (direction: number) => {
    setCalendarMonth((prev) => {
      if (!prev) return prev;

      return new Date(prev.getFullYear(), prev.getMonth() + direction, 1);
    });
  };

  const selectCalendarDate = (date: string) => {
    if (!draftCheckIn || (draftCheckIn && draftCheckOut)) {
      setDraftCheckIn(date);
      setDraftCheckOut("");
    } else if (date <= draftCheckIn) {
      setDraftCheckIn(date);
      setDraftCheckOut("");
    } else {
      setDraftCheckOut(date);
    }

    setSearchError("");
  };

  // Phone sheet: same range rules, but writes straight to the search dates
  // and folds the calendar away once the stay is complete
  const selectMobileDate = (date: string) => {
    if (!checkIn || checkOut || date <= checkIn) {
      setCheckIn(date);
      setCheckOut("");
    } else {
      setCheckOut(date);
      setShowMobileCalendar(false);
    }

    setSearchError("");
  };

  // Saving to the wishlist needs an account
  const requireSignIn = useSignInGate();

  const toggleFavorite = (id: number) => {
    if (!requireSignIn("Please sign in to save rooms to your wishlist.")) {
      return;
    }

    const updated = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(updated);
    saveWishlist(updated);
  };

  const currentSlide = editorialShowcaseData.slides[activeSlide];

  const hotelTabs = [
    "All Locations",
    ...roomLocations.filter((location) => location !== "All Locations"),
  ];

  const filteredTrendingRooms = rooms.filter((room) => {
    return (
      activeHotelTab === "All Locations" || room.location === activeHotelTab
    );
  });

  // Each room needs at least one adult, so rooms can never exceed adults
  const getOccupancyFields = (
    guests: { adults: number; children: number; rooms: number },
    setters: {
      setAdults: (value: number) => void;
      setChildren: (value: number) => void;
      setRooms: (value: number) => void;
    },
  ) => [
    {
      label: "Adults",
      description: "Age 18 or above",
      value: guests.adults,
      setValue: setters.setAdults,
      min: Math.max(1, guests.rooms),
      max: Infinity,
    },
    {
      label: "Children",
      description: "Age 0–17",
      value: guests.children,
      setValue: setters.setChildren,
      min: 0,
      max: Infinity,
    },
    {
      label: "Rooms",
      description: "At least one adult per room",
      value: guests.rooms,
      setValue: setters.setRooms,
      min: 1,
      max: guests.adults,
    },
  ];

  // The phone search sheet edits the real values (it has its own Search button)
  const occupancyFields = getOccupancyFields(
    { adults, children, rooms: roomCount },
    { setAdults, setChildren, setRooms: setRoomCount },
  );

  const draftOccupancyFields = getOccupancyFields(
    { adults: draftAdults, children: draftChildren, rooms: draftRoomCount },
    {
      setAdults: setDraftAdults,
      setChildren: setDraftChildren,
      setRooms: setDraftRoomCount,
    },
  );

  const handleBookingSearch = () => {
    setSearchError("");

    // Basic validation
    if (!destination) {
      setSearchError("Please select a destination.");
      return;
    }

    if (!checkIn || !checkOut) {
      setSearchError("Please select your check-in and check-out dates.");
      return;
    }

    if (checkIn >= checkOut) {
      setSearchError("Check-out date must be after check-in date.");
      return;
    }

    if (adults < 1) {
      setSearchError("At least one adult is required.");
      return;
    }

    if (roomCount < 1) {
      setSearchError("Please select at least one room.");
      return;
    }

    const totalGuests = adults + children;

    // Find room types at the selected destination
    const locationRooms = rooms.filter((room) => room.location === destination);

    if (locationRooms.length === 0) {
      setSearchError(
        `We currently have no listed rooms in ${destination}. Please choose another destination.`,
      );
      return;
    }

    // First check the hotel itself: every room, booked or not
    const hotelRoomCount = locationRooms.reduce(
      (total, room) => total + room.totalRooms,
      0,
    );
    const hotelPartySize = getLargestPartySize(
      locationRooms.map((room) => ({
        guests: room.guests,
        roomsLeft: room.totalRooms,
      })),
      roomCount,
    );

    if (hotelRoomCount < roomCount || hotelPartySize < totalGuests) {
      setSearchError(
        hotelRoomCount < roomCount
          ? `Our ${destination} hotel has ${hotelRoomCount} rooms in total. Please choose fewer rooms or another destination.`
          : `${roomCount} ${roomCount === 1 ? "room" : "rooms"} in ${destination} can sleep up to ${hotelPartySize} guests. Please add rooms or reduce your guest count.`,
      );
      return;
    }

    // Then check what is still free for the chosen dates
    const roomsLeftByType = locationRooms.map((room) => ({
      guests: room.guests,
      roomsLeft: getRoomsLeft(room.id, checkIn, checkOut),
    }));
    const roomsLeft = roomsLeftByType.reduce(
      (total, type) => total + type.roomsLeft,
      0,
    );
    const availablePartySize = getLargestPartySize(roomsLeftByType, roomCount);

    if (roomsLeft < roomCount || availablePartySize < totalGuests) {
      setSearchError(
        roomsLeft < roomCount
          ? `Only ${roomsLeft} ${roomsLeft === 1 ? "room is" : "rooms are"} left in ${destination} for your dates. Please choose fewer rooms, other dates or another destination.`
          : `The rooms left in ${destination} for your dates can sleep up to ${availablePartySize} guests in ${roomCount} ${roomCount === 1 ? "room" : "rooms"}. Please add rooms, try other dates or choose another destination.`,
      );
      return;
    }

    // Navigate to the Rooms page with the selected search details
    const searchParams = new URLSearchParams({
      destination,
      checkIn,
      checkOut,
      adults: String(adults),
      children: String(children),
      guests: String(totalGuests),
      rooms: String(roomCount),
    });

    router.push(`/rooms?${searchParams.toString()}#room-collection`);
  };

  useEffect(() => {
    const date = new Date();

    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .split("T")[0];

    setToday(localDate);

    // Initialize the calendar to the current month
    date.setDate(1);
    setCalendarMonth(date);
  }, []);

  useEffect(() => {
    if (!searchError || showMobileSearchPanel) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        errorRef.current &&
        !errorRef.current.contains(event.target as Node)
      ) {
        setSearchError("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [searchError, showMobileSearchPanel]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        bookingRef.current &&
        !bookingRef.current.contains(event.target as Node)
      ) {
        setShowDestinations(false);
        setShowDates(false);
        setShowOccupancy(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Auto-advance the brand story unless the visitor is hovering or focusing
  // it, or prefers reduced motion
  useEffect(() => {
    if (isSlideshowHeld) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDE_COUNT);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isSlideshowHeld]);

  // On tablet/desktop the search popovers open upwards from the booking bar.
  // If one would end up under the sticky header, scroll just enough to show it.
  useLayoutEffect(() => {
    const popover = searchPopoverRef.current;
    if (!popover || window.innerWidth < 768) return;

    const headerBottom =
      document.querySelector("[data-site-header]")?.getBoundingClientRect()
        .bottom ?? 0;
    const hiddenBy = headerBottom + 12 - popover.getBoundingClientRect().top;

    if (hiddenBy <= 0) return;

    // Wait a frame: a smooth scroll started during the click gets cancelled
    const frame = requestAnimationFrame(() => {
      window.scrollBy({ top: -hiddenBy, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [showDates, showDestinations, showOccupancy]);

  // Esc closes whichever search popup is open
  useEscapeKey(showDestinations || showDates || showOccupancy, () => {
    setShowDestinations(false);
    setShowDates(false);
    setShowOccupancy(false);
  });
  useEscapeKey(showMobileSearchPanel, () => setShowMobileSearchPanel(false));

  // Load the wishlist, and reload it when it or the signed-in account changes
  useEffect(() => {
    const syncFavorites = () => setFavorites(getWishlist());

    syncFavorites();
    window.addEventListener("wishlistUpdated", syncFavorites);

    return () => window.removeEventListener("wishlistUpdated", syncFavorites);
  }, []);
  return (
    <main>
      {/* Hero Section */}
      <section className="flex flex-col items-center pt-10 lg:pt-15 pb-[calc(var(--hero-media-h-plain)+2rem)]">
        <p
          className={`${cormorant.className} text-xl sm:text-2xl lg:text-3xl font-bold tracking-wide italic`}
        >
          {homeHeroData.tagline}
        </p>

        <div className="relative w-full flex flex-col items-center mt-2">
          <div className="relative z-0 overflow-hidden">
            <h1
              className={`${cormorant.className} dream-stay-animation font-bold lg:font-semibold text-[clamp(3.5rem,13vw,7.5rem)] leading-none`}
            >
              {homeHeroData.title}
            </h1>
          </div>

          <div className="absolute top-[95%] z-10 w-full">
            {/* Hero Image */}
            <div className="relative h-[var(--hero-media-h-plain)] w-full overflow-hidden rounded-4xl lg:rounded-[50px] border border-[var(--border)]/70 transition-colors duration-500">
              <img
                src={homeHeroData.image.src}
                alt={homeHeroData.imageAlt}
                fetchPriority="high"
                className="h-full w-full object-cover"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 40%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 40%)",
                }}
              />

              <div
                className="hero-glass absolute inset-x-0 top-0 h-[40%] bg-[rgb(var(--glass)/0.16)] backdrop-blur-sm lg:backdrop-blur-md transition-colors duration-500"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
                }}
              />
            </div>

            {/* Bottom glass card */}
            <div
              ref={bookingRef}
              className="booking-glass absolute -bottom-5 sm:-bottom-6 lg:-bottom-8 xl:-bottom-9 left-1/2 z-20 w-[80%] -translate-x-1/2 rounded-2xl lg:rounded-3xl bg-[rgb(var(--glass)/)] backdrop-blur-md lg:backdrop-blur-lg flex items-center p-1 sm:p-2 gap-2 border border-[rgb(var(--glass-border)/0.35)] shadow-lg transition-colors duration-500"
            >
              <p className="lg:hidden flex-1 whitespace-nowrap text-xs md:text-sm pl-4 text-[rgb(var(--glass-text)/0.85)]">
                Start your search...
              </p>

              {/* Destination */}
              <div className="relative w-full border-r border-[var(--border)]/60">
                <button
                  onClick={() => {
                    setShowDestinations(!showDestinations);
                    setShowOccupancy(false);
                    setShowDates(false);
                    setSearchError("");
                  }}
                  className="hidden w-full lg:flex flex-col items-center justify-center gap-1 text-center cursor-pointer"
                >
                  <span className="flex flex-col lg:flex-row items-center justify-center gap-2">
                    <MapPin className="text-[var(--primary)]" size={18} />

                    <span className="text-sm xl:text-base">
                      Choose Destination
                    </span>
                  </span>

                  <span className="text-sm xl:text-base font-semibold">
                    {destination || "Where to?"}
                  </span>
                </button>

                {showDestinations && (
                  <div ref={searchPopoverRef} className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left shadow-xl md:absolute md:left-1/2 md:bottom-full md:top-auto md:mb-6 md:w-64 md:-translate-x-1/2">
                    <p className="px-3 pb-2 pt-1 text-[11px] font-semibold tracking-widest text-[var(--foreground)]/55">
                      POPULAR DESTINATIONS
                    </p>

                    {roomLocations
                      .filter((place) => place !== "All Locations")
                      .map((place) => (
                        <button
                          key={place}
                          onClick={() => {
                            setDestination(place);
                            setShowDestinations(false);
                            setSearchError("");
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${
                            destination === place
                              ? "bg-[var(--primary)]/15 text-[var(--primary)]"
                              : "text-[var(--foreground)] hover:bg-[var(--background)] hover:text-[var(--primary)]"
                          }`}
                        >
                          <MapPin
                            size={16}
                            className="shrink-0 text-[var(--primary)]"
                          />

                          <span className="flex-1">{place}</span>

                          {destination === place && (
                            <span className="text-[var(--primary)]">✓</span>
                          )}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              {/* Dates */}
              <div className="relative z-40 w-full border-r border-[var(--border)]/60">
                <button
                  onClick={() => {
                    if (!showDates) {
                      setDraftCheckIn(checkIn);
                      setDraftCheckOut(checkOut);
                    }
                    setShowDates(!showDates);
                    setShowDestinations(false);
                    setShowOccupancy(false);
                    setSearchError("");
                  }}
                  className="hidden w-full lg:flex flex-col items-center justify-center gap-1 text-center cursor-pointer"
                >
                  <span className="flex flex-col lg:flex-row items-center justify-center gap-2">
                    <CalendarDays className="text-[var(--primary)]" size={18} />
                    <span className="text-sm xl:text-base">Select Dates</span>
                  </span>

                  <span className="text-sm xl:text-base font-semibold">
                    {checkIn && checkOut
                      ? `${formatDisplayDate(checkIn)} – ${formatDisplayDate(checkOut)}`
                      : "Check-in / Check-out"}
                  </span>
                </button>

                {showDates && (
                  <div ref={searchPopoverRef} className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-2xl md:absolute md:left-1/2 md:bottom-full md:top-auto md:mb-6 md:w-[480px] md:-translate-x-1/2">
                    {/* Header */}
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <h3
                          className={`${cormorant.className} text-xl font-semibold`}
                        >
                          Choose Your Stay
                        </h3>
                      </div>

                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                        <CalendarDays size={16} />
                      </div>
                    </div>

                    {/* Selected dates */}
                    <div className="mb-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/5 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-widest text-[var(--foreground)]/50">
                          Check-in
                        </p>
                        <p className="mt-0.5 text-[13px] font-semibold">
                          {draftCheckIn ? formatDisplayDate(draftCheckIn) : "Select date"}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/5 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-widest text-[var(--foreground)]/50">
                          Check-out
                        </p>
                        <p className="mt-0.5 text-[13px] font-semibold">
                          {draftCheckOut ? formatDisplayDate(draftCheckOut) : "Select date"}
                        </p>
                      </div>
                    </div>

                    {/* Calendar navigation */}
                    <div className="mb-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => changeMonth(-1)}
                        disabled={
                          !calendarMonth ||
                          !today ||
                          `${calendarMonth.getFullYear()}-${String(
                            calendarMonth.getMonth() + 1,
                          ).padStart(2, "0")}` <= today.slice(0, 7)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-30"
                      >
                        <ChevronLeft size={16} />
                      </button>

                      <p className="text-xs font-semibold tracking-wide">
                        Select your dates
                      </p>

                      <button
                        type="button"
                        onClick={() => changeMonth(1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    {/* Two month calendars */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-5">
                      {calendarMonth &&
                        [0, 1].map((offset) => {
                          const month = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth() + offset,
                            1,
                          );

                          const days = getCalendarDays(month);

                          return (
                            <div key={offset} className="min-w-0">
                              <h4 className="mb-1 text-center text-xs font-semibold">
                                {month.toLocaleDateString("en-US", {
                                  month: "long",
                                  year: "numeric",
                                })}
                              </h4>

                              <div className="mb-1 grid grid-cols-7">
                                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                                  (day) => (
                                    <span
                                      key={day}
                                      className="py-1 text-center text-[9px] font-semibold text-[var(--foreground)]/40"
                                    >
                                      {day}
                                    </span>
                                  ),
                                )}
                              </div>

                              <div className="grid grid-cols-7 gap-y-0.5">
                                {days.map((day, index) => {
                                  if (!day) {
                                    return <div key={`empty-${index}`} />;
                                  }

                                  const date = formatDate(
                                    new Date(
                                      month.getFullYear(),
                                      month.getMonth(),
                                      day,
                                    ),
                                  );

                                  const isPast = date < today;
                                  const isStart = date === draftCheckIn;
                                  const isEnd = date === draftCheckOut;

                                  const isBetween =
                                    !!draftCheckIn &&
                                    !!draftCheckOut &&
                                    date > draftCheckIn &&
                                    date < draftCheckOut;

                                  const isSelected = isStart || isEnd;

                                  return (
                                    <button
                                      key={date}
                                      type="button"
                                      disabled={isPast || !today}
                                      onClick={() => selectCalendarDate(date)}
                                      className={`
                        relative mx-auto flex aspect-square w-full max-w-7
                        items-center justify-center rounded-full text-[11px]
                        transition-all duration-200
                        ${
                          isSelected
                            ? "bg-[var(--primary)] font-semibold text-[var(--on-primary)] shadow-md"
                            : isBetween
                              ? "rounded-none bg-[var(--primary)]/15 text-[var(--primary)]"
                              : isPast
                                ? "cursor-not-allowed text-[var(--foreground)]/20"
                                : "text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
                        }
                      `}
                                    >
                                      {day}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    {/* Footer */}
                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setDraftCheckIn("");
                          setDraftCheckOut("");
                        }}
                        className="text-xs font-medium text-[var(--foreground)]/55 transition hover:text-[var(--primary)]"
                      >
                        Clear dates
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCheckIn(draftCheckIn);
                          setCheckOut(draftCheckOut);
                          setSearchError("");
                          setShowDates(false);
                        }}
                        // Needs both dates, or none to clear them
                        disabled={Boolean(draftCheckIn) !== Boolean(draftCheckOut)}
                        className="rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--on-primary)] shadow-md transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Apply Dates
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Occupancy */}
              <div className="relative z-50 w-full">
                <button
                  onClick={() => {
                    if (!showOccupancy) {
                      setDraftAdults(adults);
                      setDraftChildren(children);
                      setDraftRoomCount(roomCount);
                    }
                    setShowOccupancy(!showOccupancy);
                    setShowDestinations(false);
                    setShowDates(false);
                  }}
                  className="hidden w-full lg:flex flex-col items-center justify-center gap-1 text-center cursor-pointer"
                >
                  <span className="flex flex-col lg:flex-row items-center justify-center gap-2">
                    <Users className="text-[var(--primary)]" size={18} />
                    <span className="text-sm xl:text-base">
                      Choose Occupancy
                    </span>
                  </span>
                  {adults + children} Guests, {roomCount}{" "}
                  {roomCount === 1 ? "Room" : "Rooms"}
                </button>

                {showOccupancy && (
                  <div ref={searchPopoverRef} className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-xl md:absolute md:left-auto md:right-0 md:bottom-full md:top-auto md:mb-6 md:w-72 md:translate-x-0">
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-[var(--foreground)]">
                        Guests & Rooms
                      </h3>
                      <p className="mt-1 text-xs text-[var(--foreground)]/55">
                        Choose who is joining your stay.
                      </p>
                    </div>

                    {draftOccupancyFields.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-[var(--foreground)]">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-[var(--foreground)]/55">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              item.setValue(Math.max(item.min, item.value - 1))
                            }
                            disabled={item.value <= item.min}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--primary)] text-[var(--primary)] transition hover:bg-[var(--primary)]/10 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="w-5 text-center text-sm font-semibold text-[var(--foreground)]">
                            {item.value}
                          </span>

                          <button
                            onClick={() =>
                              item.setValue(Math.min(item.max, item.value + 1))
                            }
                            disabled={item.value >= item.max}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)] transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => {
                        setAdults(draftAdults);
                        setChildren(draftChildren);
                        setRoomCount(draftRoomCount);
                        setSearchError("");
                        setShowOccupancy(false);
                      }}
                      className="mt-4 w-full rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-[var(--on-primary)] shadow-md transition hover:brightness-90 active:scale-[0.98]"
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Search Error */}
              {searchError && (
                <div
                  ref={errorRef}
                  className="hidden lg:block fixed left-1/2 top-15 sm:top-17 z-[110] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-xl md:absolute md:bottom-full md:left-auto md:right-0 md:top-auto md:mb-3 md:w-auto md:max-w-none md:translate-x-0"
                >
                  <div className="flex items-start gap-3">
                    {/* Warning Icon */}
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--primary)]">
                      !
                    </div>

                    {/* Error Message */}
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        Almost there!
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-[var(--foreground)]/60">
                        {searchError}
                      </p>
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={() => setSearchError("")}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--foreground)]/50 transition hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                      aria-label="Close error message"
                    >
                      ×
                    </button>
                  </div>
                </div>
              )}

              {/* Desktop Search Button */}
              <button
                type="button"
                onClick={handleBookingSearch}
                aria-label="Search stays"
                className="hidden lg:block bg-[var(--primary)] p-2 lg:p-3 xl:p-4 rounded-xl lg:rounded-2xl cursor-pointer transition hover:brightness-90"
              >
                <Search
                  className="text-[var(--on-primary)] size-5 sm:size-7"
                  aria-hidden="true"
                />
              </button>

              {/* Open Search Panel Button On Mobile */}
              <button
                type="button"
                onClick={() => setShowMobileSearchPanel(true)}
                aria-label="Open stay search"
                className="lg:hidden bg-[var(--primary)] p-2 lg:p-3 xl:p-4 rounded-xl lg:rounded-2xl cursor-pointer transition hover:brightness-90"
              >
                <ArrowUpRight
                  className="text-[var(--on-primary)] size-4 md:size-5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* MOBILE BOOKING PANEL */}
            {showMobileSearchPanel && (
              <div
                className="lg:hidden fixed inset-0 z-[200] flex items-end bg-[var(--foreground)]/40 backdrop-blur-sm"
                onClick={() => setShowMobileSearchPanel(false)}
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Search your stay"
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full max-h-[90dvh] flex-col overflow-hidden rounded-t-[30px] border-t border-[rgb(var(--glass-border)/0.5)] bg-[rgb(var(--glass))] text-[var(--glass-text)] shadow-xl transition-colors duration-500 animate-[slideUp_0.3s_ease-out]"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between px-6 pt-5 pb-4">
                    <div>
                      <p
                        className={`${cormorant.className} text-2xl font-semibold text-[var(--foreground)]`}
                      >
                        Find your escape
                      </p>
                      <p className="mt-1 text-xs text-[var(--foreground)]/60">
                        Let's plan your perfect stay.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowMobileSearchPanel(false)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] text-xl hover:brightness-95"
                      aria-label="Close search panel"
                    >
                      ×
                    </button>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
                    {/* Destination */}
                    <div className="mb-3 rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-4">
                      <label className="mb-3 block text-xs font-semibold tracking-widest text-[var(--foreground)]/60">
                        DESTINATION
                      </label>

                      <div className="flex items-center gap-3">
                        <MapPin
                          className="shrink-0 text-[var(--primary)]"
                          size={20}
                        />

                        <input
                          type="text"
                          value={destination}
                          onChange={(e) => {
                            setDestination(e.target.value);
                            setSearchError("");
                          }}
                          placeholder="Where would you like to go?"
                          className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--foreground)]/45 outline-none"
                        />
                      </div>

                      {/* Available Destinations */}
                      <div className="mt-4">
                        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-[var(--foreground)]/45">
                          {destination
                            ? "Matching destinations"
                            : "Available destinations"}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {roomLocations
                            .filter((place) => place !== "All Locations")
                            .filter((place) =>
                              place
                                .toLowerCase()
                                .includes(destination.trim().toLowerCase()),
                            )
                            .map((place) => (
                              <button
                                key={place}
                                type="button"
                                onClick={() => {
                                  setDestination(place);
                                  setSearchError("");
                                }}
                                className={`rounded-full border px-3 py-2 text-xs transition ${
                                  destination === place
                                    ? "border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]"
                                    : "border-[var(--border)] bg-[var(--surface)]/70 text-[var(--foreground)]/75 hover:border-[var(--primary)]"
                                }`}
                              >
                                {place}
                              </button>
                            ))}

                          {roomLocations.filter(
                            (place) =>
                              place !== "All Locations" &&
                              place
                                .toLowerCase()
                                .includes(destination.trim().toLowerCase()),
                          ).length === 0 && (
                            <p className="py-2 text-xs text-[var(--foreground)]/45">
                              No matching destinations found.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Dates - custom calendar (same look and rules as the
                        desktop picker) instead of the browser's date input */}
                    <div className="mb-3 rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-4">
                      <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--foreground)]/60">
                        YOUR STAY
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: "Check-in", value: checkIn },
                          { label: "Check-out", value: checkOut },
                        ].map((field) => (
                          <button
                            key={field.label}
                            type="button"
                            aria-expanded={showMobileCalendar}
                            aria-controls="mobile-stay-calendar"
                            onClick={() => {
                              // Reopen on the chosen check-in month
                              if (!showMobileCalendar && checkIn) {
                                const [year, month] = checkIn.split("-").map(Number);
                                setCalendarMonth(new Date(year, month - 1, 1));
                              }
                              setShowMobileCalendar(!showMobileCalendar);
                            }}
                            className={`min-w-0 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                              showMobileCalendar
                                ? "border-[var(--primary)]/40 bg-[var(--primary)]/5"
                                : "border-[var(--border)] hover:border-[var(--primary)]/40"
                            }`}
                          >
                            <span className="block text-xs text-[var(--foreground)]/60">
                              {field.label}
                            </span>
                            <span className="mt-1 flex items-center gap-2">
                              <CalendarDays
                                size={15}
                                className="shrink-0 text-[var(--primary)]"
                              />
                              <span
                                className={`truncate text-xs ${
                                  field.value
                                    ? "font-semibold text-[var(--foreground)]"
                                    : "text-[var(--foreground)]/45"
                                }`}
                              >
                                {field.value
                                  ? formatDisplayDate(field.value)
                                  : "Add date"}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>

                      {showMobileCalendar && calendarMonth && (
                        <div id="mobile-stay-calendar" className="mt-4">
                          {/* Month navigation */}
                          <div className="mb-2 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => changeMonth(-1)}
                              aria-label="Previous month"
                              disabled={
                                !today ||
                                `${calendarMonth.getFullYear()}-${String(
                                  calendarMonth.getMonth() + 1,
                                ).padStart(2, "0")}` <= today.slice(0, 7)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-30"
                            >
                              <ChevronLeft size={16} />
                            </button>

                            <p className="text-sm font-semibold">
                              {calendarMonth.toLocaleDateString("en-US", {
                                month: "long",
                                year: "numeric",
                              })}
                            </p>

                            <button
                              type="button"
                              onClick={() => changeMonth(1)}
                              aria-label="Next month"
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                            >
                              <ChevronRight size={16} />
                            </button>
                          </div>

                          {/* Weekdays */}
                          <div className="mb-1 grid grid-cols-7">
                            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                              (day) => (
                                <span
                                  key={day}
                                  className="py-1 text-center text-[10px] font-semibold text-[var(--foreground)]/40"
                                >
                                  {day}
                                </span>
                              ),
                            )}
                          </div>

                          {/* Days */}
                          <div className="grid grid-cols-7 gap-y-1">
                            {getCalendarDays(calendarMonth).map((day, index) => {
                              if (!day) {
                                return <div key={`empty-${index}`} />;
                              }

                              const date = formatDate(
                                new Date(
                                  calendarMonth.getFullYear(),
                                  calendarMonth.getMonth(),
                                  day,
                                ),
                              );

                              const isPast = date < today;
                              const isSelected =
                                date === checkIn || date === checkOut;
                              const isBetween =
                                !!checkIn &&
                                !!checkOut &&
                                date > checkIn &&
                                date < checkOut;

                              return (
                                <button
                                  key={date}
                                  type="button"
                                  disabled={isPast || !today}
                                  aria-pressed={isSelected}
                                  aria-label={formatDisplayDate(date)}
                                  onClick={() => selectMobileDate(date)}
                                  className={`mx-auto flex h-10 w-full max-w-10 items-center justify-center rounded-full text-xs transition-colors duration-200 ${
                                    isSelected
                                      ? "bg-[var(--primary)] font-semibold text-[var(--on-primary)] shadow-md"
                                      : isBetween
                                        ? "rounded-none bg-[var(--primary)]/15 text-[var(--primary)]"
                                        : isPast
                                          ? "cursor-not-allowed text-[var(--foreground)]/20"
                                          : "text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
                                  }`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>

                          {/* Footer */}
                          <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
                            <button
                              type="button"
                              onClick={() => {
                                setCheckIn("");
                                setCheckOut("");
                              }}
                              className="text-xs font-medium text-[var(--foreground)]/55 transition hover:text-[var(--primary)]"
                            >
                              Clear dates
                            </button>

                            <p className="text-[11px] text-[var(--foreground)]/50">
                              {!checkIn
                                ? "Pick your check-in date"
                                : !checkOut
                                  ? "Now pick your check-out date"
                                  : ""}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Occupancy */}
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-4">
                      <label className="mb-3 block text-xs font-semibold tracking-widest text-[var(--foreground)]/60">
                        GUESTS & ROOMS
                      </label>

                      {occupancyFields.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0"
                        >
                          <div>
                            <p className="text-sm font-medium text-[var(--foreground)]">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-[var(--foreground)]/55">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            <button
                              onClick={() =>
                                item.setValue(
                                  Math.max(item.min, item.value - 1),
                                )
                              }
                              disabled={item.value <= item.min}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--primary)] text-[var(--primary)] transition hover:bg-[var(--primary)]/10 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              −
                            </button>

                            <span className="w-4 text-center text-sm font-semibold text-[var(--foreground)]">
                              {item.value}
                            </span>

                            <button
                              onClick={() =>
                              item.setValue(Math.min(item.max, item.value + 1))
                            }
                            disabled={item.value >= item.max}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)] transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {searchError && (
                      <p className="mt-3 text-xs text-red-600 text-center">
                        {searchError}
                      </p>
                    )}
                  </div>

                  {/* Sticky Search Button */}
                  <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
                    <button
                      onClick={handleBookingSearch}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] py-4 text-sm font-semibold text-[var(--on-primary)] shadow-lg transition hover:brightness-90 active:scale-[0.98]"
                    >
                      <Search size={19} />
                      Search Stays
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="w-full bg-[var(--background)] text-[var(--foreground)] pt-12 lg:py-15 lg:mt-10 transition-colors duration-500">
        {/* Heading */}
        <div className="mb-6 lg:mb-8 text-center">
          <h2 className={`${sectionHeadingClass} mb-10`}>
            {featuredExperiencesData.heading}
          </h2>

          {/* Category Tabs */}
          <div className="mx-auto mt-8 flex w-fit max-w-full flex-nowrap overflow-x-auto hide-scrollbar items-center gap-1 sm:gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-1.5 shadow-lg backdrop-blur-md transition-colors duration-500">
            {featuredExperiencesData.categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full px-3 sm:px-5 lg:px-7 py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[var(--primary)] text-[var(--on-primary)] shadow-md"
                    : "text-[var(--foreground)]/65 hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Hotel Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredExperiencesData.experiences
            .filter((hotel) => hotel.category === activeCategory)
            .map((hotel) => (
              <div
                key={hotel.id}
                className="group overflow-hidden rounded-3xl lg:rounded-4xl border border-[var(--border)]/60 bg-[var(--surface)] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Hotel Image */}
                <div className="h-44 lg:h-64 overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Hotel Details */}
                <div className="p-4 lg:p-5">
                  <h3
                    className={`${cormorant.className} text-[clamp(1.6rem,2vw,2.2rem)] truncate font-medium leading-none`}
                  >
                    {hotel.name}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 text-[13px] text-[var(--foreground)]/60">
                    {hotel.description}
                  </p>
                </div>
              </div>
            ))}

          {/* Promotional Card */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl lg:rounded-[35px] bg-[var(--primary)] p-7 lg:p-8 text-[var(--on-primary)] shadow-lg transition-all duration-500">
            <h3
              className={`${cormorant.className} text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight`}
            >
              {featuredExperiencesData.promotion.title}
            </h3>

            <p className="mt-5 max-w-[220px] text-sm sm:text-base leading-relaxed text-white/85">
              {featuredExperiencesData.promotion.description}
            </p>

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -bottom-12 -left-8 text-[180px] text-white/[0.08]">
              ✦
            </div>

            {/* Explore Button */}
            <Link
              href="/rooms"
              className="group absolute bottom-7 right-7 flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-white text-[var(--primary)] shadow-md transition-transform duration-300"
              aria-label="Explore all rooms"
            >
              <ArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={27}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Exclusive Hotel Collection */}
      <section className="w-full overflow-hidden bg-[var(--background)] pt-16 text-[var(--foreground)] transition-colors duration-500 lg:py-15">
        {/* Section Heading */}
        <div className="mb-5 lg:mb-10 flex flex-col gap-5 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className={`${sectionHeadingClass} max-w-2xl`}>
              {hotelCollectionData.heading}
              <br />
              <span className="italic text-[var(--primary)]">
                {hotelCollectionData.highlightedHeading}
              </span>
            </h2>
          </div>
        </div>

        {/* Featured Hotel */}
        {editorialHotelsData.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 lg:gap-6">
            {/* Main Featured Image */}
            <div className="group relative min-h-[390px] sm:min-h-[350px] lg:min-h-[420px] overflow-hidden rounded-3xl lg:rounded-4xl xl:col-span-8 lg:rounded-[36px]">
              <img
                src={editorialHotelsData[0].image}
                alt={editorialHotelsData[0].name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

              {/* Top Label */}
              <div className="absolute left-3 lg:left-5 top-3 lg:top-5 sm:left-8 sm:top-8">
                <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  Featured Stay
                </span>
              </div>

              {/* Featured Hotel Details */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 lg:gap-5 p-4 text-white sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs text-white/75">
                    <MapPin size={14} />
                    {editorialHotelsData[0].location}
                  </p>

                  <h3
                    className={`${cormorant.className} text-3xl font-medium sm:text-4xl lg:text-5xl`}
                  >
                    {editorialHotelsData[0].name}
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                    <span className="tracking-wider text-amber-300">
                      {"★".repeat(Math.floor(editorialHotelsData[0].rating))}
                    </span>
                    <span>{editorialHotelsData[0].rating} / 5</span>
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className="text-xs text-white/65">Starting from</p>
                  <p
                    className={`${cormorant.className} text-3xl font-semibold sm:text-4xl`}
                  >
                    {formatCurrency(editorialHotelsData[0].price)}
                  </p>
                  <p className="text-[10px] text-white/65">Per night</p>
                </div>
              </div>
            </div>

            {/* Editorial Side Panel */}
            <div className="flex w-full flex-col justify-between rounded-3xl lg:rounded-4xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-8 xl:col-span-4 lg:rounded-[36px] lg:p-9">
              <div>
                <h3
                  className={`${cormorant.className} text-4xl font-medium leading-none lg:leading-tight sm:text-5xl`}
                >
                  A little more{" "}
                  <br className="hidden lg:block" />
                  <span className="italic">than just a stay.</span>
                </h3>

                <p className="mt-2 lg:mt-5 max-w-sm text-sm leading-6 lg:leading-7 text-[var(--foreground)]/60">
                  {hotelCollectionData.collectionDescription}
                </p>
              </div>

              <div className="mt-5 lg:mt-10">
                <div className="mb-3 lg:mb-5 h-px w-full bg-[var(--border)]" />

                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`${cormorant.className} text-3xl font-medium`}
                    >
                      {editorialHotelsData.length.toString().padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-[var(--foreground)]/50">
                      Handpicked stays
                    </p>
                  </div>

                  <div className="flex -space-x-3">
                    {editorialHotelsData.slice(0, 3).map((hotel) => (
                      <img
                        key={hotel.id}
                        src={hotel.image}
                        alt=""
                        className="h-11 w-11 rounded-full border-[3px] border-[var(--surface)] object-cover"
                      />
                    ))}
                  </div>
                </div>

                <Link
                  href="/rooms#room-collection"
                  className="group mt-5 flex w-full items-center justify-between rounded-full bg-[var(--primary)] px-5 py-3 text-xs font-medium text-[var(--on-primary)] transition-all duration-300 hover:brightness-90 lg:mt-7 lg:py-4 lg:text-sm"
                >
                  Find your perfect stay
                  <ArrowUpRight
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={19}
                  />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* More Stays */}
        {editorialHotelsData.length > 1 && (
          <>
            {/* Trending Hotels Worldwide */}
            <div className="my-12 lg:mt-16 sm:mt-20">
              {/* Section Header */}
              <h3
                className={`${cormorant.className} mb-7 text-3xl font-medium text-[var(--foreground)] sm:text-4xl lg:mt-12 lg:text-5xl`}
              >
                {hotelCollectionData.trendingHeading}
              </h3>

              {/* Destination Tabs - on phones the View all link moves below
                  the cards so the tabs get the full row */}
              <div className="mb-6 flex items-end border-b border-[var(--border)]/70">
                {/* Hotel Tabs */}
                <div className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto hide-scrollbar sm:gap-7">
                  {hotelTabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveHotelTab(tab)}
                      className={`relative shrink-0 pb-3 text-xs font-medium transition-colors duration-300 ${
                        activeHotelTab === tab
                          ? "text-[var(--primary)]"
                          : "text-[var(--foreground)]/50 hover:text-[var(--foreground)]"
                      }`}
                    >
                      {tab}

                      {activeHotelTab === tab && (
                        <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--primary)]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* View All */}
                <Link
                  href="/rooms#room-collection"
                  className="group hidden shrink-0 items-center gap-2 whitespace-nowrap pb-3 pl-5 text-xs font-medium tracking-wide text-[var(--foreground)] transition-colors hover:text-[var(--primary)] sm:flex"
                >
                  View all stays
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              {/* Room Cards */}
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16 xl:grid-cols-4 xl:gap-x-7 ">
                {filteredTrendingRooms.slice(0, 4).map((room) => (
                  <article
                    key={room.id}
                    className="group relative min-w-0 cursor-pointer"
                  >
                    {/* Image */}
                    <div className="relative h-[250px] overflow-hidden rounded-[24px] bg-[var(--border)] sm:h-[300px] lg:h-[330px] lg:rounded-[30px] xl:h-[250px]">
                      <img
                        src={room.image}
                        alt={room.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

                      {/* Category */}
                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                        {room.tag}
                      </span>

                      {/* Favourite */}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(room.id)}
                        aria-label={`Toggle favourite for ${room.name}`}
                        aria-pressed={favorites.includes(room.id)}
                        className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#332c26] backdrop-blur-md transition-all duration-300 hover:scale-110"
                      >
                        <Heart
                          size={17}
                          strokeWidth={1.5}
                          fill={
                            favorites.includes(room.id)
                              ? "currentColor"
                              : "none"
                          }
                          className={
                            favorites.includes(room.id)
                              ? "text-[var(--primary)]"
                              : ""
                          }
                        />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="pt-5">
                      {/* Room Title */}
                      <h3
                        className={`${cormorant.className} min-w-0 truncate text-[clamp(1.6rem,2vw,2.2rem)] font-medium leading-[1.05] transition-colors duration-300 group-hover:text-[var(--primary)]`}
                      >
                        {room.name}
                      </h3>

                      {/* Description */}
                      <p className="truncate text-xs leading-6 text-[var(--foreground)]/55">
                        {room.description}
                      </p>

                      {/* Room Features */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-b border-[var(--border)] pb-5 text-[10px] text-[var(--foreground)]/60">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span className="flex items-center gap-1.5 whitespace-nowrap">
                            <Users
                              size={13}
                              className="text-[var(--primary)]"
                            />
                            {room.guests} Guests
                          </span>

                          <span className="flex items-center gap-1.5 whitespace-nowrap">
                            <BedDouble
                              size={13}
                              className="text-[var(--primary)]"
                            />
                            {room.beds}
                          </span>
                        </div>

                        <span className="flex items-center gap-1.5 whitespace-nowrap">
                          <MapPin size={13} className="text-[var(--primary)]" />
                          {room.location}
                        </span>
                      </div>

                      {/* Price + Rating */}
                      <div className="flex items-end justify-between gap-3">
                        {/* Price */}

                        <div className="flex items-baseline gap-1.5">
                          <span
                            className={`${cormorant.className} text-3xl font-semibold sm:text-4xl`}
                          >
                            {formatCurrency(room.price)}
                          </span>

                          <span className="text-[10px] text-[var(--foreground)]/50">
                            / night
                          </span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1.5 pb-1">
                          <Star
                            size={13}
                            fill="currentColor"
                            className="text-[var(--primary)]"
                          />
                          <span className="text-xs font-medium">
                            {getRoomRating(room.id).toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Full Card Navigation */}
                    <Link
                      href={`/rooms/${room.id}`}
                      aria-label={`Enquire about ${room.name}`}
                      className="absolute inset-0 z-10 rounded-[24px] lg:rounded-[30px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
                    />
                  </article>
                ))}
              </div>

              {/* Empty State */}
              {filteredTrendingRooms.length === 0 && (
                <div className="py-12 text-center">
                  <p
                    className={`${cormorant.className} text-2xl text-[var(--foreground)]`}
                  >
                    No stays found
                  </p>
                  <p className="mt-2 text-xs text-[var(--foreground)]/50">
                    Explore another destination.
                  </p>
                </div>
              )}

              {/* View All - phones only; larger screens show it beside the tabs */}
              <Link
                href="/rooms#room-collection"
                className="group mt-10 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--foreground)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] sm:hidden"
              >
                View all stays
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Editorial Destination Showcase */}
      <section className="editorial-showcase relative left-1/2 flex w-screen -translate-x-1/2 flex-col items-center overflow-hidden px-5 pt-8 lg:pt-10 text-[var(--foreground)]">
        {/* Brand Title - Always Visible */}
        <div className="relative z-20 mx-auto mb-8 w-full max-w-[1400px] px-5 text-center sm:mb-10 lg:mb-8">
          <h2
            className={`${cormorant.className} whitespace-nowrap text-[13vw] font-medium leading-[0.9] tracking-tight sm:text-[11vw] lg:text-[100px] xl:text-[115px]`}
          >
            {BRAND_NAME}
          </h2>
        </div>

        {/* Editorial Slide */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={`${BRAND_NAME} stories`}
          onMouseEnter={() => setIsSlideshowHeld(true)}
          onMouseLeave={() => setIsSlideshowHeld(false)}
          onFocus={() => setIsSlideshowHeld(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsSlideshowHeld(false);
            }
          }}
          className="relative lg:w-full pr-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] flex flex-col justify-center items-center gap-10 lg:grid lg:grid-cols-2 lg:gap-16"
        >
          {/* Left Content */}
          <div
            key={`content-${activeSlide}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeSlide + 1} of ${SLIDE_COUNT}`}
            aria-live={isSlideshowHeld ? "polite" : "off"}
            className="editorial-slide-content order-2 flex flex-col w-fit items-start lg:order-1"
          >
            {/* Heading */}
            <h2 className={`${sectionHeadingBaseClass} max-w-[550px]`}>
              {currentSlide.title}
              <span className="block italic text-[var(--primary)]">
                {currentSlide.highlight}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[440px] text-sm leading-7 text-[var(--foreground)]/65 sm:text-base sm:leading-7">
              {currentSlide.description}
            </p>

            {/* Explore Button */}
            <Link
              href="/rooms#room-collection"
              className="group mt-7 inline-flex items-center gap-6 border-b border-[var(--primary)]/60 pb-2 text-[var(--foreground)]"
            >
              <span className="text-[10px] font-medium tracking-[0.22em] sm:text-[11px]">
                DISCOVER OUR COLLECTION
              </span>

              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary)]/60 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                <ArrowUpRight
                  size={19}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </span>
            </Link>
          </div>

          {/* Right Image - Premium Stacked Card Deck */}
          <div className="order-1 flex w-full justify-center lg:order-2 lg:justify-end">
            <div className="relative w-full max-w-[560px]">
              {/* Decorative Backplate - Outer Arch */}
              <div
                className="absolute -right-5 -top-5 h-[95%] w-[95%] rounded-t-[280px] border border-[var(--primary)]/30 sm:-right-7 sm:-top-5"
                style={{
                  background: "var(--editorial-background)",
                  transform: "rotate(11deg)",
                }}
              />

              {/* Card Deck */}
              <div className="editorial-card-deck relative z-10 h-[360px] w-full sm:h-[440px] lg:h-[600px]">
                {editorialShowcaseData.slides.map((slide, index) => {
                  const position =
                    (index -
                      activeSlide +
                      editorialShowcaseData.slides.length) %
                    editorialShowcaseData.slides.length;

                  const isActive = position === 0;

                  const cardTransforms = [
                    "translate3d(0px, 0px, 0) rotate(0deg) scale(1)",
                    "translate3d(12px, -11px, 0) rotate(2deg) scale(0.985)",
                    "translate3d(23px, -21px, 0) rotate(3.8deg) scale(0.97)",
                    "translate3d(33px, -30px, 0) rotate(5.5deg) scale(0.955)",
                  ];

                  return (
                    <div
                      key={index}
                      onClick={() => !isActive && setActiveSlide(index)}
                      className={`editorial-stack-card absolute inset-0 overflow-hidden rounded-t-[280px] rounded-b-sm border ${
                        isActive
                          ? "z-10 border-white/40 shadow-[0_28px_65px_-20px_rgba(35,25,18,0.42)]"
                          : "border-white/30 shadow-[0_12px_30px_-15px_rgba(35,25,18,0.3)]"
                      } ${isActive ? "cursor-default" : "cursor-pointer"}`}
                      style={{
                        zIndex: editorialShowcaseData.slides.length - position,
                        transform: cardTransforms[position],
                        filter: isActive ? "brightness(1)" : "brightness(0.82)",
                      }}
                    >
                      {/* Hotel Image */}
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        draggable="false"
                        className={`h-full w-full object-cover ${
                          isActive ? "editorial-active-image" : ""
                        }`}
                      />

                      {/* Only Front Card Gets Overlay Details */}
                      {isActive && (
                        <>
                          {/* Cinematic Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/75" />

                          {/* Bottom Editorial Caption */}
                          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                            <div className="flex items-end justify-between gap-3">
                              <p
                                className={`${cormorant.className} max-w-[340px] text-3xl leading-[1.08] text-white sm:text-4xl`}
                              >
                                {slide.caption}
                              </p>
                            </div>

                            <div className="mt-5 h-px w-full bg-white/30" />

                            <p className="mt-3 text-[9px] tracking-[0.23em] text-white/65">
                              {editorialShowcaseData.captionLabel}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative flex w-full justify-center overflow-hidden bg-[var(--background)] px-5 py-12 text-[var(--foreground)] transition-colors duration-500 sm:py-24 lg:pb-18 lg:pt-28">
        <div className="@container w-full max-w-[750px]">
          {/* Main Heading */}
          {/* Two set lines everywhere; on phones the size tracks the
              container width so the longer first line always fits */}
          <h2
            className={`${sectionHeadingClass} max-w-[700px] max-sm:text-[min(2.25rem,calc(100cqw/9.9))]`}
          >
            <span className="block">{homeNewsletterData.title}</span>
            <span className="block">
              {homeNewsletterData.highlightedTitle}
            </span>
          </h2>

          {/* Newsletter Form / Success Message */}
          <div className="mt-8 sm:mt-16">
            {!isSubscribed ? (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();

                  const trimmedEmail = email.trim();

                  if (!trimmedEmail) {
                    setNewsletterError("Please enter your email address.");
                    return;
                  }

                  if (!EMAIL_PATTERN.test(trimmedEmail)) {
                    setNewsletterError(
                      "Please enter a valid email address, e.g. name@example.com.",
                    );
                    return;
                  }

                  // Connect newsletter API here before confirming subscription.
                  setNewsletterError("");
                  setIsSubscribed(true);
                  setEmail("");
                }}
                className="flex w-full max-w-[650px] flex-col gap-3 sm:flex-row sm:gap-0"
              >
                {/* Email Input */}
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  aria-label="Email address"
                  aria-invalid={Boolean(newsletterError)}
                  aria-describedby={
                    newsletterError ? "newsletter-error" : undefined
                  }
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setNewsletterError("");
                  }}
                  placeholder="Enter Email Address"
                  className={`h-12 w-full min-w-0 border bg-[var(--surface)] px-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--foreground)]/40 sm:h-[58px] sm:w-auto sm:flex-1 ${
                    newsletterError
                      ? "border-red-500 focus:border-red-500"
                      : "border-[var(--border)] focus:border-[var(--primary)]"
                  }`}
                />

                {/* Subscribe Button */}
                <button
                  type="submit"
                  className="group flex h-12 shrink-0 items-center justify-center gap-3 border border-[var(--primary)] bg-[var(--primary)] px-6 text-sm font-medium text-[var(--on-primary)] transition-all duration-300 hover:brightness-110 sm:h-[58px]"
                >
                  Subscribe
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </form>
            ) : null}

            {!isSubscribed && newsletterError && (
              <p
                id="newsletter-error"
                role="alert"
                className="mt-2 text-xs text-red-500 max-sm:text-center"
              >
                {newsletterError}
              </p>
            )}

            {isSubscribed && (
              /* Success Message */
              <div
                role="status"
                aria-live="polite"
                className="flex max-w-[650px] items-center gap-4 border border-[var(--primary)]/25 bg-[var(--surface)] px-6 py-5 animate-in fade-in duration-500"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10">
                  <Check size={21} className="text-[var(--primary)]" />
                </div>

                <div>
                  <h3 className={`${cormorant.className} text-2xl font-medium`}>
                    Thank you for subscribing!
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[var(--foreground)]/55">
                    You will receive updates about our latest stays and offers.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Privacy Note */}
          {!isSubscribed && (
            <p className="mt-3 text-center text-xs leading-5 tracking-wide text-[var(--foreground)]/45 sm:mt-1 sm:text-left">
              {homeNewsletterData.description}
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
