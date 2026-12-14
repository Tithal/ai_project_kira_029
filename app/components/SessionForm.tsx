"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function SessionForm({ sessionId = "", edit = false }: { sessionId?: string; edit?: boolean }) {
  const router = useRouter();
  const [chronicle, setChronicle] = useState(edit ? "Партія знайшла вхід до стародавніх руїн." : "");
  const [fileError, setFileError] = useState("");
  const [preview, setPreview] = useState("");

  function validateFile(file: File | undefined) {
    setFileError("");
    setPreview("");
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setFileError("Дозволені лише JPG або PNG.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileError("Розмір файлу не може перевищувати 5 МБ.");
      return;
    }
    setPreview(URL.createObjectURL(file));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fileError) return;
    router.push(`/sessions/${sessionId || "session-1"}`);
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium">Номер сесії
          <input name="number" type="number" required min={1} defaultValue={edit ? 1 : 3} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Назва
          <input name="title" required defaultValue={edit ? "Покинуте підземелля" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
      </div>
      <label className="block text-sm font-medium">Дата проведення
        <input name="date" type="date" required defaultValue={edit ? "2026-11-08" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </label>
      <label className="block text-sm font-medium">Хроніка
        <textarea name="chronicle" value={chronicle} onChange={(event) => setChronicle(event.target.value)} maxLength={10000} rows={10} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        <span className="mt-1 block text-right text-xs text-slate-500">{chronicle.length}/10000</span>
      </label>
      <label className="block text-sm font-medium">Мапа локації (JPG або PNG, до 5 МБ)
        <input type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={(event) => validateFile(event.target.files?.[0])} className="mt-1 block w-full text-sm" />
      </label>
      {fileError && <p role="alert" className="text-sm text-red-600">{fileError}</p>}
      {preview && <Image src={preview} alt="Попередній перегляд мапи" width={512} height={192} unoptimized className="h-48 w-full max-w-lg rounded-lg object-cover" />}
      <button type="submit" className="rounded-md bg-violet-700 px-4 py-2 font-semibold text-white">Зберегти сесію</button>
    </form>
  );
}
