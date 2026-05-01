"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Policy {
  ID?: string;
  PolicyNumber?: string;
  CustomerID: string;
  PlanID: string;
  Status: string;
  StartDate: string;
  EndDate: string;
  PremiumAmount: number;
  Plan?: {
    Name: string;
    Coverage: string;
  };
}

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from the API
    // For now, showing sample data
    const samplePolicies: Policy[] = [
      {
        PolicyNumber: "POL-000001",
        CustomerID: "1234567890123",
        PlanID: "PL-000001",
        Status: "active",
        StartDate: "2026-01-01",
        EndDate: "2027-01-01",
        PremiumAmount: 150,
        Plan: { Name: "แผนคุ้มครองพื้นฐาน (Basic Care)", Coverage: "OPD/IPD" }
      },
      {
        PolicyNumber: "POL-000002",
        CustomerID: "1234567890123",
        PlanID: "PL-000002",
        Status: "pending",
        StartDate: "2026-05-01",
        EndDate: "2027-05-01",
        PremiumAmount: 250,
        Plan: { Name: "แผนคุ้มครองครอบครัว (Family Shield)", Coverage: "ครอบครัว" }
      }
    ];
    setPolicies(samplePolicies);
    setLoading(false);
  }, []);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, string> = {
      active: "bg-green-100 text-green-800",
      pending: "bg-amber-100 text-amber-800",
      expired: "bg-gray-100 text-gray-800",
      cancelled: "bg-red-100 text-red-800"
    };
    const statusLabels: Record<string, string> = {
      active: "คุ้มครอง",
      pending: "รอพิจารณา",
      expired: "หมดอายุ",
      cancelled: "ยกเลิก"
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status] || statusConfig.pending}`}>
        {statusLabels[status] || status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">ไทย</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">ไทยประกันชีวิต</h1>
                <p className="text-xs text-gray-500">Thai Life Insurance</p>
              </div>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/#products" className="text-gray-700 hover:text-amber-600 transition-colors">ผลิตภัณฑ์</Link>
              <Link href="/policies" className="text-amber-600 font-medium">กรมธรรม์ของฉัน</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">กรมธรรม์ของฉัน</h1>
            <p className="text-gray-600">จัดการและติดตามกรมธรรม์ประกันของคุณ</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
            </div>
          ) : policies.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📄</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ยังไม่มีกรมธรรม์</h3>
              <p className="text-gray-600 mb-6">เริ่มต้นคุ้มครองวันนี้ด้วยแผนประกันที่เหมาะสมกับคุณ</p>
              <Link
                href="/#products"
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                ดูแผนประกัน
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {policies.map((policy, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{policy.PolicyNumber}</h3>
                        {getStatusBadge(policy.Status)}
                      </div>
                      <p className="text-gray-600">{policy.Plan?.Name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-amber-600">{policy.PremiumAmount.toLocaleString()} บาท</p>
                      <p className="text-sm text-gray-500">เบี้ยประกันรายปี</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">วันที่เริ่มต้น</p>
                      <p className="font-medium text-gray-900">
                        {new Date(policy.StartDate).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">วันที่สิ้นสุด</p>
                      <p className="font-medium text-gray-900">
                        {new Date(policy.EndDate).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">ลูกค้า ID</p>
                      <p className="font-medium text-gray-900">{policy.CustomerID}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">ความคุ้มครอง</p>
                      <p className="font-medium text-gray-900">{policy.Plan?.Coverage}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-xl font-medium transition-colors">
                      ดาวน์โหลดกรมธรรม์
                    </button>
                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-xl font-medium transition-colors">
                      ติดต่อสนับสนุน
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2026 ไทยประกันชีวิต จำกัด มหาชน. สงวนลิขสิทธิ์.
          </p>
        </div>
      </footer>
    </div>
  );
}
