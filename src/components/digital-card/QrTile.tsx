import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Globe, type LucideIcon } from "lucide-react";
import type { QrCard } from "@/lib/card-data";

const iconMap: Record<string, LucideIcon> = { Instagram, Linkedin, Globe };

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
      className="glass-card flex flex-col items-center gap-3 rounded-3xl p-5 text-center transition-shadow hover:shadow-[0_20px_60px_-20px_oklch(0.6_0.2_250/0.5)]"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div className="rounded-2xl bg-white p-3">
        <QRCodeSVG value={qr.url} size={132} bgColor="#ffffff" fgColor="#0b1220" level="M" />
      </div>
      <div>
        <div className="text-sm font-semibold text-foreground">{qr.label}</div>
        <div className="text-[11px] uppercase tracking-wider text-primary/80">{qr.subtitle}</div>
        <div className="mt-1 text-xs text-muted-foreground">{qr.description}</div>
      </div>
    </motion.a>
  );
}