"use client";

import React from "react";
import styles from "./Button.module.scss";

export type ButtonProps = {
  text?: string;
  margin?: string;
  width?: string;
  position?: React.CSSProperties["position"];
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = 
  ({ className, margin, width, style, position, children, ...rest }: ButtonProps) => {
    return (
      <button
        type="button"
        className={`${styles.styledButton} ${className ?? ""}`}
        style={{ margin, width, position, ...style }}
        {...rest}
      >
        {children}
      </button>
    );
  };

export default Button;
