import ProjectPage from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

export default function AnantaStreet() {
  return <ProjectPage project={getProject("ananta-street")!} />;
}
