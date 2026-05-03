import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold mb-3">แดชบอร์ด</h1>
          <p className="text-slate-600 mb-6">สรุปสภาพกรมธรรม์และยอดการชำระเงินล่าสุดของคุณ</p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold mb-2">กรมธรรม์ทั้งหมด</h2>
              <p className="text-3xl text-amber-600">12</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold mb-2">ชำระเงินแล้ว</h2>
              <p className="text-3xl text-emerald-600">8</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold mb-2">ยอดค้างชำระ</h2>
              <p className="text-3xl text-rose-600">฿1,280</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/payment" className="inline-flex rounded-2xl bg-amber-500 px-5 py-3 text-white font-semibold">ดูการชำระเงิน</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
