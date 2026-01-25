import { CSSProperties } from "react";
import styles from "./Note.module.scss";

type NoteInputProps = {
  value: string;
  editable?: boolean;
  bold?: boolean;
  highlightOnHover?: boolean;
  maxLength?: number;
  margin?: string;
  placeholder?: string;
  className?: string;
  fontSize?: string;
  field: "title" | "subtitle";
  onChange: (field: "title" | "subtitle", value: string) => void;
};

const NoteInput = ({
  value,
  editable = true,
  maxLength,
  margin,
  bold,
  highlightOnHover,
  placeholder,
  className = "",
  fontSize,
  field, 
  onChange,
}: NoteInputProps) => {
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
      placeholder={placeholder}
      onChange={(e) => {
        let next = e.target.value;

        if (maxLength !== undefined && next.length > maxLength) {
          next = next.slice(0, maxLength)
        }
        onChange(field, e.target.value)}}
      maxLength={maxLength}
      disabled={!editable}
    />
  );
};

export default NoteInput;
