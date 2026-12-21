import { ZodiacHub, zodiacMetadata } from "@/components/zodiac-2027-pages";
export const metadata = zodiacMetadata("en");
export default function Page(){ return <ZodiacHub locale="en"/>; }
