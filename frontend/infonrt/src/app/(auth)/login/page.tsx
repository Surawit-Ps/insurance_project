import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-semibold mb-4">เข้าสู่ระบบ</h1>
        <p className="text-sm text-slate-600 mb-6">กรุณาใส่อีเมลและรหัสผ่านเพื่อเข้าสู่ระบบ</p>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">อีเมล</label>
            <input type="email" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">รหัสผ่าน</label>
            <input type="password" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full rounded-2xl bg-amber-500 text-white py-3 text-sm font-semibold">เข้าสู่ระบบ</button>
        </form>
        <p className="text-sm text-slate-500 mt-6">
          ยังไม่มีบัญชี? <Link href="/register" className="text-amber-600 font-medium">สมัครสมาชิก</Link>
        </p>
      </div>
    </main>
  );
}
