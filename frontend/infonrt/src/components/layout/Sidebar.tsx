import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-slate-50 p-6 xl:block">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">เมนู</h2>
        </div>
        <nav className="space-y-3 text-slate-700">
          <Link href="/dashboard" className="block rounded-2xl px-3 py-2 hover:bg-white hover:text-amber-600">แดชบอร์ด</Link>
          <Link href="/payment" className="block rounded-2xl px-3 py-2 hover:bg-white hover:text-amber-600">ชำระเงิน</Link>
          <Link href="/policies" className="block rounded-2xl px-3 py-2 hover:bg-white hover:text-amber-600">ค้นหากรมธรรม์</Link>
        </nav>
      </div>
    </aside>
  );
}
