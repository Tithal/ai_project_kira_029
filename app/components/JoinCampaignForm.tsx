"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function JoinCampaignForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code") ?? "").trim();
    if (code === "DND123") {
      setMessage("");
      router.push("/campaigns/camp-1");
      return;
    }
    setMessage("Кампанію не знайдено");
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row">
      <label className="flex-1 text-sm font-medium">Код запрошення
        <input name="code" required pattern="[A-Za-z0-9]{6}" maxLength={6} placeholder="Напр. DND123" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 uppercase" />
      </label>
      <button type="submit" className="self-end rounded-md bg-violet-700 px-4 py-2.5 font-semibold text-white">Приєднатися</button>
      {message && <p role="alert" className="self-center text-sm text-red-600">{message}</p>}
    </form>
  );
}
