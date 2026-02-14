import { CSSProperties, useEffect, useRef } from "react";
import styles from "./NoteContent.module.scss";

type NoteTextareaProps = {
  value: string;
  editable?: boolean;
  maxLength?: number;
  margin?: string;
  highlightOnHover?: boolean;
  fontSize?: string;
  placeholder?: string;
  className?: string;
  field: "content";
  onChange: (field: "content", value: string) => void;
};

const MAX_HEIGHT = 450;

const NoteTextarea = ({
  value,
  editable = true,
  maxLength,
  margin,
  fontSize,
  highlightOnHover,
  placeholder,
  className = "",
  field,
  onChange,
}: NoteTextareaProps) => {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  const dynamicStyles = {
    "--margin": margin || "-1px",
    "--font-size": fontSize || "24px",
  } as CSSProperties;

  const classes = [
    styles.noteContent,
    styles.textarea,
    highlightOnHover && styles.highlight,
    className,
  ]
    .filter(Boolean)
    .join(" ");

    useEffect(() => {
    resize();
  }, [value]);

  const resize = () => {
    const el = ref.current;
    if (!el) return;

    el.style.height = "auto";
    const newHeight = Math.min(el.scrollHeight, MAX_HEIGHT);
    el.style.height = `${newHeight}px`;
    el.style.overflowY = el.scrollHeight > MAX_HEIGHT ? "auto" : "hidden";
  };

  return (
    <textarea
      className={classes}
      style={dynamicStyles}
      value={value}
      placeholder={placeholder}
      rows={1}
      ref={ref}
      onChange={(e) => {
        resize();
        onChange(field, e.target.value);
      }}
      disabled={!editable}
    />
  );
};

export default NoteTextarea;
