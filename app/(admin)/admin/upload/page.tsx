"use client";
import { useState } from "react";
export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>("");
  const [type, setType] = useState("capaian");
  async function upload() {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("type", type);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const j = await r.json();
    setResult(JSON.stringify(j, null, 2));
  }
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-xl font-bold text-slate-900">Upload Excel</h1>
      <p className="mt-1 text-sm text-slate-600">Upload PROJEK CAPAIAN DEWAN FINAL.xlsx atau LAP.PENDAMPINGAN BONGSOR.xlsx — auto parse & preview agregat sebelum publish.</p>
      <div className="mt-4 flex gap-2">
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Jenis file" className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm sm:w-auto">
          <option value="capaian">Capaian Dewan</option>
          <option value="bongsor">Bongsor</option>
        </select>
      </div>
      <input type="file" accept=".xlsx,.xls" onChange={(e) => setFile(e.target.files?.[0] || null)} className="mt-4 block w-full text-sm file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-stone-100 file:px-4 file:font-medium" />
      <button onClick={upload} className="mt-3 min-h-11 w-full cursor-pointer rounded-full bg-emerald-700 px-5 text-sm font-medium text-white hover:bg-emerald-800 sm:w-auto">Upload & Preview</button>
      {result && <pre className="mt-4 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">{result}</pre>}
    </div>
  );
}
