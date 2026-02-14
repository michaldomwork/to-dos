"use client";

import Button from "@/components/atoms/Button/Button";
import styles from "./AddProjectPopup.module.scss";
import { usePlanner } from "@/providers/PlannerProvider/PlannerProvider";
import { useState } from "react";

type AddProjectPopupProps = {
  onClose?: () => void;
};

const AddProjectPopup = ({ onClose }: AddProjectPopupProps) => {
  const { addProject } = usePlanner();
  const [projectName, setProjectName] = useState("");

  const handleCreate = () => {
    if (!projectName.trim()) return;

    addProject(projectName.trim());
    onClose?.();
  };

  return (
    <div className={styles.Overlay} onClick={onClose}>
      <div
        className={styles.AddProjectPopupBox}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          className={styles.projectNameInput}
          placeholder="Project Name"
          maxLength={128}
          onChange={(e) => setProjectName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleCreate();
            if (e.key === "Escape") onClose?.();
          }}
        ></input>
        <Button onClick={handleCreate} disabled={!projectName.trim()}>
          Create
        </Button>
      </div>
    </div>
  );
};

export default AddProjectPopup;
