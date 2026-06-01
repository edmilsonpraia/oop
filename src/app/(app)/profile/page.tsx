import Link from "next/link";
import {
  ChevronRight,
  Settings,
  Map,
  CreditCard,
  MapPin,
  Tag,
  HelpCircle,
  Cog,
  Info,
} from "lucide-react";
import { user } from "@/lib/data";

const menu = [
  { icon: Map, label: "As minhas viagens" },
  { icon: CreditCard, label: "Métodos de pagamento" },
  { icon: MapPin, label: "Endereços guardados" },
  { icon: Tag, label: "Promoções" },
  { icon: HelpCircle, label: "Centro de ajuda" },
  { icon: Cog, label: "Definições" },
  { icon: Info, label: "Sobre a Kuenda" },
];

export default function ProfilePage() {
  const initials = user.fullName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-card p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand">
          {initials}
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium">{user.fullName}</div>
          <div className="text-xs text-muted">{user.phone}</div>
        </div>
        <button className="text-muted" aria-label="Definições">
          <Settings size={16} />
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl bg-card">
        {menu.map(({ icon: Icon, label }, i) => (
          <button
            key={label}
            className={`flex w-full items-center gap-3 px-4 py-3.5 text-sm ${
              i ? "border-t border-edge" : ""
            }`}
          >
            <Icon size={16} className="text-soft" />
            <span className="flex-1 text-left">{label}</span>
            <ChevronRight size={14} className="text-muted" />
          </button>
        ))}
      </div>

      <Link
        href="/"
        className="flex w-full items-center justify-center rounded-2xl border border-danger/30 py-3 text-sm font-medium text-danger"
      >
        SAIR DA CONTA
      </Link>
    </div>
  );
}
