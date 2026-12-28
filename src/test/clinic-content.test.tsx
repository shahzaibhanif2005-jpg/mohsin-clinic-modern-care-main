import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ClinicSite } from "@/components/clinic/clinic-site";
import {
  clinicChannels,
  clinicHeroContent,
  clinicInfo,
  clinicSchedule,
  clinicServices,
  healthTopics,
  telehealthSteps,
} from "@/components/clinic/clinic-content";
import { formatClinicHours } from "@/components/clinic/clinic-schedule";

describe("ClinicSite official content", () => {
  it("shows the official clinic identity, tagline, and centrally defined fee", () => {
    render(<ClinicSite />);

    expect(screen.getAllByText(clinicInfo.name).length).toBeGreaterThan(0);
    expect(screen.getAllByText(clinicInfo.tagline).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(new RegExp(`Rs\\. ${clinicInfo.consultationFee}`)).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(clinicInfo.address)).toBeInTheDocument();
  });

  it("shows the refined hero content without the removed highlights band", () => {
    render(<ClinicSite />);
    const hero = screen.getByRole("region", {
      name: "Comprehensive Family Healthcare. Expert Pain Management.",
    });

    expect(within(hero).getByRole("heading", { level: 1 })).toHaveTextContent(
      "Comprehensive Family Healthcare. Expert Pain Management.",
    );
    expect(within(hero).getByText(clinicHeroContent.tagline)).toBeInTheDocument();
    expect(within(hero).getByText(clinicHeroContent.introduction)).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: "Request a Consultation" })).toHaveAttribute(
      "href",
      "#appointment",
    );
    expect(within(hero).getByRole("link", { name: "Meet the Doctor" })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(within(hero).getAllByRole("link")).toHaveLength(2);
    expect(within(hero).getByText(clinicInfo.doctor, { exact: true })).toBeInTheDocument();
    expect(
      within(hero).getByText(clinicInfo.qualifications.join(" · "), { exact: true }),
    ).toBeInTheDocument();
    expect(
      within(hero).getByText(clinicInfo.designations.join(" · "), { exact: true }),
    ).toBeInTheDocument();
    expect(
      within(hero).getAllByText(clinicInfo.qualifications.join(" · "), { exact: true }),
    ).toHaveLength(1);
    expect(
      within(hero).getAllByText(clinicInfo.designations.join(" · "), { exact: true }),
    ).toHaveLength(1);
    expect(
      within(hero).getByRole("img", { name: `Portrait of ${clinicInfo.doctor}` }),
    ).toHaveAttribute("src", clinicInfo.doctorPhoto);
    expect(hero).not.toHaveTextContent(
      /Rs\.\s*300|physical|walk-in|clinic hours|paid after consultation|appointment confirmation/i,
    );
    expect(screen.queryByRole("region", { name: "Clinic highlights" })).not.toBeInTheDocument();
    expect(document.querySelector(".clinic-intro-band")).not.toBeInTheDocument();
  });

  it("shows a unique supplied image with descriptive alt text for each service", () => {
    render(<ClinicSite />);

    for (const service of clinicServices) {
      expect(screen.getByRole("heading", { name: service.title })).toBeInTheDocument();
      expect(screen.getByRole("img", { name: service.imageAlt })).toHaveAttribute(
        "src",
        service.image,
      );
    }

    expect(clinicServices).toHaveLength(6);
    expect(new Set(clinicServices.map((service) => service.image)).size).toBe(6);
  });

  it("renders the sixth migraine and headache service with its supplied copy", () => {
    render(<ClinicSite />);

    expect(
      screen.getByRole("heading", { name: "Migraine and Headache Management" }),
    ).toBeInTheDocument();
    expect(screen.getByText("SERVICE · 06")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Professional medical consultation and individualized assessment for migraine, recurring headaches and related concerns, with appropriate management guidance.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Personalized care focused on understanding headache symptoms and supporting better day-to-day well-being.",
      ),
    ).toBeInTheDocument();
  });

  it("uses the supplied doctor portrait in both profile image slots", () => {
    render(<ClinicSite />);

    const portraits = screen.getAllByRole("img", { name: `Portrait of ${clinicInfo.doctor}` });

    expect(portraits).toHaveLength(2);
    for (const portrait of portraits) {
      expect(portrait).toHaveAttribute("src", clinicInfo.doctorPhoto);
    }
  });

  it("presents the doctor's qualifications, designations, and profile", () => {
    render(<ClinicSite />);

    const heading = screen.getByRole("heading", { level: 2, name: clinicInfo.doctor });
    expect(heading.nextElementSibling).toHaveTextContent(clinicInfo.qualifications.join(", "));

    const designations = screen.getByRole("list", { name: "Professional designations" });
    expect(within(designations).getAllByRole("listitem")).toHaveLength(
      clinicInfo.designations.length,
    );
    for (const designation of clinicInfo.designations) {
      expect(within(designations).getByText(designation)).toBeInTheDocument();
    }

    expect(
      screen.getByText(
        /emphasis on individualized patient assessment and evidence-based medical practice/,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/maintaining a patient-centred approach/)).toBeInTheDocument();
    expect(screen.getByText(/promoting informed healthcare decisions/)).toBeInTheDocument();
  });

  it("shows the redesigned schedule and routes appointment requests to the existing form", () => {
    render(<ClinicSite />);

    const schedule = screen.getByRole("region", { name: "Plan Your Visit" });
    expect(within(schedule).getByText("CLINIC AVAILABILITY")).toBeInTheDocument();
    expect(
      within(schedule).getByText(
        "Explore our weekly consultation hours and plan your visit at a convenient time.",
      ),
    ).toBeInTheDocument();
    expect(within(schedule).getByRole("heading", { name: "Weekly schedule" })).toBeInTheDocument();
    expect(within(schedule).getByText("Pakistan Standard Time (PKT)")).toBeInTheDocument();

    const scheduleRows = schedule.querySelectorAll(".clinic-hours-row");
    expect(scheduleRows).toHaveLength(clinicSchedule.length);
    for (const scheduleDay of clinicSchedule) {
      expect(within(schedule).getAllByText(formatClinicHours(scheduleDay)).length).toBeGreaterThan(
        0,
      );
    }

    expect(
      within(schedule).getByText("Walk-in patients are welcome during clinic hours."),
    ).toBeInTheDocument();
    expect(
      within(schedule).getByText("Phone consultations are arranged at a mutually agreed time."),
    ).toBeInTheDocument();
    expect(within(schedule).getByRole("link", { name: "Request an Appointment" })).toHaveAttribute(
      "href",
      "#appointment",
    );
  });

  it("explains telehealth without section-specific pricing or WhatsApp controls", () => {
    render(<ClinicSite />);

    const telehealth = screen.getByRole("region", {
      name: "Healthcare, Beyond the Clinic.",
    });
    expect(within(telehealth).getByText("TELEHEALTH CONSULTATIONS")).toBeInTheDocument();
    expect(
      within(telehealth).getByText(
        "Access medical consultation from the comfort of your home through scheduled phone consultations. Discuss your symptoms, share relevant medical reports and receive personalized medical advice and guidance as appropriate. Follow-up consultations can also be arranged when needed.",
      ),
    ).toBeInTheDocument();
    expect(
      within(telehealth).getByRole("heading", { name: "How Telehealth Works" }),
    ).toBeInTheDocument();

    const steps = within(telehealth).getByRole("list");
    expect(within(steps).getAllByRole("listitem")).toHaveLength(4);
    for (const step of telehealthSteps) {
      const heading = within(steps).getByRole("heading", { level: 4, name: step.title });
      expect(heading.parentElement).toHaveTextContent(step.description);
    }

    expect(
      within(telehealth).getByText("Phone consultations are conducted at a mutually agreed time."),
    ).toBeInTheDocument();
    expect(telehealth).not.toHaveTextContent(/Rs\.|consultation fee|payment|paid|pay after/i);
    expect(within(telehealth).queryByRole("link")).not.toBeInTheDocument();
    expect(within(telehealth).queryByRole("button")).not.toBeInTheDocument();
  });

  it("presents the appointment request details without fee information", () => {
    render(<ClinicSite />);

    const appointment = screen.getByRole("region", {
      name: "Request Your Consultation.",
    });
    expect(within(appointment).getByText("APPOINTMENT REQUESTS")).toBeInTheDocument();
    expect(
      within(appointment).getByText(
        "Whether you prefer an in-person visit or a phone consultation, you can submit your preferred consultation details through WhatsApp. Walk-in patients are welcome during clinic hours, while telehealth consultations are arranged at a mutually agreed time.",
      ),
    ).toBeInTheDocument();
    expect(appointment).not.toHaveTextContent(/Rs\.|consultation fee|payable after/i);
    expect(
      within(appointment).getByRole("form", { name: "Your Consultation Details" }),
    ).toBeInTheDocument();
    expect(
      within(appointment).getByRole("button", { name: /Continue to WhatsApp/ }),
    ).toBeInTheDocument();
  });

  it("shows approved health topics and the clinic location", () => {
    render(<ClinicSite />);

    expect(screen.getByRole("heading", { name: "Health topics covered." })).toBeInTheDocument();
    const topicsSection = screen.getByRole("region", { name: "Health topics covered." });
    const topicCards = within(topicsSection).getAllByRole("listitem");
    expect(topicCards).toHaveLength(healthTopics.length);
    expect(topicCards.map((card) => card.textContent?.trim())).toEqual(healthTopics);
    topicCards.forEach((card, index) => {
      expect(card).toHaveAttribute("data-reveal", "up");
      expect(card).toHaveStyle({ animationDelay: `${index * 80}ms` });
    });

    const contactSection = screen.getByRole("region", { name: "Visit Our Clinic." });
    expect(contactSection).toHaveTextContent(
      "Find us at our clinic in Central Park Housing Society, Lahore. We welcome patients seeking comprehensive family healthcare and specialized pain management consultation.",
    );
    expect(within(contactSection).getByText(clinicInfo.address)).toBeInTheDocument();
    expect(
      within(contactSection).getByRole("heading", { name: "Our Clinic Location" }),
    ).toBeInTheDocument();

    const directionsLink = within(contactSection).getByRole("link", {
      name: /Find Us on Google Maps.*Get Directions/,
    });
    expect(directionsLink).toHaveAttribute("href", clinicInfo.googleMapsUrl);
    expect(directionsLink).toHaveAttribute("target", "_blank");
    expect(directionsLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(within(contactSection).getAllByRole("link")).toHaveLength(1);
    expect(contactSection).not.toHaveTextContent(clinicInfo.name);
    expect(contactSection).not.toHaveTextContent(clinicInfo.tagline);
    expect(contactSection).not.toHaveTextContent(
      /clinic hours|WhatsApp|Instagram|Facebook|@mohsinfamilyhealth/i,
    );
  });

  it("renders official digital channels with their exact safe destinations", () => {
    render(<ClinicSite />);

    const channelsSection = screen.getByRole("region", { name: "Connect With Us." });
    expect(within(channelsSection).getByText("OFFICIAL CHANNELS · MFHPC")).toBeInTheDocument();
    expect(channelsSection).toHaveTextContent(
      "Stay connected with Mohsin Family Health & Pain Management Centre through our official digital platforms for clinic updates, health information and announcements.",
    );
    expect(within(channelsSection).getAllByRole("link")).toHaveLength(3);

    for (const channel of clinicChannels) {
      const link = within(channelsSection).getByRole("link", {
        name: `${channel.name}: ${channel.description} ${channel.action}`,
      });

      expect(link).toHaveAttribute("href", channel.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(within(link).getByRole("img", { name: channel.logoAlt })).toHaveAttribute(
        "src",
        channel.logo,
      );
    }

    expect(channelsSection).not.toHaveTextContent(/Google Maps|directions/i);
    expect(clinicChannels.find((channel) => channel.id === "whatsapp-channel")?.url).not.toBe(
      clinicInfo.whatsappUrl,
    );
  });
});
