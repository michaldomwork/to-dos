"use client";

import styles from "./Atoms.module.scss";

type ButtonProps = {
  text?: string;
  margin?: string;
  onClick: () => void;
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
};

export const Button = ({ text = "Button", onClick, ref, margin }: ButtonProps) => {
  return (
    <button
      type="button"
      className={styles.styledButton}
      style={{ margin }}
      onClick={onClick}
      ref={ref}
    >
      {text}
    </button>
  );
};
