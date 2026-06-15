import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Landmark,
  CalendarDays,
  Percent,
  Target,
} from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-secondary">
      {/* Hero Header */}
      <header className="bg-primary text-white">
        <div className="max-w-lg mx-auto px-5 py-12 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-5 py-2 mb-6 text-sm font-semibold">
            <CalendarDays className="w-4 h-4" />
            <span>1 มิ.ย. – 30 ก.ย. 2569</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
            ไทยช่วยไทย
            <span className="text-accent">พลัส</span>
          </h1>

          <p className="text-lg sm:text-xl opacity-90 leading-relaxed">
            รัฐช่วยจ่าย <strong className="text-accent text-2xl">60%</strong>{" "}
            คุณจ่ายแค่ <strong className="text-2xl">40%</strong>
          </p>
          <p className="text-base opacity-70 mt-2">
            ใช้ผ่านแอปเป๋าตัง — ร้านค้าที่ร่วมรายการ
          </p>
        </div>

        {/* Summary cards */}
        <div className="max-w-lg mx-auto px-5 pb-0 -mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {[
              {
                icon: <Percent className="w-6 h-6 text-primary mx-auto" />,
                label: "รัฐช่วยจ่าย",
                value: "60%",
              },
              {
                icon: <CalendarDays className="w-6 h-6 text-primary mx-auto" />,
                label: "ต่อวัน",
                value: "200 ฿",
              },
              {
                icon: <Landmark className="w-6 h-6 text-primary mx-auto" />,
                label: "ต่อเดือน",
                value: "1,000 ฿",
              },
              {
                icon: <Target className="w-6 h-6 text-primary mx-auto" />,
                label: "รวม 4 เดือน",
                value: "4,000 ฿",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white text-foreground rounded-2xl p-3 sm:p-4 text-center shadow-lg"
              >
                <div className="mb-1">{item.icon}</div>
                <p className="text-xs sm:text-sm text-muted font-semibold">
                  {item.label}
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-primary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Spacer for overlapping cards */}
      <div className="h-14" />

      {/* Main action buttons */}
      <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full px-5 py-10">
        <h2 className="text-xl font-bold text-center text-foreground mb-6">
          เลือกสิ่งที่ต้องการ
        </h2>

        <div className="space-y-4">
          <Link
            href="/guide"
            id="btn-guide"
            className="group flex items-center gap-5 bg-white rounded-3xl p-6 border-2 border-gray-100 hover:border-primary hover:shadow-lg transition-all"
            style={{ minHeight: "90px" }}
          >
            <div className="bg-primary/10 rounded-2xl p-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <BookOpen className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1">
              <p className="text-xl font-bold text-foreground">
                อ่านคู่มือใช้งาน
              </p>
              <p className="text-muted text-base mt-0.5">
                อธิบายทุกขั้นตอน เข้าใจง่าย
              </p>
            </div>
            <span className="text-2xl text-primary opacity-50 group-hover:opacity-100 transition-opacity">
              →
            </span>
          </Link>

          <Link
            href="/calculate"
            id="btn-calculate"
            className="group flex items-center gap-5 bg-white rounded-3xl p-6 border-2 border-gray-100 hover:border-accent hover:shadow-lg transition-all"
            style={{ minHeight: "90px" }}
          >
            <div className="bg-accent/10 rounded-2xl p-4 group-hover:bg-accent group-hover:text-white transition-colors">
              <Calculator className="w-8 h-8 text-accent group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1">
              <p className="text-xl font-bold text-foreground">
                คำนวณราคาสินค้า
              </p>
              <p className="text-muted text-base mt-0.5">
                ดูว่าจ่ายจริงเท่าไหร่ ประหยัดเท่าไหร่
              </p>
            </div>
            <span className="text-2xl text-accent opacity-50 group-hover:opacity-100 transition-opacity">
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white py-6 mt-auto">
        <div className="max-w-lg mx-auto px-5 text-center">
          <p className="text-base font-bold mb-1">ไทยช่วยไทยพลัส 🇹🇭</p>
          <p className="opacity-50 text-sm">
            ข้อมูลอ้างอิงจากนโยบายรัฐบาล — กรุณาตรวจสอบข้อมูลล่าสุดจากแอปเป๋าตัง
          </p>
        </div>
      </footer>
    </main>
  );
}
