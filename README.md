# Kuenda — Web App (MVP)

App de mobilidade construído em **Next.js 16 + React 19 + Tailwind v4 + TypeScript**. UI fiel aos mockups: tema escuro, verde lima de marca, e fluxo completo de onboarding → corrida → carteira → perfil.

> Estado: **MVP de UI com dados mock.** Sem autenticação real, sem mapa real, sem pagamentos. Pronto para evoluir.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 (config em `globals.css`) |
| Ícones | lucide-react |
| Fontes | Geist (via `next/font`) |
| Deploy | Vercel |

## Ecrãs

| Rota | O que faz |
|---|---|
| `/` | Onboarding (logo, CTAs Entrar / Telefone, features) |
| `/home` | Mapa + barra de pesquisa + tipos de corrida (KuendaX/Go/Moto) + confirmar corrida |
| `/trip` | Corrida a caminho (mapa com carro, motorista, ETA, partilhar) + ecrã de fim de viagem com avaliação |
| `/wallet` | Saldo, ações rápidas, transações recentes |
| `/profile` | Perfil, menu de definições, sair |

A navegação inferior fixa (Início / Atividade / Carteira / Conta) está em `src/components/BottomNav.tsx`.

## Estrutura

```
src/
├── app/
│   ├── layout.tsx          # root layout (fonte, viewport, tema escuro)
│   ├── globals.css         # cores/tema da marca (Tailwind v4 @theme)
│   ├── page.tsx            # onboarding ("VAI COM KUENDA")
│   └── (app)/              # route group com bottom nav
│       ├── layout.tsx
│       ├── home/page.tsx
│       ├── trip/page.tsx
│       ├── wallet/page.tsx
│       └── profile/page.tsx
├── components/
│   ├── KuendaLogo.tsx      # logo SVG inline
│   ├── MockMap.tsx         # mapa fake em SVG (substituir por Mapbox depois)
│   └── BottomNav.tsx
└── lib/
    └── data.ts             # dados mock + formatKz()
```

## Correr localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

## Deploy na Vercel

### 1. Push para o GitHub

```bash
git init
git add .
git commit -m "feat: MVP UI da Kuenda"
git branch -M main
git remote add origin git@github.com:<o-teu-user>/kuenda.git
git push -u origin main
```

### 2. Importar na Vercel

1. Abre [vercel.com/new](https://vercel.com/new)
2. Importa o repositório `kuenda`
3. Vercel deteta automaticamente Next.js — clica **Deploy**
4. ~60 segundos depois, a app está em `kuenda-<hash>.vercel.app`

> **Não precisas de variáveis de ambiente** para este MVP (não há BD nem APIs externas). Quando ligares BD/auth/mapas reais, adiciona-as em *Project Settings → Environment Variables*.

### Deploy contínuo

Cada `git push` para a branch `main` faz deploy de produção automaticamente. Branches PR geram URLs de preview.

## Próximos passos (roadmap)

- **Autenticação por telefone** → [Clerk](https://clerk.com) ou Supabase Auth
- **Base de dados** → [Supabase](https://supabase.com) ou [Neon](https://neon.tech) (Postgres)
- **Mapa real** → [Mapbox GL](https://docs.mapbox.com/mapbox-gl-js) ou Google Maps Platform (substituir `MockMap.tsx`)
- **Tracking do motorista em tempo real** → Supabase Realtime ou [Pusher](https://pusher.com) (Vercel serverless não suporta WebSockets persistentes)
- **Pagamentos** → Stripe (cartão) + integração Multicaixa Express (requer parceria)
- **App do motorista** → projeto Next.js separado, mesmo backend

## Notas de design

- Cores definidas em `src/app/globals.css` no bloco `@theme` — usa-se `bg-night`, `text-brand`, `border-edge` etc.
- Layout mobile-first com `max-w-md` no container — em desktop fica centrado a 448px (parece um telemóvel).
- Mapa atual é SVG estático (`MockMap.tsx`) para evitar dependência de API key. Quando ligares Mapbox, substitui o componente mantendo a mesma interface.
