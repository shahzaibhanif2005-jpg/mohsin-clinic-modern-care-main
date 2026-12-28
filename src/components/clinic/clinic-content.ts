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

export const clinicHeroContent = {
  tagline: "Better Health. Less Pain. Better Living.",
  introduction:
    "Personalized medical care for family health and pain management, guided by clinical expertise and an individual approach to every patient.",
} as const;

export const clinicChannels = [
  {
    id: "instagram",
    name: "Instagram",
    description: "Follow our Instagram profile for clinic updates and healthcare-related content.",
    url: clinicInfo.instagramUrl,
    action: "Visit Profile",
    logo: "/images/social/instagram.svg",
    logoAlt: "Instagram logo",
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
    description:
      "Follow our WhatsApp channel for health information, announcements and clinic updates.",
    url: "https://whatsapp.com/channel/0029VbDcFZuDJ6GwrU33mG2S",
    action: "Follow Channel",
    logo: "/images/social/whatsapp.svg",
    logoAlt: "WhatsApp logo",
  },
] as const;

export const clinicSchedule = [
  { day: "Monday", openMinutes: 16 * 60, closeMinutes: 20 * 60 },
  { day: "Tuesday", openMinutes: 16 * 60, closeMinutes: 20 * 60 },
  { day: "Wednesday", openMinutes: 16 * 60, closeMinutes: 20 * 60 },
  { day: "Thursday", openMinutes: null, closeMinutes: null },
  { day: "Friday", openMinutes: 16 * 60, closeMinutes: 20 * 60 },
  { day: "Saturday", openMinutes: 16 * 60, closeMinutes: 20 * 60 },
  { day: "Sunday", openMinutes: null, closeMinutes: null },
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
  {
    number: "06",
    title: "Migraine and Headache Management",
    description:
      "Professional medical consultation and individualized assessment for migraine, recurring headaches and related concerns, with appropriate management guidance.",
    examples:
      "Personalized care focused on understanding headache symptoms and supporting better day-to-day well-being.",
    image: "/images/services/migraine-headache-management.png",
    imageAlt: "Person experiencing head pain beside a highlighted brain infographic",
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
  {
    title: "Get in Touch",
    description: "Contact the clinic to express your interest in a phone consultation.",
  },
  {
    title: "Arrange a Convenient Time",
    description: "Coordinate with the clinic to agree on a suitable time for your consultation.",
  },
  {
    title: "Speak with the Doctor",
    description:
      "Attend your scheduled phone consultation, discuss your health concerns and share relevant medical reports where appropriate.",
  },
  {
    title: "Receive Medical Guidance",
    description:
      "Receive medical advice and recommendations based on your consultation. Follow-up appointments can be arranged when necessary.",
  },
] as const;
