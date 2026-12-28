import { clinicSchedule } from "./clinic-content";

export const CLINIC_TIME_ZONE = "Asia/Karachi";

export type ClinicAvailabilityState = "open" | "opens-later" | "closed";

const karachiTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: CLINIC_TIME_ZONE,
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");

  return `${hour % 12 || 12}:${minute} ${hour >= 12 ? "PM" : "AM"}`;
}

export function formatClinicHours(scheduleDay: (typeof clinicSchedule)[number]) {
  if (scheduleDay.openMinutes === null || scheduleDay.closeMinutes === null) {
    return "Closed";
  }

  return `${formatTime(scheduleDay.openMinutes)} – ${formatTime(scheduleDay.closeMinutes)}`;
}

export function getClinicAvailability(at: Date) {
  const parts = karachiTimeFormatter.formatToParts(at);
  const day = parts.find((part) => part.type === "weekday")?.value;
  const hour = parts.find((part) => part.type === "hour")?.value;
  const minute = parts.find((part) => part.type === "minute")?.value;

  if (!day || hour === undefined || minute === undefined) {
    throw new Error("Unable to determine clinic availability for the supplied date.");
  }

  const scheduleDay = clinicSchedule.find((item) => item.day === day);
  if (!scheduleDay) {
    throw new Error(`No clinic schedule is configured for ${day}.`);
  }

  const hours = formatClinicHours(scheduleDay);
  if (scheduleDay.openMinutes === null || scheduleDay.closeMinutes === null) {
    return { day, hours, state: "closed" as const, label: "Closed Today" };
  }

  const currentMinutes = (Number(hour) % 24) * 60 + Number(minute);

  if (currentMinutes < scheduleDay.openMinutes) {
    return {
      day,
      hours,
      state: "opens-later" as const,
      label: `Opens at ${formatTime(scheduleDay.openMinutes)}`,
    };
  }

  if (currentMinutes < scheduleDay.closeMinutes) {
    return { day, hours, state: "open" as const, label: "Open Now" };
  }

  return { day, hours, state: "closed" as const, label: "Closed Today" };
}
