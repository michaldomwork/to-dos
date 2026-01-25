import styles from "./Note.module.scss";
import NoteInput from "./NoteInput";
import NoteTextarea from "./NoteTextarea";

type NoteContentProps = {
  title: string;
  subtitle: string;
  content: string;
  editable?: boolean;
  showText?: boolean;
  onFieldChange: (field: "title" | "subtitle" | "content", value: string) => void;
};

const NoteContent = ({
  title,
  subtitle,
  content,
  editable = true,
  showText = false,
  onFieldChange,
}: NoteContentProps) => {
  return (
    <div className={styles.note}>
      <NoteInput
        value={title}
        field="title"
        onChange={onFieldChange}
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
        onChange={onFieldChange}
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
          onChange={onFieldChange}
          editable={editable}
          fontSize="16px"
          placeholder="Content"
          highlightOnHover
        />
      )}
    </div>
  );
};

export default NoteContent;
