import { useId } from "react";
import styles from "./Input.module.css";

/**
 * A labelled form field. The label sits above the field; pass `textarea`
 * for a multi-line message box. Fields are required unless `required={false}`
 * is passed, and any other prop goes straight to the input or textarea.
 */
export const InputField = ({
  type = "text",
  name,
  label,
  placeholder,
  textarea = false,
  hint,
  className = "",
  ...rest
}) => {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <label htmlFor={id} className={styles.label}>
        {label || placeholder}
      </label>
      <Tag
        id={id}
        name={name}
        type={textarea ? undefined : type}
        placeholder={placeholder}
        required
        aria-describedby={hintId}
        className={textarea ? `${styles.control} ${styles.textarea}` : styles.control}
        {...rest}
      />
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
};
