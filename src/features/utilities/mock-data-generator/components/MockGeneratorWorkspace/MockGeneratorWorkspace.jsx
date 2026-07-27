/**
 * core workspace layout for the Mock Data Generator.
 * implements a resizable split-pane containing two monaco editors.
 * the left editor strictly accepts json input, while the right editor
 * safely displays the read-only output.
 */

"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Pane } from "react-split-pane";
import "react-split-pane/styles.css";
import styles from "./MockGeneratorWorkspace.module.scss";
import MonacoEditor from "@/shared/ui/MonacoEditor/MonacoEditor";
import { useEditorStructureCommands } from "@/shared/hooks/useEditorStructureCommands";
import { useMockGeneratorStore } from "@/store/mock-generator.store";
import StatusBar from "../StatusBar/StatusBar";
import Toolbar from "../Toolbar/Toolbar";
import ValidationPanel from "../ValidationPanel/ValidationPanel";

// dynamically import react-split-pane to avoid next.js ssr hydration errors
const SplitPane = dynamic(
  () => import("react-split-pane").then((mod) => mod.default || mod.SplitPane),
  { ssr: false }
);

// Mock Generator Workspace component
const MockGeneratorWorkspace = () => {
  // fetch state from the mock generator store
  const jsonInput = useMockGeneratorStore((state) => state.jsonInput);
  const setJsonInput = useMockGeneratorStore((state) => state.setJsonInput);
  const outputJson = useMockGeneratorStore((state) => state.outputJson);
  const loadSample = useMockGeneratorStore((state) => state.loadSample);

  const leftEditorCommand = useMockGeneratorStore((state) => state.leftEditorCommand);
  const rightEditorCommand = useMockGeneratorStore((state) => state.rightEditorCommand);

  // reference to hold the monaco editor instance
  const leftEditorRef = useRef(null);
  const rightEditorRef = useRef(null);


  // expand and collapse json nodes custom hook
  useEditorStructureCommands(leftEditorCommand, leftEditorRef);
  useEditorStructureCommands(rightEditorCommand, rightEditorRef);

  // populate with sample data only if workspace is completely empty
  useEffect(() => {
    if (!jsonInput) {
      loadSample();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // store the left editor instance on mount
  const handleLeftEditorMount = (editor) => {
    leftEditorRef.current = editor;
  };

  // store the right editor instance on mount
  const handleRightEditorMount = (editor) => {
    rightEditorRef.current = editor;
  };

  return (
    <div className={styles.workspace}>
      <Toolbar />

      <div className={styles.editorContainer}>
        <SplitPane split="vertical">
          {/* left pane for the source format (JSON) */}
          <Pane defaultSize="50%" minSize="20%">
            <MonacoEditor
              language="json"
              value={jsonInput}
              onChange={(val) => setJsonInput(val ?? "")}
              onMount={handleLeftEditorMount}
            />
          </Pane>

          {/* right pane for selected generator */}
          <Pane defaultSize="50%" minSize="20%">
            <MonacoEditor
              language="json"
              value={outputJson}
              readOnly={true}
              onMount={handleRightEditorMount}
            />
          </Pane>
        </SplitPane>
      </div>

      <ValidationPanel />

      <StatusBar />
    </div>
  );
};

export default MockGeneratorWorkspace;