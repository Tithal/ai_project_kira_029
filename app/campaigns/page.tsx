import Link from "next/link";
import { JoinCampaignForm } from "@/app/components/JoinCampaignForm";

export default function CampaignsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Ваші кампанії</p>
          <h1 className="text-3xl font-bold">Кампанії</h1>
        </div>
        <Link href="/campaigns/new" className="rounded-md bg-violet-700 px-4 py-2 font-semibold text-white">Створити кампанію</Link>
      </div>
      <div className="mt-6">
        <JoinCampaignForm />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Link href="/campaigns/camp-1" className="rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-300">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Підземелля дракона</h2>
            <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-semibold text-violet-700">GM</span>
          </div>
          <p className="mt-2 text-slate-600">Небезпечна подорож у спотворені землі.</p>
          <p className="mt-4 text-sm text-slate-500">Код: DND123</p>
        </Link>
        <Link href="/campaigns/camp-2" className="rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-300">
          <div className="flex justify-between">
            <h2 className="text-xl font-semibold">Тіні Кортана</h2>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">Гравець</span>
          </div>
          <p className="mt-2 text-slate-600">Політичні інтриги та таємниці магічного міста.</p>
        </Link>
      </div>
    </main>
  );
}
