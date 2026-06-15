import CalculatorComponent from "@/components/Calculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "คำนวณราคา — ไทยช่วยไทยพลัส",
  description:
    "เครื่องคำนวณเงินที่ประหยัดได้จากโครงการไทยช่วยไทยพลัส ใส่ราคาสินค้าแล้วดูว่าจ่ายจริงเท่าไหร่",
};

export default function CalculatePage() {
  return <CalculatorComponent />;
}
