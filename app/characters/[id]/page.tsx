import Link from "next/link";

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <Link href="/campaigns/camp-1" className="text-sm text-violet-700">← До кампанії</Link>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Анкета персонажа · Олена</p>
          <h1 className="text-3xl font-bold">Елінор</h1>
        </div>
        <Link href={`/characters/${id}/edit`} className="rounded-md bg-violet-700 px-3 py-2 text-sm font-semibold text-white">Редагувати</Link>
      </div>
      <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
        <div><span className="text-sm text-slate-500">Раса</span><p className="font-semibold">Ельф</p></div>
        <div><span className="text-sm text-slate-500">Клас</span><p className="font-semibold">Рейнджер</p></div>
        <div><span className="text-sm text-slate-500">Рівень</span><p className="font-semibold">7</p></div>
        <div><span className="text-sm text-slate-500">Останнє оновлення</span><p className="font-semibold">14.12.2026, 22:15</p></div>
        <div className="sm:col-span-2"><span className="text-sm text-slate-500">Нотатки</span><p className="mt-1">Шукає зниклу братію лісу.</p></div>
      </div>
    </main>
  );
}
