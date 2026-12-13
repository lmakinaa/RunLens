import { useEffect, useState } from "react";

const starterCode = `fn main() {
    let message = "Hello from RunLens!";
    println!("{}", message);
}`;

function App() {
  const [code, setCode] = useState(starterCode);
  const [hasAttemptedRun, setHasAttemptedRun] = useState(false);

  function handleRun() {
    // TODO: POST the source to the backend and keep the returned run ID.
    setHasAttemptedRun(true);
  }

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        setHasAttemptedRun(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="RunLens home">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span>runlens</span>
        </a>
        <div className="topbar-right">
          <span className="environment-badge">
            <span className="status-dot" />
            Playground
          </span>
          <span className="avatar" aria-label="Local workspace">
            L
          </span>
        </div>
      </header>

      <section className="workspace">
        <div className="page-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Code playground</h1>
            <p className="subtitle">
              Write a snippet and see what happens when you run it.
            </p>
          </div>
          <span className="runtime-chip">
            <span className="runtime-dot" />
            Rust <span className="chip-divider">/</span> WASI
          </span>
        </div>

        <div className="workbench">
          <section className="panel editor-panel" aria-labelledby="editor-title">
            <div className="panel-toolbar">
              <div className="file-tab" id="editor-title">
                <span className="file-icon">R</span>
                main.rs
              </div>
              <span className="toolbar-label">Rust</span>
            </div>

            <label className="sr-only" htmlFor="code-editor">
              Source code
            </label>
            <textarea
              id="code-editor"
              className="code-editor"
              spellCheck="false"
              autoCapitalize="off"
              autoComplete="off"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              aria-describedby="editor-hint"
            />

            <div className="editor-footer">
              <span id="editor-hint">Edit the example to get started</span>
              <span>{code.split("\n").length} lines</span>
            </div>
          </section>

          <section className="panel output-panel" aria-labelledby="output-title">
            <div className="panel-toolbar output-toolbar">
              <div className="output-heading" id="output-title">
                <span className="terminal-icon" aria-hidden="true">
                  &gt;_
                </span>
                Output
              </div>
              <span className="waiting-label">
                <span className="waiting-dot" />
                {hasAttemptedRun ? "Not connected" : "UI preview"}
              </span>
            </div>

            <div className="output-content" aria-live="polite">
              {/* TODO: Render backend job status, output, errors, and the IPFS CID here. */}
              {hasAttemptedRun ? (
                <div className="notice">
                  <span className="notice-icon" aria-hidden="true">
                    !
                  </span>
                  <div>
                    <p className="notice-title">Execution backend unavailable</p>
                    <p className="notice-body">
                      The editor is ready, but code execution isn&apos;t wired up
                      yet.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <p className="empty-title">Your output will appear here</p>
                  <p className="empty-description">
                    Run your code to see its output and execution status.
                  </p>
                </div>
              )}
            </div>

            <div className="output-footer">
              <span>UTF-8</span>
              <span>Backend pending</span>
            </div>
          </section>
        </div>

        <div className="action-row">
          <p className="execution-note">
            Backend execution not connected
            <span className="note-separator">·</span>
            WASI sandbox planned
          </p>
          <button className="run-button" type="button" onClick={handleRun}>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="play-icon"
              fill="currentColor"
            >
              <path d="M4.5 2.8a.7.7 0 0 1 1.05-.61l7.2 4.7a1.32 1.32 0 0 1 0 2.22l-7.2 4.7a.7.7 0 0 1-1.05-.6V2.8Z" />
            </svg>
            Run code
            <span className="button-shortcut">⌘ / Ctrl ↵</span>
          </button>
        </div>

        <footer className="page-footer">
          <span>RunLens Playground</span>
          <span>Local development</span>
        </footer>
      </section>
    </main>
  );
}

export default App;
