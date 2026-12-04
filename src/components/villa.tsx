"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  CalendarDays,
  Camera,
  CarFront,
  Check,
  ChevronDown,
  Coffee,
  CookingPot,
  Expand,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  PawPrint,
  ShieldCheck,
  Snowflake,
  Sun,
  Tv,
  Users,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import { enquirySchema, MAX_GUESTS } from "@/lib/enquiry";

const guestOptions = Array.from({ length: MAX_GUESTS }, (_, index) => index + 1);

const photos = [
  {
    id: 4,
    caption: "Open skies and sweeping greenery from the terrace",
    category: "The views",
  },
  {
    id: 3,
    caption: "Skymirror Home, nestled among the palms",
    category: "The villa",
  },
  {
    id: 6,
    caption: "A peaceful bedroom for unhurried mornings",
    category: "Interiors",
  },
  {
    id: 2,
    caption: "A bright dining and living space to share",
    category: "Interiors",
  },
  {
    id: 7,
    caption: "Your own kitchen, ready for a slow breakfast",
    category: "Interiors",
  },
  {
    id: 9,
    caption: "A ground-floor bathroom with a walk-in shower",
    category: "Interiors",
  },
  { id: 10, caption: "A closer look at the bedroom", category: "Interiors" },
  {
    id: 5,
    caption: "Comfortable seating on the completed ground floor",
    category: "Interiors",
  },
  {
    id: 8,
    caption: "The garden and hillside around the property",
    category: "The villa",
  },
  {
    id: 11,
    caption: "Bedroom details and free space to settle in",
    category: "Interiors",
  },
  {
    id: 1,
    caption: "A collection of moments from Skymirror Home",
    category: "The villa",
  },
];

const amenities = [
  { icon: BedDouble, name: "2 bedrooms", detail: "Space to settle in" },
  { icon: Bath, name: "2 bathrooms", detail: "With hot water" },
  {
    icon: Snowflake,
    name: "Air conditioning",
    detail: "Cool, comfortable nights",
  },
  { icon: Wifi, name: "Wi-Fi", detail: "Stay connected" },
  {
    icon: CookingPot,
    name: "Your own kitchen",
    detail: "Cook at your own pace",
  },
  { icon: Tv, name: "75-inch TV", detail: "For a laid-back evening" },
  { icon: CarFront, name: "Private parking", detail: "Arrive with ease" },
  { icon: PawPrint, name: "Pets welcome", detail: "Bring your companion" },
];

