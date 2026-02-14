"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS as DndCSS } from "@dnd-kit/utilities";

import styles from "./OneNote.module.scss";

import Button from "@/components/atoms/Button/Button";
import Checkbox from "@/components/atoms/Checkbox/Checkbox";
import React from "react";
import NoteInput from "./NoteContent/NoteInput";
import NoteTextarea from "./NoteContent/NoteTextarea";
import { Note } from "../ProjectNotes";

type OneNoteProps = {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  completed: boolean;
  editable?: boolean;
  showText?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  onToggleComplete?: (checked: boolean) => void;
  onFieldChange?: (
    field: "title" | "subtitle" | "content",
    value: string,
  ) => void;
  onDelete?: () => void;
  onZoom?: (note: Note) => void;
};

const OneNote = ({
  id,
  title,
  subtitle,
  content,
  completed,
  editable = true,
  showText = false,
  className = "",
  onClick,
  onToggleComplete,
  onFieldChange,
  onDelete,
  onZoom,
}: OneNoteProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled: !editable });
  const style = {
    transform: DndCSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
  };
  return (
    <div
      className={`${styles.oneNote} ${className ?? ""} ${isDragging ? styles.dragging : ""}`}
      onClick={onClick}
      onDoubleClick={() => onZoom?.({ id, title, subtitle, content, completed })}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <Checkbox checked={completed} onChange={(checked) => onToggleComplete?.(checked)} />

      <NoteInput
        value={title}
        field="title"
        onChange={(field, value) => onFieldChange?.(field, value)}
        editable={editable}
        fontSize="18px"
        bold
        maxLength={25}
        placeholder="Title"
        highlightOnHover
      />

      <NoteInput
        value={subtitle}
        field="subtitle"
        onChange={(field, value) => onFieldChange?.(field, value)}
        editable={editable}
        fontSize="16px"
        maxLength={60}
        placeholder="Subtitle"
        highlightOnHover
      />

      {showText && (
        <NoteTextarea
          value={content}
          field="content"
          onChange={(field, value) => onFieldChange?.(field, value)}
          editable={editable}
          fontSize="16px"
          placeholder="Content"
          highlightOnHover
        />
      )}

      <Button onClick={onDelete}>
        ✕
      </Button>
    </div>
  );
};

export default React.memo(OneNote);
