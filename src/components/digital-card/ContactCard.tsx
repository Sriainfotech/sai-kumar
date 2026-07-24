import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  index,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  index: number;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="glass-card flex items-center gap-4 rounded-2xl px-4 py-3.5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium text-foreground">{value}</div>
      </div>
    </motion.a>
  );
}