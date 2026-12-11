import ProjectPage from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

export default function Jansukh() {
  return <ProjectPage project={getProject("jansukh")!} />;
}
