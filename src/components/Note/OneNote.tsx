"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS as DndCSS } from "@dnd-kit/utilities";

import styles from "./Note.module.scss";

import NoteContent from "./NoteContent";
import Button from "@/components/atoms/Button";
import Checkbox from "@/components/atoms/Checkbox";
import React from "react";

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
  onToggleComplete: (checked: boolean) => void;
  onFieldChange: (
    field: "title" | "subtitle" | "content",
    value: string,
  ) => void;
  onDelete: () => void;
  onZoom?: (id: string) => void;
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
      className={`${styles.noteWrapper} ${className ?? ""} ${isDragging ? styles.dragging : ""}`}
      onClick={onClick}
      onDoubleClick={() => onZoom?.(id)}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <Checkbox checked={completed} onChange={onToggleComplete} />

      <NoteContent
        title={title}
        subtitle={subtitle}
        content={content}
        editable={editable}
        showText={showText}
        onFieldChange={onFieldChange}
      />

      <Button margin="0px 5px 10px 5px" text="✕" onClick={onDelete} />
    </div>
  );
};

export default React.memo(OneNote);
