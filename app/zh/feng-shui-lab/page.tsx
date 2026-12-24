import type { Metadata } from "next";
import FengShuiLab from "@/components/feng-shui-lab";
export const metadata: Metadata = {
  title: "风水空间探索｜办公室、工厂与住宅互动体验｜启明遁甲",
  description: "免费互动探索办公室、工厂、商铺与住宅示意布局，旋转罗盘、认识专业风水评估重点，联系启明遁甲预约新加坡风水服务。",
  alternates:{canonical:"https://www.qmfeng.com/zh/feng-shui-lab",languages:{"zh-SG":"https://www.qmfeng.com/zh/feng-shui-lab","en-SG":"https://www.qmfeng.com/en/feng-shui-lab"}},
};
export default function Page(){return <FengShuiLab lang="zh"/>;}
