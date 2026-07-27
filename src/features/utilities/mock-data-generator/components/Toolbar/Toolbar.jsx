/**
 * unified toolbar component specific to the Mock Data Generator.
 * manages state, file uploads, formatting, structure commands and export logic.
 */

"use client";

import styles from "./Toolbar.module.scss";
import { useRef } from "react";
import { LeftToolbarGroup } from "./LeftToolbarGroup";
import { RightToolbarGroup } from "./RightToolbarGroup";
import { HiddenFileInput } from "./HiddenFileInput";
import { useMockGeneratorStore } from "@/store/mock-generator.store";
import { useMockGeneratorExporters } from "../../hooks/useMockGeneratorExporters";
import { useMockGeneratorFormatters } from "../../hooks/useMockGeneratorFormatters";
import { Button, InputNumber, Tooltip } from "antd";
import { ArrowRight } from "lucide-react";
import { useMockGeneratorLogic } from "../../hooks/useMockGeneratorLogic";

// Toolbar component
const Toolbar = () => {
  const fileInputRef = useRef(null);

  // states & actions
  const setJsonInput = useMockGeneratorStore((state) => state.setJsonInput);
  const clearAll = useMockGeneratorStore((state) => state.clearAll);
  const triggerLeftCommand = useMockGeneratorStore((state) => state.triggerLeftCommand);
  const triggerRightCommand = useMockGeneratorStore((state) => state.triggerRightCommand);
  const rowCount = useMockGeneratorStore((state) => state.rowCount);
  const setRowCount = useMockGeneratorStore((state) => state.setRowCount);

  // logic hooks
  const { handleGenerate } = useMockGeneratorLogic();
  const { handleFormat, handleSmartFormat, handleMinify } = useMockGeneratorFormatters();
  const { handleLeftDownloadJson, handleRightDownloadJson, handleCopyOutput } = useMockGeneratorExporters();

  // map actions for the Left Pane buttons
  const leftActionHandlers = {
    open: () => fileInputRef.current?.triggerUpload(),
    save: handleLeftDownloadJson,
  };

  // map dropdown actions for Left Pane
  const leftDropdownActionsMap = {
    expand: () => triggerLeftCommand("expandAll"),
    collapse: () => triggerLeftCommand("collapseAll"),
    format: handleFormat,
    smartFormat: handleSmartFormat,
    minify: handleMinify,
  };

  // map actions for the Right Pane buttons
  const rightActionHandlers = {
    copy: handleCopyOutput,
    save: handleRightDownloadJson,
    clear: clearAll,
  };

  // map dropdown actions for Right Pane (Structure)
  const rightDropdownActionsMap = {
    expand: () => triggerRightCommand("expandAll"),
    collapse: () => triggerRightCommand("collapseAll"),
  };

  return (
    <div className={styles.toolbar}>
      {/* hidden file input */}
      <HiddenFileInput
        fileRef={fileInputRef}
        handleJsonChange={setJsonInput}
      />

      {/* action group for the left pane (Input) */}
      <div className={styles.leftSection}>
        <LeftToolbarGroup
          onActionClick={(key) => leftActionHandlers[key]?.()}
          onDropdownClick={(key) => leftDropdownActionsMap[key]?.()}
        />

        <div className={styles.generatorControls}>
          <div className={styles.inputWrapper}>
            <label htmlFor="rowCount" className={styles.toolbarBtn}>Rows:</label>
            <InputNumber
              id="mock-rows-input"
              className={styles.input}
              value={rowCount}
              onChange={(value) => setRowCount(value)}
              min={1}
              max={100}
              placeholder="Enter number of rows to generate..."
              size="medium"
            />
          </div>

            <Button
              type="primary" ghost size="small"
              icon={<ArrowRight size={14} />}
              onClick={handleGenerate}
            >
              Generate
            </Button>
        </div>

      </div>

      {/* action group for the right pane (Output) */}
      <RightToolbarGroup
        onActionClick={(key) => rightActionHandlers[key]?.()}
        onDropdownClick={(key) => rightDropdownActionsMap[key]?.()}
      />
    </div>
  );
};

export default Toolbar;