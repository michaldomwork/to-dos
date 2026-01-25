"use client";

import React from "react";
import styles from "./Atoms.module.scss";

export type ButtonProps = {
  text?: string;
  margin?: string;
  width?: string;
  position?: React.CSSProperties["position"];
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = 
  ({ text = "Button", className, margin, width, style, position, ...rest }: ButtonProps) => {
    return (
      <button
        type="button"
        className={`${styles.styledButton} ${className ?? ""}`}
        style={{ margin, width, position, ...style }}
        {...rest}
      >
        {text}
      </button>
    );
  };

export default Button;
