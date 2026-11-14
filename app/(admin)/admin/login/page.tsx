"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

function FormLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const [err, setErr] = useState("");
  const [load, setLoad] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoad(true);
    setErr("");
    const r = await signIn("credentials", { email: fd.get("email"), password: fd.get("password"), redirect: false });
    setLoad(false);
    if (r?.error) return setErr("Email atau sandi salah, atau terlalu banyak percobaan. Coba lagi beberapa menit lagi.");
    const tujuan = params.get("callbackUrl") || "/admin";
    router.replace(tujuan.startsWith("/admin") ? tujuan : "/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-4 mt-10 max-w-sm space-y-4 sm:mx-auto sm:mt-16 rounded-xl border bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Masuk Admin BANI MANTAP</h1>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">Sandi</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
      </div>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button disabled={load} className="min-h-11 w-full rounded-lg bg-emerald-600 px-4 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60">
        {load ? "Memeriksa..." : "Masuk"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <FormLogin />
    </Suspense>
  );
}
