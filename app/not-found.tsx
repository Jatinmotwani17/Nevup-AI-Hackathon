import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-10">
      <section className="card card-strong p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Not Found</p>
        <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-slate-600">The route you requested does not exist.</p>
        <Link href="/" className="btn btn-primary mt-4">
          Return home
        </Link>
      </section>
    </main>
  );
}
