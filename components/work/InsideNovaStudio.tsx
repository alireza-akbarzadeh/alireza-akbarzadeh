"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Code2, Terminal, Users } from "lucide-react";

import { getProject } from "@/data/projects";
import Button from "../ui/Button";
import styles from "./InsideNovaStudio.module.css";

const project = getProject("novastudio")!;

export default function InsideNovaStudio() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"ready" | "run" | "collaborate">("ready");
  const [replay, setReplay] = useState(0);
  const [instant, setInstant] = useState(false);

  function changeMode(next: typeof mode, keyboard: boolean) {
    setInstant(keyboard);
    setMode(next);
    setReplay((value) => value + 1);
  }

  return (
    <section
      id="inside-novastudio"
      aria-labelledby="inside-nova-title"
      className={styles.experience}
      data-open={open}
      data-instant={instant}
    >
      <div className={styles.heading}>
        <div>
          <p className="font-mono text-mono-eyebrow uppercase tracking-widest text-accent-brand">
            Interactive walkthrough
          </p>
          <h3
            id="inside-nova-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Inside NovaStudio
          </h3>
          <p className="mt-3 max-w-xl text-body-md text-body">
            Open the workspace. Follow code into the runtime, or see how two
            edits come together.
          </p>
        </div>
        <Button
          type="button"
          size="md"
          shape="square"
          className="min-h-11"
          aria-expanded={open}
          aria-controls="nova-workspace"
          onClick={(event) => {
            setInstant(event.detail === 0);
            setOpen((value) => !value);
          }}
        >
          {open ? "Close workspace" : "Open workspace"}
        </Button>
      </div>

      <div className={styles.stage}>
        <div className={styles.screenshot} aria-hidden={open}>
          <Image
            src={project.demo!.poster}
            alt="NovaStudio editor, terminal, and workspace preview"
            width={1200}
            height={675}
            sizes="(max-width: 768px) 90vw, 1000px"
          />
          <span className={styles.screenLabel}>
            NovaStudio · A workspace in your browser
          </span>
        </div>
        <div
          id="nova-workspace"
          className={styles.workspace}
          inert={!open}
          aria-hidden={!open}
          data-mode={mode}
        >
          <article className={`${styles.panel} ${styles.editor}`}>
            <h4>
              <Code2 size={16} aria-hidden="true" />
              Editor <span>index.js</span>
            </h4>
            <pre>
              <code>
                <span className={styles.comment}>{"// A small example"}</span>
                {"\n"}
                <span className={styles.keyword}>const</span> greeting ={" "}
                {mode === "collaborate" ? (
                  <span className={styles.edit}>
                    {'"Hello, team"'}
                    <span className={styles.caret}>Sam</span>
                  </span>
                ) : (
                  '"Hello, world"'
                )}
                ;{"\n\n"}console.log(greeting);
              </code>
            </pre>
            <p className={styles.panelNote}>Your code stays in the editor.</p>
          </article>
          <article className={`${styles.panel} ${styles.runtime}`}>
            <h4>
              <Terminal size={16} aria-hidden="true" />
              Browser runtime
            </h4>
            <div className={styles.runtimeBody}>
              <span className={styles.runtimeMark}>Node.js</span>
              <p>WebContainers</p>
              <span className={styles.comment}>
                Runs inside this browser tab
              </span>
            </div>
            {mode === "run" && (
              <span key={replay} className={styles.signal} aria-hidden="true" />
            )}
          </article>
          <article className={`${styles.panel} ${styles.output}`}>
            <h4>
              {mode === "collaborate" ? (
                <Users size={16} aria-hidden="true" />
              ) : (
                <Terminal size={16} aria-hidden="true" />
              )}
              {mode === "collaborate" ? "Shared document" : "Terminal"}
            </h4>
            <div key={`${mode}-${replay}`} className={styles.outputBody}>
              {mode === "collaborate" ? (
                <>
                  <p className={styles.comment}>
                    Alex adds the log. Sam edits the greeting.
                  </p>
                  <code className={styles.merged}>
                    {'const greeting = "Hello, team";'}
                    <br />
                    console.log(greeting);
                  </code>
                  <span className={styles.comment}>
                    Both edits in one document
                  </span>
                </>
              ) : (
                <>
                  <code className={styles.comment}>$ node index.js</code>
                  <code
                    className={
                      mode === "run" ? styles.result : styles.placeholder
                    }
                  >
                    {mode === "run" ? "Hello, world" : "Ready to run"}
                  </code>
                </>
              )}
            </div>
          </article>
        </div>
      </div>

      {open && (
        <div className={styles.actions}>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Workspace walkthrough"
          >
            <Button
              type="button"
              size="md"
              shape="square"
              variant={mode === "run" ? "primary" : "chrome"}
              className="min-h-11"
              onClick={(event) => changeMode("run", event.detail === 0)}
            >
              Run sample
            </Button>
            <Button
              type="button"
              size="md"
              shape="square"
              variant={mode === "collaborate" ? "primary" : "chrome"}
              className="min-h-11"
              onClick={(event) => changeMode("collaborate", event.detail === 0)}
            >
              Merge two edits
            </Button>
          </div>
          <p role="status" className="text-body-sm text-body">
            {mode === "run"
              ? "Sample replay — the runtime executes index.js and prints Hello, world."
              : mode === "collaborate"
                ? "Sample replay — Alex’s log and Sam’s greeting merge into one document."
                : "Choose a replay to explore the workspace."}
          </p>
          <a
            href={project.demo!.tourUrl}
            className="inline-flex min-h-11 items-center gap-2 text-body-sm text-accent-brand underline underline-offset-4"
          >
            Try the real app <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
