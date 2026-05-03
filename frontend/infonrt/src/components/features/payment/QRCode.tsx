export default function QRCode() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <div className="mx-auto mb-5 h-60 w-60 rounded-3xl bg-slate-100 flex items-center justify-center">
        <span className="text-slate-400">QR Code</span>
      </div>
      <p className="text-slate-600">สแกนเพื่อชำระเงินได้ทันที</p>
    </div>
  );
}
