import { BottomNav } from "@/components/BottomNav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-md flex-col bg-night">
      <div className="no-scrollbar flex-1 overflow-y-auto">{children}</div>
      <BottomNav />
    </div>
  );
}
