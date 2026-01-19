import { CSSProperties } from "react";
import styles from "./NoteContent.module.scss";

type NoteTitleProps = {
  value: string;
  onChange: (value: string) => void;
  editable?: boolean;
  bold?: boolean;
  highlightOnHover?: boolean;
  maxLength?: number;
  margin?: string;
  className?: string;
  fontSize?: string;
  onFocus?: () => void;
  onBlur?: () => void;
};

const NoteTitle = ({
  value,
  onChange,
  editable = true,
  maxLength,
  margin,
  bold,
  highlightOnHover,
  className = "",
  fontSize,
  onFocus,
  onBlur,
}: NoteTitleProps) => {
  const dynamicStyles = {
    "--margin": margin || "-1px",
    "--font-weight": bold ? "bold" : "normal",
    "--font-size": fontSize || "24px",
  } as CSSProperties;

  const classes = [
    styles.noteContent,
    styles.input,
    highlightOnHover && styles.highlight,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      className={classes}
      style={dynamicStyles}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      maxLength={maxLength}
      disabled={!editable}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  );
};

export default NoteTitle;