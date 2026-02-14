"use client";
import styles from "./Checkbox.module.scss";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

const Checkbox =
  ({ checked, onChange } : CheckboxProps) => {
    return (
      <input
        type="checkbox"
        className={styles.styledCheckbox}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    );
  };

export default Checkbox;
