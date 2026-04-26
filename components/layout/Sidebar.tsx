import Link from "next/link";

interface SidebarProps {
  userId: string;
}

export function Sidebar({ userId }: SidebarProps) {
  return (
    <aside className="card h-fit p-4">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">Dashboard</h2>
      <nav className="mt-3 space-y-2 text-sm">
        <Link href={`/dashboard/${userId}`} className="block rounded-md px-3 py-2 hover:bg-slate-100">
          Session Overview
        </Link>
        <Link
          href={`/dashboard/${userId}/heatmap`}
          className="block rounded-md px-3 py-2 hover:bg-slate-100"
        >
          Behavioral Heatmap
        </Link>
      </nav>
    </aside>
  );
}
