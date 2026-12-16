import type { ReactNode } from "react";

interface CodeEditorProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  readOnly?: boolean;
  onChange?: (value: string) => void;
  toolbar?: ReactNode;
}

export function CodeEditor({
  id,
  label,
  value,
  placeholder,
  readOnly = false,
  onChange,
  toolbar,
}: CodeEditorProps) {
  return (
    <section className="editor-panel" aria-labelledby={`${id}-label`}>
      <div className="editor-heading">
        <label id={`${id}-label`} className="editor-label" htmlFor={id}>
          <span className={`panel-indicator ${readOnly ? "indicator-output" : ""}`} aria-hidden="true" />
          {label}
        </label>
        {toolbar && <div className="editor-toolbar">{toolbar}</div>}
      </div>
      <textarea
        id={id}
        className="code-editor"
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={label}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
      />
      <div className="editor-footer">
        <span>{readOnly ? "Output" : "JSON input"}</span>
        <span>{value.length.toLocaleString()} characters</span>
      </div>
    </section>
  );
}
