"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  MapPin,
  ShoppingBag,
  Trash2,
  Users,
} from "lucide-react";
import { formatCurrency } from "../components/Currency";
import { getRoomInventory, getRoomsLeft } from "@/app/utils/roomAvailability";
import { getCurrentUser } from "@/app/utils/auth";
import { readCart, saveCart } from "@/app/utils/cart";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type CartItem = {
  id: string;
  roomId: number | string;
  roomName: string;
  image: string;
  location: string;
  pricePerNight: number;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guests: number;
  rooms: number;
  nights: number;
  totalPrice: number;
};

type GuestDetails = {
  name: string;
  email: string;
  phone: string;
};

type GuestDetailErrors = Partial<Record<keyof GuestDetails, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits with optional +, spaces, dashes, dots or brackets
const PHONE_PATTERN = /^\+?[\d\s\-().]+$/;

const validateGuestDetails = (details: GuestDetails): GuestDetailErrors => {
  const errors: GuestDetailErrors = {};
  const name = details.name.trim();
  const email = details.email.trim();
  const phone = details.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (
    !PHONE_PATTERN.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
};

const guestFields: {
  key: keyof GuestDetails;
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
}[] = [
  {
    key: "name",
    label: "Full name",
    type: "text",
    autoComplete: "name",
    placeholder: "Enter your full name",
  },
  {
    key: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
  },
  {
    key: "phone",
    label: "Phone number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "+91 98765 43210",
  },
];

const formatDate = (date: string) => {
  if (!date) return "";

  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getLocalToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate(),
  ).padStart(2, "0")}`;
};

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

// Opens the room page with this stay filled in, so it can be changed there
const getEditStayHref = (item: CartItem) =>
  `/rooms/${item.roomId}?${new URLSearchParams({
    checkIn: item.checkIn,
    checkOut: item.checkOut,
    adults: String(item.adults),
    children: String(item.children),
    rooms: String(item.rooms),
  }).toString()}`;

// Why a stay can't be booked as it is, or "" when it can
const getStayIssue = (item: CartItem, cartItems: CartItem[], today: string) => {
  if (getRoomInventory(item.roomId) === 0) {
    return "This room is no longer offered. Please remove it.";
  }

  if (item.checkIn < today) {
    return "These dates have passed. Edit the stay or remove it.";
  }

  // Other stays of the same room in this cart share its rooms
  const otherStays = cartItems.filter(
    (other) => other.id !== item.id && String(other.roomId) === String(item.roomId),
  );
  const roomsLeft = getRoomsLeft(
    item.roomId,
    item.checkIn,
    item.checkOut,
    otherStays,
  );

  if (roomsLeft === 0) {
    return "This room is now fully booked for these dates. Edit the stay or remove it.";
  }

  if (item.rooms > roomsLeft) {
    return `Only ${plural(roomsLeft, "room", "rooms")} of this type ${
      roomsLeft === 1 ? "is" : "are"
    } left for these dates. Edit the stay or remove it.`;
  }

  return "";
};

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [submittedStayCount, setSubmittedStayCount] = useState(0);
  const [bookingError, setBookingError] = useState("");
  const [guestDetails, setGuestDetails] = useState<GuestDetails>({
    name: "",
    email: "",
    phone: "",
  });
  const [guestErrors, setGuestErrors] = useState<GuestDetailErrors>({});
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [today, setToday] = useState("");

  // Re-checked on every render, so a stay booked in another tab shows up here
  const stayIssues = useMemo(
    () =>
      Object.fromEntries(
        cartItems.map((item) => [
          item.id,
          today ? getStayIssue(item, cartItems, today) : "",
        ]),
      ),
    [cartItems, today],
  );
  const hasStayIssues = Object.values(stayIssues).some(Boolean);

  const handleGuestChange = (field: keyof GuestDetails, value: string) => {
    setGuestDetails((current) => ({ ...current, [field]: value }));

    // Clear the field's error as soon as the guest edits it
    if (guestErrors[field]) {
      setGuestErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleBookRooms = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cartItems.length === 0) return;

    // Check availability again right before booking
    const currentToday = getLocalToday();
    const hasIssueNow = cartItems.some((item) =>
      getStayIssue(item, cartItems, currentToday),
    );

    if (hasIssueNow) {
      setToday(currentToday);
      setBookingError(
        "Some stays need attention before booking. Please edit or remove them.",
      );
      return;
    }

    // The hotel needs a way to reply, so contact details are required
    const errors = validateGuestDetails(guestDetails);

    if (Object.keys(errors).length > 0) {
      setGuestErrors(errors);
      setBookingError("");

      const firstInvalid = guestFields.find((field) => errors[field.key]);
      if (firstInvalid) {
        document.getElementById(`guest-${firstInvalid.key}`)?.focus();
      }
      return;
    }

    const guest = {
      name: guestDetails.name.trim(),
      email: guestDetails.email.trim(),
      phone: guestDetails.phone.trim(),
    };

    try {
      const savedRequests = localStorage.getItem("hotelBookingRequests");
      const existingRequests = savedRequests ? JSON.parse(savedRequests) : [];

      if (!Array.isArray(existingRequests)) {
        throw new Error("Invalid booking request data");
      }

      const bookingRequest = {
        id: `BOOKING-${Date.now()}`,
        userEmail: getCurrentUser()?.email ?? "",
        guest,
        items: cartItems,
        subtotal,
        totalRooms: cartItems.reduce(
          (sum, item) => sum + Number(item.rooms || 0),
          0,
        ),
        submittedAt: new Date().toISOString(),
        status: "Pending",
      };

      localStorage.setItem(
        "hotelBookingRequests",
        JSON.stringify([...existingRequests, bookingRequest]),
      );

      setSubmittedStayCount(cartItems.length);
      setSubmittedEmail(guest.email);
      saveCart([]);
      setCartItems([]);

      setBookingError("");
      setBookingSubmitted(true);
    } catch {
      setBookingError(
        "Unable to submit your booking request. Please try again.",
      );
    }
  };

  useEffect(() => {
    const loadCart = () => {
      try {
        const parsedCart = readCart<CartItem>();

        // Stays saved before multi-room booking have no room count: that was 1
        setCartItems(
          Array.isArray(parsedCart)
            ? parsedCart.map((item: CartItem) => ({
                ...item,
                rooms: Number(item.rooms) || 1,
              }))
            : [],
        );
        setToday(getLocalToday());
      } catch {
        setCartItems([]);
      } finally {
        setCartLoaded(true);
      }
    };

    loadCart();

    // Start the contact form with the account's name and email
    const user = getCurrentUser();
    if (user) {
      setGuestDetails((current) => ({
        ...current,
        name: current.name || user.name,
        email: current.email || user.email,
      }));
    }

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const updateCart = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    saveCart(updatedCart);
  };

  const removeItem = (id: string) => {
    updateCart(cartItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    updateCart([]);
  };

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.totalPrice || 0),
        0,
      ),
    [cartItems],
  );

  if (!cartLoaded) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">Loading your cart...</p>
      </main>
    );
  }

  if (bookingSubmitted) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center px-5">
        <section className="w-full max-w-xl py-16 text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
            <ShoppingBag
              size={28}
              strokeWidth={1.3}
              className="text-[var(--primary)]"
            />
          </div>

          <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[var(--primary)]">
            Booking request submitted
          </p>

          <h1
            className={`${cormorant.className} text-5xl leading-tight sm:text-6xl`}
          >
            Your stay is one step closer.
          </h1>

          <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[var(--muted)]">
            Thank you for choosing us. Your booking request for{" "}
            {submittedStayCount} selected{" "}
            {submittedStayCount === 1 ? "stay" : "stays"} has been submitted
            successfully. Our team will confirm availability and pricing at{" "}
            <span className="text-[var(--foreground)]">{submittedEmail}</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/bookings"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
            >
              View my bookings
              <ArrowUpRight size={15} />
            </Link>

            <Link
              href="/rooms"
              className="inline-flex items-center gap-3 rounded-full border border-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
            >
              Explore more rooms
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* PAGE INTRO */}
      <section className="pt-12 pb-10 lg:pt-16 lg:pb-14">
        <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[var(--primary)]">
          Your selected stays
        </p>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1
              className={`${cormorant.className} text-6xl font-medium leading-none sm:text-7xl lg:text-8xl`}
            >
              Your Cart<span className="text-[var(--primary)]">.</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
            <ShoppingBag
              size={17}
              className="text-[var(--primary)]"
              strokeWidth={1.4}
            />
            {cartItems.length}{" "}
            {cartItems.length === 1 ? "selected stay" : "selected stays"}
          </div>
        </div>
      </section>

      {cartItems.length === 0 ? (
        /* EMPTY CART */
        <section className="flex min-h-[420px] flex-col items-center justify-center border-y border-[var(--border)] px-5 text-center">
          <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
            <ShoppingBag
              size={28}
              strokeWidth={1.2}
              className="text-[var(--primary)]"
            />
          </div>

          <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-[var(--primary)]">
            Nothing selected yet
          </p>

          <h2 className={`${cormorant.className} text-4xl sm:text-5xl`}>
            Your next escape awaits.
          </h2>

          <p className="mt-4 max-w-[380px] text-xs leading-7 text-[var(--muted)]">
            Explore our collection of rooms and add your preferred stay to your
            cart.
          </p>

          <Link
            href="/rooms"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
          >
            Explore rooms
            <ArrowUpRight size={15} />
          </Link>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-[1fr_370px] lg:gap-14">
          {/* CART ITEMS */}
          <div>
            <div className="mb-7 flex items-center justify-between border-b border-[var(--border)] pb-5">
              <h2 className={`${cormorant.className} text-3xl`}>
                Selected rooms
              </h2>

              <button
                type="button"
                onClick={clearCart}
                className="text-[9px] uppercase tracking-[0.15em] text-[var(--muted)]"
              >
                Clear cart
              </button>
            </div>

            <div className="space-y-7">
              {[...cartItems].reverse().map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-5 border-b border-[var(--border)] pb-7 sm:grid-cols-[190px_1fr] sm:gap-7"
                >
                  {/* ROOM IMAGE */}
                  <Link
                    href={getEditStayHref(item)}
                    className="group relative block h-[220px] overflow-hidden rounded-[20px] bg-[var(--surface)] sm:h-[190px]"
                  >
                    <img
                      src={item.image}
                      alt={item.roomName}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>

                  {/* ROOM INFORMATION */}
                  <div className="flex min-w-0 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-[var(--primary)]">
                            Selected accommodation
                          </p>

                          <Link
                            href={getEditStayHref(item)}
                            className={`${cormorant.className} block text-3xl leading-tight transition-colors hover:text-[var(--primary)] sm:text-4xl`}
                          >
                            {item.roomName}
                          </Link>

                          <p className="mt-2 flex items-center gap-2 text-[10px] text-[var(--muted)]">
                            <MapPin size={12} />
                            {item.location}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.roomName} from cart`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* BOOKING DETAILS */}
                      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
                        <div className="flex items-start gap-3">
                          <CalendarDays
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--primary)]"
                          />
                          <div>
                            <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
                              Check in
                            </p>
                            <p className="mt-1 text-xs">
                              {formatDate(item.checkIn)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CalendarDays
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--primary)]"
                          />
                          <div>
                            <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
                              Check out
                            </p>
                            <p className="mt-1 text-xs">
                              {formatDate(item.checkOut)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Users
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--primary)]"
                          />
                          <div>
                            <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
                              Guests
                            </p>
                            <p className="mt-1 text-xs">
                              {plural(item.adults, "adult", "adults")}
                              {item.children > 0
                                ? `, ${plural(item.children, "child", "children")}`
                                : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <BedDouble
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--primary)]"
                          />
                          <div>
                            <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
                              Rooms and nights
                            </p>
                            <p className="mt-1 text-xs">
                              {item.rooms} {item.rooms === 1 ? "room" : "rooms"}
                              {" · "}
                              {item.nights}{" "}
                              {item.nights === 1 ? "night" : "nights"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ITEM PRICE */}
                    <div className="mt-6 flex items-end justify-between border-t border-[var(--border)] pt-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
                          {formatCurrency(item.pricePerNight)} per room / night
                        </p>

                        <p className="mt-1 text-[9px] text-[var(--muted)]">
                          {plural(item.rooms, "room", "rooms")} ×{" "}
                          {plural(item.nights, "night", "nights")}
                        </p>
                      </div>

                      <p className={`${cormorant.className} text-3xl`}>
                        {formatCurrency(item.totalPrice)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {stayIssues[item.id] ? (
                        <p
                          role="alert"
                          className="text-[10px] leading-[1.7] text-red-500"
                        >
                          {stayIssues[item.id]}
                        </p>
                      ) : (
                        <span />
                      )}

                      <Link
                        href={getEditStayHref(item)}
                        className="text-[9px] uppercase tracking-[0.15em] text-[var(--primary)] underline-offset-4 hover:underline"
                      >
                        Edit stay
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <Link
              href="/rooms"
              className="mt-8 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
            >
              <ArrowLeft size={14} />
              Continue exploring rooms
            </Link>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="lg:sticky lg:top-10 lg:self-start">
            <div className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
              <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[var(--primary)]">
                Your selection
              </p>

              <h2 className={`${cormorant.className} text-4xl`}>
                Cart summary
              </h2>

              <div className="mt-8 space-y-5 border-y border-[var(--border)] py-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--muted)]">Selected stays</span>
                  <span>{cartItems.length}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--muted)]">Total rooms</span>
                  <span>
                    {cartItems.reduce((sum, item) => sum + item.rooms, 0)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--muted)]">
                    Estimated subtotal
                  </span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
              </div>

              <div className="mt-7 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Estimated total
                  </p>
                  <p className="mt-2 text-[9px] text-[var(--muted)]">
                    Before applicable taxes
                  </p>
                </div>

                <p className={`${cormorant.className} text-4xl`}>
                  {formatCurrency(subtotal)}
                </p>
              </div>

              <p className="mt-6 text-[10px] leading-[1.8] text-[var(--muted)]">
                Your selections are saved in this browser. Final availability
                and pricing will be confirmed by our team.
              </p>

              {/* GUEST CONTACT DETAILS */}
              <form onSubmit={handleBookRooms} noValidate className="mt-7">
                <fieldset className="border-t border-[var(--border)] pt-6">
                  <legend className="sr-only">Your contact details</legend>

                  <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-[var(--primary)]">
                    Your details
                  </p>
                  <p className="mb-5 text-[10px] leading-[1.8] text-[var(--muted)]">
                    We will use these to confirm your booking.
                  </p>

                  <div className="space-y-4">
                    {guestFields.map((field) => {
                      const error = guestErrors[field.key];
                      const inputId = `guest-${field.key}`;

                      return (
                        <div key={field.key}>
                          <label
                            htmlFor={inputId}
                            className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]/60"
                          >
                            {field.label}{" "}
                            <span className="text-[var(--primary)]">*</span>
                          </label>

                          <input
                            id={inputId}
                            name={field.key}
                            type={field.type}
                            autoComplete={field.autoComplete}
                            required
                            value={guestDetails[field.key]}
                            onChange={(e) =>
                              handleGuestChange(field.key, e.target.value)
                            }
                            placeholder={field.placeholder}
                            aria-invalid={!!error}
                            aria-describedby={
                              error ? `${inputId}-error` : undefined
                            }
                            className={`h-12 w-full rounded-xl border bg-[var(--background)]/60 px-4 text-xs text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--foreground)]/35 focus:border-[var(--primary)] ${
                              error
                                ? "border-red-500"
                                : "border-[var(--border)] hover:border-[var(--foreground)]/25"
                            }`}
                          />

                          {error && (
                            <p
                              id={`${inputId}-error`}
                              className="mt-1.5 text-[10px] text-red-500"
                            >
                              {error}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="group mt-7 flex w-full items-center justify-between rounded-full bg-[var(--foreground)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-85"
                >
                  <span>Book rooms</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                    <ArrowUpRight size={16} />
                  </span>
                </button>

                {(bookingError || hasStayIssues) && (
                  <p
                    role="alert"
                    className="mt-3 text-center text-xs text-red-500"
                  >
                    {bookingError ||
                      "Some stays need attention before booking. Please edit or remove them."}
                  </p>
                )}
              </form>
            </div>
          </aside>
        </section>
      )}
    </main>
  );
};

export default CartPage;
