import ProjectPage from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

export default function VaishaliHomes() {
  return <ProjectPage project={getProject("vaishali-homes")!} />;
}
