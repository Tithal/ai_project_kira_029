"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function CharacterForm({ characterId = "", edit = false }: { characterId?: string; edit?: boolean }) {
  const router = useRouter();
  const [notes, setNotes] = useState(edit ? "Шукає зниклу братію лісу." : "");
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
    router.push(`/characters/${characterId || "char-1"}`);
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Ім&apos;я героя
          <input name="name" required defaultValue={edit ? "Елінор" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Раса
          <input name="race" required defaultValue={edit ? "Ельф" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Клас
          <input name="className" required defaultValue={edit ? "Рейнджер" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Рівень (1–20)
          <input name="level" type="number" required min={1} max={20} defaultValue={edit ? 7 : 1} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        </label>
      </div>
      <label className="block text-sm font-medium">Характеристики
        <input name="stats" defaultValue={edit ? "СИЛ 12, СПР 18, ТІЛ 14" : ""} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </label>
      <label className="block text-sm font-medium">Нотатки
        <textarea name="notes" value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={3000} rows={7} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
        <span className="mt-1 block text-right text-xs text-slate-500">{notes.length}/3000</span>
      </label>
      <label className="block text-sm font-medium">Портрет (JPG або PNG, до 5 МБ)
        <input type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={(event) => validateFile(event.target.files?.[0])} className="mt-1 block w-full text-sm" />
      </label>
      {fileError && <p role="alert" className="text-sm text-red-600">{fileError}</p>}
      {preview && <Image src={preview} alt="Попередній перегляд портрета" width={160} height={160} unoptimized className="h-40 w-40 rounded-lg object-cover" />}
      <button type="submit" className="rounded-md bg-violet-700 px-4 py-2 font-semibold text-white">Зберегти анкету</button>
    </form>
  );
}
