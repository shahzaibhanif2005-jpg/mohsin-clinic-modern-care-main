import { describe, expect, it } from "vitest";

import { clinicSchedule } from "@/components/clinic/clinic-content";
import { CLINIC_TIME_ZONE, getClinicAvailability } from "@/components/clinic/clinic-schedule";

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1_000;
const MINUTE_IN_MILLISECONDS = 60 * 1_000;
const MONDAY_MIDNIGHT_IN_KARACHI = Date.parse("2024-01-01T00:00:00+05:00");

function karachiTime(dayOffset: number, hour: number, minute = 0) {
  return new Date(
    MONDAY_MIDNIGHT_IN_KARACHI +
      dayOffset * DAY_IN_MILLISECONDS +
      (hour * 60 + minute) * MINUTE_IN_MILLISECONDS,
  );
}

describe("clinic availability", () => {
  it("uses the clinic's configured Pakistan timezone", () => {
    expect(CLINIC_TIME_ZONE).toBe("Asia/Karachi");
    expect(getClinicAvailability(new Date("2024-01-01T10:59:00Z"))).toMatchObject({
      day: "Monday",
      state: "opens-later",
      label: "Opens at 4:00 PM",
    });
    expect(getClinicAvailability(new Date("2024-01-01T11:00:00Z"))).toMatchObject({
      day: "Monday",
      state: "open",
      label: "Open Now",
    });
  });

  for (const [dayOffset, scheduleDay] of clinicSchedule.entries()) {
    it(`calculates before, during, and after hours on ${scheduleDay.day}`, () => {
      if (scheduleDay.openMinutes === null) {
        expect(getClinicAvailability(karachiTime(dayOffset, 16))).toMatchObject({
          day: scheduleDay.day,
          hours: "Closed",
          state: "closed",
          label: "Closed Today",
        });
        return;
      }

      expect(getClinicAvailability(karachiTime(dayOffset, 15, 59))).toMatchObject({
        day: scheduleDay.day,
        hours: "4:00 PM – 8:00 PM",
        state: "opens-later",
        label: "Opens at 4:00 PM",
      });
      expect(getClinicAvailability(karachiTime(dayOffset, 16))).toMatchObject({
        day: scheduleDay.day,
        state: "open",
        label: "Open Now",
      });
      expect(getClinicAvailability(karachiTime(dayOffset, 19, 59))).toMatchObject({
        day: scheduleDay.day,
        state: "open",
        label: "Open Now",
      });
      expect(getClinicAvailability(karachiTime(dayOffset, 20))).toMatchObject({
        day: scheduleDay.day,
        state: "closed",
        label: "Closed Today",
      });
      expect(getClinicAvailability(karachiTime(dayOffset, 23, 59))).toMatchObject({
        day: scheduleDay.day,
        state: "closed",
        label: "Closed Today",
      });
    });
  }

  it("updates the day correctly across midnight in Pakistan", () => {
    expect(getClinicAvailability(new Date("2024-01-07T23:59:00+05:00"))).toMatchObject({
      day: "Sunday",
      state: "closed",
      label: "Closed Today",
    });
    expect(getClinicAvailability(new Date("2024-01-08T00:00:00+05:00"))).toMatchObject({
      day: "Monday",
      state: "opens-later",
      label: "Opens at 4:00 PM",
    });
    expect(getClinicAvailability(new Date("2024-01-01T23:59:00+05:00"))).toMatchObject({
      day: "Monday",
      state: "closed",
    });
    expect(getClinicAvailability(new Date("2024-01-02T00:00:00+05:00"))).toMatchObject({
      day: "Tuesday",
      state: "opens-later",
    });
  });
});
