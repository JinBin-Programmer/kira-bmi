import type { Metadata } from "next";
import BMICalculator from "@/components/BMICalculator";

export const metadata: Metadata = {
  title: "Kalkulator BMI Malaysia — Semak Berat Badan Ideal Anda",
  description: "Kira BMI anda dengan piawai WHO Asia-Pasifik. Ketahui kategori berat badan dan julat berat ideal mengikut tinggi anda.",
};

export default function HomePage() {
  return <BMICalculator />;
}
