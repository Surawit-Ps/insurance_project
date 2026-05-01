"use client";

import { useState } from "react";
import Link from "next/link";
import { getInsuranceByCustomerID } from "@/lib/api";

interface CustomerData {
  first_name: string;
  last_name: string;
  gender: string;
  date_of_birth: string;
  email: string;
  phone: string;
  id_card: string;
  plan_id: string;
  premium_amount: number;
  beneficiaries: Array<{
    first_name: string;
    last_name: string;
    relationship: string;
    percentage: number;
  }>;
  hospitalization_history: Array<{
    hospital_name: string;
    admission_date: string;
    discharge_date: string;
    reason: string;
  }>;
  health_record?: {
    height: number;
    weight: number;
    underlying_diseases: string;
    smoking_status: boolean;
  };
  policy_response?: {
    plan_id: string;
    start_date: string;
    end_date: string;
    status: string;
    premium_amount: number;
  };
}

export default function PoliciesPage() {
  const [idCard, setIdCard] = useState("");
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCustomer = async () => {
    if (!idCard.trim()) {
      setError("กรุณากรอกเลขบัตรประชาชน");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await getInsuranceByCustomerID(idCard.trim());
      setCustomerData(data);
      console.log(data)
    } catch (err) {
      console.error("Failed to fetch customer data:", err);
      setError("ไม่พบข้อมูลลูกค้าหรือเกิดข้อผิดพลาดในการค้นหา");
      setCustomerData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      searchCustomer();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ไทย</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ไทยประกันชีวิต</h1>
                <p className="text-sm text-gray-500">Thai Life Insurance</p>
              </div>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/" className="text-gray-600 hover:text-amber-600 transition-colors">
                หน้าแรก
              </Link>
              <Link href="/policies" className="text-amber-600 font-medium">
                ค้นหาข้อมูล
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">ค้นหาข้อมูลกรมธรรม์</h1>
              <p className="text-gray-600">กรอกเลขบัตรประชาชนเพื่อดูข้อมูลกรมธรรม์และข้อมูลส่วนตัว</p>
            </div>

            <div className="flex gap-4 mb-6">
              <input
                type="text"
                value={idCard}
                onChange={(e) => setIdCard(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="กรอกเลขบัตรประชาชน 13 หลัก"
                maxLength={13}
                className="flex-1 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button
                onClick={searchCustomer}
                disabled={loading}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                {loading ? "กำลังค้นหา..." : "ค้นหา"}
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
                {error}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Data Display */}
      {customerData && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Personal Information */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">ข้อมูลส่วนตัว</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">ชื่อ-นามสกุล</label>
                    <p className="text-gray-900">{customerData.first_name} {customerData.last_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">เลขบัตรประชาชน</label>
                    <p className="text-gray-900">{customerData.id_card}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">เพศ</label>
                    <p className="text-gray-900">{customerData.gender === "male" ? "ชาย" : customerData.gender === "female" ? "หญิง" : "อื่นๆ"}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">วันเกิด</label>
                    <p className="text-gray-900">{new Date(customerData.date_of_birth).toLocaleDateString("th-TH")}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">อีเมล</label>
                    <p className="text-gray-900">{customerData.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">เบอร์โทรศัพท์</label>
                    <p className="text-gray-900">{customerData.phone}</p>
                  </div>
                </div>
              </div>

              {/* Health Record */}
              {customerData.health_record && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">ข้อมูลสุขภาพ</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">ส่วนสูง</label>
                      <p className="text-gray-900">{customerData.health_record.height} ซม.</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">น้ำหนัก</label>
                      <p className="text-gray-900">{customerData.health_record.weight} กก.</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-gray-500">โรคประจำตัว</label>
                      <p className="text-gray-900">{customerData.health_record.underlying_diseases || "ไม่มี"}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">สถานะการสูบบุหรี่</label>
                      <p className="text-gray-900">{customerData.health_record.smoking_status ? "สูบ" : "ไม่สูบ"}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Policy Information */}
              {customerData.policy_response && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">ข้อมูลกรมธรรม์</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">รหัสแผนประกัน</label>
                      <p className="text-gray-900">{customerData.plan_id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">สถานะกรมธรรม์</label>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        customerData.policy_response.status === "active" || customerData.policy_response.status === "Active" ? "bg-green-100 text-green-800" :
                        customerData.policy_response.status === "pending" || customerData.policy_response.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                        "bg-red-100 text-red-800"
                      }`}>
                        {customerData.policy_response.status === "active" || customerData.policy_response.status === "Active" ? "ใช้งานได้" :
                         customerData.policy_response.status === "pending" || customerData.policy_response.status === "Pending" ? "รอดำเนินการ" : "ยกเลิก"}
                      </span>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">วันที่เริ่มคุ้มครอง</label>
                      <p className="text-gray-900">{new Date(customerData.policy_response.start_date).toLocaleDateString("th-TH")}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">วันที่สิ้นสุดคุ้มครอง</label>
                      <p className="text-gray-900">{new Date(customerData.policy_response.end_date).toLocaleDateString("th-TH")}</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-gray-500">เบี้ยประกัน</label>
                      <p className="text-amber-600 font-semibold">{customerData.premium_amount.toLocaleString()} บาท</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Beneficiaries */}
              {customerData.beneficiaries && customerData.beneficiaries.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">ผู้รับผลประโยชน์</h2>
                  <div className="space-y-3">
                    {customerData.beneficiaries.map((beneficiary, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-500">ชื่อ-นามสกุล</label>
                            <p className="text-gray-900">{beneficiary.first_name} {beneficiary.last_name}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">ความสัมพันธ์</label>
                            <p className="text-gray-900">{beneficiary.relationship}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">สัดส่วน</label>
                            <p className="text-gray-900">{beneficiary.percentage}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hospitalization History */}
              {customerData.hospitalization_history && customerData.hospitalization_history.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">ประวัติการรักษา</h2>
                  <div className="space-y-3">
                    {customerData.hospitalization_history.map((history, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-500">ชื่อสถานพยาบาล</label>
                            <p className="text-gray-900">{history.hospital_name}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">วันที่เข้ารักษา</label>
                            <p className="text-gray-900">{new Date(history.admission_date).toLocaleDateString("th-TH")}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">วันที่จำหน่าย</label>
                            <p className="text-gray-900">{new Date(history.discharge_date).toLocaleDateString("th-TH")}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">สาเหตุ</label>
                            <p className="text-gray-900">{history.reason}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
