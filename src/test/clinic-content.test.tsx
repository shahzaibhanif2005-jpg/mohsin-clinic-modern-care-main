import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ClinicSite } from "@/components/clinic/clinic-site";
import {
  clinicChannels,
  clinicInfo,
  clinicServices,
  healthTopics,
} from "@/components/clinic/clinic-content";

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

  it("shows a unique supplied image with descriptive alt text for each service", () => {
    render(<ClinicSite />);

    for (const service of clinicServices) {
      expect(screen.getByRole("heading", { name: service.title })).toBeInTheDocument();
      expect(screen.getByRole("img", { name: service.imageAlt })).toHaveAttribute(
        "src",
        service.image,
      );
    }

    expect(new Set(clinicServices.map((service) => service.image)).size).toBe(5);
  });

  it("uses the supplied doctor portrait in both profile image slots", () => {
    render(<ClinicSite />);

    const portraits = screen.getAllByRole("img", { name: `Portrait of ${clinicInfo.doctor}` });

    expect(portraits).toHaveLength(2);
    for (const portrait of portraits) {
      expect(portrait).toHaveAttribute("src", clinicInfo.doctorPhoto);
    }
  });

  it("qualifies health topics and links patients to the supplied clinic channels", () => {
    render(<ClinicSite />);

    expect(screen.getByRole("heading", { name: "Health topics covered." })).toBeInTheDocument();
    for (const topic of healthTopics) {
      expect(screen.getByText(topic)).toBeInTheDocument();
    }

    expect(screen.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute(
      "href",
      clinicInfo.whatsappUrl,
    );
    expect(
      screen.getByRole("link", { name: new RegExp(clinicInfo.instagramHandle) }),
    ).toHaveAttribute("href", clinicInfo.instagramUrl);
    expect(
      screen.getByRole("link", { name: `Open Google Maps for ${clinicInfo.address}` }),
    ).toHaveAttribute("href", clinicInfo.googleMapsUrl);
  });

  it("renders official digital channels with their exact safe destinations", () => {
    render(<ClinicSite />);

    expect(screen.getByRole("heading", { name: "Connect With Us" })).toBeInTheDocument();

    for (const channel of clinicChannels) {
      const link = screen.getByRole("link", {
        name: new RegExp(`${channel.name}:.*${channel.action}`),
      });

      expect(link).toHaveAttribute("href", channel.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(screen.getByRole("img", { name: channel.logoAlt })).toHaveAttribute(
        "src",
        channel.logo,
      );
    }

    expect(clinicChannels.find((channel) => channel.id === "whatsapp-channel")?.url).not.toBe(
      clinicInfo.whatsappUrl,
    );
    expect(screen.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute(
      "href",
      clinicInfo.whatsappUrl,
    );
  });
});
