import StepGuide from "@/components/StepGuide";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "คู่มือใช้งาน — ไทยช่วยไทยพลัส",
  description:
    "คู่มืออธิบายโครงการไทยช่วยไทยพลัสทีละขั้นตอน เข้าใจง่าย รัฐช่วย 60% คุณจ่ายแค่ 40%",
};

export default function GuidePage() {
  return <StepGuide />;
}
