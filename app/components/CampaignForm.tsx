"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CampaignForm({ edit = false }: { edit?: boolean }) {
  const router = useRouter();
  const [titleError, setTitleError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    if (!title) {
      setTitleError("Введіть назву кампанії.");
      return;
    }
    setTitleError("");
    router.push("/campaigns/camp-1");
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
      <label className="block text-sm font-medium">Назва кампанії *
        <input name="title" defaultValue={edit ? "Підземелля дракона" : ""} required className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </label>
      {titleError && <p role="alert" className="text-sm text-red-600">{titleError}</p>}
      <label className="block text-sm font-medium">Опис
        <textarea name="description" defaultValue={edit ? "Небезпечна подорож у спотворені землі." : ""} rows={5} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </label>
      <label className="block text-sm font-medium">Ігрова система
        <input name="system" defaultValue={edit ? "D&D 5e" : "D&D 5e"} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </label>
      <label className="flex items-center gap-3 text-sm font-medium">
        <input name="public" type="checkbox" defaultChecked={edit} className="h-4 w-4" />
        Публічна кампанія
      </label>
      {edit && (
        <div className="rounded-md bg-slate-100 px-3 py-2 text-sm">
          Код запрошення: <strong>DND123</strong>
        </div>
      )}
      <div className="flex gap-3">
        <button type="submit" className="rounded-md bg-violet-700 px-4 py-2 font-semibold text-white">
          {edit ? "Зберегти кампанію" : "Створити кампанію"}
        </button>
        {edit && (
          <button type="button" onClick={() => router.push("/campaigns/camp-1")} className="rounded-md border border-slate-300 px-4 py-2">Скасувати</button>
        )}
      </div>
    </form>
  );
}
