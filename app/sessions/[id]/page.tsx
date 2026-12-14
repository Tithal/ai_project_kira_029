import Link from "next/link";
import { sessions } from "@/app/lib/mock";

export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = sessions.find((item) => item.id === id) ?? sessions[0];
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <Link href="/campaigns/camp-1" className="text-sm text-violet-700">← До журналу кампанії</Link>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Сесія #{session.number} · {session.date}</p>
          <h1 className="text-3xl font-bold">{session.title}</h1>
        </div>
        <Link href={`/sessions/${session.id}/edit`} className="rounded-md bg-violet-700 px-3 py-2 text-sm font-semibold text-white">Редагувати сесію</Link>
      </div>
      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold">Хроніка</h2>
        <p className="mt-2 whitespace-pre-wrap text-slate-700">{session.chronicle}</p>
      </article>
    </main>
  );
}
