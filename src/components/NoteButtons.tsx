"use client";
import styles from "./NoteList.module.scss";

import { Note } from "./NoteList";

import Button from "./atoms/Button";

type NoteButtonsProps = {
  note: Note;
  notes: Note[];
  setNotes: (notes: Note[]) => void;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
};

const NoteButtons = ({
  note,
  notes,
  setNotes,
  editingId,
  setEditingId,
}: NoteButtonsProps) => {
  const moveToTop = () => {
    setNotes([note, ...notes.filter((n) => n.id !== note.id)]);
  };

  const moveUp = () => {
    const idx = notes.findIndex((n) => n.id === note.id);
    if (idx > 0) {
      const newNotes = [...notes];
      [newNotes[idx - 1], newNotes[idx]] = [newNotes[idx], newNotes[idx - 1]];
      setNotes(newNotes);
    }
  };

  const moveDown = () => {
    const idx = notes.findIndex((n) => n.id === note.id);
    if (idx < notes.length - 1) {
      const newNotes = [...notes];
      [newNotes[idx + 1], newNotes[idx]] = [newNotes[idx], newNotes[idx + 1]];
      setNotes(newNotes);
    }
  };

  const moveToBottom = () => {
    setNotes([...notes.filter((n) => n.id !== note.id), note]);
  };

  const deleteNote = () => {
    if (confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter((n) => n.id !== note.id));
      if (editingId === note.id) setEditingId(null);
    }
  };

  return (
    <div className={styles.noteButtons}>
      <Button onClick={moveToTop} text="↑↑" />
      <Button onClick={moveUp} text="↑" />
      <Button onClick={deleteNote} text="☒" />
      <Button onClick={moveDown} text="↓" />
      <Button onClick={moveToBottom} text="↓↓" />
    </div>
  );
};

export default NoteButtons;