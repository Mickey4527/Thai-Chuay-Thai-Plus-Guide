"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Landmark,
  PieChart,
  BarChart3,
  AlertTriangle,
  Ban,
  Smartphone,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  Home,
  CheckCircle2,
  Info,
  TrendingDown,
  Clock,
  Lightbulb,
} from "lucide-react";

interface StepData {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}

const steps: StepData[] = [
  {
    icon: <Landmark className="w-7 h-7" />,
    title: "โครงการนี้คืออะไร?",
    content: (
      <div className="space-y-4">
        <p className="text-lg">
          <strong>ไทยช่วยไทยพลัส</strong> คือโครงการที่{" "}
          <span className="text-primary font-bold">
            รัฐบาลช่วยออกค่าใช้จ่ายให้
          </span>{" "}
          เวลาคุณไปซื้อของในร้านค้าที่ร่วมรายการ
        </p>
        <p className="text-lg">
          พูดง่ายๆ ก็คือ — คุณซื้อของ แล้วรัฐช่วยจ่ายให้ส่วนหนึ่ง!
        </p>
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4 mt-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-primary font-semibold">
            ตัวอย่าง: ซื้อของ 100 บาท → คุณจ่ายแค่ 40 บาท!
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: <PieChart className="w-7 h-7" />,
    title: "60:40 คืออะไร?",
    content: (
      <div className="space-y-4">
        <p className="text-lg">
          ทุกครั้งที่คุณซื้อของ ค่าใช้จ่ายจะถูก <strong>แบ่งจ่าย</strong>{" "}
          ออกเป็น 2 ส่วน:
        </p>
        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="bg-primary text-white rounded-2xl p-5 text-center">
            <p className="text-3xl font-extrabold">60%</p>
            <div className="flex items-center justify-center gap-1.5 mt-1 opacity-90">
              <Landmark className="w-4 h-4" />
              <p className="text-base">รัฐช่วยจ่าย</p>
            </div>
          </div>
          <div className="bg-accent text-white rounded-2xl p-5 text-center">
            <p className="text-3xl font-extrabold">40%</p>
            <div className="flex items-center justify-center gap-1.5 mt-1 opacity-90">
              <p className="text-base">คุณจ่ายเอง</p>
            </div>
          </div>
        </div>
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-primary" />
            <p className="font-bold text-lg">ตัวอย่างจริง:</p>
          </div>
          <table className="w-full text-left">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="py-2.5 font-semibold">ราคาสินค้า</td>
                <td className="py-2.5 text-right font-bold text-lg">100 บาท</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-2.5 text-primary font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" /> รัฐจ่ายให้ (60%)
                  </span>
                </td>
                <td className="py-2.5 text-right font-bold text-primary text-lg">
                  60 บาท
                </td>
              </tr>
              <tr>
                <td className="py-2.5 text-accent font-semibold">
                  คุณจ่ายเอง (40%)
                </td>
                <td className="py-2.5 text-right font-bold text-accent text-lg">
                  40 บาท
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    icon: <BarChart3 className="w-7 h-7" />,
    title: "ใช้ได้วันละเท่าไหร่? เดือนละเท่าไหร่?",
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-warning/10 border-2 border-warning rounded-2xl p-5 text-center">
            <div className="flex items-center justify-center gap-1 text-muted font-semibold mb-1">
              <Clock className="w-4 h-4" />
              <p className="text-sm">ต่อวัน</p>
            </div>
            <p className="text-3xl font-extrabold text-warning">200 บาท</p>
            <p className="text-xs text-muted mt-1">(ส่วนที่รัฐช่วยจ่าย)</p>
          </div>
          <div className="bg-primary/5 border-2 border-primary rounded-2xl p-5 text-center">
            <div className="flex items-center justify-center gap-1 text-muted font-semibold mb-1">
              <CalendarDays className="w-4 h-4" />
              <p className="text-sm">ต่อเดือน</p>
            </div>
            <p className="text-3xl font-extrabold text-primary">1,000 บาท</p>
            <p className="text-xs text-muted mt-1">(ส่วนที่รัฐช่วยจ่าย)</p>
          </div>
        </div>
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <p className="font-bold">สรุปง่ายๆ:</p>
          </div>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <span>
                แต่ละวัน รัฐช่วยจ่ายได้ <strong>สูงสุด 200 บาท</strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <span>
                แต่ละเดือน รัฐช่วยจ่ายได้ <strong>สูงสุด 1,000 บาท</strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <span>
                ตลอดโครงการ (4 เดือน) รัฐช่วยรวม{" "}
                <strong>สูงสุด 4,000 บาท</strong>
              </span>
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    icon: <AlertTriangle className="w-7 h-7" />,
    title: "ถ้าซื้อของเกินเพดาน จะเกิดอะไรขึ้น?",
    content: (
      <div className="space-y-4">
        <p className="font-semibold text-lg">
          สมมติวันนี้คุณยังไม่ได้ใช้สิทธิ์เลย แล้วไปซื้อของ{" "}
          <strong>400 บาท</strong>:
        </p>
        <div className="bg-secondary rounded-2xl p-5">
          <table className="w-full text-left">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="py-2.5 font-semibold">ราคาสินค้า</td>
                <td className="py-2.5 text-right font-bold text-lg">400 บาท</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-2.5 text-primary font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" /> ปกติรัฐจ่าย 60%
                  </span>
                </td>
                <td className="py-2.5 text-right text-muted line-through">
                  240 บาท
                </td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-2.5 text-danger font-semibold">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> แต่! เพดานวันละ 200
                    บาท
                  </span>
                </td>
                <td className="py-2.5 text-right font-bold text-primary text-lg">
                  200 บาท
                </td>
              </tr>
              <tr>
                <td className="py-2.5 text-accent font-semibold">
                  คุณต้องจ่ายเอง
                </td>
                <td className="py-2.5 text-right font-bold text-accent text-lg">
                  200 บาท
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="bg-danger/10 border-l-4 border-danger rounded-r-lg p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
          <p className="text-danger font-semibold">
            แทนที่จะจ่ายแค่ 160 บาท (40%) คุณต้องจ่ายถึง 200 บาท
            เพราะรัฐช่วยได้แค่ 200 บาท/วัน
          </p>
        </div>

        <div className="mt-4 border-t-2 border-dashed border-gray-200 pt-4">
          <p className="font-semibold text-lg">
            อีกตัวอย่าง — สมมติยอดคงเหลือเดือนนี้เหลือแค่{" "}
            <strong>50 บาท</strong> แล้วซื้อของ <strong>100 บาท</strong>:
          </p>
          <div className="bg-secondary rounded-2xl p-5 mt-3">
            <table className="w-full text-left">
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-2.5 font-semibold">ราคาสินค้า</td>
                  <td className="py-2.5 text-right font-bold text-lg">
                    100 บาท
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-2.5 text-primary font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Landmark className="w-4 h-4" /> ปกติรัฐจ่าย 60%
                    </span>
                  </td>
                  <td className="py-2.5 text-right text-muted line-through">
                    60 บาท
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-2.5 text-danger font-semibold">
                    <span className="flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> แต่ยอดเหลือแค่
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-bold text-primary text-lg">
                    50 บาท
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-accent font-semibold">
                    คุณต้องจ่ายเอง
                  </td>
                  <td className="py-2.5 text-right font-bold text-accent text-lg">
                    50 บาท
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-warning/10 border-l-4 border-warning rounded-r-lg p-4 mt-3 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-warning shrink-0 mt-0.5" />
            <p className="text-warning font-semibold">
              ยอดคงเหลือไม่พอ 60% → รัฐจ่ายเท่าที่เหลือ ส่วนที่เกินคุณจ่ายเอง
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <Ban className="w-7 h-7" />,
    title: "ยอดเหลือจะเป็นอย่างไร ถ้าใช้ไม่หมด?",
    content: (
      <div className="space-y-4">
        <div className="bg-danger/10 border-2 border-danger rounded-2xl p-6 text-center">
          <Ban className="w-10 h-10 text-danger mx-auto mb-2" />
          <p className="text-xl font-extrabold text-danger mb-2">
            ยอดที่เหลือ ไม่สะสมข้ามเดือน!
          </p>
          <p className="text-muted">
            ถ้าเดือนนี้ใช้ไม่หมด ยอดจะหายไป ไม่ทบไปเดือนหน้า
          </p>
        </div>
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-primary" />
            <p className="font-bold">ตัวอย่าง:</p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5">
              <TrendingDown className="w-5 h-5 text-danger shrink-0 mt-0.5" />
              <span>
                เดือนมิถุนายน ใช้สิทธิ์ไป 700 บาท → เหลือ 300 บาท →{" "}
                <strong className="text-danger">
                  300 บาทนี้หายไป ไม่ทบไปเดือนกรกฎาคม
                </strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <span>
                เดือนกรกฎาคม → เริ่มนับใหม่ ได้สิทธิ์ใหม่{" "}
                <strong className="text-success">1,000 บาท</strong> เหมือนเดิม
              </span>
            </li>
          </ul>
        </div>
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-primary font-semibold">
            เคล็ดลับ: พยายามใช้สิทธิ์ให้หมดภายในเดือนนั้นๆ จะคุ้มที่สุด!
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: "ใช้ที่ไหน? ใช้อย่างไร?",
    content: (
      <div className="space-y-4">
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5 text-primary" />
            <p className="font-bold text-lg">ขั้นตอนการใช้งาน:</p>
          </div>
          <ol className="space-y-3">
            {[
              <>
                ดาวน์โหลดแอป <strong>&quot;เป๋าตัง&quot;</strong> จาก App Store
                หรือ Play Store
              </>,
              "ลงทะเบียนยืนยันตัวตนในแอป",
              <>
                เลือกซื้อของที่ <strong>ร้านค้าที่ร่วมรายการ</strong>
              </>,
              "สแกนจ่ายผ่านแอปเป๋าตัง — ระบบคำนวณส่วนลดให้อัตโนมัติ",
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-lg pt-0.5">{text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* App store badges */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href="https://apps.apple.com/th/app/เป๋าตัง/id1484875004"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-80 transition-opacity"
          >
            <Image
              src="/Download_on_the_App_Store_Badge_TH_RGB_blk_092917.svg"
              alt="ดาวน์โหลดบน App Store"
              width={200}
              height={60}
              className="w-full h-auto"
            />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=th.go.cgd.epay"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-80 transition-opacity"
          >
            <Image
              src="/GetItOnGooglePlay_Badge_Web_color_Thai.svg"
              alt="ดาวน์โหลดบน Google Play"
              width={200}
              height={60}
              className="w-full h-auto"
            />
          </a>
        </div>

        <Link
          href="https://tungngern.krungthai.com/product?area=near_me&payment=half_each&storeFront=true&page=1"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-primary/5 border-2 border-primary rounded-2xl p-4 text-center text-primary font-semibold hover:bg-primary/10 transition-colors"
        >
          <CheckCircle2 className="w-5 h-5" />
          ตรวจสอบร้านค้าที่ร่วมรายการ →
        </Link>
      </div>
    ),
  },
  {
    icon: <CalendarDays className="w-7 h-7" />,
    title: "โครงการเริ่มและสิ้นสุดเมื่อไหร่?",
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-success/10 border-2 border-success rounded-2xl p-5 text-center">
            <p className="text-sm text-muted font-semibold mb-1">วันเริ่มต้น</p>
            <p className="text-2xl font-extrabold text-success">1 มิ.ย. 2569</p>
          </div>
          <div className="bg-danger/10 border-2 border-danger rounded-2xl p-5 text-center">
            <p className="text-sm text-muted font-semibold mb-1">วันสิ้นสุด</p>
            <p className="text-2xl font-extrabold text-danger">30 ก.ย. 2569</p>
          </div>
        </div>
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-primary" />
            <p className="font-bold">ระยะเวลาโครงการ:</p>
          </div>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2.5">
              <CalendarDays className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>รวม 4 เดือน (มิถุนายน – กันยายน 2569)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CalendarDays className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>
                ได้สิทธิ์เดือนละ 1,000 บาท × 4 เดือน ={" "}
                <strong>รวม 4,000 บาท</strong>
              </span>
            </li>
          </ul>
        </div>
        <div className="bg-warning/10 border-l-4 border-warning rounded-r-lg p-4 flex items-start gap-3">
          <Clock className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <p className="text-warning font-semibold">
            อย่าลืม! โครงการมีระยะเวลาจำกัด — ใช้สิทธิ์ก่อน หมดเวลาก่อน
          </p>
        </div>
      </div>
    ),
  },
];

export default function StepGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = steps.length;
  const step = steps[currentStep];

  const goNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-5 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-primary font-semibold hover:opacity-70 transition-opacity"
          >
            <Home className="w-5 h-5" />
            <span>หน้าแรก</span>
          </Link>
          <span className="text-sm font-semibold text-muted">
            ขั้นตอนที่ {currentStep + 1}/{totalSteps}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-gray-100">
          <div
            className="h-full bg-primary progress-fill rounded-r-full"
            style={{
              width: `${((currentStep + 1) / totalSteps) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 max-w-lg mx-auto w-full px-5 py-6">
        {/* Step indicator dots */}
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentStep(i);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`rounded-full transition-all cursor-pointer ${
                i === currentStep
                  ? "w-8 h-2.5 bg-primary"
                  : i < currentStep
                    ? "w-2.5 h-2.5 bg-primary/40"
                    : "w-2.5 h-2.5 bg-gray-300"
              }`}
              aria-label={`ไปขั้นตอนที่ ${i + 1}`}
            />
          ))}
        </div>

        {/* Step card */}
        <div
          key={currentStep}
          className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 result-appear"
          style={{ boxShadow: "0 4px 24px rgba(0, 35, 164, 0.06)" }}
        >
          {/* Step header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-primary text-white rounded-2xl p-3">
              {step.icon}
            </div>
            <div>
              <p className="text-xs font-semibold text-muted">
                ขั้นตอนที่ {currentStep + 1}
              </p>
              <h2 className="text-xl font-extrabold text-foreground">
                {step.title}
              </h2>
            </div>
          </div>

          {/* Step body */}
          <div>{step.content}</div>
        </div>
      </div>

      {/* Navigation buttons - sticky bottom */}
      <div className="bg-white border-t border-gray-100 sticky bottom-0 z-10">
        <div className="max-w-lg mx-auto px-5 py-4 flex items-center gap-3">
          {currentStep > 0 ? (
            <button
              onClick={goPrev}
              className="flex-1 flex items-center justify-center gap-2 bg-secondary text-foreground font-bold text-lg py-4 rounded-2xl hover:bg-gray-200 active:scale-[0.98] transition-all cursor-pointer"
              style={{ minHeight: "56px" }}
            >
              <ArrowLeft className="w-5 h-5" />
              ย้อนกลับ
            </button>
          ) : (
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-2 bg-secondary text-foreground font-bold text-lg py-4 rounded-2xl hover:bg-gray-200 transition-all"
              style={{ minHeight: "56px" }}
            >
              <Home className="w-5 h-5" />
              หน้าแรก
            </Link>
          )}

          {currentStep < totalSteps - 1 ? (
            <button
              onClick={goNext}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold text-lg py-4 rounded-2xl hover:bg-primary-dark active:scale-[0.98] transition-all cursor-pointer"
              style={{ minHeight: "56px" }}
            >
              ถัดไป
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <Link
              href="/calculate"
              className="flex-1 flex items-center justify-center gap-2 bg-accent text-white font-bold text-lg py-4 rounded-2xl hover:bg-accent-light transition-all"
              style={{ minHeight: "56px" }}
            >
              ไปคำนวณเงิน
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
