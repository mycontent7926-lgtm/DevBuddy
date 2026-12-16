import { useState } from "react";
import { CodeEditor } from "./components/CodeEditor";
import { formatJson, minifyJson, parseJson } from "./utils/json";

type Notice = { kind: "success" | "error" | "info"; message: string };

const sampleJson = JSON.stringify(
  {
    project: {
      name: "DevBuddy",
      version: "1.0.0",
      description: "Everyday tools for developers",
      openSource: true,
    },
    owner: {
      name: "Alex Morgan",
      role: "Developer",
      contact: { email: "alex@example.com", website: "https://example.com" },
    },
    features: [
      { name: "JSON Formatter", enabled: true, usageCount: 128 },
      { name: "JWT Decoder", enabled: false, usageCount: 0 },
      { name: "Regex Tester", enabled: true, usageCount: 42 },
    ],
    settings: { theme: "dark", indentSize: 2, supportedLocales: ["en", "es", "fr"] },
  },
  null,
  2,
);

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [notice, setNotice] = useState<Notice>({
    kind: "info",
    message: "Paste JSON or load a sample to get started.",
  });

  function transform(operation: "format" | "minify") {
    const result = operation === "format" ? formatJson(input) : minifyJson(input);
    if (!result.success) {
      setOutput("");
      setNotice({ kind: "error", message: result.error });
      return;
    }

    setOutput(result.value);
    setNotice({
      kind: "success",
      message: operation === "format" ? "JSON formatted successfully." : "JSON minified successfully.",
    });
  }

  function validate() {
    const result = parseJson(input);
    if (!result.success) {
      setOutput("");
      setNotice({ kind: "error", message: result.error });
      return;
    }

    setOutput("");
    setNotice({ kind: "success", message: "JSON is valid." });
  }

  function handleInputChange(value: string) {
    setInput(value);
    if (notice.kind !== "info") {
      setNotice({ kind: "info", message: "Input changed. Run an action to update the result." });
    }
  }

  async function copyOutput() {
    if (!output) {
      setNotice({ kind: "error", message: "There is no output to copy." });
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setNotice({ kind: "success", message: "Output copied to clipboard." });
    } catch {
      setNotice({ kind: "error", message: "Could not access the clipboard. Check your browser permissions." });
    }
  }

  function clear() {
    setInput("");
    setOutput("");
    setNotice({ kind: "info", message: "Input and output cleared." });
  }

  function loadSample() {
    setInput(sampleJson);
    setOutput("");
    setNotice({ kind: "info", message: "Sample JSON loaded. Choose an action to continue." });
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="DevBuddy home">
          <span className="brand-mark" aria-hidden="true">D</span>
          <span>devbuddy<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-meta">
          <span className="tool-category">DEVELOPER TOOLS</span>
          <span className="version-badge"><span aria-hidden="true">✦</span> Free &amp; open source</span>
        </div>
      </header>

      <main className="main-content">
        <div className="page-intro">
          <div className="eyebrow"><span className="eyebrow-line" /> FORMAT · VALIDATE · MINIFY</div>
          <h1>JSON <span>Formatter</span></h1>
          <p>Make your JSON readable, verify its syntax, or compact it in a click.</p>
        </div>

        <section className="workspace" aria-label="JSON formatter workspace">
          <div className="workspace-toolbar">
            <div className="action-group" aria-label="JSON actions">
              <button className="button button-primary" type="button" onClick={() => transform("format")}>
                <span aria-hidden="true">↳</span> Format
              </button>
              <button className="button button-secondary" type="button" onClick={validate}>
                <span aria-hidden="true">✓</span> Validate
              </button>
              <button className="button button-secondary" type="button" onClick={() => transform("minify")}>
                <span aria-hidden="true">≡</span> Minify
              </button>
            </div>
            <div className="utility-group">
              <button className="button button-quiet" type="button" onClick={loadSample}>
                <span aria-hidden="true">⌘</span> Load sample
              </button>
              <button className="button button-quiet" type="button" onClick={clear}>
                <span aria-hidden="true">×</span> Clear
              </button>
            </div>
          </div>

          <div className="editor-grid">
            <CodeEditor
              id="json-input"
              label="Input"
              value={input}
              placeholder={'{\n  "hello": "world"\n}'}
              onChange={handleInputChange}
            />
            <CodeEditor
              id="json-output"
              label="Output"
              value={output}
              placeholder="Your formatted JSON will appear here..."
              readOnly
              toolbar={
                <button className="copy-button" type="button" onClick={copyOutput} aria-label="Copy output to clipboard">
                  <span aria-hidden="true">▢</span> Copy output
                </button>
              }
            />
          </div>

          <div className={`status-bar status-${notice.kind}`} role="status" aria-live="polite">
            <span className="status-icon" aria-hidden="true">
              {notice.kind === "success" ? "✓" : notice.kind === "error" ? "!" : "i"}
            </span>
            <span>{notice.message}</span>
          </div>
        </section>

        <footer className="page-footer">
          <span><span className="privacy-dot" /> Your data stays in your browser</span>
          <span>Powered by native JSON tools</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
