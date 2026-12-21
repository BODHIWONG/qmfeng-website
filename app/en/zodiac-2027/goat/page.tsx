import { RabbitGuide, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("en", "goat");
export default function Page(){ return <RabbitGuide locale="en" animal="goat"/>; }
