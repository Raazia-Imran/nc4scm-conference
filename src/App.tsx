import PrivacyControls, { openPrivacySettings } from "./PrivacyControls";
import PageMetadata from "./PageMetadata";
import { LegalPage, NotFound } from "./LegalPages";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarDays,
  ExternalLink,
  Factory,
  FileText,
  FlaskConical,
  Handshake,
  Hotel,
  Images,
  Leaf,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Recycle,
  Send,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { dates, nav, people, trackGroups } from "./data";
import conferenceContent from "./conference-content.json";

const proceedingsPath = "/call-for-papers#proceedings-publication";
const proceedingsSeries = "https://www.atlantis-press.com/proceedings/series/aer";
const proceedingsGuidelines = "https://assets.ctfassets.net/b4d0t67iwrjs/6JQ1lOOLTq8NFpsKLyPs0K/b59bee75880736845ffdca2ce00273c2/Proceedings_-_Author_guidelines__V8_20240304.pptx";
const proceedingsTemplate = "https://assets.ctfassets.net/b4d0t67iwrjs/61D4gQKQaJuqyRIB8i5h8h/0e1b497360ae6c6d0e04fdf5d776a9e2/Word_Template.zip";

const img = (name: string) => `/images/${name}`;

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 38);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    // React Router keeps the previous document scroll position between routes.
    // Reset it so the fixed navigation cannot cover the next page's heading.
    const section = loc.hash && document.getElementById(loc.hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [loc.pathname, loc.hash]);
  const headerNav = nav.filter(([, p]) => p !== "/" && p !== "/registration");
  return (
    <div className={`navigation-shell ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar">
        <span>16–17 APRIL 2027 · KARACHI</span>
        <a href="mailto:nc4scm@cloud.neduet.edu.pk">
          <Mail size={14} /> nc4scm@cloud.neduet.edu.pk
        </a>
      </div>
      <header>
        <Link className="brand" to="/" aria-label="GCGC 2027 conference home">
          <span className="conference-mark">GCGC 2027</span>
        </Link>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Open navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {headerNav.map(([n, p]) => (
            <Link className={loc.pathname === p ? "active" : ""} key={p} to={p}>
              {p === "/call-for-papers"
                ? "Papers"
                : p === "/accommodation"
                  ? "Stay"
                  : n}
            </Link>
          ))}
          <Link
            className={
              loc.pathname === "/registration" ? "nav-cta active" : "nav-cta"
            }
            to="/registration"
          >
            Register
          </Link>
        </nav>
      </header>
      {open && (
        <button
          className="nav-scrim"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <h3>GCGC 2027</h3>
        <p>
          Global Conference on Green Construction Materials and Practices 2027.
        </p>
        <span>
          Powered by the{" "}
          <b>National Center for Sustainable Construction Materials (NC4SCM)</b>
        </span>
      </div>
      <div>
        <h4>Explore</h4>
        {nav.slice(1, 7).map(([n, p]) => (
          <Link key={p} to={p}>
            {n}
          </Link>
        ))}
      </div>
      <div>
        <h4>Resources</h4>
        <Link to="/call-for-papers">Submission guidelines</Link>
        <Link to={proceedingsPath}>Proceedings publication</Link>
        <a href={proceedingsGuidelines}>Author guidelines</a>
        <a href={proceedingsTemplate}>Word manuscript template</a>
        <Link to="/archive">2025 archive</Link>
        <Link to="/privacy">Privacy notice</Link>
        <Link to="/cookies">Cookies and storage</Link>
        <Link to="/terms">Website terms</Link>
        <button className="footer-privacy" onClick={openPrivacySettings}>Privacy settings</button>
      </div>
      <div>
        <h4>Contact</h4>
        <p>
          Karachi, Pakistan
          <br />
          16–17 April 2027
        </p>
        <a href="mailto:nc4scm@cloud.neduet.edu.pk">
          nc4scm@cloud.neduet.edu.pk
        </a>
      </div>
      <div className="copyright">© 2027 GCGC. Powered by NC4SCM.</div>
    </footer>
  );
}

const Reveal = ({
  children,
  className = "",
}: {
  children: any;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.65 }}
  >
    {children}
  </motion.div>
);
function PageHero({
  eyebrow,
  title,
  copy,
  className = "",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  className?: string;
}) {
  return (
    <section className={`page-hero ${className}`}>
      <div className="grain" />
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{copy}</p>
      </Reveal>
    </section>
  );
}
function Button({
  to,
  children,
  ghost = false,
}: {
  to: string;
  children: any;
  ghost?: boolean;
}) {
  return to.startsWith("http") ? (
    <a
      className={ghost ? "button ghost" : "button"}
      href={to}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ArrowRight size={17} />
    </a>
  ) : (
    <Link className={ghost ? "button ghost" : "button"} to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
function Countdown() {
  const target = new Date("2027-04-16T00:00:00+05:00").getTime();
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()));
  useEffect(() => {
    const timer = window.setInterval(
      () => setLeft(Math.max(0, target - Date.now())),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  const total = Math.floor(left / 1000);
  const values = [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60,
  ];
  return (
    <div className="countdown" aria-label="Countdown to 16 April 2027">
      {values.map((value, index) => (
        <div key={index}>
          <b>{String(value).padStart(2, "0")}</b>
          <span>{["Days", "Hours", "Minutes", "Seconds"][index]}</span>
        </div>
      ))}
    </div>
  );
}

function SubmissionDownloads({ compact = false }: { compact?: boolean }) {
  const resources = [
    {
      title: "Author guidelines",
      copy: "Download the Atlantis Press proceedings author guidelines.",
      href: proceedingsGuidelines,
      Icon: BookOpen,
    },
    {
      title: "Word manuscript template",
      copy: "Download the Atlantis Press template for your conference paper.",
      href: proceedingsTemplate,
      Icon: FileText,
    },
  ];
  return (
    <section
      className={
        compact
          ? "submission-downloads compact-downloads"
          : "submission-downloads section"
      }
    >
      <div className="downloads-heading">
        <span className="eyebrow dark">AUTHOR RESOURCES</span>
        <h2>Prepare your paper</h2>
        {compact && (
          <p>
            GCGC 2027 proceedings are planned for publication with Atlantis Press, part of Springer Nature.{" "}
            <Link to={proceedingsPath}>See the Call for Papers and publication details.</Link>
          </p>
        )}
      </div>
      <div className="download-cards">
        {resources.map(({ title, copy, href, Icon }) => (
          <a href={href} className="download-card" key={href}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <ExternalLink />
          </a>
        ))}
      </div>
    </section>
  );
}

type MediaItem = { src: string; alt: string; label: string };
function MediaLightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: MediaItem[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const move = (step: number) =>
    onIndex((index + step + items.length) % items.length);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);
  return (
    <div
      className="media-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
      onWheel={(event) => {
        if (Math.abs(event.deltaY) > 20) move(event.deltaY > 0 ? 1 : -1);
      }}
    >
      <button
        className="media-backdrop"
        onClick={onClose}
        aria-label="Close media viewer"
      />
      <div className="media-viewer">
        <button className="media-close" onClick={onClose} aria-label="Close">
          <X />
        </button>
        <img src={items[index].src} alt={items[index].alt} />
        <div className="media-caption">
          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <p>{items[index].label}</p>
          <small>Use arrows or scroll to explore</small>
        </div>
        <button
          className="media-prev"
          onClick={() => move(-1)}
          aria-label="Previous image"
        >
          <ArrowLeft />
        </button>
        <button
          className="media-next"
          onClick={() => move(1)}
          aria-label="Next image"
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

function Home() {
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const loop = [...trackGroups, ...trackGroups];
  const homeMedia: MediaItem[] = [
    {
      src: img("gcgc-2025/event-01.webp"),
      alt: "Delegates seated in the auditorium during GCGC 2025",
      label: "The conference community · GCGC 2025",
    },
    {
      src: img("gcgc-2025/event-07.webp"),
      alt: "Wide view of the GCGC 2025 auditorium and delegates",
      label: "Ideas shared in the room · GCGC 2025",
    },
    {
      src: img("gcgc-2025/event-14.webp"),
      alt: "Guests inaugurating a conference activity at GCGC 2025",
      label: "A collaborative opening · GCGC 2025",
    },
    {
      src: img("gcgc-2025/event-17.webp"),
      alt: "GCGC 2025 participants gathered after the programme",
      label: "The next generation of practice · GCGC 2025",
    },
    {
      src: img("gcgc-2025/event-18.webp"),
      alt: "GCGC 2025 conference display and partner backdrop",
      label: "Green construction in focus · GCGC 2025",
    },
  ];
  return (
    <>
      <section className="hero conference-hero">
        <div className="hero-media">
          <img
            src={img("plant-aerial.jpg")}
            alt="Low-carbon cement production facility"
          />
          <div className="scan" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <div className="hero-copy">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow"
          >
            16–17 APRIL 2027 · KARACHI
          </motion.span>
          <motion.h1
            className="conference-name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            GCGC <em>2027</em>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Global Conference on Green Construction
            <br />
            Materials and Practices
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Powered by the National Center for Sustainable Construction
            Materials (NC4SCM)
          </motion.p>
          <Countdown />
          <motion.div
            className="actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button to="/call-for-papers">Submission guidelines</Button>
            <Button to="/about" ghost>
              Explore conference
            </Button>
          </motion.div>
        </div>
        <div className="hero-side conference-focus">
          <span>Conference focus</span>
          <b>
            Materials innovation
            <br />
            Sustainable construction
            <br />
            Applied practice
          </b>
          <div>
            <MapPin size={17} /> Karachi, Pakistan
          </div>
        </div>
      </section>
      <section className="ticker" aria-label="Conference focus areas">
        <div className="ticker-loop">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              <span>
                <Factory /> LOW-CARBON CEMENT
              </span>
              <span>
                <Recycle /> CIRCULAR MATERIALS
              </span>
              <span>
                <Building2 /> SUSTAINABLE CONSTRUCTION
              </span>
              <span>
                <FlaskConical /> WHOLE-LIFE PERFORMANCE
              </span>
            </div>
          ))}
        </div>
      </section>
      <section
        className="institution-strip"
        aria-label="Conference institutions"
      >
        <div className="institution-heading">
          <span>Conference institutions</span>
          <h2>Organized and supported by</h2>
        </div>
        <div className="institution-logos">
          <div
            className="nc4scm-logo"
            aria-label="National Center for Sustainable Construction Materials"
          >
            <b>NC4SCM</b>
            <small>
              National Center for Sustainable
              <br />
              Construction Materials
            </small>
          </div>
          <div className="institution-logo">
            <img
              src={img("logos/ned.png")}
              alt="NED University of Engineering and Technology logo"
            />
            <span>NED University</span>
          </div>
          <div className="institution-logo">
            <img
              src={img("logos/iep.png")}
              alt="Institution of Engineers Pakistan logo"
            />
            <span>IEP</span>
          </div>
          <div className="institution-logo">
            <img
              src={img("logos/uet-lahore.png")}
              alt="University of Engineering and Technology Lahore logo"
            />
            <span>UET Lahore</span>
          </div>
          <div className="institution-logo">
            <img
              src={img("logos/lc3.png")}
              alt="LC3 Limestone Calcined Clay Cement logo"
            />
            <span>LC3</span>
          </div>
        </div>
        <div className="proceedings-publisher">
          <div>
            <span className="publisher-label">PROCEEDINGS PUBLICATION</span>
            <p>GCGC 2027 proceedings are planned for publication with Atlantis Press, part of Springer Nature.</p>
            <Link to={proceedingsPath}>View publication details <ArrowRight size={16} /></Link>
          </div>
          <div className="publisher-marks">
            <div className="atlantis-mark"><img src={img("logos/atlantis-press.svg")} alt="Atlantis Press" width="160" height="52" /></div>
            <div className="springer-mark"><img src={img("logos/part-of-springer-nature.svg")} alt="Part of Springer Nature" width="220" height="16" /></div>
          </div>
        </div>
      </section>
      <section className="intro section">
        <Reveal>
          <span className="eyebrow dark">WHY THIS CONFERENCE</span>
          <h2>
            Building green requires
            <br />a united ecosystem
          </h2>
        </Reveal>
        <Reveal>
          <p>
            Building materials contribute nearly 11% of global CO₂ emissions.
            GCGC brings industry, academia, and government together on one
            platform to share ideas, collaborate, and mitigate this impact.
          </p>
          <Button to="/about" ghost>
            Discover our purpose
          </Button>
        </Reveal>
      </section>
      <section className="tracks track-stage">
        <Reveal className="section-title section">
          <span className="eyebrow dark">03 TRACKS · 09 RESEARCH AREAS</span>
          <h2>Conference tracks</h2>
          <p>
            Three connected tracks bring materials, sustainable construction,
            policy and applied practice into one programme. Select a track to
            explore its research areas.
          </p>
        </Reveal>
        <div
          className={`track-rail ${paused ? "paused" : ""}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
        >
          {loop.map((group, i) => (
            <button
              className="track-card"
              key={`${group.number}-${i}`}
              onClick={() => setSelectedTrack(i % trackGroups.length)}
              aria-label={`Open track ${group.number}: ${group.title}`}
            >
              <span>TRACK / {group.number}</span>
              <h3>{group.title}</h3>
              <p>{group.topics.map((topic) => topic[1]).join(" · ")}</p>
              <i>
                <ArrowRight />
              </i>
            </button>
          ))}
        </div>
        <div className="rail-status section" aria-hidden="true">
          <span>PRIMARY TRACKS</span>
          <span className="rail-line" />
          <span>01—03</span>
        </div>
      </section>
      <section className="metrics">
        <div>
          <b>03</b>
          <span>Primary tracks</span>
        </div>
        <div>
          <b>09</b>
          <span>Research areas</span>
        </div>
        <div>
          <b>16–17</b>
          <span>April 2027</span>
        </div>
        <div>
          <b>Karachi</b>
          <span>Conference city</span>
        </div>
      </section>
      <SubmissionDownloads compact />
      <section className="dates section">
        <Reveal>
          <span className="eyebrow">PROPOSED SUBMISSION TIMELINE</span>
          <h2>Important dates</h2>
          <p>
            Eight milestones guide authors from the call for papers to GCGC 2027
          </p>
        </Reveal>
        <div>
          {dates.map(([t, d], i) => (
            <Reveal className="date-row" key={t}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <b>{d}</b>
              <CalendarDays />
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
      <section
        className="feature-film photo-reel home-archive"
        aria-label="Highlights from the 2025 conference"
      >
        <div className="reel-frames">
          {homeMedia.map((frame, index) => (
            <figure
              key={frame.src}
              style={{ "--frame": index } as React.CSSProperties}
            >
              <img src={frame.src} alt={frame.alt} />
              <figcaption>{frame.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="film-shade" />
        <div className="reel-grain" />
        <Reveal className="reel-overlay compact-reel-overlay">
          <div>
            <span>GCGC 2025 · KARACHI</span>
            <h2>Highlights from GCGC 2025</h2>
          </div>
          <Link className="reel-link" to="/archive">
            <span>VIEW THE 2025 ARCHIVE</span>
            <ArrowRight />
          </Link>
        </Reveal>
      </section>
      {selectedTrack !== null && (
        <div
          className="track-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Conference track details"
        >
          <button
            className="dialog-backdrop"
            onClick={() => setSelectedTrack(null)}
            aria-label="Close track details"
          />
          <motion.article
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <button
              className="dialog-close"
              onClick={() => setSelectedTrack(null)}
              aria-label="Close"
            >
              <X />
            </button>
            <span>TRACK / {trackGroups[selectedTrack].number}</span>
            <h2>{trackGroups[selectedTrack].title}</h2>
            <div>
              <small>RESEARCH AREAS</small>
              <ul>
                {trackGroups[selectedTrack].topics.map(([number, title]) => (
                  <li key={number}>
                    <b>{number}</b> {title}
                  </li>
                ))}
              </ul>
            </div>
            <Button to="/call-for-papers">Submission guidance</Button>
          </motion.article>
        </div>
      )}
    </>
  );
}

function CTA() {
  return (
    <section className="cta">
      <span className="eyebrow">GCGC 2027 · KARACHI</span>
      <h2>Advance low-carbon construction</h2>
      <p>
        Share research that can move sustainable materials from evidence into
        practice
      </p>
      <div className="actions">
        <Button to="/call-for-papers">Submission guidelines</Button>
        <Button to="/registration" ghost>
          Register interest
        </Button>
      </div>
    </section>
  );
}

function About() {
  const principles = [
    ["Research integrity", ShieldCheck],
    ["Industrial relevance", Factory],
    ["Climate accountability", Leaf],
    ["Open collaboration", Users],
  ] as const;
  return (
    <>
      <PageHero
        eyebrow="ABOUT GCGC 2027"
        title="An event designed to move research into practice"
        copy="A focused international forum for green construction materials, sustainable production and low-carbon building practice"
      />
      <section className="about-reference section">
        <Reveal>
          <span className="eyebrow dark">OUR PURPOSE</span>
          <h2>Connecting materials research with climate action</h2>
        </Reveal>
        <Reveal className="about-copy">
          <h3>One platform for shared action</h3>
          <p>
            Building materials contribute nearly 11% of global CO₂ emissions.
            GCGC brings industry, academia, and government together on one
            platform to share ideas, collaborate, and mitigate this impact.
          </p>
          <p>
            Across two days, the conference will connect material innovation
            with performance, policy, manufacturing and real-world delivery.
          </p>
          <p>
            The <Link to={proceedingsPath}>GCGC 2027 proceedings</Link> are planned for publication with Atlantis Press, part of Springer Nature.
          </p>
        </Reveal>
        <div className="about-image-row">
          <img
            src={img("gcgc-2025/event-03.webp")}
            alt="A construction-material demonstration during the 2025 conference"
          />
          <img
            src={img("gcgc-2025/event-09.webp")}
            alt="The completed low-carbon demonstration structure at NED University"
          />
          <img
            src={img("gcgc-2025/event-16.webp")}
            alt="The demonstration structure prepared for its GCGC 2025 inauguration"
          />
        </div>
      </section>
      <section className="principles-section section">
        <div className="principles-heading">
          <span className="eyebrow dark">WHAT GUIDES THE PROGRAMME</span>
          <h2>Four principles, one focused conference</h2>
        </div>
        <div className="principle-cards">
          {principles.map(([title, Icon]) => (
            <Reveal className="principle-card" key={title}>
              <div>
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>
                A clear standard for rigorous, relevant and application-oriented
                exchange
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function Speakers() {
  return (
    <>
      <PageHero
        eyebrow="KEYNOTE SPEAKERS"
        title="Expertise for a lower-carbon built environment"
        copy="Meet the GCGC 2027 keynote speakers bringing complementary perspectives on low-carbon materials, practical implementation and sustainability assessment."
      />
      <section className="speaker-showcase section" aria-labelledby="keynote-heading">
        <span className="outline-title" aria-hidden="true">SPEAKERS</span>
        <div className="showcase-heading">
          <span className="eyebrow dark">16–17 APRIL 2027 · KARACHI</span>
          <h2 id="keynote-heading">Meet the keynote speakers</h2>
        </div>
        <div className="keynote-profiles">
          {conferenceContent.keynoteProfiles.map((speaker) => (
            <article className="keynote-profile" key={speaker._key} aria-labelledby={speaker._key}>
              <div className="keynote-profile-top">
                <img
                  className="speaker-photo"
                  src={speaker._key === "fernando-martirena" ? "/speakers/fernando-martirena.webp" : "/speakers/sofia-sanchez.webp"}
                  alt={`${speaker.name} portrait`}
                  width="120"
                  height="120"
                />
                <span className="eyebrow dark">KEYNOTE SPEAKER</span>
              </div>
              <h3 id={speaker._key}>{speaker.name}</h3>
              <p className="speaker-role">{speaker.role}</p>
              <p className="speaker-affiliation">{speaker.affiliation}</p>
              <p>{speaker.bio}</p>
              <h4>Areas of expertise</h4>
              <ul className="expertise-list">
                {speaker.expertise.map((area) => <li key={area}>{area}</li>)}
              </ul>
              <a className="button ghost" href={speaker.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn profile <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CallForPapers() {
  const [posterFailed, setPosterFailed] = useState(false);

  const steps = [
    [
      "01",
      "Create or log in to EasyChair",
      "Authors must create an EasyChair account or use an existing account.",
    ],
    [
      "02",
      "Select GCGC 2027",
      "Access the official GCGC 2027 submission portal.",
    ],
    [
      "03",
      "Enter paper information",
      "Provide the title, abstract, keywords, author names, affiliations and corresponding-author details.",
    ],
    [
      "04",
      "Select a conference track",
      "Choose the most relevant track and research area.",
    ],
    [
      "05",
      "Upload the manuscript",
      "Follow the manuscript formatting guidance in Author Resources.",
    ],
    [
      "06",
      "Peer review",
      "Relevant experts will review each submitted manuscript.",
    ],
    [
      "07",
      "Revision",
      "Submit a revised manuscript and responses to reviewer comments within the stated deadline.",
    ],
    [
      "08",
      "Final submission",
      "Upload the camera-ready manuscript and complete registration requirements.",
    ],
  ];
  const requirements = [
    "One author must be identified as the corresponding author.",
    "Authors are responsible for the originality of their submissions.",
    "Simultaneous submission to another conference or journal is not permitted.",
    "Plagiarism and excessive similarity may result in rejection.",
    "Acceptance will be based on technical quality, originality, relevance and clarity.",
    "At least one author of each accepted paper must register and present the work at GCGC 2027.",
  ];
  return (
    <>
      <PageHero
        className="call-for-papers-hero"
        eyebrow="CALL FOR PAPERS"
        title="Call for Papers"
        copy="Submit your research to GCGC 2027"
      />
      <section className="conference-poster section" aria-label="GCGC 2027 conference poster">
        {!posterFailed ? (
          <a
            className="conference-poster-image"
            href="/images/gcgc-2027-poster.webp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open full-size GCGC 2027 poster in a new tab"
          >
            <img
              src="/images/gcgc-2027-poster.webp"
              alt="GCGC 2027 conference poster, 16–17 April 2027 in Karachi"
              width="1080"
              height="1920"
              loading="eager"
              decoding="async"
              onError={() => setPosterFailed(true)}
            />
          </a>
        ) : (
          <div className="conference-poster-placeholder" role="status">
            <span className="eyebrow dark">OFFICIAL GCGC 2027 POSTER</span>
            <h2>Poster image not uploaded yet</h2>
            <p>The full approved poster will appear here once the image is added to the conference website repository.</p>
          </div>
        )}
      </section>
      <section className="section proceedings-publication" id="proceedings-publication">
        <div>
          <h2>Proceedings publication</h2>
          <p>
            Atlantis Press, part of Springer Nature, has agreed to publish the GCGC 2027 conference proceedings.
            The proposed series is{" "}
            <a href={proceedingsSeries}><em>Advances in Engineering Research</em></a>.
          </p>
          <p>
            Selected papers must pass peer review and technical checks to be eligible for publication.
            At least one author of each accepted paper must register and present at GCGC 2027.
            Use the <a href={proceedingsGuidelines}>Atlantis Press author guidelines</a> and{" "}
            <a href={proceedingsTemplate}>Word manuscript template</a> when preparing your paper.
          </p>
        </div>
        <div className="publisher-marks">
          <div className="atlantis-mark"><img src={img("logos/atlantis-press.svg")} alt="Atlantis Press" width="164" height="54" /></div>
          <div className="springer-mark"><img src={img("logos/part-of-springer-nature.svg")} alt="Part of Springer Nature" width="220" height="16" /></div>
        </div>
      </section>
      <section className="paper-intro section">
        <Reveal className="paper-statement">
          <span className="eyebrow dark">THE INVITATION</span>
          <h2>
            Original thinking
            <br />
            Measurable impact
          </h2>
          <p>
            All manuscripts will be submitted electronically through the GCGC
            2027 EasyChair Submission Portal.
          </p>
        </Reveal>
        <Reveal className="paper-overview-card">
          <span className="paper-card-label">SUBMISSION ACCESS</span>
          <h3>EasyChair portal</h3>
          <p>
            The dedicated GCGC 2027 EasyChair link has not yet been provided.
            Submission access will appear here as soon as it is confirmed.
          </p>
          <span className="button disabled">Portal link to be added</span>
          <small>
            Consult the publisher’s author guidelines while portal access is being finalized.
          </small>
        </Reveal>
      </section>
      <SubmissionDownloads />
      <section className="tracks section alt">
        <span className="eyebrow dark">03 TRACKS · 09 RESEARCH AREAS</span>
        <h2>Research tracks</h2>
        <div className="track-groups">
          {trackGroups.map((group, index) => (
            <details
              className="track-group"
              key={group.number}
              open={index === 0}
            >
              <summary>
                <div>
                  <b>TRACK {group.number}</b>
                  <h3>{group.title}</h3>
                </div>
                <span>
                  View research areas <ArrowRight />
                </span>
              </summary>
              <ol start={index * 3 + 1}>
                {group.topics.map(([number, title]) => (
                  <li key={number}>
                    <b>{number}</b>
                    <span>{title}</span>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>
      <section className="submission-cycle section">
        <div className="cycle-heading">
          <span className="eyebrow dark">EASYCHAIR WORKFLOW</span>
          <h2>From manuscript to final submission</h2>
          <p>Follow the eight stages in sequence</p>
        </div>
        <div className="cycle-layout">
          <div className="cycle-core">
            <small>GCGC 2027</small>
            <b>
              Submission
              <br />
              cycle
            </b>
          </div>
          {steps.map(([number, title, copy], index) => (
            <article
              className={`cycle-step cycle-step-${index + 1}`}
              key={number}
            >
              <b>{number}</b>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="requirements-section section">
        <div>
          <span className="eyebrow">BEFORE YOU SUBMIT</span>
          <h2>Submission requirements</h2>
          <a href="mailto:nc4scm@cloud.neduet.edu.pk">
            nc4scm@cloud.neduet.edu.pk <Mail />
          </a>
        </div>
        <ul>
          {requirements.map((item) => (
            <li key={item}>
              <ShieldCheck />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="submission-links section">
        <div>
          <small>EASYCHAIR SUBMISSION LINK</small>
          <b>To be added</b>
        </div>
        <div>
          <small>CONFERENCE EMAIL</small>
          <a href="mailto:nc4scm@cloud.neduet.edu.pk">
            nc4scm@cloud.neduet.edu.pk
          </a>
        </div>
      </section>
      <CTA />
    </>
  );
}

function Programme() {
  const [day, setDay] = useState(0);
  const sample = [
    "Registration & welcome",
    "Opening session",
    "Keynote address",
    "Technical sessions",
    "Industry dialogue",
  ];
  return (
    <>
      <PageHero
        eyebrow="CONFERENCE PROGRAMME"
        title="Two days of ideas, evidence and exchange"
        copy="The layout below previews the programme format. Final sessions and timings are still to be confirmed."
      />
      <section className="schedule-reference section">
        <span className="outline-title">PROGRAMME</span>
        <div className="showcase-heading">
          <span className="eyebrow dark">SCHEDULE</span>
          <h2>Conference programme</h2>
        </div>
        <div className="day-tabs">
          {["First Day · 16 April", "Second Day · 17 April"].map(
            (label, index) => (
              <button
                className={day === index ? "active" : ""}
                onClick={() => setDay(index)}
                key={label}
              >
                <small>{index === 0 ? "Friday" : "Saturday"}</small>
                <b>{label}</b>
              </button>
            ),
          )}
        </div>
        <div className="schedule-list">
          {sample.map((title, index) => (
            <Reveal className="schedule-row" key={`${day}-${title}`}>
              <div>
                <b>{String(9 + index).padStart(2, "0")}:00</b>
                <span>
                  <MapPin /> Venue TBC
                </span>
              </div>
              <article>
                <h3>{title}</h3>
                <p>
                  Official session description and confirmed speakers will be
                  added when provided.
                </p>
                {index === 2 && <small>SPEAKER: TO BE ANNOUNCED</small>}
              </article>
            </Reveal>
          ))}
        </div>
        <p className="placeholder-note">
          This is a visual programme preview, not the confirmed agenda.
        </p>
      </section>
    </>
  );
}
function Registration() {
  return (
    <>
      <PageHero
        eyebrow="ATTEND GCGC 2027"
        title="Register your interest"
        copy="Registration categories and approved fees will be published by the conference team."
      />
      <section className="section price-grid">
        {[
          "Early bird",
          "Standard delegate",
          "Student",
          "International delegate",
        ].map((x, i) => (
          <Reveal className={i === 0 ? "price featured" : "price"} key={x}>
            <span>{i === 0 ? "REGISTRATION PREVIEW" : "REGISTRATION"}</span>
            <h3>{x}</h3>
            <b>Fee TBC</b>
            <p>Access package and eligibility details to be confirmed.</p>
            <ul>
              <li>Conference sessions</li>
              <li>Digital programme</li>
              <li>Networking access</li>
              <li>Certificate policy TBC</li>
            </ul>
            <button className="button disabled">Opening soon</button>
          </Reveal>
        ))}
      </section>
      <section className="guide section">
        <h2>Registration policies</h2>
        <p>
          At least one author of each accepted paper must register and present at GCGC 2027.
          Read the <Link to={proceedingsPath}>proceedings publication requirements</Link>.
        </p>
        {[
          "Payment method",
          "Cancellation policy",
          "International delegate guidance",
        ].map((x) => (
          <div key={x}>
            <b>{x}</b>
            <span>Official information required</span>
          </div>
        ))}
      </section>
    </>
  );
}
function Committees() {
  const groups = [...people, "International advisory board"];
  return (
    <>
      <PageHero
        eyebrow="PEOPLE BEHIND THE CONFERENCE"
        title="Committees and governance"
        copy="Confirmed committee membership will be published after approval by the conference organizers"
      />
      <section className="committee-section section">
        <div className="committee-heading">
          <div>
            <span className="eyebrow dark">GOVERNANCE STRUCTURE</span>
            <h2>Conference committees</h2>
          </div>
          <p>
            The committee categories are prepared. Names, roles and affiliations
            will be added only after official confirmation.
          </p>
        </div>
        <div className="committee-grid">
          {groups.map((role) => (
            <Reveal className="committee-card" key={role}>
              <div className="committee-card-top">
                <Users aria-hidden="true" />
              </div>
              <div>
                <small>COMMITTEE</small>
                <h3>{role}</h3>
              </div>
              <p>Membership to be announced</p>
            </Reveal>
          ))}
        </div>
        <div className="committee-empty">
          <Users aria-hidden="true" />
          <div>
            <span className="eyebrow">MEMBERSHIP UPDATE</span>
            <h3>Official names are being finalized</h3>
            <p>
              This page will be updated when the conference team provides the
              approved committee list.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
function Partners() {
  const options = [
    [
      "Research partner",
      "Connect academic expertise with applied industry challenges",
      FlaskConical,
    ],
    [
      "Industry partner",
      "Bring materials, manufacturing and delivery experience into the programme",
      Factory,
    ],
    [
      "Supporting partner",
      "Help widen access, participation and professional exchange",
      Handshake,
    ],
  ] as const;
  return (
    <>
      <PageHero
        eyebrow="PARTNERS"
        title="Partnership that accelerates progress"
        copy="Organizations can contribute expertise, industry perspective and support to GCGC 2027"
      />
      <section className="partners-reference section">
        <span className="outline-title">PARTNERS</span>
        <div className="showcase-heading">
          <span className="eyebrow dark">WORK WITH GCGC 2027</span>
          <h2>Choose how to contribute</h2>
        </div>
        <div className="partner-option-grid">
          {options.map(([title, copy, Icon]) => (
            <article className="partner-option" key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{copy}</p>
              <Button to="/contact" ghost>
                Discuss partnership
              </Button>
            </article>
          ))}
        </div>
        <div className="confirmed-partners">
          <div>
            <span className="eyebrow dark">CONFIRMED ORGANIZATIONS</span>
            <h3>Official logos will appear here</h3>
          </div>
          <p>
            No organizations are shown until their participation and brand
            assets are confirmed
          </p>
        </div>
      </section>
    </>
  );
}
function Archive() {
  const [edition, setEdition] = useState("2025");
  const [selectedMedia, setSelectedMedia] = useState<number | null>(null);
  const media: MediaItem[] = [
    {
      src: img("gcgc-2025/event-02.webp"),
      alt: "An international guest addressing GCGC 2025 remotely",
      label: "International knowledge exchange · 2025",
    },
    {
      src: img("gcgc-2025/event-04.webp"),
      alt: "Delegates applauding during an outdoor GCGC 2025 activity",
      label: "A shared milestone · 2025",
    },
    {
      src: img("gcgc-2025/event-05.webp"),
      alt: "A guest speaker presenting during GCGC 2025",
      label: "Voices shaping practice · 2025",
    },
    {
      src: img("gcgc-2025/event-06.webp"),
      alt: "Guests and participants gathered during GCGC 2025",
      label: "Conference connections · 2025",
    },
    {
      src: img("gcgc-2025/event-08.webp"),
      alt: "A collage documenting the low-carbon demonstration structure",
      label: "Research moving into practice · 2025",
    },
    {
      src: img("gcgc-2025/event-10.webp"),
      alt: "An interview recorded beside the demonstration project",
      label: "Field perspectives · 2025",
    },
    {
      src: img("gcgc-2025/event-11.webp"),
      alt: "Recognition presented to a GCGC 2025 contributor",
      label: "Recognising contribution · 2025",
    },
    {
      src: img("gcgc-2025/event-12.webp"),
      alt: "A conference speaker addressing the auditorium",
      label: "Ideas from the stage · 2025",
    },
    {
      src: img("gcgc-2025/event-13.webp"),
      alt: "Conference representatives gathered after a recognition ceremony",
      label: "Professional exchange · 2025",
    },
    {
      src: img("gcgc-2025/event-15.webp"),
      alt: "Guests examining low-carbon construction material samples",
      label: "Materials in practice · 2025",
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="GCGC CONFERENCE ARCHIVE"
        title="Ideas carried forward"
        copy="Explore the people, dialogue and applied work that shaped the 2025 conference"
      />
      <section className="archive-editions">
        <div className="edition-tabs" role="tablist">
          {["2027", "2025", "Future archive"].map((x) => (
            <button
              key={x}
              className={edition === x ? "active" : ""}
              onClick={() => setEdition(x)}
              role="tab"
            >
              {x}
            </button>
          ))}
        </div>
        {edition === "2025" ? (
          <div className="edition-layout">
            <Reveal className="edition-story">
              <span className="eyebrow dark">GCGC 2025 · KARACHI</span>
              <h2>GCGC 2025 highlights</h2>
              <p>
                Held on 5–6 February 2025, the Global Conference on Green
                Construction Materials and Practices brought academia together
                with the cement and concrete industry for scientific dialogue,
                practical demonstration and collaboration.
              </p>
              <a
                className="text-link"
                href="https://lc3.ch/2025/02/25/global-conference-on-green-construction-materials-practices-in-pakistan/"
                target="_blank"
                rel="noreferrer"
              >
                Read the LC3 conference report <ExternalLink />
              </a>
              <div className="edition-stats">
                <div>
                  <CalendarCheck />
                  <span>WHEN</span>
                  <b>5–6 February 2025</b>
                </div>
                <div>
                  <MapPin />
                  <span>WHERE</span>
                  <b>Karachi, Pakistan</b>
                </div>
                <div>
                  <Users />
                  <span>FORMAT</span>
                  <b>Academia + industry</b>
                </div>
              </div>
            </Reveal>
            <Reveal className="edition-aside">
              <span>CONFERENCE FOCUS</span>
              <h3>Green construction materials and practices</h3>
              <ul>
                <li>Sustainable cement and concrete</li>
                <li>Industry–academia collaboration</li>
                <li>Eco-friendly construction practice</li>
              </ul>
            </Reveal>
            <div className="edition-gallery archive-grid">
              <button
                className="gallery-lead"
                onClick={() => setSelectedMedia(0)}
                aria-label="Enlarge archive image 1"
              >
                <img src={media[0].src} alt={media[0].alt} />
                <span>01 / {String(media.length).padStart(2, "0")}</span>
                <i>
                  <Maximize2 /> VIEW
                </i>
              </button>
              <div className="gallery-thumbs">
                {media.slice(1).map((item, index) => (
                  <button
                    key={item.src}
                    onClick={() => setSelectedMedia(index + 1)}
                    aria-label={`Enlarge ${item.alt}`}
                  >
                    <img src={item.src} alt={item.alt} />
                    <span>{String(index + 2).padStart(2, "0")}</span>
                    <i>
                      <Maximize2 />
                    </i>
                  </button>
                ))}
              </div>
            </div>
            <aside className="archive-highlights">
              <Images />
              <span>2025 HIGHLIGHTS</span>
              <h3>Ideas, demonstrations and dialogue</h3>
              <div className="highlight-tags">
                <span>Technical sessions</span>
                <span>Material demonstrations</span>
                <span>Industry exchange</span>
              </div>
            </aside>
          </div>
        ) : (
          <div className="archive-empty">
            <Leaf />
            <span>{edition}</span>
            <h2>
              {edition === "2027"
                ? "The current edition is taking shape"
                : "More editions will live here"}
            </h2>
            <p>
              Programme, speakers, gallery and proceedings will be published
              after official confirmation.
            </p>
          </div>
        )}
      </section>
      {selectedMedia !== null && (
        <MediaLightbox
          items={media}
          index={selectedMedia}
          onIndex={setSelectedMedia}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </>
  );
}

function Accommodation() {
  const details = [
    {
      Icon: Hotel,
      title: "Conference accommodation",
      copy: "Accommodation support is planned for registered GCGC 2027 participants in Karachi.",
    },
    {
      Icon: MapPin,
      title: "Convenient location",
      copy: "The selected options will be coordinated with the conference venue and official programme.",
    },
    {
      Icon: CalendarCheck,
      title: "Official arrangements",
      copy: "Eligibility, stay dates, room categories and allocation procedures will be communicated through official conference channels.",
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="PLAN YOUR STAY"
        title="Accommodation for GCGC 2027 delegates"
        copy="Practical stay information for conference participants travelling to Karachi for 16–17 April 2027."
      />
      <section className="accommodation section">
        <Reveal className="accommodation-intro">
          <span className="eyebrow dark">DELEGATE INFORMATION</span>
          <h2>A comfortable stay, coordinated with the conference</h2>
          <p>
            The conference team intends to provide accommodation support for
            eligible participants. Confirmed hotel information, inclusions and
            the reservation process will be issued with the registration
            guidance.
          </p>
        </Reveal>
        <div className="accommodation-grid">
          {details.map(({ Icon, title, copy }) => (
            <Reveal className="accommodation-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </Reveal>
          ))}
        </div>
        <aside className="accommodation-note">
          <ShieldCheck aria-hidden="true" />
          <div>
            <small>OFFICIAL BOOKING INFORMATION</small>
            <h3>Please use only arrangements shared by GCGC 2027</h3>
            <p>
              Participants should wait for the official accommodation notice
              before making conference-linked reservations. For travel-related
              questions, contact the organizing team.
            </p>
          </div>
          <Button to="/contact" ghost>
            Contact the team
          </Button>
        </aside>
      </section>
    </>
  );
}

function Contact() {
  const [formError, setFormError] = useState("");
  function validateEnquiry(event: FormEvent<HTMLFormElement>) {
    setFormError("");
    const form = event.currentTarget;
    for (const name of ["name", "message"]) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      if (!field.value.trim()) {
        event.preventDefault();
        setFormError("Please enter your name and message using more than spaces.");
        field.focus(); return;
      }
    }
  }
  return (
    <>
      <PageHero
        eyebrow="CONTACT GCGC 2027"
        title="Start a conversation"
        copy="Questions about papers, registration, partnership or participation? Use the relevant contact route below."
      />
      <section className="contact section">
        <div className="contact-details">
          <span className="eyebrow">CONTACT INFORMATION</span>
          <h2>
            GCGC 2027
            <br />
            Conference Contact
          </h2>
          <p className="contact-lead">
            For papers, registration, partnerships and general conference
            enquiries
          </p>
          <div className="contact-fact">
            <CalendarDays />
            <div>
              <small>CONFERENCE DATES</small>
              <b>16–17 April 2027</b>
            </div>
          </div>
          <div className="contact-fact">
            <MapPin />
            <div>
              <small>CONFERENCE CITY</small>
              <b>Karachi, Pakistan</b>
              <span>Complete address to be confirmed</span>
            </div>
          </div>
          <a className="contact-fact" href="mailto:nc4scm@cloud.neduet.edu.pk">
            <Mail />
            <div>
              <small>OFFICIAL EMAIL</small>
              <b>nc4scm@cloud.neduet.edu.pk</b>
            </div>
          </a>
        </div>
        <form
          action="https://formsubmit.co/nc4scm@cloud.neduet.edu.pk"
          method="POST"
          onSubmit={validateEnquiry}
          aria-describedby="enquiry-provider"
        >
          <span className="form-label">SEND AN ENQUIRY</span>
          <h3>How can we help?</h3>
          <input
            type="hidden"
            name="_subject"
            value="New GCGC 2027 website enquiry"
          />
          <input type="hidden" name="_template" value="table" />
          <input
            className="form-honeypot"
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label>
            Name{" "}
            <input name="name" placeholder="Your full name" autoComplete="name" maxLength={120} required />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Subject
            <select name="subject">
              <option>General enquiry</option>
              <option>Paper submission</option>
              <option>Registration</option>
              <option>Partnership</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              maxLength={5000}
              rows={5}
              placeholder="Write your message"
              required
            />
          </label>
          <p id="enquiry-provider" className="form-notice">Submitting sends your details to FormSubmit and opens its spam check and result page. Please read our <Link to="/privacy">privacy notice</Link>. If you see an error or no confirmation, email <a href="mailto:nc4scm@cloud.neduet.edu.pk">nc4scm@cloud.neduet.edu.pk</a> instead. Do not include sensitive information.</p>
          {formError && <p className="form-notice" role="alert">{formError}</p>}
          <button className="button" type="submit">
            <Send size={17} /> Send enquiry
          </button>
        </form>
      </section>
    </>
  );
}

function App() {
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <>
      <PageMetadata />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/call-for-papers" element={<CallForPapers />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/cookies" element={<LegalPage kind="cookies" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <PrivacyControls />
    </>
  );
}

export default App;
