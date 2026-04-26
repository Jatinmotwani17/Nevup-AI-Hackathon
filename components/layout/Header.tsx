import Link from "next/link";

interface HeaderProps {
  userId?: string;
}

export function Header({ userId }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="shell flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-black tracking-tight text-teal-800">
          NevUp Behavioral Dashboard
        </Link>
        {userId ? (
          <nav className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Link href={`/dashboard/${userId}`} className="rounded-md px-3 py-2 hover:bg-slate-100">
              Overview
            </Link>
            <Link
              href={`/dashboard/${userId}/heatmap`}
              className="rounded-md px-3 py-2 hover:bg-slate-100"
            >
              Heatmap
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
