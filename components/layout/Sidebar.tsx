import Link from "next/link";

interface SidebarProps {
  userId: string;
}

export function Sidebar({ userId }: SidebarProps) {
  return (
    <aside className="card h-fit p-4">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Dashboard</h2>
      <nav className="mt-4 space-y-2 text-sm">
        <Link href={`/dashboard/${userId}`} className="block nav-link">
          Session Overview
        </Link>
        <Link
          href={`/dashboard/${userId}/heatmap`}
          className="block nav-link"
        >
          Behavioral Heatmap
        </Link>
      </nav>
    </aside>
  );
}
