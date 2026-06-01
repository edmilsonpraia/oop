import {
  Plus,
  History,
  Tag,
  CreditCard,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { recentTransactions, user, formatKz } from "@/lib/data";

const actions = [
  { icon: Plus, label: "Adicionar" },
  { icon: History, label: "Histórico" },
  { icon: Tag, label: "Promoções" },
  { icon: CreditCard, label: "Cartões" },
];

export default function WalletPage() {
  return (
    <div className="space-y-4 p-4">
      <h1 className="text-lg font-semibold">Carteira</h1>

      <div className="rounded-2xl bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted">Saldo disponível</div>
            <div className="mt-1 text-2xl font-bold">{formatKz(user.balance)}</div>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-night">
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {actions.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-card py-3 text-[11px]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-raised text-brand">
              <Icon size={16} />
            </div>
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-medium">Transações recentes</h2>
          <button className="text-xs text-brand">Ver todas</button>
        </div>
        <div className="space-y-2">
          {recentTransactions.map((t) => {
            const incoming = t.amount > 0;
            return (
              <div
                key={t.id}
                className="flex items-center gap-3 rounded-xl bg-card p-3"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    incoming
                      ? "bg-brand/15 text-brand"
                      : "bg-raised text-soft"
                  }`}
                >
                  {incoming ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted">{t.date}</div>
                </div>
                <div
                  className={`text-sm font-semibold ${
                    incoming ? "text-brand" : ""
                  }`}
                >
                  {incoming ? "+" : ""}
                  {formatKz(t.amount)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
