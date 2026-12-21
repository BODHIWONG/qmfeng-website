import { RabbitGuide, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("zh", "pig");
export default function Page(){ return <RabbitGuide locale="zh" animal="pig"/>; }
