"use client";

import { usePlanner } from "@/providers/PlannerProvider/PlannerProvider";
import { useEffect } from "react";

import AddProjectPopup from "../ProjectsMenu/AddProjectPopup/AddProjectPopup";
import ProjectMenu from "../ProjectsMenu/ProjectsMenu";
import ProjectNotes from "../ProjectNotes/ProjectNotes";

const ProjectsPage = () => {
  const { projects, activeProjectId, setActiveProjectId } = usePlanner();

  useEffect(() => {
    if (projects.length > 0 && !activeProjectId) {
      setActiveProjectId(projects[0].id);
    }
  }, [projects, activeProjectId, setActiveProjectId]);

  if (projects.length === 0) {
    return <AddProjectPopup />;
  }

  if (!activeProjectId) {
    return null;
  }

  return (
    <div>
      <ProjectMenu />
      <ProjectNotes />
    </div>
  );
};

export default ProjectsPage;
