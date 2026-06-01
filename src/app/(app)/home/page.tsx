"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Search,
  Car,
  Bike,
  ChevronRight,
  Banknote,
} from "lucide-react";
import { MockMap } from "@/components/MockMap";
import { rideOptions, user, formatKz } from "@/lib/data";

const ICONS = { x: Car, go: Car, moto: Bike } as const;

export default function HomePage() {
  const [selected, setSelected] = useState<"x" | "go" | "moto">("x");

  return (
    <div className="relative flex h-full flex-col">
      {/* Top overlay */}
      <div className="absolute inset-x-0 top-0 z-10 space-y-3 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm">
            Olá, <strong>{user.firstName}</strong> 👋
          </span>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-soft">
            <Bell size={16} />
          </button>
        </div>
        <div className="space-y-2 rounded-2xl bg-card p-3 shadow-xl shadow-black/30">
          <div className="flex items-center gap-2 rounded-xl bg-raised px-3 py-2.5 text-sm">
            <Search size={16} className="text-muted" />
            <input
              className="flex-1 bg-transparent text-soft outline-none placeholder:text-muted"
              placeholder="Para onde vamos?"
            />
          </div>
          <div className="flex items-center gap-3 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="text-sm">Casa</span>
          </div>
          <div className="flex items-center gap-3 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-warn" />
            <span className="text-sm text-soft">Adicionar destino</span>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MockMap />
      </div>

      {/* Ride selection sheet */}
      <div className="relative z-10 rounded-t-3xl bg-card p-4 shadow-2xl">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-edge" />
        <div className="space-y-2">
          {rideOptions.map((opt) => {
            const Icon = ICONS[opt.id];
            const active = selected === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelected(opt.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 transition ${
                  active
                    ? "border-brand bg-brand/10"
                    : "border-transparent bg-raised"
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-night text-brand">
                  <Icon size={18} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium">{opt.name}</div>
                  <div className="text-xs text-muted">{opt.desc}</div>
                </div>
                <div className="text-sm font-semibold">{formatKz(opt.price)}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-raised px-3 py-2.5 text-sm">
          <span className="flex items-center gap-2 text-soft">
            <Banknote size={14} /> Pagar com
          </span>
          <span className="flex items-center gap-1 font-medium">
            Dinheiro <ChevronRight size={14} className="text-muted" />
          </span>
        </div>

        <Link
          href="/trip"
          className="mt-3 flex h-12 items-center justify-center rounded-2xl bg-brand font-semibold text-night transition-opacity hover:opacity-90"
        >
          CONFIRMAR CORRIDA
        </Link>
      </div>
    </div>
  );
}
