import { AdminLogin } from "@/components/AdminLogin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin · Momentum", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="min-h-dvh grid place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-7">
          <span className="font-extrabold text-2xl tracking-tight">
            MO<span className="text-lime">/</span>MENTUM
          </span>
          <p className="mt-2 text-sm text-muted">Sign in to the admin dashboard</p>
        </div>
        <AdminLogin />
      </div>
    </main>
  );
}
