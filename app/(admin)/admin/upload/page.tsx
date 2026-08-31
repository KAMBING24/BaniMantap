"use client";
import { useState } from "react";
export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>("");
  async function upload() {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const j = await r.json();
    setResult(JSON.stringify(j, null, 2));
  }
  return (
    <div>
      <h1 className="text-xl font-bold">Upload Excel</h1>
      <p className="text-sm text-stone-600">Upload PROJEK CAPAIAN DEWAN FINAL.xlsx (15 sheet) atau LAP.PENDAMPINGAN BONGSOR.xlsx (10 sheet) — auto parse & preview agregat sebelum publish.</p>
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="mt-4" />
      <button onClick={upload} className="mt-2 rounded-lg bg-emerald-700 px-4 py-2 text-white">Upload & Preview</button>
      <pre className="mt-4 rounded bg-stone-100 p-4 text-xs">{result}</pre>
    </div>
  );
}