export default function Villa({
  today,
  year,
  whatsapp,
  mapUrl,
}: {
  today: string;
  year: number;
  whatsapp: string | null;
  mapUrl: string | null;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [filter, setFilter] = useState("All photos");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ success: false, message: "" });
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const bookingDialog = useRef<HTMLDialogElement>(null);
  const galleryDialog = useRef<HTMLDialogElement>(null);
  const filtered = photos.filter(
    (photo) => filter === "All photos" || photo.category === filter,
  );
  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        [
          "Hello! I'd like to enquire about staying at Skymirror Home, Unawatuna.",
          checkIn && checkOut ? `Dates: ${checkIn} to ${checkOut}` : "",
          `Guests: ${guests}`,
        ]
          .filter(Boolean)
          .join("\n"),
      )}`
    : null;

  useEffect(() => {
    if (bookingOpen) bookingDialog.current?.showModal();
    else bookingDialog.current?.close();
  }, [bookingOpen]);

  useEffect(() => {
    if (lightbox !== null) galleryDialog.current?.showModal();
    else galleryDialog.current?.close();
  }, [lightbox]);

  useEffect(() => {
    if (!bookingOpen && lightbox === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setBookingOpen(false);
        setLightbox(null);
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [bookingOpen, lightbox]);

  function openBooking() {
    setStatus({ success: false, message: "" });
    setBookingOpen(true);
    setMenuOpen(false);
  }

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = enquirySchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      checkIn,
      checkOut,
      guests: Number(guests),
      message: form.get("message"),
      website: form.get("website"),
    });
    if (!parsed.success) {
      setStatus({ success: false, message: parsed.error.issues[0].message });
      return;
    }
    setSending(true);
    setStatus({ success: false, message: "" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      setStatus({ success: response.ok, message: result.message });
    } catch {
      setStatus({
        success: false,
        message:
          "We couldn't send your enquiry. Please check your connection and try again.",
      });
    } finally {
      setSending(false);
    }
  }

  const faqs = [
    [
      "Is the entire villa finished?",
      "The ground floor is fully completed and contains the guest accommodation. Skymirror is a five-storey property; the upper floors remain unfinished. Please speak to the host about access to open spaces and follow all safety guidance, especially with children and pets.",
    ],
    [
      "How close are the beaches and Galle Fort?",
      "Unawatuna Beach is approximately 2.3 km away, Jungle Beach is 3 km away, and Galle Fort is 5 km away. As the villa sits on a hilltop, arrange suitable transport with your host before arrival.",
    ],
    [
      "Can we bring our pets?",
      "Yes, pets are welcome. Tell us about your pet in your enquiry so the host can help prepare for your stay.",
    ],
    [
      "What are the rates and check-in times?",
      "Rates are on request and depend on your dates and group size. Check-in and check-out times are flexible and arranged directly with your host.",
    ],
    [
      "How many guests can stay?",
      `Skymirror Home welcomes groups of up to ${MAX_GUESTS} guests. Tell us about your group in your enquiry so the host can confirm sleeping arrangements.`,
    ],
    [
      "How does booking work?",
      "Choose your preferred dates and send an enquiry. Your host will reply with availability, the total rate, house rules, and payment and cancellation terms. An enquiry is not a confirmed reservation.",
    ],
    [
      "Are there security cameras?",
      "CCTV operates 24/7 in designated areas of the property. Ask the host for exact camera locations before confirming your stay.",
    ],
  ];

  return (
    <>
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          aria-label="Skymirror Home, back to top"
        >
          <Mountain strokeWidth={1.3} />
          <span>
            SKYMIRROR<span className="brand-small">HOME · UNAWATUNA</span>
          </span>
        </a>
        <nav
          className={menuOpen ? "navigation open" : "navigation"}
          aria-label="Main navigation"
        >
          {[
            ["The villa", "villa"],
            ["The gallery", "gallery"],
            ["Explore nearby", "explore"],
            ["Good to know", "details"],
          ].map(([label, target]) => (
            <a
              key={target}
              href={`#${target}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button className="button header-book" onClick={openBooking}>
          Plan your stay <ArrowUpRight size={16} />
        </button>
        <button
          className="icon-button mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section className="hero" id="home">
          <Image
            src="/images/villa-4.jpg"
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="hero-image"
            alt="The Skymirror Home terrace overlooking tropical treetops and the distant horizon in Unawatuna"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow hero-location">
              <span className="small-line" /> UNAWATUNA, SRI LANKA
            </div>
            <h1>
              Skymirror Home
              <span>
                A little closer
                <br />
                to the sky.
              </span>
            </h1>
            <p>
              A private hilltop hideaway. Endless green views.
              <br className="desktop-break" /> And all the time in the world to
              simply be.
            </p>
            <a className="hero-link" href="#villa">
              Discover your escape <ArrowDown size={17} />
            </a>
          </div>
          <button className="hero-gallery" onClick={() => setLightbox(0)}>
            <Camera size={17} /> A glimpse of Skymirror{" "}
            <ArrowUpRight size={16} />
          </button>
          <div className="hero-caption">
            <span>ABOVE THE EVERYDAY</span>
            <span>HILLTOP LIVING · SOUTHERN SRI LANKA</span>
          </div>
        </section>
        <section className="booking-strip" aria-label="Choose your stay dates">
          <div className="booking-intro">
            <span className="eyebrow">YOUR HILLTOP MOMENT</span>
            <span>Make room for a little escape.</span>
          </div>
          <label className="date-field">
            <span>
              <CalendarDays size={14} /> CHECK IN
            </span>
            <input
              aria-label="Check in"
              type="date"
              min={today}
              value={checkIn}
              onChange={(event) => {
                setCheckIn(event.target.value);
                if (checkOut <= event.target.value) setCheckOut("");
              }}
            />
          </label>
          <label className="date-field">
            <span>
              <CalendarDays size={14} /> CHECK OUT
            </span>
            <input
              aria-label="Check out"
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
            />
          </label>
          <label className="guest-field">
            <span>
              <Users size={14} /> GUESTS
            </span>
            <select
              aria-label="Number of guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              {guestOptions.map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
          <button className="button" onClick={openBooking}>
            Enquire about your stay <ArrowUpRight size={17} />
          </button>
        </section>
        <div className="quick-facts">
          <span>
            <Mountain size={18} /> 360° hilltop views
          </span>
          <span>
            <BedDouble size={18} /> 2 beautiful bedrooms
          </span>
          <span>
            <Waves size={18} /> 2.3 km to the beach
          </span>
          <span>
            <PawPrint size={18} /> Pet-friendly stays
          </span>
        </div>
        <section id="villa" className="section villa-section">
          <div className="villa-story">
            <span className="eyebrow">
              <span className="tiny-dot" /> A DIFFERENT POINT OF VIEW
            </span>
            <h2>
              A world away.
              <br />
              Yet close to <em>everything.</em>
            </h2>
            <p>
              Up above the bustle of Unawatuna, there&apos;s a quieter kind of
              Sri Lanka. A place where the treetops meet the horizon and the
              days move a little slower.
            </p>
            <p>
              Welcome to Skymirror Home. Set on a mountain top with sweeping
              360-degree views of Galle and its lush surroundings, our private
              villa is a home for unhurried mornings, shared meals, and moments
              that stay with you.
            </p>
            <a className="text-link" href="#amenities">
              A closer look at your stay <ArrowUpRight size={17} />
            </a>
            <div className="story-note">
              <Sun size={28} strokeWidth={1.2} />
              <span>
                Fresh air. Wide-open skies.
                <br />
                <strong>Your own little corner of the island.</strong>
              </span>
            </div>
          </div>
          <div className="villa-visual">
            <div className="villa-main-photo">
              <Image
                src="/images/villa-3.jpg"
                fill
                sizes="(max-width: 760px) 90vw, 45vw"
                alt="The white five-storey Skymirror villa framed by palm trees"
              />
            </div>
            <div className="view-seal">
              <Mountain size={26} strokeWidth={1.2} />
              <strong>360°</strong>
              <span>A NEW PERSPECTIVE</span>
            </div>
            <div className="villa-detail-photo">
              <Image
                src="/images/villa-6.jpg"
                fill
                sizes="250px"
                alt="A double bed in a bright ground-floor bedroom"
              />
            </div>
            <span className="photo-footnote">
              A place to pause. A view to remember.
            </span>
          </div>
        </section>
        <section id="amenities" className="amenities-section">
          <div className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">SETTLE IN, SLOW DOWN</span>
                <h2>
                  All the comforts.
                  <br />
                  <em>None of the hurry.</em>
                </h2>
              </div>
              <p>
                A thoughtfully equipped ground-floor home,
                <br className="desktop-break" /> with the freedom to make it
                your own.
              </p>
            </div>
            <div className="amenities-grid">
              {amenities.map(({ icon: Icon, name, detail }) => (
                <div className="amenity" key={name}>
                  <Icon size={27} strokeWidth={1.25} />
                  <div>
                    <h3>{name}</h3>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="honest-note">
              <ShieldCheck size={21} />
              <p>
                <strong>A note about our home.</strong> Your stay is on the
                fully completed ground floor. The upper floors of our
                five-storey villa are unfinished yet. CCTV operates 24/7 in
                designated areas.{" "}
                <a href="#details">
                  More to know <ArrowUpRight size={13} />
                </a>
              </p>
            </div>
          </div>
        </section>
        <section id="gallery" className="section gallery-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PICTURE YOURSELF HERE</span>
              <h2>
                A home with <em>a view.</em>
              </h2>
            </div>
            <p>Little glimpses of your next getaway.</p>
          </div>
          <div className="gallery-tabs" aria-label="Filter photographs">
            {["All photos", "The villa", "Interiors", "The views"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  aria-pressed={filter === tab}
                  className={filter === tab ? "active" : ""}
                >
                  {tab}
                  {tab === "All photos" && <span>11</span>}
                </button>
              ),
            )}
          </div>
          <div
            className={`photo-grid${filtered.length < 5 ? " filtered-grid" : ""}`}
          >
            {filtered.slice(0, 5).map((photo, index) => (
              <button
                className={`photo-tile tile-${index}`}
                key={photo.id}
                onClick={() =>
                  setLightbox(photos.findIndex((item) => item.id === photo.id))
                }
                aria-label={`View photo ${photo.id}: ${photo.caption}`}
              >
                <Image
                  src={`/images/villa-${photo.id}.jpg`}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 760px) 95vw, 48vw"
                      : "(max-width: 760px) 45vw, 25vw"
                  }
                  alt={photo.caption}
                />
                <span className="photo-expand">
                  <Expand size={17} />
                </span>
                {index === 0 && (
                  <span className="tile-caption">{photo.caption}</span>
                )}
              </button>
            ))}
          </div>
          <div className="gallery-bottom">
            <span>
              <Camera size={15} /> Real moments. Our own photographs.
            </span>
            <button className="text-link" onClick={() => setLightbox(0)}>
              Explore all 11 photos <ArrowUpRight size={17} />
            </button>
          </div>
        </section>
        <section className="view-banner">
          <Image
            src="/images/villa-4.jpg"
            alt="Green hilltop surroundings viewed from the Skymirror Home terrace"
            fill
            sizes="100vw"
          />
          <div className="view-banner-shade" />
          <div>
            <span className="eyebrow">
              A CHANGE OF SCENERY. A CHANGE OF PACE.
            </span>
            <h2>
              Some places ask you to do more.
              <br />
              <em>This one lets you just be.</em>
            </h2>
            <button className="button light-button" onClick={openBooking}>
              Find your quiet moment <ArrowUpRight size={17} />
            </button>
          </div>
        </section>
        <section id="explore" className="section explore-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A LITTLE ADVENTURE, CLOSE BY</span>
              <h2>
                Above it all.
                <br />
                <em>Within reach of everything.</em>
              </h2>
            </div>
            <p>
              Beach days, hidden coves, and storied streets.
              <br className="desktop-break" /> The best of the south coast is
              just down the hill.
            </p>
          </div>
          <div className="attraction-grid">
            {[
              {
                name: "Unawatuna Beach",
                distance: "2.3 KM AWAY",
                label: "Salt in the air, sand underfoot.",
                icon: Waves,
                query: "Unawatuna Beach Sri Lanka",
                number: "01",
              },
              {
                name: "Jungle Beach",
                distance: "3 KM AWAY",
                label: "A little cove, a little adventure.",
                icon: Sun,
                query: "Jungle Beach Unawatuna",
                number: "02",
              },
              {
                name: "Galle Fort",
                distance: "5 KM AWAY",
                label: "Old-world streets. New discoveries.",
                icon: Coffee,
                query: "Galle Fort Sri Lanka",
                number: "03",
              },
            ].map(({ name, distance, label, icon: Icon, query, number }) => (
              <a
                key={name}
                className="attraction"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                target="_blank"
                rel="noreferrer"
              >
                <div className="attraction-top">
                  <Icon size={35} strokeWidth={1.1} />
                  <span>{number}</span>
                </div>
                <span className="eyebrow">{distance}</span>
                <h3>
                  {name}
                  <ArrowUpRight size={21} />
                </h3>
                <p>{label}</p>
              </a>
            ))}
          </div>
          <div className="location-note">
            <MapPin size={18} />
            <span>Hilltop living in Unawatuna, Galle, Sri Lanka</span>
            <a
              href={
                mapUrl ??
                "https://www.google.com/maps/search/?api=1&query=Unawatuna+Galle+Sri+Lanka"
              }
              target="_blank"
              rel="noreferrer"
            >
              {mapUrl ? "Get directions to the villa" : "Explore the area"}{" "}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
        <section id="details" className="details-section section">
          <div>
            <span className="eyebrow">BEFORE YOU ARRIVE</span>
            <h2>
              A few things
              <br />
              <em>worth knowing.</em>
            </h2>
            <p>
              Something else on your mind?
              <br />
              Leave a note with your enquiry.
            </p>
            <button className="text-link" onClick={openBooking}>
              Let&apos;s talk about your stay <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <div className="faq" key={question}>
                <button
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                  aria-expanded={activeFaq === index}
                  aria-controls={`faq-${index}`}
                >
                  {question}
                  <ChevronDown
                    size={18}
                    className={activeFaq === index ? "rotated" : ""}
                  />
                </button>
                <div id={`faq-${index}`} hidden={activeFaq !== index}>
                  <p>{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="closing-section">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS UP HERE</span>
          <h2>
            Come for the view.
            <br />
            <em>Stay for the feeling.</em>
          </h2>
          <button className="button" onClick={openBooking}>
            Plan your Skymirror stay <ArrowUpRight size={18} />
          </button>
          <span className="closing-note">
            <Heart size={13} /> A private home. A personal welcome.
          </span>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <a className="brand" href="#home">
            <Mountain strokeWidth={1.3} />
            <span>
              SKYMIRROR<span className="brand-small">HOME · UNAWATUNA</span>
            </span>
          </a>
          <p>
            A little closer to the sky.
            <br />A little closer to yourself.
          </p>
          <div>
            <span className="eyebrow">FIND YOUR WAY</span>
            <a href="#villa">The villa</a>
            <a href="#gallery">The gallery</a>
            <a href="#explore">Explore nearby</a>
          </div>
          <div>
            <span className="eyebrow">MAKE IT YOURS</span>
            <button onClick={openBooking}>
              Enquire about a stay <ArrowUpRight size={14} />
            </button>
            <span>Unawatuna, Galle</span>
            <span>Sri Lanka</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Skymirror Home. All rights reserved.</span>
          <span>Made for slow days &amp; beautiful stays.</span>
          <Link href="/privacy">Privacy</Link>
          <a href="#details">
            Stay information <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
      {whatsappLink && (
        <a
          className="whatsapp-float"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with the host on WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      )}
      <dialog
        ref={bookingDialog}
        aria-label="Enquire about your stay"
        className="booking-dialog"
        onCancel={() => setBookingOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setBookingOpen(false);
        }}
      >
        <div className="dialog-inner">
          <button
            className="icon-button dialog-close"
            aria-label="Close enquiry"
            onClick={() => setBookingOpen(false)}
          >
            <X />
          </button>
          <span className="eyebrow">YOUR HILLTOP ESCAPE</span>
          <h2>
            Let&apos;s plan <em>your stay.</em>
          </h2>
          <p className="dialog-description">
            Tell us a little about your trip. Rates are on request and
            check-in times are flexible; your host will reply with
            availability and a quote.
          </p>
          {status.success ? (
            <div className="success-message" role="status">
              <Check size={32} />
              <h3>Enquiry sent.</h3>
              <p>{status.message}</p>
              <p>
                Your reservation is only confirmed after you agree the details
                with your host.
              </p>
              <button className="button" onClick={() => setBookingOpen(false)}>
                Back to the villa <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={submitEnquiry}>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Check in
                  <input
                    type="date"
                    aria-label="Enquiry check in"
                    required
                    min={today}
                    value={checkIn}
                    onChange={(event) => {
                      setCheckIn(event.target.value);
                      if (checkOut <= event.target.value) setCheckOut("");
                    }}
                  />
                </label>
                <label>
                  Check out
                  <input
                    type="date"
                    aria-label="Enquiry check out"
                    required
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(event) => setCheckOut(event.target.value)}
                  />
                </label>
              </div>
              <label>
                Guests
                <select
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                >
                  {guestOptions.map((count) => (
                    <option value={count} key={count}>
                      {count} {count === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Anything we should know?{" "}
                <span className="optional">(optional)</span>
                <textarea
                  name="message"
                  rows={3}
                  maxLength={2000}
                  placeholder="Travelling with a pet, a special occasion, or a question..."
                />
              </label>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <p className="form-disclosure">
                Ground-floor accommodation only. Upper floors are unfinished;
                CCTV operates in designated areas. By sending, you agree to
                share these details with the host for this enquiry. See our{" "}
                <Link href="/privacy" target="_blank">
                  privacy notice
                </Link>
                .
              </p>
              {status.message && (
                <p role="alert" className="error-message">
                  {status.message}
                </p>
              )}
              <button
                disabled={sending}
                className="button submit-button"
                type="submit"
              >
                {sending ? "Sending your enquiry..." : "Send stay enquiry"}
                <ArrowUpRight size={17} />
              </button>
              <p className="form-note">
                No payment now. An enquiry is not a confirmed booking.
              </p>
              {whatsappLink && (
                <a
                  className="whatsapp-inline"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Prefer WhatsApp? Chat with your
                  host
                </a>
              )}
            </form>
          )}
        </div>
      </dialog>
      <dialog
        ref={galleryDialog}
        aria-label="Villa photo gallery"
        className="gallery-dialog"
        onCancel={() => setLightbox(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight")
            setLightbox(((lightbox ?? 0) + 1) % photos.length);
          if (event.key === "ArrowLeft")
            setLightbox(((lightbox ?? 0) + photos.length - 1) % photos.length);
        }}
      >
        <div className="lightbox-header">
          <span>SKYMIRROR / THE GALLERY</span>
          <button
            className="icon-button"
            onClick={() => setLightbox(null)}
            aria-label="Close gallery"
          >
            <X />
          </button>
        </div>
        {lightbox !== null && (
          <>
            <div className="lightbox-image">
              <Image
                src={`/images/villa-${photos[lightbox].id}.jpg`}
                fill
                sizes="95vw"
                alt={photos[lightbox].caption}
              />
            </div>
            <div className="lightbox-bottom">
              <button
                className="icon-button"
                onClick={() =>
                  setLightbox((lightbox + photos.length - 1) % photos.length)
                }
                aria-label="Previous photo"
              >
                <ArrowLeft />
              </button>
              <div>
                <p>{photos[lightbox].caption}</p>
                <span>{String(lightbox + 1).padStart(2, "0")} / 11</span>
              </div>
              <button
                className="icon-button"
                onClick={() => setLightbox((lightbox + 1) % photos.length)}
                aria-label="Next photo"
              >
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
