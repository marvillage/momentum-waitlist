import { getAllSignups } from "@/lib/waitlist";
import { logout } from "./login/actions";

export const dynamic = "force-dynamic";

export default async function Admin() {
  const signups = await getAllSignups();

  return (
    <main className="max-w-5xl mx-auto px-5 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-lime font-bold">Admin</div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Waitlist · {signups.length}</h1>
        </div>
        <div className="flex items-center gap-2">
          <a href="/api/admin/csv" className="rounded-lg bg-lime text-ground font-bold text-sm px-4 py-2.5 hover:brightness-105 transition">
            Export CSV ↓
          </a>
          <form action={logout}>
            <button type="submit" className="rounded-lg border border-line text-muted font-semibold text-sm px-4 py-2.5 hover:text-ink hover:border-ink/30 transition">
              Sign out
            </button>
          </form>
        </div>
      </div>

      {signups.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-muted">No signups yet.</div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted border-b border-line">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Occupation</th>
                  <th className="px-4 py-3 font-semibold">Challenge</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Joined</th>
                </tr>
              </thead>
              <tbody>
                {signups.map((s, i) => (
                  <tr key={s.id} className="border-b border-line/60 last:border-0 align-top">
                    <td className="px-4 py-3 text-muted tabular-nums">{signups.length - i}</td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{s.name}</td>
                    <td className="px-4 py-3 text-muted whitespace-nowrap">{s.email}</td>
                    <td className="px-4 py-3 text-muted">{s.occupation || "—"}</td>
                    <td className="px-4 py-3 text-muted max-w-xs">{s.challenge || "—"}</td>
                    <td className="px-4 py-3 text-muted whitespace-nowrap">
                      {new Date(s.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}
