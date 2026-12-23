import type { ClientLogo } from "@/types/content";

/**
 * Only the 9 clients confirmed in docs/BRIEF.md.
 * ASL, Arabian Industries, Queen Topaz, and Weatherford remain excluded until client confirmation.
 */
export const clientsList: ClientLogo[] = [
  { id: "daleel-petroleum", name: "Daleel Petroleum", logo: "/assets/clients/daleel-petroleum.png" },
  { id: "nti", name: "NTI", logo: "/assets/clients/nti.png" },
  { id: "ofsat", name: "OFSAT", logo: "/assets/clients/ofsat.jpeg" },
  { id: "otech", name: "OTECH", logo: "/assets/clients/otech.png" },
  { id: "oxy", name: "Oxy", logo: "/assets/clients/oxy.png" },
  { id: "pdo", name: "PDO", logo: "/assets/clients/pdo.jpeg" },
  { id: "renaissance", name: "Renaissance", logo: "/assets/clients/renaissance.jpeg" },
  { id: "sakan", name: "Sakan", logo: "/assets/clients/sakan.png" },
  { id: "tatweer-energy", name: "Tatweer Energy", logo: "/assets/clients/tatweer-energy.png" },
];
