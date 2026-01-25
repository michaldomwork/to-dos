"use client";

import { useEffect, useState } from "react";

import Button from "./atoms/Button";
import styles from "./AllNotes.module.scss";
import OneNote from "./Note/OneNote";

import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
} from "@dnd-kit/sortable";

type Note = {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  completed: boolean;
};

type AllNotesProps = {
  editable?: boolean;
};

const STORAGE_KEY = "noteList";

const AllNotes = ({ editable = true }: AllNotesProps) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleZoom = (id: string) => {
    setEditingId((current) => (current === null ? id : current));
  };

  const zoomedNote = notes.find((n) => n.id === editingId);

  const addNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      subtitle: "",
      content: "",
      completed: false,
    };
    setNotes((notes) => [newNote, ...notes]);
  };

  const updateNote = (
    id: string,
    field: "title" | "subtitle" | "content",
    value: string,
  ) => {
    setNotes((notes) =>
      notes.map((n) => (n.id === id ? { ...n, [field]: value } : n)),
    );
  };

  const toggleComplete = (id: string, checked: boolean) => {
    setNotes((notes) =>
      notes.map((n) => (n.id === id ? { ...n, completed: checked } : n)),
    );
  };

  const deleteNote = (id: string) => {
    setNotes((notes) => notes.filter((n) => n.id !== id));
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setNotes((notes) => {
      const oldIndex = notes.findIndex((n) => n.id === active.id);
      const newIndex = notes.findIndex((n) => n.id === over.id);

      return arrayMove(notes, oldIndex, newIndex);
    });
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(event) => setActiveId(event.active.id as string)}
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
                showText={false}
                completed={note.completed}
                editable={editable}
                onZoom={handleZoom}
                onToggleComplete={(checked) => toggleComplete(note.id, checked)}
                onFieldChange={(
                  field: "title" | "subtitle" | "content",
                  value: string,
                ) => updateNote(note.id, field, value)}
                onDelete={() => deleteNote(note.id)}
              />
            ))}
          </div>
        </SortableContext>
        <DragOverlay adjustScale={false}>
          {activeId ? (
            <OneNote
              {...notes.find((n) => n.id === activeId)!}
              editable={false}
              showText={false}
              onToggleComplete={() => {}}
              onFieldChange={() => {}}
              onDelete={() => {}}
            />
          ) : null}
        </DragOverlay>
      </DndContext>
      {editingId && zoomedNote && (
        <div className={styles.zoomOverlay} onClick={() => setEditingId(null)}>
          <OneNote
            className={styles.zoomedNote}
            onClick={(e: any) => e.stopPropagation()}
            id={zoomedNote.id}
            title={zoomedNote.title}
            subtitle={zoomedNote.subtitle}
            content={zoomedNote.content}
            completed={zoomedNote.completed}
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
          ></OneNote>
        </div>
      )}
      <Button
        margin="20px 10px 5px 10px"
        width="stretch"
        position="fixed"
        onClick={addNote}
        text="+ New Note"
      />
    </>
  );
};

export default AllNotes;
