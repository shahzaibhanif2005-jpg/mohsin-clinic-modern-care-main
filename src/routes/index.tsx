import { createFileRoute } from "@tanstack/react-router";

import { ClinicSite } from "@/components/clinic/clinic-site";
import { clinicInfo } from "@/components/clinic/clinic-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${clinicInfo.name} (${clinicInfo.abbreviation}) | Dr. Muhammad Mohsin, Lahore`,
      },
      {
        name: "description",
        content: `${clinicInfo.tagline} Consult Dr. Muhammad Mohsin in Lahore for family medicine and pain management. View clinic services and hours or contact MFHPC on WhatsApp.`,
      },
      {
        property: "og:title",
        content: `${clinicInfo.name} (${clinicInfo.abbreviation})`,
      },
      {
        property: "og:description",
        content: `${clinicInfo.tagline} Find services, clinic hours, location and WhatsApp contact for MFHPC in Lahore.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClinicSite,
});
