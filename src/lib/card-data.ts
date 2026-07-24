import profileImage from "@/assets/profile.jpg";
import coverImage from "@/assets/cover.jpg";

export type SocialLink = {
  name: string;
  url: string;
  icon: string; // lucide icon name
};

export type QrCard = {
  label: string;
  subtitle: string;
  description: string;
  url: string;
  icon: string;
};

export type CardData = {
  profileImage: string;
  coverImage: string;
  name: string;
  firstName: string;
  lastName: string;
  designation: string;
  company: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  businessEmail: string;
  website: string;
  address: string;
  about: string;
  socialLinks: SocialLink[];
  qrCodes: QrCard[];
};

export const cardData: CardData = {
  profileImage,
  coverImage,
  name: "Ravikumar Rangari",
  firstName: "Ravikumar",
  lastName: "Rangari",
  designation: "Co Founder & Executive Chairman",
  company: "SRIA Infotech",
  tagline: "Empowering Businesses Through Technology.",
  phone: "+919701314138",
  whatsapp: "+919701314138",
  email: "ravirangari@sriainfotech.com",
  businessEmail: "info@sriainfotech.com",
  website: "https://www.sriainfotech.com",
  address: "T-Hub, Hyderabad, Telangana, India",
  about:
    "Helping businesses with Digital Transformation, SAP Consulting, AI Solutions, Enterprise Software Development, HRMS, ERP, Web & Mobile Applications.",
  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/company/sriainfotech", icon: "Linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/sriainfotech", icon: "Instagram" },
    { name: "Facebook", url: "https://www.facebook.com/sriainfotech", icon: "Facebook" },
    { name: "X", url: "https://x.com/sriainfotech", icon: "Twitter" },
    { name: "YouTube", url: "https://www.youtube.com/@sriainfotech", icon: "Youtube" },
    { name: "Website", url: "https://www.sriainfotech.com", icon: "Globe" },
  ],
  qrCodes: [
    {
      label: "Kothaguda",
      subtitle: "Office Location",
      description: "Visit our Kothaguda office",
      url: "https://maps.google.com/?q=SRIA+Infotech+Kothaguda+Hyderabad",
      icon: "MapPin",
    },
    {
      label: "Mulugu/Task",
      subtitle: "Office Location",
      description: "Visit our Mulugu / Task office",
      url: "https://maps.google.com/?q=T-Hub+Hyderabad",
      icon: "MapPin",
    },
    {
      label: "Sria Profile",
      subtitle: "Company Profile",
      description: "Explore SRIA Infotech",
      url: "https://www.sriainfotech.com",
      icon: "Building2",
    },
  ],
};

export function buildVCard(d: CardData): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${d.lastName};${d.firstName};;;`,
    `FN:${d.name}`,
    `ORG:${d.company}`,
    `TITLE:${d.designation}`,
    `TEL;TYPE=CELL,VOICE:${d.phone}`,
    `TEL;TYPE=WORK,VOICE:${d.phone}`,
    `EMAIL;TYPE=INTERNET,PREF:${d.email}`,
    `EMAIL;TYPE=INTERNET,WORK:${d.businessEmail}`,
    `URL:${d.website}`,
    `ADR;TYPE=WORK:;;${d.address};;;;`,
    `NOTE:${d.about}`,
    "END:VCARD",
  ];
  return lines.join("\r\n");
}

export function downloadVCard(d: CardData) {
  const vcf = buildVCard(d);
  const filename = `${d.name.replace(/\s+/g, "_")}.vcf`;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  const isAndroid = /Android/.test(ua);

  // iOS Safari opens the native "Add Contact" sheet only when the browser
  // navigates to a data: URL with the text/vcard MIME type. A blob download
  // is ignored on iOS. Android Chrome handles data: URLs the same way and
  // routes them straight to the Contacts app.
  if (isIOS || isAndroid) {
    const dataUrl = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcf)}`;
    window.location.href = dataUrl;
    return;
  }

  // Desktop fallback: download the .vcf so Outlook / Contacts / Address Book
  // can import it.
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}