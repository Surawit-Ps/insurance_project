import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="text-2xl font-semibold text-amber-600">ThaiLife</Link>
        <nav className="flex items-center gap-5 text-slate-700">
          <Link href="/dashboard" className="hover:text-amber-600">แดชบอร์ด</Link>
          <Link href="/payment" className="hover:text-amber-600">ชำระเงิน</Link>
          <Link href="/login" className="hover:text-amber-600">เข้าสู่ระบบ</Link>
        </nav>
      </div>
    </header>
  );
}
