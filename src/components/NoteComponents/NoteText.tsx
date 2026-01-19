import { CSSProperties, useEffect, useRef } from "react";
import styles from "./NoteContent.module.scss";

type NoteTextProps = {
  value: string;
  onChange: (value: string) => void;
  editable?: boolean;
  maxLength?: number;
  margin?: string;
  highlightOnHover?: boolean;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
};

const NoteText = ({
  value,
  onChange,
  editable = true,
  maxLength,
  margin,
  highlightOnHover,
  className = "",
  onFocus,
  onBlur,
}: NoteTextProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  const dynamicStyles = {
    "--margin": margin || "-1px",
  } as CSSProperties;

  const classes = [
    styles.noteContent,
    styles.textarea,
    highlightOnHover && styles.highlight,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <textarea
      className={classes}
      style={dynamicStyles}
      value={value}
      ref={textareaRef}
      onChange={(e) => onChange(e.target.value)}
      maxLength={maxLength}
      disabled={!editable}
      rows={1}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  );
};

export default NoteText;