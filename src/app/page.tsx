import Image from "next/image";
import Link from "next/link";
import { Shield, Clock, MapPin, CreditCard, User, Phone } from "lucide-react";

const features = [
  { icon: Shield, label: "Seguro" },
  { icon: Clock, label: "Rápido" },
  { icon: MapPin, label: "Confiável" },
  { icon: CreditCard, label: "Várias formas de pagamento" },
];

export default function OnboardingPage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col bg-night">
      {/* Hero — só logo + carro + estradas. Aspect fixo corta antes do
          "VAI COM KUENDA" baked-in da imagem (evita duplicação com o body) */}
      <div className="relative aspect-square overflow-hidden">
        {/* offset negativo crops o status-bar do mockup */}
        <div className="absolute inset-x-0 -top-14 bottom-0">
          <Image
            src="/kuenda-hero.jpeg"
            alt="Kuenda"
            fill
            priority
            sizes="(max-width: 448px) 100vw, 448px"
            className="object-cover object-top"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-night" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight">VAI COM</h1>
          <h1 className="text-4xl font-bold text-brand">KUENDA</h1>
          <p className="mx-auto mt-3 max-w-xs text-sm text-soft">
            O aplicativo de mobilidade que te leva mais longe. Rápido, seguro e confiável.
          </p>
          <div className="mt-4 flex justify-center gap-1.5">
            <span className="h-1.5 w-5 rounded-full bg-brand" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted/60" />
          </div>
        </div>

        <div className="mt-auto space-y-3 pt-6">
          <Link
            href="/home"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand font-semibold text-night transition-opacity hover:opacity-90"
          >
            <User size={18} />
            Entrar / Criar conta
          </Link>
          <Link
            href="/home"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-brand/40 text-brand transition-colors hover:bg-brand/10"
          >
            <Phone size={18} />
            Continuar com número de telefone
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-2 text-center">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-card text-brand">
                <Icon size={18} />
              </div>
              <span className="text-[10px] leading-tight text-soft">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
