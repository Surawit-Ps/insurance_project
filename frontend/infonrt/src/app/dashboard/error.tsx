"use client";

import { useEffect } from "react";

export default function DashboardError({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="rounded-3xl bg-white p-10 shadow-sm text-slate-700">
        <h1 className="text-2xl font-semibold mb-2">เกิดข้อผิดพลาด</h1>
        <p>ไม่สามารถโหลดแดชบอร์ดได้ กรุณาลองใหม่อีกครั้ง</p>
      </div>
    </div>
  );
}
