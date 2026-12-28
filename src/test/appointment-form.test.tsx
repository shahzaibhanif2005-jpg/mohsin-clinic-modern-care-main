import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AppointmentForm } from "@/components/clinic/appointment-form";

describe("AppointmentForm WhatsApp requests", () => {
  it("labels the form and shows one clear appointment-request note", () => {
    render(<AppointmentForm />);

    expect(screen.getByRole("heading", { name: "Your Consultation Details" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Your Consultation Details" })).toBeInTheDocument();
    expect(
      screen.getByText(
        "Your request is not an automatic appointment confirmation. WhatsApp will open with a prepared message for you to review and send. The clinic will contact you to confirm availability.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a preferred time in Pakistan Standard Time (PKT)."),
    ).toBeInTheDocument();
  });

  it("requires every requested detail before opening WhatsApp", () => {
    const openWindow = vi.spyOn(window, "open").mockImplementation(() => null);
    const { container } = render(<AppointmentForm />);
    const form = container.querySelector("form");

    expect(form).not.toBeNull();
    fireEvent.submit(form as HTMLFormElement);

    expect(screen.getByRole("alert")).toHaveTextContent("Please complete all fields");
    expect(openWindow).not.toHaveBeenCalled();
    openWindow.mockRestore();
  });

  it.each(["Physical", "Telehealth"])(
    "opens a prefilled WhatsApp message for %s and leaves it for manual sending",
    (consultationType) => {
      const openWindow = vi.spyOn(window, "open").mockImplementation(() => null);
      const { container } = render(<AppointmentForm />);
      const form = container.querySelector("form");

      fireEvent.change(screen.getByLabelText("Patient name"), {
        target: { value: "Ayesha Khan" },
      });
      fireEvent.click(screen.getByRole("combobox", { name: "Consultation type" }));
      fireEvent.click(screen.getByRole("option", { name: consultationType }));
      fireEvent.change(screen.getByLabelText("Preferred date"), {
        target: { value: "2027-01-05" },
      });
      fireEvent.change(screen.getByLabelText("Preferred time (PKT)"), {
        target: { value: "16:30" },
      });
      fireEvent.submit(form as HTMLFormElement);

      expect(openWindow).toHaveBeenCalledOnce();
      const firstCall = openWindow.mock.calls[0];
      const url = new URL(firstCall?.[0] ?? "");
      expect(url.hostname).toBe("wa.me");
      expect(url.pathname).toBe("/923458505718");
      expect(url.searchParams.get("text")).toContain("Patient name: Ayesha Khan");
      expect(url.searchParams.get("text")).toContain(`Consultation type: ${consultationType}`);
      expect(url.searchParams.get("text")).toContain("Preferred date: 2027-01-05");
      expect(url.searchParams.get("text")).toContain("Preferred time: 16:30 PKT");
      expect(screen.getByRole("status")).toHaveTextContent("tap Send");
      expect(screen.getByRole("status")).not.toHaveTextContent("not confirmed");
      expect(screen.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute("href", url.href);
      expect(openWindow).toHaveBeenCalledWith(url.href, "_blank", "noopener,noreferrer");
      openWindow.mockRestore();
    },
  );
});
