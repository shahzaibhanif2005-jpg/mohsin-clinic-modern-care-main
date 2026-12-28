import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Activity,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  clinicInfo,
  clinicChannels,
  clinicSchedule,
  clinicServices,
  healthTopics,
  telehealthSteps,
} from "./clinic-content";
import { AppointmentForm } from "./appointment-form";
import { ClinicMark } from "./clinic-mark";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About doctor", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Health topics", href: "#health-topics" },
  { label: "Schedule", href: "#schedule" },
  { label: "Telehealth", href: "#telehealth" },
  { label: "Contact", href: "#contact" },
];

const serviceIcons = [
  <Stethoscope size={21} aria-hidden="true" />,
  <HeartHandshake size={21} aria-hidden="true" />,
  <HeartPulse size={21} aria-hidden="true" />,
  <Activity size={21} aria-hidden="true" />,
  <Sparkles size={21} aria-hidden="true" />,
];

function ClinicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="clinic-demo-strip">
        <strong>{clinicInfo.name}</strong>
        <span>Consultation fee: Rs. {clinicInfo.consultationFee} · Appointments via WhatsApp</span>
      </div>
      <header className="clinic-header">
        <div className="clinic-container clinic-header-inner">
          <a
            className="clinic-brand"
            href="#home"
            aria-label={`${clinicInfo.name} home`}
            onClick={closeMenu}
          >
            <ClinicMark />
            <span className="clinic-brand-copy">
              Mohsin <span>Family Health &amp; Pain</span>
              <small>MANAGEMENT CENTRE · {clinicInfo.abbreviation}</small>
            </span>
          </a>

          <nav className="clinic-desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button asChild size="sm" className="clinic-button clinic-header-appointment">
            <a href="#appointment">
              Request appointment <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Button>

          <button
            className="clinic-menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="clinic-mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="clinic-mobile-nav"
            id="clinic-mobile-navigation"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <Button asChild size="sm" className="clinic-button">
              <a href="#appointment" onClick={closeMenu}>
                Request appointment <ArrowRight size={15} aria-hidden="true" />
              </a>
            </Button>
          </nav>
        )}
      </header>
    </>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="clinic-eyebrow">
      <span className="clinic-eyebrow-dot" aria-hidden="true" />
      {children}
    </span>
  );
}

