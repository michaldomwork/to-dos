"use client";
import { useRef } from "react";
import styles from "./NoteBox.module.scss";

import NoteTitle from "./NoteTitle";
import NoteText from "./NoteText";
import { Note } from "../NoteList";

type NoteBoxProps = {
  noteContent: Note;
  onChange: (updatedFields: Partial<Note>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  isEditing?: boolean;
  extraInteractiveRefs?: React.RefObject<HTMLElement | null>[]; // refs to controls outside wrapper
};

const NoteBox = ({
  noteContent,
  onChange,
  onFocus,
  onBlur,
  isEditing,
  extraInteractiveRefs = [],
}: NoteBoxProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const related = e.relatedTarget as Node | null;

    const insideWrapper = wrapperRef.current?.contains(related);

    const insideExtra = extraInteractiveRefs.some(ref => ref.current?.contains(related));

    if (!insideWrapper && !insideExtra) {
      onBlur?.();
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={styles.noteBox}
      onFocus={onFocus}
      onBlur={handleBlur}
      tabIndex={-1} // allows div to track focus/blur otherwise they wouldn't just do dat by themselves
    >
      <NoteTitle
        value={noteContent.title}
        onChange={(value) => onChange({ title: value })}
        bold
        highlightOnHover
        maxLength={32}
      />
      <NoteTitle
        value={noteContent.subtitle ?? ""}
        onChange={(value) => onChange({ subtitle: value })}
        highlightOnHover
        maxLength={64}
      />

      {isEditing && (
        <NoteText
          value={noteContent.content ?? ""}
          onChange={(value) => onChange({ content: value })}
          highlightOnHover
        />
      )}
    </div>
  );
};

export default NoteBox;
