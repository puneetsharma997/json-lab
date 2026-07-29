/**
 * unified toolbar component specific to the JSON Visualizer.
 * manages state, file uploads, formatting, structure commands.
 */

"use client";

import styles from "./Toolbar.module.scss";
import { useRef } from "react";
import { HiddenFileInput } from "./HiddenFileInput";
import { useVisualizerStore } from "@/store/visualizer.store";
import { useVisualizerFormatters } from "../../hooks/useVisualizerFormatters";
import { ToolbarGroup } from "./ToolbarGroup";
import { Select } from "antd";

// Toolbar component
const Toolbar = () => {
  const fileInputRef = useRef(null);

  // states & actions
  const setJsonInput = useVisualizerStore((state) => state.setJsonInput);
  const clearAll = useVisualizerStore((state) => state.clearAll);
  const triggerLeftCommand = useVisualizerStore((state) => state.triggerLeftCommand);
  const direction = useVisualizerStore((state) => state.direction);
  const setDirection = useVisualizerStore((state) => state.setDirection);

  // logic hooks
  const { handleFormat, handleSmartFormat, handleMinify } = useVisualizerFormatters();

  // map actions for toolbar buttons
  const actionHandlers = {
    open: () => fileInputRef.current?.triggerUpload(),
    clear: clearAll,
  };

  // map dropdown actions toolbar buttons
  const dropdownActionsMap = {
    expand: () => triggerLeftCommand("expandAll"),
    collapse: () => triggerLeftCommand("collapseAll"),
    format: handleFormat,
    smartFormat: handleSmartFormat,
    minify: handleMinify,
  };

  return (
    <div className={styles.toolbar}>
      {/* hidden file input */}
      <HiddenFileInput
        fileRef={fileInputRef}
        handleJsonChange={setJsonInput}
      />

      {/* action group for toolbar */}
      <ToolbarGroup
        onActionClick={(key) => actionHandlers[key]?.()}
        onDropdownClick={(key) => dropdownActionsMap[key]?.()}
      />

      <div className={styles.direction}>
        <span className={styles.btnText}>Direction:</span>
        <Select
          value={direction}
          onChange={(val) => setDirection(val)}
          style={{ width: 150 }}
          options={[
            { value: "LR", label: "Left to Right" },
            { value: "TB", label: "Top to Bottom" },
          ]}
        />
      </div>
    </div>
  );
};

export default Toolbar;