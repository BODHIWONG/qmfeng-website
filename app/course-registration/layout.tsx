import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Enquiry｜启明遁甲课程咨询",
  description:
    "Explore the Qimen Strategy Feng Shui learning pathway and enquire about course arrangements.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CourseRegistrationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
