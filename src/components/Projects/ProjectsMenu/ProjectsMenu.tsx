"use client";

import styles from "./ProjectsMenu.module.scss";
import { usePlanner } from "@/providers/PlannerProvider/PlannerProvider";
import { useState } from "react";

import AddProjectPopup from "./AddProjectPopup/AddProjectPopup";

const ProjectMenu = () => {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    deleteProject,
    renameProject,
    uiMode,
    setUIMode,
  } = usePlanner();

  const [expanded, setExpanded] = useState<boolean>(false);

  const handleSelectProject = (projectId: string): void => {
    setActiveProjectId(projectId);
    setExpanded(false);
  };

  return (
    <>
      {expanded && uiMode === "idle" && (
        <div className={styles.backdrop} onClick={() => setExpanded(false)} />
      )}
      <div
        className={`${styles.projectMenuContainer} ${
          expanded ? styles.expanded : styles.collapsed
        }`}
        onClick={
          !expanded ? () => setExpanded(true) : (e) => e.stopPropagation()
        }
      >
        {!expanded && <div className={styles.collapsedLabel}>Projects</div>}
        {expanded && (
          <div className={styles.menuContent}>
            <div
              className={styles.projectRow}
              onClick={() => {
                setUIMode("creating-project");
                setExpanded(false);
              }}
            >
              + New Project
            </div>

            {projects.map((project) => (
              <div
                key={project.id}
                className={`${styles.projectRow} ${
                  project.id === activeProjectId ? styles.active : ""
                }`}
                onClick={() => handleSelectProject(project.id)}
              >
                <div>{project.name}</div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProject(project.id);
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {uiMode === "creating-project" && (
        <AddProjectPopup onClose={() => setUIMode("idle")} />
      )}
    </>
  );
};

export default ProjectMenu;
