import ProjectPage from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

export default function AnantaEnclave() {
  return <ProjectPage project={getProject("ananta-enclave")!} />;
}
