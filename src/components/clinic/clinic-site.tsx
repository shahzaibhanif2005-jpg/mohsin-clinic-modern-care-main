import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Brain,
  Check,
  Clock3,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  clinicInfo,
  clinicHeroContent,
  clinicChannels,
  clinicSchedule,
  clinicServices,
  healthTopics,
  telehealthSteps,
} from "./clinic-content";
import { AppointmentForm } from "./appointment-form";
import { ClinicMark } from "./clinic-mark";
import { formatClinicHours, getClinicAvailability } from "./clinic-schedule";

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
  <Brain size={21} aria-hidden="true" />,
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

function TodayAvailabilityCard({
  availability,
}: {
  availability: ReturnType<typeof getClinicAvailability> | null;
}) {
  return (
    <div className="clinic-today-card" data-reveal="up" data-reveal-delay="1">
      <div className="clinic-today-copy">
        <span className="clinic-today-kicker">Today's availability</span>
        <div className="clinic-today-details">
          <h3>{availability?.day ?? "Today"}</h3>
          <span>{availability?.hours ?? "See weekly hours below"}</span>
        </div>
      </div>
      <div className="clinic-today-status-group">
        <span className="clinic-timezone-label">
          <Clock3 size={12} aria-hidden="true" />
          Pakistan Standard Time (PKT)
        </span>
        <span
          className={`clinic-today-status clinic-today-status-${availability?.state ?? "loading"}`}
          role="status"
        >
          <span className="clinic-today-status-dot" aria-hidden="true" />
          {availability?.label ?? "Checking today's availability"}
        </span>
      </div>
    </div>
  );
}

