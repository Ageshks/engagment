import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Heart,
  MapPin,
  Music2,
  Pause,
  Share2,
  X,
} from "lucide-react";
import { invitation } from "./config.js";

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({ children, className = "", ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.15 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function FloralMark({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 96 128"
      fill="none"
    >
      <path d="M47 122C50 88 47 53 24 11M48 98c9-22 21-40 37-54M40 77C29 70 19 67 8 68" />
      <path d="M23 13c-8 7-8 15 1 20 7-7 7-14-1-20ZM85 43c-10-1-15 4-13 13 10 2 15-3 13-13ZM9 67c2 10 9 14 17 9-2-10-8-13-17-9ZM53 104c8-8 15-8 20 1-7 7-14 7-20-1Z" />
      <path d="M33 53c-10-3-15-9-11-18 10 3 14 9 11 18ZM54 75c-2-10 1-17 11-17 2 10-2 16-11 17Z" />
    </svg>
  );
}

function SectionHeading({ eyebrow, children, note }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="font-display">{children}</h2>
      {note && <p className="section-note">{note}</p>}
      <span className="heading-flourish" aria-hidden="true">
        <span />
        <Heart size={12} strokeWidth={1.2} />
        <span />
      </span>
    </div>
  );
}

function formatEventDate(date) {
  if (!date) return "Date to be announced";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Date to be announced";
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

function Countdown() {
  const eventTime = invitation.event.date
    ? new Date(invitation.event.date).getTime()
    : Number.NaN;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!Number.isFinite(eventTime)) return undefined;
    const timerId = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timerId);
  }, [eventTime]);

  const started = Number.isFinite(eventTime) && now >= eventTime;
  const remaining = Number.isFinite(eventTime)
    ? Math.max(0, eventTime - now)
    : null;
  const units = remaining === null
    ? null
    : [
        ["Days", Math.floor(remaining / 86_400_000)],
        ["Hours", Math.floor((remaining / 3_600_000) % 24)],
        ["Minutes", Math.floor((remaining / 60_000) % 60)],
        ["Seconds", Math.floor((remaining / 1_000) % 60)],
      ];

  return (
    <section className="countdown-section" aria-label="Countdown to the reception">
      <Reveal className="countdown-inner">
        <p className="eyebrow">Until we celebrate</p>
        {started ? (
          <h2 className="countdown-message font-display">
            Today, we celebrate love!
          </h2>
        ) : (
          <>
            <h2 className="font-display countdown-title">A day to remember</h2>
            <div className="countdown-grid" aria-live="off">
              {(units || [
                ["Days", "—"],
                ["Hours", "—"],
                ["Minutes", "—"],
                ["Seconds", "—"],
              ]).map(([label, value]) => (
                <div className="countdown-unit" key={label}>
                  <span className="countdown-number">
                    {typeof value === "number"
                      ? String(value).padStart(2, "0")
                      : value}
                  </span>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>
            {remaining === null && (
              <p className="countdown-note">
                The date will be shared with you soon.
              </p>
            )}
          </>
        )}
      </Reveal>
    </section>
  );
}

function CoupleCard({ person, role, side }) {
  return (
    <Reveal className={`person-card ${side}`}>
      <div className="portrait-frame">
        <img
          src={person.portrait}
          alt={person.portraitAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="portrait-index">{role}</span>
      </div>
      <div className="person-info">
        <p className="eyebrow">{role}</p>
        <h3 className="font-display">{person.fullName}</h3>
        <div className="family-line" />
        <p className="family-caption">{side === "bride" ? "Daughter of" : "Son of"}</p>
        <p className="family-names">
          {person.father}
          <br />
          {person.mother}
        </p>
      </div>
    </Reveal>
  );
}

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const eventDate = formatEventDate(invitation.event.date);
  const allPhotos = [
    {
      src: invitation.bride.portrait,
      alt: invitation.bride.portraitAlt,
      className: "gallery-tall",
    },
    {
      src: invitation.groom.portrait,
      alt: invitation.groom.portraitAlt,
      className: "",
    },
    ...invitation.gallery,
  ];

  const closeLightbox = () => setSelectedImage(null);
  const moveLightbox = (direction) => {
    setSelectedImage((current) => {
      if (current === null) return current;
      return (current + direction + allPhotos.length) % allPhotos.length;
    });
  };

  useEffect(() => {
    if (selectedImage === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") moveLightbox(1);
      if (event.key === "ArrowLeft") moveLightbox(-1);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("lightbox-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("lightbox-open");
    };
  }, [selectedImage]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Could not start the invitation music.", error);
    }
  };

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Agesh & Aneesha invite you to celebrate their wedding reception. ${window.location.href}`,
  )}`;

  return (
    <>
      <header className="site-header">
        <a className="brand-mark font-display" href="#home" aria-label="Agesh and Aneesha, home">
          A<span>&</span>A
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#couple">The couple</a>
          <a href="#details">The celebration</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <div className="header-actions">
          {invitation.musicUrl && (
            <>
              <audio
                ref={audioRef}
                src={invitation.musicUrl}
                loop
                onEnded={() => setIsPlaying(false)}
              />
              <button
                className="icon-button music-toggle"
                type="button"
                onClick={toggleMusic}
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
                title={isPlaying ? "Pause music" : "Play music"}
              >
                {isPlaying ? <Pause size={15} /> : <Music2 size={15} />}
              </button>
            </>
          )}
          <a
            className="share-link"
            href={shareUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Share this invitation on WhatsApp"
          >
            <Share2 size={14} />
            <span>Share</span>
          </a>
        </div>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          style={{ "--hero-image": `url("${invitation.heroImage}")` }}
        >
          <div className="hero-scrim" />
          <div className="hero-frame">
            <FloralMark className="hero-floral hero-floral-left" />
            <FloralMark className="hero-floral hero-floral-right" />
            <motion.div
              className="hero-content"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="hero-overline">Together with their families</p>
              <span className="hero-rule" />
              <h1 className="hero-names font-display">
                {invitation.groom.name}
                <span className="hero-ampersand">&</span>
                {invitation.bride.name}
              </h1>
              <p className="hero-request">Request the pleasure of your company</p>
              <p className="hero-event">at their wedding reception</p>
              <div className="hero-date">
                <span />
                {eventDate}
                <span />
              </div>
            </motion.div>
            <a className="scroll-cue" href="#invitation" aria-label="Scroll to the invitation">
              <span>Scroll to explore</span>
              <ArrowDown size={16} strokeWidth={1.4} />
            </a>
          </div>
        </section>

        <section className="invitation-section paper-section" id="invitation">
          <Reveal className="invitation-copy">
            <p className="eyebrow">A joyful beginning</p>
            <h2 className="font-display">
              Two hearts, one beautiful
              <br className="desktop-break" /> new chapter.
            </h2>
            <p className="invitation-message">
              With the blessings of our parents and the love and support of our
              families, we joyfully invite you to join us in celebrating this
              special occasion as we begin a beautiful new chapter together.
            </p>
            <p className="invitation-closing font-display">
              We look forward to celebrating this memorable evening with you.
            </p>
            <FloralMark className="invitation-floral" />
          </Reveal>
        </section>

        <section className="couple-section paper-section" id="couple">
          <div className="content-wrap">
            <Reveal>
              <SectionHeading eyebrow="The people we celebrate">
                Bride & Groom
              </SectionHeading>
            </Reveal>
            <div className="couple-grid">
              <CoupleCard person={invitation.bride} role="The bride" side="bride" />
              <div className="couple-connector font-display" aria-hidden="true">
                <span />
                &
                <span />
              </div>
              <CoupleCard person={invitation.groom} role="The groom" side="groom" />
            </div>
          </div>
        </section>

        <Countdown />

        <section className="details-section paper-section" id="details">
          <div className="content-wrap details-wrap">
            <Reveal>
              <SectionHeading
                eyebrow="Save the evening"
                note="A gathering of our favourite people, made all the more special by you."
              >
                The Celebration
              </SectionHeading>
            </Reveal>
            <div className="details-layout">
              <Reveal className="details-copy">
                <div className="detail-item">
                  <span className="detail-icon"><CalendarDays size={18} /></span>
                  <div>
                    <p className="eyebrow">The day</p>
                    <p className="detail-value">{eventDate}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon"><Clock3 size={18} /></span>
                  <div>
                    <p className="eyebrow">The time</p>
                    <p className="detail-value">{invitation.event.time || "Time to be announced"}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-icon"><MapPin size={18} /></span>
                  <div>
                    <p className="eyebrow">The place</p>
                    <p className="detail-value">{invitation.event.venue}</p>
                    <a
                      className="address-link"
                      href={invitation.event.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {invitation.event.address}
                    </a>
                  </div>
                </div>
                <a
                  className="directions-button"
                  href={invitation.event.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} />
                  Get directions
                  <ArrowRight size={15} />
                </a>
              </Reveal>
              <Reveal className="map-card">
                <iframe
                  title={`Map to ${invitation.event.venue}`}
                  src={invitation.event.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  className="map-caption"
                  href={invitation.event.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={14} />
                  {invitation.event.venue}
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="gallery-section paper-section" id="gallery">
          <div className="content-wrap">
            <Reveal>
              <SectionHeading
                eyebrow="Little moments, kept forever"
                note="A glimpse of the love and joy that brought us here."
              >
                A Gallery of Us
              </SectionHeading>
            </Reveal>
            <div className="gallery-grid">
              {allPhotos.map((photo, index) => (
                <Reveal
                  className={`gallery-item ${photo.className || ""}`}
                  key={`${photo.src}-${index}`}
                >
                  <button
                    className="gallery-button"
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    aria-label={`Open photograph: ${photo.alt}`}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                    <span className="gallery-overlay"><span>View photograph</span></span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <FloralMark className="closing-floral" />
          <Reveal className="closing-copy">
            <p className="eyebrow">Until then, with love</p>
            <h2 className="font-display">
              Your presence will make
              <br /> our celebration even more special.
            </h2>
            <p className="closing-names font-display">
              {invitation.groom.name} <span>&</span> {invitation.bride.name}
            </p>
            <span className="closing-rule" />
            <p className="closing-families">With love, The Families</p>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-names font-display" href="#home">
          {invitation.groom.name} <span>&</span> {invitation.bride.name}
        </a>
        <p>{eventDate}</p>
        <span className="footer-heart"><Heart size={12} fill="currentColor" /></span>
        <p className="made-with-love">Made with love</p>
      </footer>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <button
              className="lightbox-close"
              type="button"
              onClick={closeLightbox}
              aria-label="Close photograph"
            >
              <X />
            </button>
            <button
              className="lightbox-arrow lightbox-prev"
              type="button"
              onClick={() => moveLightbox(-1)}
              aria-label="Previous photograph"
            >
              <ArrowLeft />
            </button>
            <motion.figure
              className="lightbox-figure"
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <img src={allPhotos[selectedImage].src} alt={allPhotos[selectedImage].alt} />
              <figcaption>{allPhotos[selectedImage].alt}</figcaption>
            </motion.figure>
            <button
              className="lightbox-arrow lightbox-next"
              type="button"
              onClick={() => moveLightbox(1)}
              aria-label="Next photograph"
            >
              <ArrowRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