export function ClinicSite() {
  const siteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const site = siteRef.current;
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    if (!site || !("IntersectionObserver" in window) || motionPreference?.matches) {
      return;
    }

    site.classList.add("clinic-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    site.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      site.classList.remove("clinic-motion-ready");
    };
  }, []);

  return (
    <div className="clinic-site" ref={siteRef}>
      <ClinicHeader />

      <main>
        <section className="clinic-hero" id="home" aria-labelledby="hero-heading">
          <div className="clinic-container clinic-hero-grid">
            <div>
              <SectionEyebrow>
                <span data-reveal="up" data-reveal-delay="1">
                  {clinicInfo.name}
                </span>
              </SectionEyebrow>
              <h1 id="hero-heading" data-reveal="up" data-reveal-delay="2">
                Comprehensive Family Healthcare,
                <br />
                <em>Expert Pain Management.</em>
              </h1>
              <p className="clinic-hero-copy" data-reveal="up" data-reveal-delay="3">
                {clinicInfo.tagline} Led by {clinicInfo.doctor} (MBBS, MSc Pain Medicine, MCPS),
                Consultant Pain Physician and Family Physician, with an individualized,
                patient-centred approach to consultations in Lahore.
              </p>
              <div className="clinic-hero-actions" data-reveal="up" data-reveal-delay="4">
                <Button asChild size="lg" className="clinic-button">
                  <a href="#appointment">
                    Request via WhatsApp <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <a className="clinic-text-link" href="#about">
                  Meet the doctor <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </div>
              <p
                className="clinic-hero-note clinic-hero-credentials"
                data-reveal="up"
                data-reveal-delay="5"
              >
                <span className="clinic-credential-mark" aria-hidden="true">
                  <Stethoscope size={16} />
                </span>
                <span>
                  <strong>{clinicInfo.doctor}</strong>
                  <span>{clinicInfo.qualifications.join(" · ")}</span>
                  <span>{clinicInfo.designations.join(" · ")}</span>
                </span>
              </p>
              <p
                className="clinic-hero-note clinic-hero-fee"
                data-reveal="up"
                data-reveal-delay="6"
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  Consultation fee <strong>Rs. {clinicInfo.consultationFee}</strong> for physical
                  and telehealth · paid after consultation
                </span>
              </p>
            </div>

            <div className="clinic-hero-visual" data-reveal="right" data-reveal-delay="3">
              <span className="clinic-hero-orbit clinic-hero-orbit-one" aria-hidden="true" />
              <span className="clinic-hero-orbit clinic-hero-orbit-two" aria-hidden="true" />
              <img
                className="clinic-hero-photo"
                src={clinicInfo.doctorPhoto}
                alt={`Portrait of ${clinicInfo.doctor}`}
                width="768"
                height="998"
                fetchPriority="high"
                decoding="async"
              />
              <div className="clinic-photo-label">
                <span>{clinicInfo.designations.join(" · ")}</span>
                <strong>{clinicInfo.doctor}</strong>
                <small>{clinicInfo.qualifications.join(" · ")}</small>
              </div>
              <div className="clinic-hours-float">
                <span>
                  <Clock3 size={18} aria-hidden="true" />
                </span>
                <div>
                  Clinic hours
                  <small>Mon–Wed, Fri–Sat · 4:00–8:00 PM</small>
                </div>
                <a href="#schedule" aria-label="View clinic schedule">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <a
              className="clinic-scroll-indicator"
              href="#about"
              aria-label="Scroll to doctor information"
            >
              <span>Scroll to explore</span>
              <ChevronDown size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="clinic-intro-band" aria-label="Clinic experience highlights">
          <div className="clinic-container clinic-intro-grid">
            <div className="clinic-intro-item">
              <HeartHandshake size={20} aria-hidden="true" />
              Physical walk-ins during clinic hours
            </div>
            <div className="clinic-intro-item">
              <CalendarDays size={20} aria-hidden="true" />
              Rs. {clinicInfo.consultationFee} for both consultation types
            </div>
            <div className="clinic-intro-item">
              <MessageCircleHeart size={20} aria-hidden="true" />
              Appointment requests via WhatsApp
            </div>
          </div>
        </div>

        <section className="clinic-section clinic-about" id="about" aria-labelledby="about-heading">
          <div className="clinic-container clinic-about-grid">
            <div
              className="clinic-about-art"
              aria-label="Family health and pain management"
              data-reveal="left"
            >
              <div className="clinic-about-art-inner">
                <img
                  className="clinic-about-photo"
                  src={clinicInfo.doctorPhoto}
                  alt={`Portrait of ${clinicInfo.doctor}`}
                  width="768"
                  height="998"
                  loading="lazy"
                  decoding="async"
                />
                <span className="clinic-about-art-caption">{clinicInfo.tagline}</span>
              </div>
            </div>

            <div data-reveal="right">
              <SectionEyebrow>About the doctor</SectionEyebrow>
              <h2 className="clinic-heading" id="about-heading">
                Family care with a focus on pain management.
              </h2>
              <p className="clinic-section-copy">
                {clinicInfo.doctor} (MBBS, MSc Pain Medicine, MCPS) consults as a Family Physician
                and Consultant Pain Physician. The clinic offers family medicine consultations and
                assessment of pain-related concerns. Consultation suitability can be discussed
                directly with the clinic.
              </p>

              <div className="clinic-profile-card" data-reveal="up" data-reveal-delay="2">
                <div className="clinic-profile-title">
                  <h3>Dr. Muhammad Mohsin</h3>
                  <span className="clinic-profile-pill">MFHPC</span>
                </div>
                <div className="clinic-profile-list">
                  <div className="clinic-profile-item">
                    <span>Qualifications</span>
                    <strong>{clinicInfo.qualifications.join(", ")}</strong>
                  </div>
                  <div className="clinic-profile-item">
                    <span>Designation</span>
                    <strong>{clinicInfo.designations.join(" · ")}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="clinic-section clinic-services"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="clinic-container">
            <div className="clinic-section-heading" data-reveal="up">
              <SectionEyebrow>Clinic services</SectionEyebrow>
              <h2 className="clinic-heading" id="services-heading">
                Care for everyday health concerns.
              </h2>
              <p className="clinic-section-copy">
                Consultations and guidance are provided as appropriate to each person’s concerns.
                Contact the clinic to discuss whether a consultation is suitable.
              </p>
            </div>

            <div className="clinic-services-grid">
              {clinicServices.map((service, index) => (
                <article
                  className="clinic-service-card"
                  key={service.number}
                  data-reveal="up"
                  data-reveal-delay={String((Number(service.number) - 1) % 3)}
                >
                  <div className="clinic-service-image-wrap">
                    <img
                      className="clinic-service-image"
                      src={service.image}
                      alt={service.imageAlt}
                      width="640"
                      height="420"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="clinic-service-icon">{serviceIcons[index]}</div>
                  </div>
                  <div className="clinic-service-content">
                    <div className="clinic-service-number">SERVICE · {service.number}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <p className="clinic-service-examples">{service.examples}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="clinic-section clinic-topics"
          id="health-topics"
          aria-labelledby="topics-heading"
        >
          <div className="clinic-container clinic-topics-grid">
            <div data-reveal="left">
              <SectionEyebrow>Patient information</SectionEyebrow>
              <h2 className="clinic-heading" id="topics-heading">
                Health topics covered.
              </h2>
              <p className="clinic-section-copy">
                These are health topics for discussion and general consultation. Their inclusion
                does not mean every condition is a specialist treatment offered by the clinic.
                Please contact the clinic to confirm whether a consultation is suitable.
              </p>
              <div className="clinic-topics-note">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Medical guidance depends on individual assessment and consultation.</span>
              </div>
            </div>
            <ul className="clinic-topics-list" data-reveal="right">
              {healthTopics.map((topic, index) => (
                <li key={topic} data-reveal="up" data-reveal-delay={String(index % 4)}>
                  <Check size={16} aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="clinic-section clinic-schedule"
          id="schedule"
          aria-labelledby="schedule-heading"
        >
          <div className="clinic-container clinic-schedule-grid">
            <div data-reveal="left">
              <SectionEyebrow>Clinic schedule</SectionEyebrow>
              <h2 className="clinic-heading" id="schedule-heading">
                Clinic working hours.
              </h2>
              <p className="clinic-section-copy">
                Physical walk-in patients are accepted during opening hours.
              </p>
              <div className="clinic-schedule-note">
                <Clock3 size={17} aria-hidden="true" />
                <span>
                  Physical walk-in patients are accepted during opening hours. Phone consultations
                  are arranged at a mutually agreed time.
                </span>
              </div>
            </div>

            <div
              className="clinic-hours-card"
              aria-label="Weekly clinic schedule"
              data-reveal="right"
            >
              {clinicSchedule.map((item) => (
                <div className="clinic-hours-row" key={item.day}>
                  <span className="clinic-hours-day">{item.day}</span>
                  <span className="clinic-hours-time">{item.time}</span>
                  <span className={`clinic-status${item.open ? "" : " clinic-status-closed"}`}>
                    {item.open ? "Open" : "Closed"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="clinic-section clinic-telehealth"
          id="telehealth"
          aria-labelledby="telehealth-heading"
        >
          <div className="clinic-container clinic-telehealth-grid">
            <div data-reveal="left">
              <SectionEyebrow>Phone consultations</SectionEyebrow>
              <h2 className="clinic-heading" id="telehealth-heading">
                Telehealth, arranged together.
              </h2>
              <p className="clinic-section-copy">
                Remote consultations take place by phone at a mutually agreed time. Patients may
                discuss their symptoms and relevant medical reports; advice and guidance are
                provided as appropriate. Follow-up consultations can be arranged.
              </p>
              <div className="clinic-telehealth-fee">
                <span>Consultation fee</span>
                <strong>Rs. {clinicInfo.consultationFee}</strong>
                <small>
                  Same fee as an in-person consultation · pay after consultation · confirm current
                  fee with the clinic
                </small>
              </div>
              <Button asChild size="sm" className="clinic-button">
                <a href={clinicInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Arrange by WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Button>
            </div>
            <ol className="clinic-telehealth-steps" data-reveal="right">
              {telehealthSteps.map((step, index) => (
                <li key={step} data-reveal="up" data-reveal-delay={String(index + 1)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="clinic-section clinic-booking"
          id="appointment"
          aria-labelledby="booking-heading"
        >
          <div className="clinic-container clinic-booking-grid">
            <div className="clinic-booking-aside" data-reveal="left">
              <SectionEyebrow>Appointment requests via WhatsApp</SectionEyebrow>
              <h2 className="clinic-heading" id="booking-heading">
                Request a consultation.
              </h2>
              <p className="clinic-section-copy">
                Physical walk-ins are welcome during clinic hours. Telehealth consultations take
                place by phone at a mutually agreed time. The Rs. {clinicInfo.consultationFee} fee
                applies to both consultation types and is paid after the consultation.
              </p>
              <div className="clinic-form-info">
                <MessageCircleHeart size={17} aria-hidden="true" />
                <span>
                  This website does not store requests or confirm appointments. WhatsApp opens with
                  a prepared message for you to review and send; the clinic must confirm
                  availability.
                </span>
              </div>
            </div>
            <div data-reveal="right">
              <AppointmentForm />
            </div>
          </div>
        </section>

        <section
          className="clinic-section clinic-contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="clinic-container">
            <div data-reveal="up">
              <SectionEyebrow>Contact the clinic</SectionEyebrow>
              <h2 className="clinic-heading" id="contact-heading">
                {clinicInfo.name}.
              </h2>
              <p className="clinic-section-copy">{clinicInfo.tagline}</p>
            </div>

            <div className="clinic-contact-grid" data-reveal="up">
              <div className="clinic-contact-list" data-reveal="left">
                <div className="clinic-contact-item">
                  <span className="clinic-contact-icon">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Clinic location</h3>
                    <address>{clinicInfo.address}</address>
                  </div>
                </div>
                <div className="clinic-contact-item">
                  <span className="clinic-contact-icon">
                    <Clock3 size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Clinic hours</h3>
                    <p>Monday–Wednesday and Friday–Saturday, 4:00 PM–8:00 PM</p>
                  </div>
                </div>
                <div className="clinic-contact-item">
                  <span className="clinic-contact-icon">
                    <MessageCircleHeart size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>WhatsApp</h3>
                    <p>{clinicInfo.whatsappDisplay}</p>
                  </div>
                </div>
                <Button asChild size="sm" className="clinic-button">
                  <a href={clinicInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Open WhatsApp <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </Button>
                <a
                  className="clinic-social-link"
                  href={clinicInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram · {clinicInfo.instagramHandle}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <a
                className="clinic-contact-map"
                href={clinicInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Google Maps for ${clinicInfo.address}`}
                data-reveal="right"
              >
                <span className="clinic-map-art" aria-hidden="true">
                  <span className="clinic-map-route" />
                  <span className="clinic-map-pin">
                    <MapPin size={24} aria-hidden="true" />
                  </span>
                  <span className="clinic-map-art-label">Lahore · Clinic location</span>
                </span>
                <span className="clinic-map-content">
                  <img
                    className="clinic-map-logo"
                    src="/images/social/google-maps.svg"
                    alt=""
                    width="48"
                    height="48"
                    loading="lazy"
                  />
                  <span className="clinic-map-details">
                    <span className="clinic-map-platform">Google Maps · Get directions</span>
                    <strong>{clinicInfo.name}</strong>
                    <span>Open the clinic location in Google Maps.</span>
                  </span>
                </span>
                <span className="clinic-map-action">
                  Get Directions <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="clinic-section clinic-channels"
          id="channels"
          aria-labelledby="channels-heading"
        >
          <div className="clinic-container">
            <div className="clinic-section-heading clinic-channels-heading" data-reveal="up">
              <SectionEyebrow>Official channels · {clinicInfo.abbreviation}</SectionEyebrow>
              <h2 className="clinic-heading" id="channels-heading">
                Connect With Us
              </h2>
              <p className="clinic-section-copy">
                Stay connected with Mohsin Family Health &amp; Pain Management Centre through our
                official digital platforms.
              </p>
              <p className="clinic-channels-tagline">{clinicInfo.tagline}</p>
            </div>

            <div className="clinic-channels-grid">
              {clinicChannels.map((channel, index) => (
                <a
                  className="clinic-channel-card"
                  href={channel.url}
                  key={channel.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${channel.name}: ${channel.description} ${channel.action}`}
                  data-reveal="up"
                  data-reveal-delay={index + 1}
                >
                  <img
                    className="clinic-channel-logo"
                    src={channel.logo}
                    alt={channel.logoAlt}
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                  <h3>{channel.name}</h3>
                  <p>{channel.description}</p>
                  <span className="clinic-channel-action">
                    {channel.action}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="clinic-footer">
        <div className="clinic-container clinic-footer-inner" data-reveal="up">
          <a className="clinic-brand" href="#home" aria-label={`${clinicInfo.name} home`}>
            <ClinicMark />
            <span className="clinic-brand-copy">
              Mohsin <span>Family Health &amp; Pain</span>
              <small>MANAGEMENT CENTRE · {clinicInfo.abbreviation}</small>
            </span>
          </a>
          <p>
            {clinicInfo.name} ({clinicInfo.abbreviation})
            <br />
            {clinicInfo.tagline}
          </p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
