import { redirect } from "next/navigation";

// Historical registration links lead to the current enquiry-only course pathway.
export default function CourseRegistrationPage() {
  redirect("/courses#course-enquiry");
}
