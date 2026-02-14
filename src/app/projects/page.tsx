import ProjectsPage from "@/components/Projects/ProjectsPage/ProjectsPage";
import { PlannerProvider } from "@/providers/PlannerProvider/PlannerProvider";

const Planner = () => {
  return (
    <PlannerProvider>
      <ProjectsPage />
    </PlannerProvider>
  );
};

export default Planner;