"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Note } from "@/components/Projects/ProjectNotes/ProjectNotes";
import { arrayMove } from "@dnd-kit/sortable";

export type Project = {
  id: string;
  name: string;
  notes: Note[];
};

export type PlannerUIMode = "idle" | "creating-project" | "deleting-project";

type PlannerContextType = {
  projects: Project[];
  activeProjectId: string | null;
  setActiveProjectId: (id: string) => void;
  addProject: (name: string) => void;
  deleteProject: (id: string) => void;
  renameProject: (projectId: string, newName: string) => void;

  notes: Note[];
  addNote: () => string | null;
  updateNote: (
    noteId: string,
    field: "title" | "subtitle" | "content",
    value: string,
  ) => void;
  deleteNote: (noteId: string) => void;
  toggleComplete: (noteId: string, checked: boolean) => void;
  reorderNotes: (oldIndex: number, newIndex: number) => void;

  uiMode: PlannerUIMode;
  setUIMode: (mode: PlannerUIMode) => void;
};

const PlannerContext = createContext<PlannerContextType | null>(null);
const STORAGE_KEY = "planner-projects";

export const PlannerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [uiMode, setUIMode] = useState<PlannerUIMode>("idle");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    const parsed: Project[] = JSON.parse(saved);
    setProjects(parsed);
    if (parsed.length > 0) setActiveProjectId(parsed[0].id);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  // ------------------ Projects ------------------
  const updateProject = (
    projectId: string,
    updater: (p: Project) => Project,
  ) => {
    setProjects((projects) =>
      projects.map((p) => (p.id === projectId ? updater(p) : p)),
    );
  };

  const addProject = (name: string) => {
    const newProject: Project = { id: crypto.randomUUID(), name, notes: [] };
    setProjects((p) => [newProject, ...p]);
    setActiveProjectId(newProject.id);
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      if (activeProjectId === id) setActiveProjectId(filtered[0]?.id ?? null);
      return filtered;
    });
  };

  const renameProject = (projectId: string, newName: string) => {
    updateProject(projectId, (p) => ({
      ...p,
      name: newName,
    }));
  };

  // ------------------ Notes (of the active project) ------------------
  const activeProject = projects.find((p) => p.id === activeProjectId);
  const notes = activeProject?.notes ?? [];

  const addNote = () => {
    if (!activeProjectId) return null;
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      subtitle: "",
      content: "",
      completed: false,
    };

    updateProject(activeProjectId, (p) => ({
      ...p,
      notes: [newNote, ...p.notes],
    }));

    return newNote.id;
  };

  const updateNote = (
    noteId: string,
    field: "title" | "subtitle" | "content",
    value: string,
  ) => {
    if (!activeProjectId) return;
    updateProject(activeProjectId, (p) => ({
      ...p,
      notes: p.notes.map((n) =>
        n.id === noteId ? { ...n, [field]: value } : n,
      ),
    }));
  };

  const deleteNote = (noteId: string) => {
    if (!activeProjectId) return;
    updateProject(activeProjectId, (p) => ({
      ...p,
      notes: p.notes.filter((n) => n.id !== noteId),
    }));
  };

  const toggleComplete = (noteId: string, checked: boolean) => {
    if (!activeProjectId) return;
    updateProject(activeProjectId, (p) => ({
      ...p,
      notes: p.notes.map((n) =>
        n.id === noteId ? { ...n, completed: checked } : n,
      ),
    }));
  };

  const reorderNotes = (oldIndex: number, newIndex: number) => {
    if (!activeProjectId) return;
    updateProject(activeProjectId, (p) => ({
      ...p,
      notes: arrayMove(p.notes, oldIndex, newIndex),
    }));
  };

  return (
    <PlannerContext.Provider
      value={{
        notes,
        projects,
        activeProjectId,
        setActiveProjectId,
        addProject,
        deleteProject,
        renameProject,
        addNote,
        updateNote,
        deleteNote,
        toggleComplete,
        reorderNotes,
        uiMode,
        setUIMode,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
};

export const usePlanner = () => {
  const context = useContext(PlannerContext);
  if (!context) throw new Error("usePlanner should go inside PlannerProvider");
  return context;
};
