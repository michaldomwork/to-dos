"use client";

import React from "react";
import styles from "./Atoms.module.scss";

type ButtonProps = {
  text?: string;
  margin?: string;
  onClick: () => void;
  className?: string;
};

// same as checkbox ig
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ text = "Button", onClick, margin, className }, ref) => {
    return (
      <button
        type="button"
        className={`${styles.styledButton} ${className ?? ""}`}
        style={{ margin }}
        onClick={onClick}
        ref={ref}
      >
        {text}
      </button>
    );
  }
);

export default Button;