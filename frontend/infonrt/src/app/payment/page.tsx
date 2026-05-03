import Link from "next/link";

export default function PaymentPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold mb-3">ชำระเงินกรมธรรม์</h1>
          <p className="text-slate-600 mb-6">เลือกช่องทางการชำระเงินหรือสร้าง QR Code เพื่อสแกน</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-6">
              <h2 className="text-xl font-semibold mb-3">ช่องทางออนไลน์</h2>
              <p className="text-slate-600 mb-4">ตรวจสอบยอดและสถานะการชำระเงินของคุณ</p>
              <Link href="/payment/qr" className="inline-flex rounded-2xl bg-amber-500 px-5 py-3 text-white font-semibold">สร้าง QR Code</Link>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <h2 className="text-xl font-semibold mb-3">ช่องทางธนาคาร</h2>
              <p className="text-slate-600">โอนเงินผ่านบัญชีธนาคาร แล้วอัปโหลดหลักฐานการชำระ</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
