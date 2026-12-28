import { NextRequest } from "next/server";
import { campaignLanding } from "@/lib/campaign-landing";

export function GET(request: NextRequest) {
  return campaignLanding(request, "feng-shui-planning");
}