export function ClinicSite() {
  const siteRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const site = siteRef.current;
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    if (!site || !("IntersectionObserver" in window) || motionPreference?.matches) {
      return;
    }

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
    site.classList.add("clinic-motion-ready");

    return () => {
      observer.disconnect();
      site.classList.remove("clinic-motion-ready");
    };
  }, []);

  useEffect(() => {
    let timeout: number;

    const refreshAvailability = () => {
      const currentTime = new Date();
      setNow(currentTime);
      timeout = window.setTimeout(
        refreshAvailability,
        60_000 - (currentTime.getSeconds() * 1_000 + currentTime.getMilliseconds()),
      );
    };

    refreshAvailability();
    return () => window.clearTimeout(timeout);
  }, []);

  const todayAvailability = now ? getClinicAvailability(now) : null;

  return (
    <div className="clinic-site" ref={siteRef}>
      <ClinicHeader />

      <main>
        <section className="clinic-hero" id="home" aria-labelledby="hero-heading">
          <div className="clinic-container clinic-hero-grid">
            <div className="clinic-hero-content">
              <SectionEyebrow>
                <span data-reveal="up" data-reveal-delay="1">
                  {clinicInfo.name}
                </span>
              </SectionEyebrow>
              <h1 id="hero-heading" data-reveal="up" data-reveal-delay="2">
                <span className="clinic-hero-heading-line">Comprehensive Family</span>{" "}
                <span className="clinic-hero-heading-line">Healthcare.</span>{" "}
                <em>Expert Pain Management.</em>
              </h1>
              <p className="clinic-hero-tagline" data-reveal="up" data-reveal-delay="3">
                {clinicHeroContent.tagline}
              </p>
              <p className="clinic-hero-copy" data-reveal="up" data-reveal-delay="4">
                {clinicHeroContent.introduction}
              </p>
              <div className="clinic-hero-actions" data-reveal="up" data-reveal-delay="5">
                <Button asChild size="lg" className="clinic-button">
                  <a href="#appointment">
                    Request a Consultation <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Button>
                <a className="clinic-text-link" href="#about">
                  Meet the Doctor <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="clinic-hero-identity" data-reveal="up" data-reveal-delay="6">
                <p className="clinic-hero-doctor">{clinicInfo.doctor}</p>
                <p className="clinic-hero-qualifications">
                  {clinicInfo.qualifications.join(" · ")}
                </p>
                <p className="clinic-hero-designations">{clinicInfo.designations.join(" · ")}</p>
              </div>
            </div>

            <div className="clinic-hero-visual" data-reveal="right" data-reveal-delay="3">
              <img
                className="clinic-hero-photo"
                src={clinicInfo.doctorPhoto}
                alt={`Portrait of ${clinicInfo.doctor}`}
                width="768"
                height="998"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </section>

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
                {clinicInfo.doctor}
              </h2>
              <p className="clinic-about-qualifications">{clinicInfo.qualifications.join(", ")}</p>
              <ul className="clinic-about-designations" aria-label="Professional designations">
                {clinicInfo.designations.map((designation) => (
                  <li key={designation}>{designation}</li>
                ))}
              </ul>
              <div className="clinic-section-copy clinic-about-bio">
                <p>
                  Dr. Muhammad Mohsin is a medical professional with qualifications in medicine and
                  postgraduate training in Pain Medicine. He is dedicated to providing comprehensive
                  family healthcare and specialized consultation in pain management, with an
                  emphasis on individualized patient assessment and evidence-based medical practice.
                </p>
                <p>
                  His clinical approach focuses on understanding each patient&apos;s medical
                  history, evaluating their health concerns and developing appropriate management
                  recommendations based on individual needs. With professional interests spanning
                  family medicine and pain management, he aims to address a broad range of
                  healthcare concerns while maintaining a patient-centred approach.
                </p>
                <p>
                  At Mohsin Family Health &amp; Pain Management Centre, he is committed to
                  delivering professional medical consultation, promoting informed healthcare
                  decisions and supporting patients in improving their overall health and quality of
                  life.
                </p>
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
            <ul className="clinic-topics-list">
              {healthTopics.map((topic, index) => (
                <li key={topic} data-reveal="up" style={{ animationDelay: `${index * 80}ms` }}>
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
          <div className="clinic-container">
            <div className="clinic-schedule-heading" data-reveal="up">
              <SectionEyebrow>CLINIC AVAILABILITY</SectionEyebrow>
              <h2 className="clinic-heading" id="schedule-heading">
                Plan Your Visit
              </h2>
              <p className="clinic-section-copy">
                Explore our weekly consultation hours and plan your visit at a convenient time.
              </p>
            </div>

            <TodayAvailabilityCard availability={todayAvailability} />

            <div className="clinic-schedule-content-grid">
              <div className="clinic-schedule-main">
                <div
                  className="clinic-hours-card"
                  role="group"
                  aria-labelledby="weekly-hours-heading"
                >
                  <div className="clinic-hours-heading">
                    <h3 id="weekly-hours-heading">Weekly schedule</h3>
                  </div>
                  {clinicSchedule.map((item, index) => {
                    const isOpen = item.openMinutes !== null && item.closeMinutes !== null;
                    const isToday = todayAvailability?.day === item.day;

                    return (
                      <div
                        className={`clinic-hours-row${isToday ? " clinic-hours-row-today" : ""}${!isOpen ? " clinic-hours-row-closed" : ""}`}
                        key={item.day}
                        data-reveal="up"
                        data-reveal-delay={String(index)}
                      >
                        <span className="clinic-hours-day">{item.day}</span>
                        <span className="clinic-hours-time">{formatClinicHours(item)}</span>
                        <span className="clinic-hours-row-end">
                          {isToday && <span className="clinic-hours-today">Today</span>}
                          <span className={`clinic-status${isOpen ? "" : " clinic-status-closed"}`}>
                            {isOpen ? "Open" : "Closed"}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="clinic-appointment-card" data-reveal="up" data-reveal-delay="2">
                  <div>
                    <h3>Need a Consultation?</h3>
                    <p>Contact the clinic to request an appointment at a convenient time.</p>
                  </div>
                  <Button asChild size="sm" className="clinic-button clinic-schedule-cta">
                    <a href="#appointment">
                      Request an Appointment <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>

              <aside className="clinic-consultation-info" aria-label="Consultation information">
                <div className="clinic-consultation-block">
                  <span className="clinic-consultation-icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>IN-PERSON CONSULTATIONS</h3>
                    <p>Walk-in patients are welcome during clinic hours.</p>
                  </div>
                </div>
                <div className="clinic-consultation-block">
                  <span className="clinic-consultation-icon">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>PHONE CONSULTATIONS</h3>
                    <p>Phone consultations are arranged at a mutually agreed time.</p>
                  </div>
                </div>
              </aside>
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
              <SectionEyebrow>TELEHEALTH CONSULTATIONS</SectionEyebrow>
              <h2 className="clinic-heading" id="telehealth-heading">
                Healthcare, Beyond the Clinic.
              </h2>
              <p className="clinic-section-copy">
                Access medical consultation from the comfort of your home through scheduled phone
                consultations. Discuss your symptoms, share relevant medical reports and receive
                personalized medical advice and guidance as appropriate. Follow-up consultations can
                also be arranged when needed.
              </p>
            </div>
            <div className="clinic-telehealth-process">
              <h3 className="clinic-telehealth-process-heading" data-reveal="right">
                How Telehealth Works
              </h3>
              <ol className="clinic-telehealth-steps" data-reveal="right">
                {telehealthSteps.map((step, index) => (
                  <li key={step.title} data-reveal="up" data-reveal-delay={String(index + 1)}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <div className="clinic-telehealth-step-copy">
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="clinic-telehealth-note" data-reveal="up">
              <Clock3 size={15} aria-hidden="true" />
              Phone consultations are conducted at a mutually agreed time.
            </p>
          </div>
        </section>

        <section
          className="clinic-section clinic-booking"
          id="appointment"
          aria-labelledby="booking-heading"
        >
          <div className="clinic-container clinic-booking-grid">
            <div className="clinic-booking-aside" data-reveal="left">
              <SectionEyebrow>APPOINTMENT REQUESTS</SectionEyebrow>
              <h2 className="clinic-heading" id="booking-heading">
                Request Your Consultation.
              </h2>
              <p className="clinic-section-copy">
                Whether you prefer an in-person visit or a phone consultation, you can submit your
                preferred consultation details through WhatsApp. Walk-in patients are welcome during
                clinic hours, while telehealth consultations are arranged at a mutually agreed time.
              </p>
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
              <SectionEyebrow>CONTACT THE CLINIC</SectionEyebrow>
              <h2 className="clinic-heading" id="contact-heading">
                Visit Our Clinic.
              </h2>
              <p className="clinic-section-copy">
                Find us at our clinic in Central Park Housing Society, Lahore. We welcome patients
                seeking comprehensive family healthcare and specialized pain management
                consultation.
              </p>
            </div>

            <div className="clinic-contact-grid">
              <div className="clinic-location-card" data-reveal="left">
                <span className="clinic-contact-icon">
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div className="clinic-location-copy">
                  <h3>Our Clinic Location</h3>
                  <address>{clinicInfo.address}</address>
                </div>
              </div>

              <a
                className="clinic-contact-map"
                href={clinicInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal="right"
              >
                <img
                  className="clinic-map-logo"
                  src="/images/social/google-maps.svg"
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                />
                <span className="clinic-map-details">
                  <strong>Find Us on Google Maps</strong>
                  <span>View our clinic location and get directions.</span>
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
              <SectionEyebrow>OFFICIAL CHANNELS · {clinicInfo.abbreviation}</SectionEyebrow>
              <h2 className="clinic-heading" id="channels-heading">
                Connect With Us.
              </h2>
              <p className="clinic-section-copy">
                Stay connected with Mohsin Family Health &amp; Pain Management Centre through our
                official digital platforms for clinic updates, health information and announcements.
              </p>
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
