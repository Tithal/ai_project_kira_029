"use client";

import { useState } from "react";
import Link from "next/link";

const campaigns = [
  { id: "camp-1", title: "Підземелля дракона", description: "Небезпечна подорож у спотворені землі." },
  { id: "camp-2", title: "Тіні Кортана", description: "Політичні інтриги та таємниці магічного міста." },
];

export function PublicCatalog() {
  const [reported, setReported] = useState<string[]>([]);
  const [confirmation, setConfirmation] = useState("");

  function report(id: string, reason: string) {
    if (reported.includes(id)) {
      setConfirmation("Скаргу вже надіслано.");
      return;
    }
    setReported((current) => [...current, id]);
    setConfirmation(`Скаргу прийнято: ${reason}.`);
  }

  return (
    <div className="space-y-4">
      {confirmation && <p role="status" className="rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{confirmation}</p>}
      {campaigns.map((campaign) => (
        <article key={campaign.id} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-xl font-semibold">{campaign.title}</h2>
              <p className="mt-1 text-slate-600">{campaign.description}</p>
            </div>
            <Link href={`/campaigns/${campaign.id}`} className="self-start rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold">Відкрити</Link>
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4">
            <span className="text-sm text-slate-500">Поскаржитися:</span>
            <button type="button" disabled={reported.includes(campaign.id)} onClick={() => report(campaign.id, "Контент 18+")} className="rounded-md border px-3 py-1.5 text-sm disabled:opacity-50">Контент 18+</button>
            <button type="button" disabled={reported.includes(campaign.id)} onClick={() => report(campaign.id, "Спам")} className="rounded-md border px-3 py-1.5 text-sm disabled:opacity-50">Спам</button>
          </div>
        </article>
      ))}
    </div>
  );
}
