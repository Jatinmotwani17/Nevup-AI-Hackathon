import Link from "next/link";

interface HeaderProps {
  userId?: string;
}

export function Header({ userId }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="shell flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
          NevUp Behavioral Dashboard
        </Link>
        {userId ? (
          <nav className="flex items-center gap-2 text-sm">
            <Link href={`/dashboard/${userId}`} className="nav-link">
              Overview
            </Link>
            <Link href={`/dashboard/${userId}/heatmap`} className="nav-link">
              Heatmap
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
