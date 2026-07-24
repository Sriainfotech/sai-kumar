import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Globe, MapPin, Building2, type LucideIcon } from "lucide-react";
import type { QrCard } from "@/lib/card-data";

const iconMap: Record<string, LucideIcon> = { Instagram, Linkedin, Globe, MapPin, Building2 };

export function QrTile({ qr, index }: { qr: QrCard; index: number }) {
  const Icon = iconMap[qr.icon] ?? Globe;
  return (
    <motion.a
      href={qr.url}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="glass-card flex flex-col items-center gap-2 rounded-3xl p-3 text-center sm:gap-3 sm:p-5"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary sm:h-11 sm:w-11">
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <div className="rounded-xl bg-white p-2 sm:rounded-2xl sm:p-3">
        <QRCodeSVG value={qr.url} size={96} bgColor="#ffffff" fgColor="#0b1220" level="M" className="h-auto w-full" />
      </div>
      <div>
        <div className="text-xs font-semibold text-foreground sm:text-sm">{qr.label}</div>
        <div className="text-[9px] uppercase tracking-wider text-primary/80 sm:text-[11px]">{qr.subtitle}</div>
        <div className="mt-1 hidden text-xs text-muted-foreground sm:block">{qr.description}</div>
      </div>
    </motion.a>
  );
}