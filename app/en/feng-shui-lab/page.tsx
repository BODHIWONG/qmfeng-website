import type { Metadata } from "next";
import FengShuiLab from "@/components/feng-shui-lab";
export const metadata: Metadata = {
  title: "Interactive Feng Shui Space Planner | Office, Factory & Home | Singapore",
  description: "Explore sample office, factory, retail and home layouts, rotate an illustrative compass and discover what professional Feng Shui reviews consider. Enquire in Singapore.",
  alternates:{canonical:"https://www.qmfeng.com/en/feng-shui-lab",languages:{"zh-SG":"https://www.qmfeng.com/zh/feng-shui-lab","en-SG":"https://www.qmfeng.com/en/feng-shui-lab"}},
};
export default function Page(){return <FengShuiLab lang="en"/>;}
