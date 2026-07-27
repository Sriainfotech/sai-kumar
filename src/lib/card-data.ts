import profileImage from "@/assets/profile.jpg";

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
  name: "Ravikumar Rangari",
  firstName: "Ravikumar",
  lastName: "Rangari",
  designation: "Co Founder & Executive Chairman",
  company: "SRIA Infotech",
  tagline: "Empowering Businesses Through Technology.",
  phone: "+919701314138",
  whatsapp: "+919701314138",
  email: "ravirangari@sriainfotech.com",
  businessEmail: "sales@sriainfotech.com",
  website: "https://www.sriainfotech.com",
  address: "T-Hub, Hyderabad, Telangana, India",
  about:
    "Helping businesses with Digital Transformation, SAP Consulting, AI Solutions, Enterprise Software Development, HRMS, ERP, Web & Mobile Applications.",
  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ravikumar-r-53265a22a/", icon: "Linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/ravikumarrangari?igsh=MW83bTRlNGl3OThnZA==", icon: "Instagram" },
    { name: "Facebook", url: "https://www.facebook.com/ravikumar.rangari", icon: "Facebook" },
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
      label: "Innovation Cell T-Hub",
      subtitle: "Office Location",
      description: "Visit our T-Hub office",
      url: "https://www.google.com/maps?q=17.4339057,78.3788131",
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

  // iOS Safari opens the native "Add Contact" sheet directly when navigating
  // to a real, server-hosted .vcf file with a text/vcard Content-Type.
  if (isIOS) {
    window.location.href = "/contact.vcf";
    return;
  }

  // Android Chrome doesn't do the same inline handoff on direct navigation —
  // worse, navigating straight to an already-visited URL triggers a
  // "Download file again?" interstitial instead of anything useful. A
  // programmatic <a download> click is supposed to go through Chrome's
  // normal download flow (a "Download complete" notification with an "Open"
  // action that hands off to Contacts via the .vcf file association), but
  // when the target URL is the server-hosted /contact.vcf, Chrome can honor
  // that file's `Content-Disposition: inline` header over the anchor's
  // `download` attribute and just display the vCard as text instead of
  // saving it — so there's never an "Open" action to tap. Building the file
  // as a Blob sidesteps that: blob: URLs carry no Content-Disposition, so
  // the `download` attribute always wins and a real file lands in Downloads.
  if (isAndroid) {
    const blob = new Blob([vcf], { type: "text/x-vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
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