import { ZodiacHub, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("zh");
export default function Page(){ return <ZodiacHub locale="zh"/>; }
