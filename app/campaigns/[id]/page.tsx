import Link from "next/link";
import { characters } from "@/app/lib/mock";
import { CampaignSearch } from "@/app/components/CampaignSearch";

export default async function CampaignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div>
          <p className="text-sm text-slate-500">Кампанія · GM: Олена</p>
          <h1 className="text-3xl font-bold">{id === "camp-2" ? "Тіні Кортана" : "Підземелля дракона"}</h1>
        </div>
        <div className="flex gap-2">
          <Link href={`/campaigns/${id}/edit`} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold">Редагувати кампанію</Link>
          <Link href={`/campaigns/${id}/sessions/new`} className="rounded-md bg-violet-700 px-3 py-2 text-sm font-semibold text-white">Додати сесію</Link>
        </div>
      </div>
      <p className="mt-3 text-slate-600">Небезпечна подорож у спотворені землі. Публічна · Код: DND123</p>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Склад партії</h2>
          <Link href={`/campaigns/${id}/characters/new`} className="text-sm font-semibold text-violet-700">Створити анкету персонажа</Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {characters.map((character) => (
            <Link key={character.id} href={`/characters/${character.id}`} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-300">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{character.name}</h3>
                  <p className="text-sm text-slate-600">{character.race} · {character.className} · Рівень {character.level}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-500">Гравець: {character.player}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-bold">Журнал сесій</h2>
        <CampaignSearch />
      </section>
    </main>
  );
}
