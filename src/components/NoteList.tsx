"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./NoteList.module.scss";

import Checkbox from "./atoms/Checkbox";
import NoteBox from "./NoteComponents/NoteBox";
import { Button } from "./atoms/Button";
import { NoteButtons } from "./NoteButtons";

export type Note = {
  id: string;
  title: string;
  subtitle?: string;
  content?: string;
  completed: boolean;
};

const STORAGE_KEY = "noteList";

const NoteList = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const wrapperRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      subtitle: "",
      content: "",
      completed: false,
    };
    setNotes((prev) => [...prev, newNote]);
    setEditingId(newNote.id);
  };

  const updateNote = (updatedNote: Note) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    );
  };

  // Hide other notes and keep editingId only if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!editingId) return;
      const wrapper = wrapperRefs.current.get(editingId);
      if (!wrapper) return;

      if (!wrapper.contains(event.target as Node)) {
        setEditingId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [editingId]);

  return (
    <div className={styles.noteList}>
      {notes.map((note) => {
        const isEditing = editingId === note.id;

        // Hide notes that are not being edited if editingId exists
        if (editingId && !isEditing) return null;

        return (
          <div
            key={note.id}
            ref={(el) => {
              if (el) wrapperRefs.current.set(note.id, el);
              else wrapperRefs.current.delete(note.id);
            }}
            className={`${styles.noteWrapper} ${isEditing ? styles.beingEdited : ""}`}
          >
            <Checkbox
              checked={note.completed}
              onChange={() =>
                updateNote({ ...note, completed: !note.completed })
              }
            />

            <NoteBox
              noteContent={note}
              onChange={(updatedFields) =>
                updateNote({ ...note, ...updatedFields })
              }
              onFocus={() => setEditingId(note.id)}
              isEditing={isEditing}
            />

            <NoteButtons
              note={note}
              notes={notes}
              setNotes={setNotes}
              editingId={editingId}
              setEditingId={setEditingId}
            />
          </div>
        );
      })}

      <Button margin="20px 5px 5px 5px" onClick={addNote} text="+" />
    </div>
  );
};

export default NoteList;
