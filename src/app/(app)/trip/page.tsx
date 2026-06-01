"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Share2,
  Star,
  CheckCircle2,
} from "lucide-react";
import { MockMap } from "@/components/MockMap";
import { driver, tripDetails, formatKz } from "@/lib/data";

export default function TripPage() {
  const [stage, setStage] = useState<"ongoing" | "done">("ongoing");

  if (stage === "done") {
    return <CompletedScreen onRestart={() => setStage("ongoing")} />;
  }

  return (
    <div className="relative flex h-full flex-col">
      {/* Header overlay */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 p-4">
        <Link
          href="/home"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-soft"
        >
          <ArrowLeft size={16} />
        </Link>
        <span className="text-sm">A caminho</span>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MockMap showCar />
      </div>

      {/* Driver sheet */}
      <div className="relative z-10 space-y-4 rounded-t-3xl bg-card p-4">
        <div className="mx-auto h-1 w-10 rounded-full bg-edge" />
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand">
            {driver.name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm font-medium">
              {driver.name}
              <span className="flex items-center gap-0.5 text-xs text-warn">
                <Star size={12} fill="currentColor" /> {driver.rating}
              </span>
            </div>
            <div className="text-xs text-muted">
              {driver.car} · {driver.plate}
            </div>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-night">
            <Phone size={16} />
          </button>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 rounded-xl bg-raised p-3">
            <div className="text-xs text-muted">Chegada em</div>
            <div className="mt-0.5 text-lg font-semibold text-brand">
              {tripDetails.eta}
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-raised p-3">
            <div className="text-xs text-muted">Distância</div>
            <div className="mt-0.5 text-lg font-semibold">
              {tripDetails.distance}
            </div>
          </div>
        </div>

        <button className="flex w-full items-center justify-between rounded-xl bg-raised p-3 text-sm">
          <span className="text-soft">
            Partilhe a sua viagem com amigos e familiares.
          </span>
          <Share2 size={16} className="text-muted" />
        </button>

        <div className="flex gap-2">
          <Link
            href="/home"
            className="flex-1 rounded-2xl border border-edge py-3 text-center text-sm"
          >
            Cancelar corrida
          </Link>
          <button
            onClick={() => setStage("done")}
            className="flex-1 rounded-2xl bg-brand py-3 text-sm font-semibold text-night"
          >
            Terminei a viagem
          </button>
        </div>
      </div>
    </div>
  );
}

function CompletedScreen({ onRestart }: { onRestart: () => void }) {
  const [rating, setRating] = useState(5);

  return (
    <div className="flex min-h-full flex-col bg-night">
      <div className="bg-brand pt-12 pb-8 text-center text-night">
        <CheckCircle2 className="mx-auto" size={44} />
        <div className="mt-2 text-sm font-medium">Chegou ao destino!</div>
        <div className="mt-1 text-3xl font-bold">{formatKz(tripDetails.price)}</div>
        <div className="text-xs opacity-80">PAGO EM DINHEIRO</div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="rounded-2xl bg-card p-4 text-center">
          <div className="text-sm">Avalie a sua experiência</div>
          <div className="my-3 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                aria-label={`${n} estrelas`}
              >
                <Star
                  size={28}
                  className={n <= rating ? "text-warn" : "text-edge"}
                  fill={n <= rating ? "currentColor" : "transparent"}
                />
              </button>
            ))}
          </div>
          <div className="text-xs text-soft">
            {rating === 5 ? "Excelente viagem!" : "Obrigado pelo seu feedback."}
          </div>
          <button
            onClick={onRestart}
            className="mt-3 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-night"
          >
            ENVIAR AVALIAÇÃO
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand">
            {driver.name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">{driver.name}</div>
            <div className="text-xs text-muted">
              {driver.car} · {driver.plate}
            </div>
          </div>
          <span className="flex items-center gap-0.5 text-xs text-warn">
            <Star size={12} fill="currentColor" /> {driver.rating}
          </span>
        </div>
      </div>
    </div>
  );
}
