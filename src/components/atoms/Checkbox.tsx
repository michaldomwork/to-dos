"use client";
import React from "react";
import styles from "./Atoms.module.scss";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

// ref is only passed thru forwardRef and <HTMLInputElement> is its type here
const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, onChange }, ref) => {
    return (
      <input
        type="checkbox"
        className={styles.styledCheckbox}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        ref={ref}
      />
    );
  }
);

export default Checkbox;
