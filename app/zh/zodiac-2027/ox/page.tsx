import { RabbitGuide, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("zh", "ox");
export default function Page(){ return <RabbitGuide locale="zh" animal="ox"/>; }
