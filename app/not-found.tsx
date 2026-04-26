import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-10">
      <section className="card p-6">
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-slate-600">The route you requested does not exist.</p>
        <Link
          href="/"
          className="mt-4 inline-flex rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white"
        >
          Return home
        </Link>
      </section>
    </main>
  );
}
