import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-semibold mb-4">สมัครสมาชิก</h1>
        <p className="text-sm text-slate-600 mb-6">สร้างบัญชีเพื่อจัดการกรมธรรม์และการชำระเงิน</p>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">ชื่อ</label>
            <input type="text" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="ชื่อ" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">นามสกุล</label>
            <input type="text" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="นามสกุล" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">อีเมล</label>
            <input type="email" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">รหัสผ่าน</label>
            <input type="password" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full rounded-2xl bg-amber-500 text-white py-3 text-sm font-semibold">สมัครสมาชิก</button>
        </form>
        <p className="text-sm text-slate-500 mt-6">
          มีบัญชีอยู่แล้ว? <Link href="/login" className="text-amber-600 font-medium">เข้าสู่ระบบ</Link>
        </p>
      </div>
    </main>
  );
}
