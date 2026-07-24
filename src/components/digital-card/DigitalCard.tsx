import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Mail,
  Briefcase,
  Globe,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { ContactCard } from "./ContactCard";
import { QrTile } from "./QrTile";
import { ShareButton } from "./ShareButton";
import { downloadVCard, type CardData } from "@/lib/card-data";

const socialIconMap: Record<string, LucideIcon> = {
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Globe,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function DigitalCard({ data }: { data: CardData }) {
  const telHref = `tel:${data.phone}`;
  const waHref = `https://wa.me/${data.whatsapp.replace(/[^\d]/g, "")}`;
  const websiteHref = data.website;

  const contacts: Array<{ icon: LucideIcon; label: string; value: string; href: string }> = [
    { icon: Phone, label: "Mobile", value: data.phone, href: telHref },
    { icon: MessageCircle, label: "WhatsApp", value: data.whatsapp, href: waHref },
    { icon: Mail, label: "Email", value: data.email, href: `mailto:${data.email}` },
    {
      icon: Briefcase,
      label: "Business Email",
      value: data.businessEmail,
      href: `mailto:${data.businessEmail}`,
    },
    { icon: Globe, label: "Website", value: data.website.replace(/^https?:\/\//, ""), href: data.website },
    {
      icon: MapPin,
      label: "Office Address",
      value: data.address,
      href: `https://maps.google.com/?q=${encodeURIComponent(data.address)}`,
    },
  ];

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-xl pb-32">
      <ShareButton data={data} />

      {/* Hero */}
      <section className="relative">
        <div className="relative h-56 w-full overflow-hidden sm:h-64">
          <img
            src={data.coverImage}
            alt=""
            width={1920}
            height={800}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        </div>

        <div className="-mt-16 flex flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-full p-1.5"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            <img
              src={data.profileImage}
              alt={data.name}
              width={144}
              height={144}
              className="h-32 w-32 rounded-full border-4 border-background object-cover sm:h-36 sm:w-36"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mt-5 space-y-1"
          >
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {data.name}
            </h1>
            <p className="text-sm font-medium text-primary">{data.designation}</p>
            <p className="text-sm text-muted-foreground">{data.company}</p>
            <p className="mt-3 text-sm italic text-muted-foreground">"{data.tagline}"</p>
          </motion.div>

          <motion.button
            onClick={() => downloadVCard(data)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.02 }}
            className="btn-hero mt-6 flex w-full max-w-xs items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold"
          >
            <Heart className="h-5 w-5" />
            Save Contact
          </motion.button>
        </div>
      </section>

      {/* Contact info */}
      <section className="mt-10 px-4">
        <SectionTitle eyebrow="Get in touch" title="Contact Information" />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {contacts.map((c, i) => (
            <ContactCard key={c.label} {...c} index={i} />
          ))}
        </div>
      </section>

      {/* QR section */}
      <section className="mt-12 px-4">
        <SectionTitle eyebrow="Instantly" title="Connect With Me" />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {data.qrCodes.map((qr, i) => (
            <QrTile key={qr.label} qr={qr} index={i} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mt-12 px-4">
        <SectionTitle eyebrow="About" title={`About ${data.company}`} />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-4 rounded-3xl p-5 text-sm leading-relaxed text-muted-foreground"
        >
          {data.about}
        </motion.p>
      </section>

      {/* Socials */}
      <section className="mt-12 px-4">
        <SectionTitle eyebrow="Follow" title="On Social" />
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {data.socialLinks.map((s, i) => {
            const Icon = socialIconMap[s.icon] ?? Globe;
            return (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card flex aspect-square flex-col items-center justify-center gap-1.5 rounded-2xl text-foreground"
                aria-label={s.name}
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-[10px] font-medium text-muted-foreground">{s.name}</span>
              </motion.a>
            );
          })}
        </div>
      </section>

      <footer className="mt-14 px-4 pb-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {data.company}. Your trusted digital partner.
      </footer>

      {/* Sticky bottom actions */}
      <div className="fixed inset-x-0 bottom-3 z-30 mx-auto max-w-xl px-4">
        <div className="glass-card grid grid-cols-4 gap-1 rounded-2xl p-1.5">
          <StickyAction icon={Heart} label="Save" onClick={() => downloadVCard(data)} highlight />
          <StickyAction icon={Phone} label="Call" href={telHref} />
          <StickyAction icon={MessageCircle} label="WhatsApp" href={waHref} />
          <StickyAction icon={Globe} label="Website" href={websiteHref} />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/80">
        {eyebrow}
      </div>
      <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
    </div>
  );
}

function StickyAction({
  icon: Icon,
  label,
  href,
  onClick,
  highlight,
}: {
  icon: LucideIcon;
  label: string;
  href?: string;
  onClick?: () => void;
  highlight?: boolean;
}) {
  const cls =
    "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-[11px] font-medium transition-colors " +
    (highlight
      ? "btn-hero text-primary-foreground"
      : "text-foreground hover:bg-white/5");
  const content = (
    <>
      <Icon className="h-4 w-4" />
      {label}
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={cls}
      >
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls}>
      {content}
    </button>
  );
}