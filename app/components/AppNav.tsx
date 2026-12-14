import Link from "next/link";

export function AppNav() {
  return (
    <header className="border-b border-slate-800 bg-slate-950 text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/campaigns" className="text-lg font-bold">
          D&D Manager
        </Link>
        <div className="flex gap-4 text-sm">
          <Link href="/campaigns" className="hover:text-violet-300">Мої кампанії</Link>
          <Link href="/catalog" className="hover:text-violet-300">Каталог</Link>
          <Link href="/" className="hover:text-violet-300">Профіль</Link>
        </div>
      </nav>
    </header>
  );
}
