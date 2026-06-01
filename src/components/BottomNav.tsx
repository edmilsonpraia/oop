"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Activity, Wallet, User } from "lucide-react";

const tabs = [
  { href: "/home", label: "Início", icon: Home },
  { href: "/trip", label: "Atividade", icon: Activity },
  { href: "/wallet", label: "Carteira", icon: Wallet },
  { href: "/profile", label: "Conta", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="border-t border-edge bg-card/95 backdrop-blur">
      <ul className="flex">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={`flex flex-col items-center gap-1 py-3 text-[11px] transition-colors ${
                  active ? "text-brand" : "text-muted hover:text-soft"
                }`}
              >
                <Icon size={20} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
