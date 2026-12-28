import { useState, type FormEvent } from "react";
import { ArrowRight, MessageCircleHeart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { clinicInfo } from "./clinic-content";

export function AppointmentForm() {
  const [consultationType, setConsultationType] = useState("");
  const [formError, setFormError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const patientName = String(formData.get("patientName") ?? "").trim();
    const preferredDate = String(formData.get("preferredDate") ?? "");
    const preferredTime = String(formData.get("preferredTime") ?? "");

    if (!patientName || !consultationType || !preferredDate || !preferredTime) {
      setFormError("Please complete all fields before continuing to WhatsApp.");
      return;
    }

    setFormError("");
    const message = [
      `Hello, I would like to request a consultation at ${clinicInfo.name} (${clinicInfo.abbreviation}).`,
      `Patient name: ${patientName}`,
      `Consultation type: ${consultationType}`,
      `Preferred date: ${preferredDate}`,
      `Preferred time: ${preferredTime} PKT`,
      "Please confirm whether this date and time are available.",
      "I understand this is a request only and is not an appointment confirmation.",
    ].join("\n");
    const url = `${clinicInfo.whatsappUrl}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="clinic-form-card">
      <h3 className="clinic-form-heading" id="consultation-details-heading">
        Your Consultation Details
      </h3>
      {whatsappUrl && (
        <div className="clinic-form-success" role="status">
          <MessageCircleHeart size={18} aria-hidden="true" />
          <span>
            WhatsApp has been opened with your message. Review it and tap Send.{" "}
            <a
              className="clinic-whatsapp-fallback"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp
            </a>
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} aria-labelledby="consultation-details-heading">
        {formError && (
          <p className="clinic-field-error" role="alert">
            {formError}
          </p>
        )}
        <div className="clinic-form-grid">
          <div className="clinic-form-field clinic-form-field-wide">
            <label htmlFor="patient-name">Patient name</label>
            <Input
              id="patient-name"
              name="patientName"
              autoComplete="name"
              placeholder="Enter your name"
              required
              onChange={() => setWhatsappUrl("")}
            />
          </div>

          <div className="clinic-form-field">
            <label htmlFor="consultation-type">Consultation type</label>
            <Select
              value={consultationType}
              name="consultationType"
              required
              onValueChange={(value) => {
                setConsultationType(value);
                setFormError("");
                setWhatsappUrl("");
              }}
            >
              <SelectTrigger id="consultation-type" aria-label="Consultation type">
                <SelectValue placeholder="Choose a type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Physical">Physical</SelectItem>
                <SelectItem value="Telehealth">Telehealth</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="clinic-form-field">
            <label htmlFor="preferred-date">Preferred date</label>
            <Input
              id="preferred-date"
              name="preferredDate"
              type="date"
              required
              onChange={() => setWhatsappUrl("")}
            />
          </div>

          <div className="clinic-form-field clinic-form-field-wide">
            <label htmlFor="preferred-time">Preferred time (PKT)</label>
            <Input
              id="preferred-time"
              name="preferredTime"
              type="time"
              required
              onChange={() => setWhatsappUrl("")}
            />
            <span className="clinic-field-hint">
              Enter a preferred time in Pakistan Standard Time (PKT).
            </span>
          </div>
        </div>

        <Button type="submit" size="lg" className="clinic-button clinic-form-submit">
          Continue to WhatsApp <ArrowRight size={16} aria-hidden="true" />
        </Button>
        <p className="clinic-form-privacy">
          Your request is not an automatic appointment confirmation. WhatsApp will open with a
          prepared message for you to review and send. The clinic will contact you to confirm
          availability.
        </p>
      </form>
    </div>
  );
}
