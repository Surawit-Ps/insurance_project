"use client";

import { useEffect, useState } from "react";
import { Plan, addInsurance, getPlans, getRecommendedPlans } from "@/lib/api";

export default function Home() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [purchaseStep, setPurchaseStep] = useState(1);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [searchAge, setSearchAge] = useState("");
  const [searchSumInsured, setSearchSumInsured] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    idCard: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "male",
    startDate: "",
    endDate: "",
    height: "",
    weight: "",
    underlyingDiseases: "",
    smokingStatus: "false",
    beneficiaries: [{ firstName: "", lastName: "", relationship: "", percentage: "" }],
    hospitalizationHistory: [{ hospitalName: "", admissionDate: "", dischargeDate: "", reason: "" }],
  });

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const data = await getPlans();
      setPlans(data);
    } catch (error) {
      console.error("Failed to load plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchPlans = async () => {
    const age = searchAge ? parseInt(searchAge, 10) : -1;
    const sumInsured = searchSumInsured ? parseFloat(searchSumInsured) : -1;

    try {
      setLoading(true);
      if (age > 0 || sumInsured > 0) {
        const data = await getRecommendedPlans(age, sumInsured);
        setPlans(data);
      } else {
        await loadPlans();
      }
    } catch (error) {
      console.error("Failed to search plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetSearch = async () => {
    setSearchAge("");
    setSearchSumInsured("");
    await loadPlans();
  };

  const handlePurchaseClick = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
    setPurchaseStep(1);
    setPurchaseSuccess(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, index?: number, field?: string) => {
    const { name, value } = e.target;

    if (index !== undefined && field) {
      // Handle array fields
      if (field === 'beneficiaries') {
        const newBeneficiaries = [...formData.beneficiaries];
        newBeneficiaries[index] = { ...newBeneficiaries[index], [name]: value };
        setFormData({ ...formData, beneficiaries: newBeneficiaries });
      } else if (field === 'hospitalizationHistory') {
        const newHistory = [...formData.hospitalizationHistory];
        newHistory[index] = { ...newHistory[index], [name]: value };
        setFormData({ ...formData, hospitalizationHistory: newHistory });
      }
    } else {
      // Handle regular fields
      setFormData({ ...formData, [name]: value });
    }
  };

  const addBeneficiary = () => {
    setFormData({
      ...formData,
      beneficiaries: [...formData.beneficiaries, { firstName: "", lastName: "", relationship: "", percentage: "" }]
    });
  };

  const removeBeneficiary = (index: number) => {
    const newBeneficiaries = formData.beneficiaries.filter((_, i) => i !== index);
    setFormData({ ...formData, beneficiaries: newBeneficiaries });
  };

  const addHospitalizationHistory = () => {
    setFormData({
      ...formData,
      hospitalizationHistory: [...formData.hospitalizationHistory, { hospitalName: "", admissionDate: "", dischargeDate: "", reason: "" }]
    });
  };

  const removeHospitalizationHistory = (index: number) => {
    const newHistory = formData.hospitalizationHistory.filter((_, i) => i !== index);
    setFormData({ ...formData, hospitalizationHistory: newHistory });
  };

  const getTotalBeneficiaryPercentage = () => {
    return formData.beneficiaries.reduce((total, beneficiary) => {
      return total + (parseFloat(beneficiary.percentage) || 0);
    }, 0);
  };

  const handleSubmit = async () => {
    if (!selectedPlan) {
      return;
    }

    try {
      const startDate = formData.startDate || new Date().toISOString().split("T")[0];
      const endDate = formData.endDate || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      const yearsOfCoverage = Math.max(
        1,
        new Date(endDate).getFullYear() - new Date(startDate).getFullYear(),
      );

      const request = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        gender: formData.gender,
        date_of_birth: formData.dateOfBirth,
        email: formData.email,
        phone: formData.phone,
        id_card: formData.idCard,
        plan_id: selectedPlan.ID || selectedPlan.ID || "",
        years_of_coverage: yearsOfCoverage,
        premium_amount: selectedPlan.PremiumRate * yearsOfCoverage,
        beneficiaries: formData.beneficiaries.map(beneficiary => ({
          first_name: beneficiary.firstName || formData.firstName,
          last_name: beneficiary.lastName || formData.lastName,
          relationship: beneficiary.relationship || "Self",
          percentage: parseFloat(beneficiary.percentage) || 100,
        })),
        hospitalization_history: formData.hospitalizationHistory.map(history => ({
          hospital_name: history.hospitalName || "N/A",
          admission_date: history.admissionDate || startDate,
          discharge_date: history.dischargeDate || endDate,
          reason: history.reason || "No history",
        })),
        health_record: {
          height: parseFloat(formData.height) || 0,
          weight: parseFloat(formData.weight) || 0,
          underlying_diseases: formData.underlyingDiseases || "None",
          smoking_status: formData.smokingStatus === "true",
        },
      };

      console.log("📤 Sending insurance request:");
      console.log("Request payload:", JSON.stringify(request, null, 2));
      console.log("FormData state:", formData);
      console.log("Selected Plan:", selectedPlan);
      console.log("fetch plans", plans);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}/insurance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      console.log("📥 Response status:", response.status);
      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Error response:", errorText);
        throw new Error(`Failed to add insurance: ${response.status} ${errorText}`);
      }

      const responseData = await response.json();
      console.log("✅ Success response:", responseData);
      setPurchaseSuccess(true);
      setPurchaseStep(3);
    } catch (error) {
      console.error("Failed to add insurance:", error);
      alert("เกิดข้อผิดพลาดในการซื้อประกัน กรุณาลองใหม่อีกครั้ง");
    }
  };

  const stats = [
    { value: "50+", label: "ปีแห่งความไว้วางใจ", labelEn: "Years of Trust" },
    { value: "2M+", label: "ลูกค้าที่ไว้วางใจ", labelEn: "Trusted Customers" },
    { value: "98%", label: "อัตราการต่ออายุ", labelEn: "Renewal Rate" },
    { value: "24/7", label: "บริการลูกค้า", labelEn: "Customer Service" }
  ];

  const colors = ["bg-blue-600", "bg-red-600", "bg-amber-500", "bg-emerald-600", "bg-purple-600", "bg-pink-600"];

  return (
    <div className="min-h-full bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ไทย</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ไทยประกันชีวิต</h1>
                <p className="text-sm text-gray-500">Thai Life Insurance</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#products" className="text-gray-700 hover:text-amber-600 transition-colors">ผลิตภัณฑ์</a>
              <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors">เกี่ยวกับเรา</a>
              <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors">ติดต่อ</a>
              <a href="/policies" className="text-amber-600 font-medium">
                ค้นหาข้อมูล
              </a>
            </nav>
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-medium transition-colors">
              เข้าสู่ระบบ
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative thai-pattern bg-gradient-to-br from-amber-50 via-white to-blue-50 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>🏆</span>
              <span>บริษัทประกันชีวิตอันดับ 1 ของประเทศไทย</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              คุ้มครองที่คุณวางใจได้<br />
              <span className="text-amber-600">เพื่ออนาคตที่ดีกว่า</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              เรามุ่งมั่นที่จะมอบความคุ้มครองทางการเงินที่ดีที่สุดสำหรับคุณและครอบครัว
              ด้วยประสบการณ์มากกว่า 50 ปี
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#products"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors shadow-lg shadow-amber-500/30"
              >
                ดูแผนประกัน
              </a>
              <button className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-full font-semibold text-lg transition-colors">
                ปรึกษาผู้เชี่ยวชาญ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-thai-blue py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">{stat.value}</div>
                <div className="text-white font-medium">{stat.label}</div>
                <div className="text-blue-200 text-sm">{stat.labelEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ผลิตภัณฑ์ประกันของเรา
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              เลือกแผนประกันที่ตอบโจทย์ความต้องการของคุณและครอบครัว
            </p>
          </div>

          <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] items-end">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">อายุ</span>
                <input
                  type="number"
                  min={0}
                  value={searchAge}
                  onChange={(e) => setSearchAge(e.target.value)}
                  placeholder="เช่น 30"
                  className="mt-2 w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700">จำนวนเงินเอาประกัน</span>
                <input
                  type="number"
                  min={0}
                  value={searchSumInsured}
                  onChange={(e) => setSearchSumInsured(e.target.value)}
                  placeholder="เช่น 500000"
                  className="mt-2 w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </label>
            </div>
            <div className="flex gap-3">
              <button
                onClick={searchPlans}
                className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                ค้นหา
              </button>
              <button
                onClick={resetSearch}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                รีเซ็ต
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plans.map((plan, index) => (
                <div key={plan.ID || plan.PlanId || index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`${colors[index % colors.length]} h-2`} />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.Name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{plan.Description}</p>
                    <div>
                      <img src={plan.ImageURL}></img>
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm text-gray-700">อายุ: {plan.MinAge}-{plan.MaxAge} ปี</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full" />
                        <span className="text-sm text-gray-700">เบี้ยประกัน: {plan.PremiumRate.toLocaleString()} บาท/ปี</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6 line-clamp-2">{plan.Coverage}</p>
                    <button
                      onClick={() => handlePurchaseClick(plan)}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-medium transition-colors"
                    >
                      ซื้อประกันนี้
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ทำไมต้องไทยประกันชีวิต?
            </h2>
            <p className="text-lg text-gray-600">
              เราภูมิใจที่ได้เป็นเพื่อนคู่คิดของคนไทยมานานกว่าครึ่งศตวรรษ
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">ไว้ใจได้</h3>
              <p className="text-gray-600">บริษัทประกันชีวิตไทยแห่งแรกที่ได้รับมาตรฐานสากล</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">เคลมเร็ว</h3>
              <p className="text-gray-600">พิจารณาเคลมภายใน 3 วันทำการ จ่ายเงินเร็วภายใน 7 วัน</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">ดูแลดุจครอบครัว</h3>
              <p className="text-gray-600">บริการด้วยใจจากทีมงานมืออาชีพ พร้อมช่วยเหลือคุณตลอด 24 ชม.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            พร้อมดูแลคุณและครอบครัวหรือยัง?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรีจากผู้เชี่ยวชาญ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-amber-50 text-amber-600 px-8 py-4 rounded-full font-semibold text-lg transition-colors shadow-lg">
              📞 โทร 1234
            </button>
            <button className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors">
              💬 แชทกับเรา
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">ไทย</span>
                </div>
                <span className="font-semibold">ไทยประกันชีวิต</span>
              </div>
              <p className="text-gray-400 text-sm">
                บริษัทประกันชีวิตชั้นนำของประเทศไทย<br />
                มุ่งมั่นเพื่อความสุขของลูกค้า
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">ผลิตภัณฑ์</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#products" className="hover:text-amber-400">แผนประกันทั้งหมด</a></li>
                <li><a href="#" className="hover:text-amber-400">ประกันชีวิต</a></li>
                <li><a href="#" className="hover:text-amber-400">ประกันสุขภาพ</a></li>
                <li><a href="#" className="hover:text-amber-400">ประกันอุบัติเหตุ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">ช่วยเหลือ</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-amber-400">แจ้งเคลม</a></li>
                <li><a href="#" className="hover:text-amber-400">คำถามที่พบบ่อย</a></li>
                <li><a href="#contact" className="hover:text-amber-400">ติดต่อเรา</a></li>
                <li><a href="#" className="hover:text-amber-400">สาขา</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">ติดต่อ</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📞 1234 (ตลอด 24 ชม.)</li>
                <li>✉️ info@thailife.co.th</li>
                <li>📍 กรุงเทพฯ, ประเทศไทย</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 ไทยประกันชีวิต จำกัด มหาชน. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </footer>

      {/* Purchase Modal */}
      {showModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h3 className="text-xl font-bold">ซื้อประกัน</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              {/* Plan Summary */}
              <div className="bg-amber-50 rounded-xl p-4 mb-6">
                <h4 className="font-bold text-gray-900">{selectedPlan.Name}</h4>
                <p className="text-sm text-gray-600 mt-1">{selectedPlan.Description}</p>
                <div className="flex justify-between mt-3 text-sm">
                  <span className="text-gray-600">เบี้ยประกัน:</span>
                  <span className="font-bold text-amber-600">{selectedPlan.PremiumRate.toLocaleString()} บาท/ปี</span>
                </div>
              </div>

              {purchaseStep === 1 && (
                <>
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center text-sm">1</span>
                    ข้อมูลส่วนตัว
                  </h4>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="ชื่อ"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="นามสกุล"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">เลขบัตรประชาชน</label>
                    <input
                      type="text"
                      name="idCard"
                      value={formData.idCard}
                      onChange={handleInputChange}
                      maxLength={13}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="13 หลัก"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">อีเมล</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="08x-xxx-xxxx"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">วันเกิด</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">เพศ</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      >
                        <option value="male">ชาย</option>
                        <option value="female">หญิง</option>
                        <option value="other">อื่นๆ</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => setPurchaseStep(2)}
                    disabled={!formData.firstName || !formData.lastName || !formData.idCard || getTotalBeneficiaryPercentage() > 100}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors"
                  >
                    ต่อไป
                  </button>
                </>
              )}

              {purchaseStep === 2 && (
                <>
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center text-sm">2</span>
                    รายละเอียดกรมธรรม์
                  </h4>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">วันเริ่มต้นคุ้มครอง</label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">วันสิ้นสุดคุ้มครอง</label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ส่วนสูง (ซม.)</label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="170"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">น้ำหนัก (กก.)</label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="65"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">โรคประจำตัว</label>
                    <input
                      type="text"
                      name="underlyingDiseases"
                      value={formData.underlyingDiseases}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="ไม่มี"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">สถานะการสูบบุหรี่</label>
                    <select
                      name="smokingStatus"
                      value={formData.smokingStatus}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="false">ไม่สูบ</option>
                      <option value="true">สูบ</option>
                    </select>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-semibold">ข้อมูลผู้รับผลประโยชน์</h5>
                      <button
                        type="button"
                        onClick={addBeneficiary}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                      >
                        + เพิ่ม
                      </button>
                    </div>

                    {formData.beneficiaries.map((beneficiary, index) => (
                      <div key={index} className="border rounded-lg p-4 mb-3 bg-white">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">ผู้รับผลประโยชน์ที่ {index + 1}</span>
                          {formData.beneficiaries.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeBeneficiary(index)}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              ลบ
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ</label>
                            <input
                              type="text"
                              name="firstName"
                              value={beneficiary.firstName}
                              onChange={(e) => handleInputChange(e, index, 'beneficiaries')}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                              placeholder="ชื่อ"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
                            <input
                              type="text"
                              name="lastName"
                              value={beneficiary.lastName}
                              onChange={(e) => handleInputChange(e, index, 'beneficiaries')}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                              placeholder="นามสกุล"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ความสัมพันธ์</label>
                            <input
                              type="text"
                              name="relationship"
                              value={beneficiary.relationship}
                              onChange={(e) => handleInputChange(e, index, 'beneficiaries')}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                              placeholder="เช่น คู่สมรส"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">สัดส่วน (%)</label>
                            <input
                              type="number"
                              name="percentage"
                              value={beneficiary.percentage}
                              onChange={(e) => handleInputChange(e, index, 'beneficiaries')}
                              min={0}
                              max={100}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                              placeholder="100"
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    {getTotalBeneficiaryPercentage() > 100 && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
                        ⚠️ ผลรวมสัดส่วนต้องไม่เกิน 100% (ปัจจุบัน: {getTotalBeneficiaryPercentage()}%)
                      </div>
                    )}

                    <div className="text-sm text-gray-600 mt-2">
                      ผลรวมสัดส่วน: {getTotalBeneficiaryPercentage()}%
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-semibold">ประวัติการเข้ารักษา</h5>
                      <button
                        type="button"
                        onClick={addHospitalizationHistory}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                      >
                        + เพิ่ม
                      </button>
                    </div>

                    {formData.hospitalizationHistory.map((history, index) => (
                      <div key={index} className="border rounded-lg p-4 mb-3 bg-white">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">ประวัติการรักษาที่ {index + 1}</span>
                          {formData.hospitalizationHistory.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeHospitalizationHistory(index)}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              ลบ
                            </button>
                          )}
                        </div>

                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสถานพยาบาล</label>
                          <input
                            type="text"
                            name="hospitalName"
                            value={history.hospitalName}
                            onChange={(e) => handleInputChange(e, index, 'hospitalizationHistory')}
                            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="โรงพยาบาล"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">วันที่เข้ารักษา</label>
                            <input
                              type="date"
                              name="admissionDate"
                              value={history.admissionDate}
                              onChange={(e) => handleInputChange(e, index, 'hospitalizationHistory')}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">วันที่จำหน่าย</label>
                            <input
                              type="date"
                              name="dischargeDate"
                              value={history.dischargeDate}
                              onChange={(e) => handleInputChange(e, index, 'hospitalizationHistory')}
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">สาเหตุการรักษา</label>
                          <input
                            type="text"
                            name="reason"
                            value={history.reason}
                            onChange={(e) => handleInputChange(e, index, 'hospitalizationHistory')}
                            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="เช่น อาการป่วยทั่วไป"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <h5 className="font-semibold mb-3">สรุปข้อมูล</h5>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ชื่อ-นามสกุล:</span>
                        <span className="text-gray-900">{formData.firstName} {formData.lastName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">เลขบัตรประชาชน:</span>
                        <span className="text-gray-900">{formData.idCard}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">แผนประกัน:</span>
                        <span className="text-gray-900">{selectedPlan.Name}</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span className="text-gray-600">เบี้ยประกันรวม:</span>
                        <span className="text-amber-600">{selectedPlan.PremiumRate.toLocaleString()} บาท</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setPurchaseStep(1)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold transition-colors"
                    >
                      ย้อนกลับ
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={getTotalBeneficiaryPercentage() > 100}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors"
                    >
                      ยืนยันการซื้อ
                    </button>
                  </div>
                </>
              )}

              {purchaseStep === 3 && purchaseSuccess && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">✓</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">ซื้อประกันสำเร็จ!</h4>
                  <p className="text-gray-600 mb-6">
                    ขอบคุณที่ไว้วางใจไทยประกันชีวิต<br />
                    เราจะติดต่อกลับไปที่อีเมล {formData.email}
                  </p>
                  <button
                    onClick={() => setShowModal(false)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
                  >
                    ปิด
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
