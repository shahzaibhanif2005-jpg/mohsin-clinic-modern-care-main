export const clinicInfo = {
  name: "Mohsin Family Health & Pain Management Centre",
  abbreviation: "MFHPC",
  tagline: "Comprehensive Family Healthcare. Expert Pain Management. Personalized Care.",
  doctor: "Dr. Muhammad Mohsin",
  doctorPhoto: "/images/doctor/dr-muhammad-mohsin.jpg",
  qualifications: ["MBBS", "MSc Pain Medicine", "MCPS"],
  designations: ["Consultant Pain Physician", "Family Physician"],
  address:
    "House Number 609, A-1 Block, Near Jamia Masjid, Hunza Road, Central Park Housing Society, Lahore, Pakistan",
  whatsappDisplay: "+92 345 8505718",
  whatsappNumber: "923458505718",
  whatsappUrl: "https://wa.me/923458505718",
  instagramHandle: "@mohsinfamilyhealth",
  instagramUrl: "https://www.instagram.com/mohsinfamilyhealth?gwpx=NTRyaDViY2kzem9m",
  googleMapsUrl: "https://maps.app.goo.gl/q9tnVKcEHn7VJ5yQ6",
  consultationFee: 300,
} as const;

export const clinicChannels = [
  {
    id: "google-maps",
    name: "Google Maps",
    description: "Find our clinic and get directions.",
    url: clinicInfo.googleMapsUrl,
    action: "Get Directions",
    logo: "/images/social/google-maps.svg",
    logoAlt: "Google Maps logo",
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Follow our official Facebook page for clinic updates and information.",
    url: "https://www.facebook.com/share/1NDGGQtmFj/",
    action: "Visit Page",
    logo: "/images/social/facebook.svg",
    logoAlt: "Facebook logo",
  },
  {
    id: "whatsapp-channel",
    name: "WhatsApp Channel",
    description: "Follow our WhatsApp channel for health information, announcements and updates.",
    url: "https://whatsapp.com/channel/0029VbDcFZuDJ6GwrU33mG2S",
    action: "Follow Channel",
    logo: "/images/social/whatsapp.svg",
    logoAlt: "WhatsApp logo",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Follow our Instagram profile for updates and healthcare-related content.",
    url: clinicInfo.instagramUrl,
    action: "Visit Profile",
    logo: "/images/social/instagram.svg",
    logoAlt: "Instagram logo",
  },
] as const;

export const clinicSchedule = [
  { day: "Monday", time: "4:00 PM – 8:00 PM", open: true },
  { day: "Tuesday", time: "4:00 PM – 8:00 PM", open: true },
  { day: "Wednesday", time: "4:00 PM – 8:00 PM", open: true },
  { day: "Thursday", time: "Closed", open: false },
  { day: "Friday", time: "4:00 PM – 8:00 PM", open: true },
  { day: "Saturday", time: "4:00 PM – 8:00 PM", open: true },
  { day: "Sunday", time: "Closed", open: false },
] as const;

export const clinicServices = [
  {
    number: "01",
    title: "Pain Management",
    description:
      "Consultations for persistent or recurring pain, with an individualized assessment and management guidance.",
    examples: "Back and neck pain, sciatica, nerve-related pain, joint and shoulder pain.",
    image: "/images/services/pain-management.jpg",
    imageAlt: "Back pain illustration showing the spine highlighted",
  },
  {
    number: "02",
    title: "Family Medicine",
    description:
      "General medical consultations, common illness assessment, treatment planning, and follow-up care.",
    examples: "Everyday health concerns and family healthcare consultations.",
    image: "/images/services/family-medicine.jpg",
    imageAlt: "Family meeting with a doctor for a medical consultation",
  },
  {
    number: "03",
    title: "Diabetes & Blood Pressure",
    description:
      "Consultations for diabetes and blood pressure concerns, monitoring, and medical guidance.",
    examples: "Diabetes-related questions, high blood pressure, and related health concerns.",
    image: "/images/services/diabetes-blood-pressure.jpg",
    imageAlt: "Blood pressure monitor and blood glucose meter",
  },
  {
    number: "04",
    title: "Digestive Health",
    description:
      "Consultations about digestive symptoms and concerns, including guidance on appropriate next steps.",
    examples:
      "IBS-related consultations, fatty liver-related concerns, and other digestive complaints.",
    image: "/images/services/digestive-health.jpg",
    imageAlt: "Medical illustration of the digestive system",
  },
  {
    number: "05",
    title: "General Wellness",
    description:
      "General health assessment, preventive healthcare advice, and wellness consultations.",
    examples: "Health questions, general medical guidance, and preventive care advice.",
    image: "/images/services/general-wellness.jpg",
    imageAlt: "Doctor discussing healthy living with a patient",
  },
] as const;

export const healthTopics = [
  "Back pain and sciatica",
  "Frozen shoulder and chronic pain",
  "Anemia and iron deficiency",
  "Vitamin B12 deficiency",
  "Diabetes and high cholesterol",
  "High uric acid and gout",
  "High blood pressure",
  "IBS and fatty liver",
  "Thyroid disorders",
  "Asthma and migraine",
  "Depression and anxiety",
  "Benign prostatic hyperplasia (BPH)",
  "Poor appetite in children",
  "Intestinal worms in children",
] as const;

export const telehealthSteps = [
  "Contact the clinic through WhatsApp.",
  "Discuss and agree on a suitable phone consultation time.",
  "Attend the scheduled phone consultation and discuss relevant symptoms or medical reports.",
  "Pay the consultation fee after the consultation.",
] as const;
