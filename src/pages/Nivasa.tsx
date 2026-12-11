import ProjectPage from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

export default function Nivasa() {
  return <ProjectPage project={getProject("nivasa")!} />;
}
