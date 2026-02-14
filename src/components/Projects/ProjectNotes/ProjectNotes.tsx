"use client";

import { useState } from "react";
import { usePlanner } from "@/providers/PlannerProvider/PlannerProvider";
import styles from "./ProjectNotes.module.scss";

import Button from "@/components/atoms/Button/Button";
import OneNote from "./OneNote/OneNote";

import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
} from "@dnd-kit/core";
import { rectSortingStrategy, SortableContext } from "@dnd-kit/sortable";

export type Note = {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  completed: boolean;
};

type ProjectNotesProps = {
  editable?: boolean;
};

const ProjectNotes = ({ editable = true }: ProjectNotesProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoomedNoteId, setZoomedNoteId] = useState<string | null>(null);

  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    toggleComplete,
    reorderNotes,
    uiMode,
  } = usePlanner();

  if (!notes) return null;

  const zoomedNote = notes.find((n) => n.id === zoomedNoteId) ?? null;
  const handleZoom = (note: Note) => setZoomedNoteId(note.id);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = notes.findIndex((n) => n.id === active.id);
    const newIndex = notes.findIndex((n) => n.id === over.id);
    reorderNotes(oldIndex, newIndex);
  };

  const handleAddNote = () => {
    const newId = addNote();
    if (newId) setZoomedNoteId(newId);
  };

  return uiMode === "idle" ? (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(e) => setActiveId(e.active.id as string)}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={notes.map((n) => n.id)}
          strategy={rectSortingStrategy}
        >
          <div className={styles.allNotes}>
            {notes.map((note) => (
              <OneNote
                key={note.id}
                id={note.id}
                title={note.title}
                subtitle={note.subtitle}
                content={note.content}
                completed={note.completed}
                editable={editable}
                showText={false}
                onZoom={handleZoom}
                onToggleComplete={(checked) => toggleComplete(note.id, checked)}
                onFieldChange={(field, value) =>
                  updateNote(note.id, field, value)
                }
                onDelete={() => deleteNote(note.id)}
              />
            ))}
          </div>
        </SortableContext>
        <DragOverlay adjustScale={false}>
          {activeId && (
            <OneNote
              {...notes.find((n) => n.id === activeId)!}
              editable={false}
              showText={false}
            />
          )}
        </DragOverlay>
      </DndContext>

      {zoomedNote && (
        <div
          className={styles.zoomOverlay}
          onClick={() => {
            setTimeout(() => setZoomedNoteId(null), 150);
          }}
        >
          <OneNote
            className={styles.zoomedNote}
            onClick={(e) => e.stopPropagation()}
            {...zoomedNote}
            editable={editable}
            showText={true}
            onZoom={handleZoom}
            onToggleComplete={(checked) =>
              toggleComplete(zoomedNote.id, checked)
            }
            onFieldChange={(field, value) =>
              updateNote(zoomedNote.id, field, value)
            }
            onDelete={() => deleteNote(zoomedNote.id)}
          />
        </div>
      )}

      <Button
        margin="10px"
        width="stretch"
        position="fixed"
        onClick={handleAddNote}
      >
        + New Note
      </Button>
    </>
  ) : null;
};

export default ProjectNotes;
