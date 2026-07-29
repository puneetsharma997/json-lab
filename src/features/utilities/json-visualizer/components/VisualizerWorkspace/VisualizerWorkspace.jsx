/**
 * core workspace layout for the JSON Visualizer.
 * implements a resizable split-pane containing a monaco editor and react flow canvas.
 * handles the bidirectional selection magic (node click -> text highlight).
 */

"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Pane } from "react-split-pane";
import "react-split-pane/styles.css";
import styles from "./VisualizerWorkspace.module.scss";
import MonacoEditor from "@/shared/ui/MonacoEditor/MonacoEditor";
import FlowCanvas from "../FlowCanvas/FlowCanvas";
import { useVisualizerStore } from "@/store/visualizer.store";
import { useVisualizerLogic } from "../../hooks/useVisualizerLogic";
import ValidationPanel from "../ValidationPanel/ValidationPanel";
import { useEditorStructureCommands } from "@/shared/hooks/useEditorStructureCommands";
import Toolbar from "../Toolbar/Toolbar";

// dynamically import react-split-pane to avoid next.js ssr hydration errors
const SplitPane = dynamic(
  () => import("react-split-pane").then((mod) => mod.default || mod.SplitPane),
  { ssr: false }
);

const VisualizerWorkspace = () => {
  // initialize the parsing engine
  useVisualizerLogic();

  const jsonInput = useVisualizerStore((state) => state.jsonInput);
  const setJsonInput = useVisualizerStore((state) => state.setJsonInput);
  const nodes = useVisualizerStore((state) => state.nodes);
  const selectedNodeId = useVisualizerStore((state) => state.selectedNodeId);
  const isFullscreen = useVisualizerStore((state) => state.isFullscreen);
  const leftEditorCommand = useVisualizerStore((state) => state.leftEditorCommand);
  const loadSample = useVisualizerStore((state) => state.loadSample);

  // reference to hold the monaco editor instance
  const leftEditorRef = useRef(null);

  // ref to track the last highlighted node so it won't steal focus while typing
  const lastHighlightedNodeRef = useRef(null);

  // expand and collapse json nodes custom hook
  useEditorStructureCommands(leftEditorCommand, leftEditorRef);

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

  // bi-directional highlight magic
  useEffect(() => {
    if (!leftEditorRef.current || !selectedNodeId) {
      lastHighlightedNodeRef.current = null; // reset if completely deselected
      return;
    }

    if (lastHighlightedNodeRef.current === selectedNodeId) {
      return;
    }

    // find the exact node that was clicked
    const clickedNode = nodes.find((n) => n.id === selectedNodeId);

    if (clickedNode && clickedNode.data.offset !== undefined) {
      const editor = leftEditorRef.current;
      const model = editor.getModel();

      // monaco needs line and column numbers. our parser gave us exact string offsets.
      // this built-in monaco function converts offset to {lineNumber, column}
      const startPos = model.getPositionAt(clickedNode.data.offset);
      const endPos = model.getPositionAt(clickedNode.data.offset + clickedNode.data.length);

      // highlight the text block
      editor.setSelection({
        startLineNumber: startPos.lineNumber,
        startColumn: startPos.column,
        endLineNumber: endPos.lineNumber,
        endColumn: endPos.column,
      });

      // scroll the editor so the highlighted text is in the center of the screen
      editor.revealLineInCenter(startPos.lineNumber);

      // save this node ID so we know it's already highlighted
      lastHighlightedNodeRef.current = selectedNodeId;
    }
  }, [selectedNodeId, nodes]);

  return (
    <div className={styles.workspace}>
      {!isFullscreen &&
        <Toolbar />
      }

      <div className={styles.editorContainer}>
        {isFullscreen ?
          <FlowCanvas />
          :
          <SplitPane split="vertical">
            {/* left pane for the source format (JSON) */}
            <Pane defaultSize="30%" minSize="20%">
              <MonacoEditor
                language="json"
                value={jsonInput}
                onChange={(val) => setJsonInput(val ?? "")}
                onMount={handleLeftEditorMount}
                height="41rem"
              />
            </Pane>

            {/* right pane for interactive graph canvas */}
            <Pane defaultSize="70%" minSize="20%">
              <FlowCanvas />
            </Pane>
          </SplitPane>
        }
      </div>

      <ValidationPanel />

    </div>
  );
};

export default VisualizerWorkspace;