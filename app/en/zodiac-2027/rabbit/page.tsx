import { RabbitGuide, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("en", true);
export default function Page(){ return <RabbitGuide locale="en"/>; }
