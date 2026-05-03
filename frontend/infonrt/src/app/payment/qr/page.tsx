export default function PaymentQrPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-semibold mb-4">QR Code การชำระเงิน</h1>
        <div className="mx-auto mb-6 w-72 h-72 rounded-3xl bg-slate-100 flex items-center justify-center">
          <span className="text-slate-400">QR Code Placeholder</span>
        </div>
        <p className="text-slate-600">สแกน QR Code นี้เพื่อชำระเงินกรมธรรม์ของคุณอย่างรวดเร็ว</p>
      </div>
    </main>
  );
}
